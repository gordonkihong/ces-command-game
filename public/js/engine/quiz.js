// Quiz Engine: Question Pool Management, Spelling Hints & Forgiving Answer Grader
import { QUESTIONS_U8 } from "../data/questions_u8.js";
import { QUESTIONS_U9 } from "../data/questions_u9.js";

export const QUESTION_TYPE_LABELS = {
  spelling: "ENGLISH SPELLING",
  mcq: "MULTIPLE CHOICE",
  fill_blank: "FILL IN THE BLANK",
  matching: "MATCHING PAIRS",
};

// Parse compound MCQ prompts containing (i) ... (ii) ... (iii) ... (iv) ...
// so they render as a clear structured vertical list instead of a single cramped paragraph.
export function parseCompoundPrompt(prompt) {
  const str = String(prompt ?? "");
  const firstIdx = str.search(/\(\s*i\s*\)/i);
  if (firstIdx === -1 || !/\(\s*ii\s*\)/i.test(str)) {
    return { stem: str, statements: [] };
  }
  const stem = str.slice(0, firstIdx).trim();
  const rest = str.slice(firstIdx);
  const matches = [...rest.matchAll(/\(\s*(iv|iii|ii|i|v)\s*\)/gi)];
  if (matches.length < 2) {
    return { stem: str, statements: [] };
  }
  const statements = matches.map((m, idx) => {
    const start = m.index + m[0].length;
    const end = idx + 1 < matches.length ? matches[idx + 1].index : rest.length;
    return {
      label: `(${m[1].toLowerCase()})`,
      text: rest.slice(start, end).trim(),
    };
  });
  return { stem, statements };
}

export function normalizeText(str) {
  return String(str ?? "")
    .trim()
    .toLowerCase()
    .replace(/[’'`]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.,;!?]+$/g, "")
    .trim();
}

export function buildSpellingHint(answer) {
  // Show first letter + underscores for remaining letters; preserve spaces & hyphens
  const chars = [...answer];
  let shownFirst = false;
  return chars
    .map((ch) => {
      if (ch === " ") return "   ";
      if (ch === "-") return " - ";
      if (!shownFirst) {
        shownFirst = true;
        return ch.toUpperCase();
      }
      return "_";
    })
    .join(" ");
}

export function getSpellingMeta(answer) {
  const lettersOnly = answer.replace(/[^a-zA-Z0-9]/g, "").length;
  const hasHyphen = answer.includes("-");
  const hasSpace = answer.includes(" ");
  let note = `${lettersOnly} letters`;
  if (hasHyphen) note += " (hyphenated)";
  else if (hasSpace) note += " (2 words)";
  return {
    pattern: buildSpellingHint(answer),
    letterCount: lettersOnly,
    note,
  };
}

export function gradeAnswer(question, userInput) {
  if (question.type === "mcq") {
    const idx = Number(userInput);
    const correct = Number.isInteger(idx) && idx === question.answerIndex;
    return {
      correct,
      correctDisplay: `${["A", "B", "C", "D"][question.answerIndex]}. ${question.options[question.answerIndex]}`,
      userDisplay:
        Number.isInteger(idx) && idx >= 0 && idx < question.options.length
          ? `${["A", "B", "C", "D"][idx]}. ${question.options[idx]}`
          : "(No answer / Time up)",
    };
  }

  if (question.type === "matching") {
    // userInput is an object mapping left -> chosen right string
    const map = userInput && typeof userInput === "object" ? userInput : {};
    let matched = 0;
    for (const pair of question.pairs) {
      if (map[pair.left] === pair.right) matched++;
    }
    const correct = matched === question.pairs.length;
    return {
      correct,
      matched,
      total: question.pairs.length,
      correctDisplay: question.pairs.map((p) => `${p.left} → ${p.right}`).join(" | "),
      userDisplay:
        Object.keys(map).length > 0
          ? `${matched}/${question.pairs.length} pairs matched`
          : "(No answer / Time up)",
    };
  }

  // spelling or fill_blank
  const raw = String(userInput ?? "").trim();
  if (!raw) {
    return {
      correct: false,
      correctDisplay: question.answer,
      userDisplay: "(No answer / Time up)",
    };
  }

  const normUser = normalizeText(raw);
  const normUserNoHyphen = normUser.replace(/[-_]/g, " ").replace(/\s+/g, " ");
  const normUserNoPct = normUser.replace(/%$/, "").trim();

  const accepted = new Set();
  const addCandidate = (c) => {
    const n = normalizeText(c);
    accepted.add(n);
    accepted.add(n.replace(/[-_]/g, " ").replace(/\s+/g, " "));
    accepted.add(n.replace(/%$/, "").trim());
    // Basic singular/plural forgiveness for fill_blank
    if (question.type === "fill_blank" && n.length > 3) {
      if (n.endsWith("s") && !n.endsWith("ss")) accepted.add(n.slice(0, -1));
      else accepted.add(n + "s");
    }
  };

  addCandidate(question.answer);
  if (Array.isArray(question.accept)) {
    question.accept.forEach(addCandidate);
  }

  const correct =
    accepted.has(normUser) ||
    accepted.has(normUserNoHyphen) ||
    accepted.has(normUserNoPct);

  return {
    correct,
    correctDisplay: question.answer,
    userDisplay: raw,
  };
}

export class QuizBank {
  constructor(mode = "ranked") {
    this.mode = mode; // "ranked" (U8+U9), "u8", "u9"
    if (mode === "u8") this.pool = [...QUESTIONS_U8];
    else if (mode === "u9") this.pool = [...QUESTIONS_U9];
    else this.pool = [...QUESTIONS_U8, ...QUESTIONS_U9];

    this.usedIds = new Set();
    this.typeCounts = { spelling: 0, mcq: 0, fill_blank: 0, matching: 0 };
  }

  getTotalCount() {
    return this.pool.length;
  }

  drawQuestion(stars) {
    let candidates = this.pool.filter((q) => q.stars === stars && !this.usedIds.has(q.id));
    if (candidates.length === 0) {
      // Reset only for this star tier if somehow exhausted
      for (const q of this.pool) {
        if (q.stars === stars) this.usedIds.delete(q.id);
      }
      candidates = this.pool.filter((q) => q.stars === stars);
    }

    // Prefer less-seen question types so students get rich variety across all 4 types
    const minTypeCount = Math.min(...candidates.map((q) => this.typeCounts[q.type] || 0));
    const preferred = candidates.filter((q) => (this.typeCounts[q.type] || 0) <= minTypeCount + 1);
    const pickFrom = preferred.length > 0 ? preferred : candidates;
    const picked = pickFrom[Math.floor(Math.random() * pickFrom.length)];

    this.usedIds.add(picked.id);
    this.typeCounts[picked.type] = (this.typeCounts[picked.type] || 0) + 1;

    // Shuffle MCQ options or Matching right-hand items for replayability
    if (picked.type === "mcq") {
      const indexed = picked.options.map((text, idx) => ({ text, isCorrect: idx === picked.answerIndex }));
      for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
      }
      return {
        ...picked,
        options: indexed.map((x) => x.text),
        answerIndex: indexed.findIndex((x) => x.isCorrect),
      };
    }

    if (picked.type === "matching") {
      const rightShuffled = picked.pairs.map((p) => p.right);
      for (let i = rightShuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rightShuffled[i], rightShuffled[j]] = [rightShuffled[j], rightShuffled[i]];
      }
      return {
        ...picked,
        rightOptions: rightShuffled,
      };
    }

    return { ...picked };
  }
}
