// CES Command — Main Game State Machine & Responsive 16-bit Pixel UI Controller
import { TROOPS, STAR_META, computeUnitStats, getTroopsByStar } from "./data/troops.js";
import { ENEMIES, ROUNDS, getRoundEnemyCP } from "./data/enemies.js";
import { QuizBank, QUESTION_TYPE_LABELS, getSpellingMeta, gradeAnswer } from "./engine/quiz.js";
import { ArmyManager } from "./engine/army.js";
import { BattleController, ARENA_W, ARENA_H } from "./engine/battle.js";
import { audio } from "./engine/audio.js";
import {
  calculateFinalScore,
  fetchLeaderboard,
  formatDuration,
  submitLeaderboardScore,
} from "./ui/leaderboard.js";

const MAX_ROUNDS = 10;
const QUESTIONS_PER_ROUND = 5;
const START_HEARTS = 3;
const PAIR_COLORS = ["#38bdf8", "#fbbf24", "#4ade80", "#c084fc", "#fb923c"];

const stageEl = document.getElementById("stage");
const topHudEl = document.getElementById("top-hud");
const hudNameEl = document.getElementById("hud-name");
const hudHeartsEl = document.getElementById("hud-hearts");
const hudRoundEl = document.getElementById("hud-round");
const hudCpEl = document.getElementById("hud-cp");
const hudScoreStatsEl = document.getElementById("hud-score-stats");
const hudTimerEl = document.getElementById("hud-timer");
const btnMuteEl = document.getElementById("btn-mute");
const btnCodexHudEl = document.getElementById("btn-codex-hud");
const codexDialog = document.getElementById("codex-dialog");
const codexTabsEl = document.getElementById("codex-tabs");
const codexGridEl = document.getElementById("codex-grid");
const btnCloseCodex = document.getElementById("btn-close-codex");
const toastLayer = document.getElementById("toast-layer");

const state = {
  screen: "title", // title | difficulty | quiz | draft | prep | battle | results
  nickname: localStorage.getItem("ces_command_name_v1") || "",
  mode: "ranked", // ranked | u8 | u9
  round: 1,
  hearts: START_HEARTS,
  roundsWon: 0,
  questionIndex: 0, // 0..4 within round
  roundQuestionResults: [], // array of 'ok' | 'bad' for current round
  selectedStar: 1,
  currentQuestion: null,
  questionDeadline: 0,
  questionTimerId: null,
  quizLocked: false,
  matchSelectedLeft: null,
  matchPairs: {}, // left -> right
  draftOptions: [],
  prepSelectedActive: null,
  prepSelectedBench: null,
  quizBank: null,
  army: new ArmyManager(),
  battleCtrl: null,
  battleSpeed: 1,
  startTimeMs: 0,
  elapsedSec: 0,
  clockTimerId: null,
  correctCount: 0,
  wrongCount: 0,
  wrongLog: [],
  leaderboard: { mode: "local", entries: [] },
  lastRank: null,
  codexStar: 1,
};

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(html, durationMs = 3600) {
  const el = document.createElement("div");
  el.className = "toast-banner";
  el.innerHTML = html;
  toastLayer.appendChild(el);
  setTimeout(() => {
    el.style.transition = "opacity 0.25s";
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 260);
  }, durationMs);
}

function updateMuteUi() {
  btnMuteEl.textContent = audio.muted ? "SFX OFF" : "SFX ON";
}

function updateHud() {
  if (state.screen === "title") {
    topHudEl.classList.add("hidden");
    return;
  }
  topHudEl.classList.remove("hidden");
  hudNameEl.textContent = state.nickname || "General";
  hudHeartsEl.innerHTML =
    "❤️".repeat(Math.max(0, state.hearts)) + "🖤".repeat(Math.max(0, START_HEARTS - state.hearts));
  hudRoundEl.textContent = `R${state.round}/${MAX_ROUNDS}`;
  hudCpEl.textContent = `CP ${state.army.getTotalArmyPower()}`;
  hudScoreStatsEl.textContent = `${state.correctCount}✓ / ${state.wrongCount}✗`;
  hudTimerEl.textContent = formatDuration(state.elapsedSec);
}

function startCampaignClock() {
  stopCampaignClock();
  state.startTimeMs = Date.now();
  state.elapsedSec = 0;
  state.clockTimerId = setInterval(() => {
    state.elapsedSec = Math.floor((Date.now() - state.startTimeMs) / 1000);
    hudTimerEl.textContent = formatDuration(state.elapsedSec);
  }, 500);
}

function stopCampaignClock() {
  if (state.clockTimerId) {
    clearInterval(state.clockTimerId);
    state.clockTimerId = null;
  }
}

function clearQuestionTimer() {
  if (state.questionTimerId) {
    clearInterval(state.questionTimerId);
    state.questionTimerId = null;
  }
}

function destroyBattle() {
  if (state.battleCtrl) {
    state.battleCtrl.destroy();
    state.battleCtrl = null;
  }
}

// ==================== CODEX MODAL ====================
function openCodex(initialStar = 1) {
  audio.play("click");
  state.codexStar = initialStar;
  renderCodex();
  if (typeof codexDialog.showModal === "function") {
    codexDialog.showModal();
  } else {
    codexDialog.setAttribute("open", "");
  }
}

function renderCodex() {
  codexTabsEl.innerHTML = [1, 2, 3, 4, 5]
    .map(
      (s) => `
      <button type="button" class="px-btn px-btn-sm ${state.codexStar === s ? "px-btn-gold" : "px-btn-ghost"}" data-cstar="${s}">
        ${"★".repeat(s)} (${s}★)
      </button>
    `
    )
    .join("");

  codexTabsEl.querySelectorAll("[data-cstar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.play("click");
      state.codexStar = Number(btn.dataset.cstar);
      renderCodex();
    });
  });

  const list = getTroopsByStar(state.codexStar);
  const meta = STAR_META[state.codexStar];
  codexGridEl.innerHTML = list
    .map(
      (t) => `
      <article class="troop-card" style="--star-color:${meta.color}">
        <div class="troop-card-head">
          <h3 class="troop-card-title">${esc(t.name)}</h3>
          <span class="tag tag-gold">${t.cp} CP</span>
        </div>
        <div class="troop-sprite-box"><img src="${t.sprite}" alt="${esc(t.name)}" /></div>
        <div class="stat-pills">
          <div class="stat-pill"><span>HP</span><strong>${t.hp}</strong></div>
          <div class="stat-pill"><span>ATK</span><strong>${t.atk}${t.dmgType === "magic" ? "✦" : ""}</strong></div>
          <div class="stat-pill"><span>DEF</span><strong>${t.def}</strong></div>
          <div class="stat-pill"><span>RNG</span><strong>${t.range}</strong></div>
        </div>
        <div class="ability-box">
          <strong>${esc(t.abilityName)} (${esc(t.role)})</strong>
          ${esc(t.abilityDesc)}
        </div>
      </article>
    `
    )
    .join("");
}

// ==================== 1. TITLE SCREEN ====================
async function renderTitleScreen() {
  destroyBattle();
  clearQuestionTimer();
  stopCampaignClock();
  state.screen = "title";
  updateHud();

  const paradeSprites = [
    "assets/sprites/sword_shield.png",
    "assets/sprites/light_cavalry.png",
    "assets/sprites/fire_mage.png",
    "assets/sprites/royal_paladin.png",
    "assets/sprites/red_dragon.png",
    "assets/sprites/archangel.png",
  ];

  stageEl.innerHTML = `
    <section class="hero-banner">
      <div class="hero-inner">
        <div class="hero-kicker">S2 CITIZENSHIP, ECONOMICS &amp; SOCIETY • UNITS 8 &amp; 9 • v1.1</div>
        <h1 class="hero-title">CES COMMAND:<br />PIXEL LEGION</h1>
        <p class="hero-sub">
          Answer timed CES questions across 1★–5★ difficulty to recruit 25 medieval fantasy troops, manage persistent battlefield HP, fuse full-HP elites, and conquer 10 auto-chess rounds!
        </p>
        <div class="hero-parade">
          ${paradeSprites.map((src) => `<img src="${src}" alt="Pixel unit" />`).join("")}
        </div>
      </div>
    </section>

    <div class="title-grid">
      <section class="pixel-panel">
        <label class="field-label" for="input-nickname">GENERAL'S NICKNAME</label>
        <input id="input-nickname" class="pixel-input" type="text" maxlength="24" placeholder="Enter your name (e.g. 2A Alex)" value="${esc(state.nickname)}" autocomplete="off" />

        <div style="margin-top:14px">
          <span class="field-label">CAMPAIGN MODE (UNIT 8 &amp; UNIT 9)</span>
          <div class="mode-group">
            <button type="button" class="mode-btn ${state.mode === "ranked" ? "selected" : ""}" data-mode="ranked">
              <strong>★ RANKED (U8+U9)</strong>
              <span>200 Qs • Counts for Top 10 Leaderboard</span>
            </button>
            <button type="button" class="mode-btn ${state.mode === "u8" ? "selected" : ""}" data-mode="u8">
              <strong>PRACTICE: UNIT 8</strong>
              <span>100 Qs • HK Economic Performance</span>
            </button>
            <button type="button" class="mode-btn ${state.mode === "u9" ? "selected" : ""}" data-mode="u9">
              <strong>PRACTICE: UNIT 9</strong>
              <span>100 Qs • Economic Globalisation</span>
            </button>
          </div>
        </div>

        <div class="rules-mini">
          <strong class="pixel-font" style="font-size:9px;color:var(--gold)">HOW TO COMMAND (v1.1 SURVIVAL RULES):</strong>
          <ul>
            <li><strong>10 Rounds × 5 Questions</strong> — Pick 1★ (24s) to 5★ (54s) before every question.</li>
            <li>Correct answer → <strong>Pick 1 of 3 random troops</strong> from that star tier. Wrong/Timeout → No troop.</li>
            <li><strong>No between-round healing!</strong> Survivors keep remaining HP and fallen troops are <strong>lost permanently</strong>. Use healers in combat or <strong>merge 3 identical units</strong> to restore 100% HP!</li>
            <li>Start with <strong>3 Hearts ❤️❤️❤️</strong>. Lose a battle = -1 Heart. 0 Hearts = Game Over.</li>
          </ul>
        </div>

        <div class="title-actions">
          <button id="btn-start-game" class="px-btn px-btn-gold px-btn-lg" type="button" style="flex:1">⚔ MARCH TO BATTLE!</button>
          <button id="btn-open-codex" class="px-btn px-btn-ghost" type="button">25 TROOPS CODEX</button>
          <button id="btn-title-mute" class="px-btn px-btn-ghost" type="button">${audio.muted ? "SFX OFF" : "SFX ON"}</button>
        </div>
      </section>

      <section class="pixel-panel">
        <div class="lb-header">
          <h2 class="pixel-font" style="font-size:12px;margin:0;color:var(--gold)">🏆 TOP 10 GENERALS</h2>
          <span id="lb-mode-badge" class="lb-badge">LOADING...</span>
        </div>
        <div id="title-lb-body">
          <p style="color:var(--text-muted);font-size:13px">Fetching Hall of Generals...</p>
        </div>
      </section>
    </div>
  `;

  const nickInput = document.getElementById("input-nickname");
  stageEl.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.play("click");
      state.mode = btn.dataset.mode;
      stageEl.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("selected", b.dataset.mode === state.mode));
    });
  });

  document.getElementById("btn-open-codex").addEventListener("click", () => openCodex(1));
  document.getElementById("btn-title-mute").addEventListener("click", (e) => {
    const m = audio.toggleMute();
    e.currentTarget.textContent = m ? "SFX OFF" : "SFX ON";
    updateMuteUi();
  });

  const startFn = () => {
    const clean = nickInput.value.trim().slice(0, 24);
    if (!clean) {
      nickInput.focus();
      showToast("⚠ Please enter your General nickname first!", 2200);
      return;
    }
    state.nickname = clean;
    localStorage.setItem("ces_command_name_v1", clean);
    audio.play("victory");
    startNewCampaign();
  };

  document.getElementById("btn-start-game").addEventListener("click", startFn);
  nickInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") startFn();
  });

  // Load leaderboard asynchronously
  const lb = await fetchLeaderboard();
  state.leaderboard = lb;
  if (state.screen === "title") {
    renderLeaderboardInto(
      document.getElementById("title-lb-body"),
      document.getElementById("lb-mode-badge"),
      lb
    );
  }
}

function renderLeaderboardInto(container, badgeEl, lb, highlightId = null) {
  if (!container) return;
  if (badgeEl) {
    badgeEl.textContent = lb.mode === "online" ? "ONLINE LIVE" : "LOCAL MODE";
    badgeEl.classList.toggle("local", lb.mode !== "online");
  }
  if (!lb.entries || lb.entries.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted);font-size:13px;padding:14px 0">No scores recorded yet. Be the first General to claim #1!</p>`;
    return;
  }
  container.innerHTML = `
    <table class="lb-table">
      <thead>
        <tr>
          <th>#</th>
          <th>GENERAL</th>
          <th>SCORE</th>
          <th>CP</th>
          <th>TIME</th>
        </tr>
      </thead>
      <tbody>
        ${lb.entries
          .slice(0, 10)
          .map((e, i) => {
            const rankCls = i === 0 ? "lb-rank-1" : i === 1 ? "lb-rank-2" : i === 2 ? "lb-rank-3" : "";
            const meCls = highlightId && e.id === highlightId ? "lb-me" : "";
            return `
              <tr class="${meCls}">
                <td class="${rankCls}">${i + 1}</td>
                <td>${esc(e.name)}</td>
                <td style="color:#4ade80;font-weight:800">${Number(e.score).toLocaleString()}</td>
                <td>${Number(e.armyPower || 0).toLocaleString()}</td>
                <td>${formatDuration(e.playTimeSec || 0)}</td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;
}

// ==================== CAMPAIGN START ====================
function startNewCampaign() {
  state.round = 1;
  state.hearts = START_HEARTS;
  state.roundsWon = 0;
  state.questionIndex = 0;
  state.roundQuestionResults = [];
  state.correctCount = 0;
  state.wrongCount = 0;
  state.wrongLog = [];
  state.lastRank = null;
  state.army = new ArmyManager();
  state.quizBank = new QuizBank(state.mode);
  startCampaignClock();
  renderDifficultySelect();
}

// ==================== 2. DIFFICULTY SELECT ====================
function renderDifficultySelect() {
  clearQuestionTimer();
  state.screen = "difficulty";
  const roundCfg = ROUNDS[state.round - 1];
  state.army.fillActiveFromBench(roundCfg.deployCap);
  updateHud();

  const enemyCp = getRoundEnemyCP(state.round);
  const uniqueEnemySprites = [...new Set(roundCfg.wave)].slice(0, 4).map((id) => ENEMIES[id].sprite);

  const pillsHtml = Array.from({ length: QUESTIONS_PER_ROUND }, (_, i) => {
    const res = state.roundQuestionResults[i];
    const cls = res === "ok" ? "done-ok" : res === "bad" ? "done-bad" : i === state.questionIndex ? "current" : "";
    return `<div class="q-pill ${cls}" title="Question ${i + 1}"></div>`;
  }).join("");

  stageEl.innerHTML = `
    <div class="round-banner">
      <div>
        <h2>ROUND ${state.round}/10: ${esc(roundCfg.name.toUpperCase())}${roundCfg.isBoss ? " ☠ BOSS" : ""}</h2>
        <p>${esc(roundCfg.biome)} • Deploy Cap: <strong>${roundCfg.deployCap} units</strong> • Your Active CP: <strong style="color:#4ade80">${state.army.getActiveCP()}</strong></p>
      </div>
      <div class="enemy-scout">
        <div class="enemy-scout-icons">
          ${uniqueEnemySprites.map((s) => `<img src="${s}" alt="Enemy" />`).join("")}
        </div>
        <div>
          <div class="pixel-font" style="font-size:8px;color:#fca5a5">ENEMY WAVE</div>
          <div class="pixel-font" style="font-size:11px;color:#ef4444;margin-top:4px">${enemyCp} CP</div>
        </div>
      </div>
    </div>

    <section class="pixel-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <h3 class="pixel-font" style="font-size:12px;margin:0;color:#ffffff">
          RECRUITMENT PHASE — QUESTION ${state.questionIndex + 1} OF ${QUESTIONS_PER_ROUND}
        </h3>
        <span style="font-size:13px;color:var(--text-muted)">Choose star difficulty for your next question</span>
      </div>

      <div class="q-progress-pills">${pillsHtml}</div>

      <div class="star-grid">
        ${[1, 2, 3, 4, 5]
          .map((star) => {
            const meta = STAR_META[star];
            const list = getTroopsByStar(star);
            const avgCp = Math.round(list.reduce((s, t) => s + t.cp, 0) / list.length);
            const preview = list.slice(0, 3);
            return `
              <button type="button" class="star-card" style="--star-color:${meta.color}" data-pick-star="${star}">
                <div class="star-stars">${"★".repeat(star)}</div>
                <div class="star-tier-name">${meta.label}</div>
                <div class="star-preview-sprites">
                  ${preview.map((t) => `<img src="${t.sprite}" alt="${esc(t.name)}" />`).join("")}
                </div>
                <div class="star-meta">
                  Avg <strong>${avgCp} CP</strong><br />
                  Timer: <strong>${meta.timerSec}s</strong>
                </div>
              </button>
            `;
          })
          .join("")}
      </div>
    </section>
  `;

  stageEl.querySelectorAll("[data-pick-star]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.play("click");
      state.selectedStar = Number(btn.dataset.pickStar);
      launchQuestion(state.selectedStar);
    });
  });
}

// ==================== 3. TIMED QUESTION SCREEN ====================
function launchQuestion(star) {
  state.screen = "quiz";
  state.quizLocked = false;
  state.matchSelectedLeft = null;
  state.matchPairs = {};
  state.currentQuestion = state.quizBank.drawQuestion(star);
  const timerSec = STAR_META[star].timerSec;
  state.questionDeadline = Date.now() + timerSec * 1000;
  updateHud();
  renderQuestionScreen(timerSec);

  let lastWholeSec = timerSec;
  clearQuestionTimer();
  state.questionTimerId = setInterval(() => {
    if (state.quizLocked) {
      clearQuestionTimer();
      return;
    }
    const msLeft = Math.max(0, state.questionDeadline - Date.now());
    const secLeft = msLeft / 1000;
    const whole = Math.ceil(secLeft);
    const pct = (msLeft / (timerSec * 1000)) * 100;

    const fillEl = document.getElementById("q-timer-fill");
    const numEl = document.getElementById("q-timer-num");
    if (fillEl) {
      fillEl.style.width = `${pct}%`;
      fillEl.classList.toggle("warn", secLeft <= 10 && secLeft > 5);
      fillEl.classList.toggle("danger", secLeft <= 5);
    }
    if (numEl) numEl.textContent = `${whole}s`;

    if (whole !== lastWholeSec && whole <= 5 && whole > 0) {
      audio.play("tick");
    }
    lastWholeSec = whole;

    if (msLeft <= 0) {
      clearQuestionTimer();
      submitQuizAnswer(null, true);
    }
  }, 100);
}

function renderQuestionScreen(timerSec) {
  const q = state.currentQuestion;
  const starMeta = STAR_META[q.stars];

  let bodyHtml = "";

  if (q.type === "mcq") {
    const letters = ["A", "B", "C", "D"];
    bodyHtml = `
      <div class="mcq-grid" id="mcq-grid">
        ${q.options
          .map(
            (opt, idx) => `
            <button type="button" class="mcq-opt" data-mcq="${idx}">
              <span class="mcq-letter">${letters[idx]}</span>
              <span>${esc(opt)}</span>
            </button>
          `
          )
          .join("")}
      </div>
    `;
  } else if (q.type === "spelling") {
    const meta = getSpellingMeta(q.answer);
    bodyHtml = `
      <div class="spelling-clue-box">
        <div class="spelling-pattern">${esc(meta.pattern)}</div>
        <div class="spelling-note">Hint: ${esc(meta.note)} • Case-insensitive</div>
      </div>
      <div class="text-answer-row">
        <input id="quiz-text-input" class="pixel-input" type="text" placeholder="Type the exact English word..." autocomplete="off" spellcheck="false" />
        <button id="btn-submit-text" class="px-btn px-btn-gold" type="button">SUBMIT</button>
      </div>
    `;
  } else if (q.type === "fill_blank") {
    bodyHtml = `
      <div style="font-size:13px;color:var(--text-muted);margin-bottom:10px">
        Type the missing word or phrase (case-insensitive; common variants accepted).
      </div>
      <div class="text-answer-row">
        <input id="quiz-text-input" class="pixel-input" type="text" placeholder="Type your answer for the blank..." autocomplete="off" spellcheck="false" />
        <button id="btn-submit-text" class="px-btn px-btn-gold" type="button">SUBMIT</button>
      </div>
    `;
  } else if (q.type === "matching") {
    bodyHtml = `
      <div style="font-size:13px;color:var(--text-muted);margin-bottom:10px">
        Tap one item on the <strong>LEFT</strong>, then tap its matching partner on the <strong>RIGHT</strong>. Match all ${q.pairs.length} pairs, then press Submit.
      </div>
      <div class="match-layout" id="match-layout">
        <div class="match-col">
          <div class="match-col-title">COLUMN A (TERM / ITEM)</div>
          ${q.pairs
            .map(
              (p, i) => `
              <button type="button" class="match-item" data-mleft="${i}">
                <span>${esc(p.left)}</span>
                <span class="pair-badge hidden" data-lbadge="${i}"></span>
              </button>
            `
            )
            .join("")}
        </div>
        <div class="match-col">
          <div class="match-col-title">COLUMN B (DESCRIPTION / MATCH)</div>
          ${q.rightOptions
            .map(
              (r, i) => `
              <button type="button" class="match-item" data-mright="${i}">
                <span>${esc(r)}</span>
                <span class="pair-badge hidden" data-rbadge="${i}"></span>
              </button>
            `
            )
            .join("")}
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button id="btn-submit-match" class="px-btn px-btn-gold" type="button" disabled>SUBMIT MATCHES (0/${q.pairs.length})</button>
        <button id="btn-reset-match" class="px-btn px-btn-ghost px-btn-sm" type="button">CLEAR PAIRS</button>
      </div>
    `;
  }

  stageEl.innerHTML = `
    <section class="pixel-panel">
      <div class="quiz-topbar">
        <div class="quiz-badges">
          <span class="tag tag-gold" style="color:${starMeta.color}">${"★".repeat(q.stars)} ${q.stars}-STAR</span>
          <span class="tag tag-cyan">${QUESTION_TYPE_LABELS[q.type]}</span>
          <span class="tag">UNIT ${q.unit} • ${esc(q.topic)}</span>
        </div>
        <span class="pixel-font" style="font-size:10px;color:var(--text-muted)">Q${state.questionIndex + 1}/${QUESTIONS_PER_ROUND}</span>
      </div>

      <div class="timer-wrap">
        <div class="timer-track"><div id="q-timer-fill" class="timer-fill"></div></div>
        <div id="q-timer-num" class="timer-num">${timerSec}s</div>
      </div>

      <p class="quiz-prompt">${esc(q.prompt).replace(/______/g, '<span style="color:var(--gold);border-bottom:3px solid var(--gold);padding:0 6px">______</span>')}</p>

      <div id="quiz-interaction">${bodyHtml}</div>
      <div id="quiz-feedback"></div>
    </section>
  `;

  // Wire handlers
  if (q.type === "mcq") {
    stageEl.querySelectorAll("[data-mcq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quizLocked) return;
        submitQuizAnswer(Number(btn.dataset.mcq), false);
      });
    });
  } else if (q.type === "spelling" || q.type === "fill_blank") {
    const input = document.getElementById("quiz-text-input");
    const submitBtn = document.getElementById("btn-submit-text");
    const doSubmit = () => {
      if (state.quizLocked) return;
      if (!input.value.trim()) {
        input.focus();
        return;
      }
      submitQuizAnswer(input.value, false);
    };
    submitBtn.addEventListener("click", doSubmit);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") doSubmit();
    });
    setTimeout(() => input.focus(), 40);
  } else if (q.type === "matching") {
    wireMatchingUI(q);
  }
}

function wireMatchingUI(q) {
  const submitBtn = document.getElementById("btn-submit-match");
  const resetBtn = document.getElementById("btn-reset-match");

  const refreshMatchUI = () => {
    const leftKeys = q.pairs.map((p) => p.left);
    const rightVals = q.rightOptions;
    const assignedLeftOrder = Object.keys(state.matchPairs);

    stageEl.querySelectorAll("[data-mleft]").forEach((btn) => {
      const idx = Number(btn.dataset.mleft);
      const leftText = leftKeys[idx];
      const pairedRight = state.matchPairs[leftText];
      const badge = btn.querySelector("[data-lbadge]");
      const pairNum = pairedRight ? assignedLeftOrder.indexOf(leftText) + 1 : 0;
      btn.classList.toggle("selected", state.matchSelectedLeft === idx);
      btn.classList.toggle("paired", !!pairedRight);
      if (pairedRight) {
        const col = PAIR_COLORS[(pairNum - 1) % PAIR_COLORS.length];
        btn.style.setProperty("--pair-color", col);
        badge.textContent = `#${pairNum}`;
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
    });

    stageEl.querySelectorAll("[data-mright]").forEach((btn) => {
      const rIdx = Number(btn.dataset.mright);
      const rightText = rightVals[rIdx];
      const ownerLeft = Object.keys(state.matchPairs).find((k) => state.matchPairs[k] === rightText);
      const badge = btn.querySelector("[data-rbadge]");
      const pairNum = ownerLeft ? assignedLeftOrder.indexOf(ownerLeft) + 1 : 0;
      btn.classList.toggle("paired", !!ownerLeft);
      if (ownerLeft) {
        const col = PAIR_COLORS[(pairNum - 1) % PAIR_COLORS.length];
        btn.style.setProperty("--pair-color", col);
        badge.textContent = `#${pairNum}`;
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
    });

    const count = Object.keys(state.matchPairs).length;
    submitBtn.disabled = count < q.pairs.length || state.quizLocked;
    submitBtn.textContent = `SUBMIT MATCHES (${count}/${q.pairs.length})`;
  };

  stageEl.querySelectorAll("[data-mleft]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.quizLocked) return;
      audio.play("click");
      const idx = Number(btn.dataset.mleft);
      const leftText = q.pairs[idx].left;
      if (state.matchSelectedLeft === idx) {
        delete state.matchPairs[leftText];
        state.matchSelectedLeft = null;
      } else {
        state.matchSelectedLeft = idx;
      }
      refreshMatchUI();
    });
  });

  stageEl.querySelectorAll("[data-mright]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.quizLocked) return;
      audio.play("click");
      const rIdx = Number(btn.dataset.mright);
      const rightText = q.rightOptions[rIdx];
      if (state.matchSelectedLeft === null) {
        // Unpair if already paired
        const owner = Object.keys(state.matchPairs).find((k) => state.matchPairs[k] === rightText);
        if (owner) {
          delete state.matchPairs[owner];
          refreshMatchUI();
        }
        return;
      }
      const leftText = q.pairs[state.matchSelectedLeft].left;
      // Remove any existing owner of this rightText
      for (const k of Object.keys(state.matchPairs)) {
        if (state.matchPairs[k] === rightText) delete state.matchPairs[k];
      }
      state.matchPairs[leftText] = rightText;
      state.matchSelectedLeft = null;
      // Auto-select next unpaired left for super fast classroom tapping!
      const nextUnpaired = q.pairs.findIndex((p) => !state.matchPairs[p.left]);
      if (nextUnpaired !== -1) state.matchSelectedLeft = nextUnpaired;
      refreshMatchUI();
    });
  });

  resetBtn.addEventListener("click", () => {
    if (state.quizLocked) return;
    audio.play("click");
    state.matchPairs = {};
    state.matchSelectedLeft = 0;
    refreshMatchUI();
  });

  submitBtn.addEventListener("click", () => {
    if (state.quizLocked) return;
    submitQuizAnswer({ ...state.matchPairs }, false);
  });

  // Pre-select first left item for effortless UX
  state.matchSelectedLeft = 0;
  refreshMatchUI();
}

function submitQuizAnswer(userInput, timedOut) {
  if (state.quizLocked) return;
  state.quizLocked = true;
  clearQuestionTimer();

  const q = state.currentQuestion;
  const result = gradeAnswer(q, timedOut ? null : userInput);

  // Lock inputs & highlight MCQ
  stageEl.querySelectorAll("#quiz-interaction button, #quiz-interaction input").forEach((el) => {
    el.disabled = true;
  });

  if (q.type === "mcq") {
    stageEl.querySelectorAll("[data-mcq]").forEach((btn) => {
      const idx = Number(btn.dataset.mcq);
      if (idx === q.answerIndex) btn.classList.add("is-correct");
      else if (!timedOut && idx === Number(userInput)) btn.classList.add("is-wrong");
    });
  }

  if (result.correct) {
    state.correctCount++;
    state.roundQuestionResults.push("ok");
    audio.play("correct");
  } else {
    state.wrongCount++;
    state.roundQuestionResults.push("bad");
    audio.play("wrong");
    state.wrongLog.push({
      round: state.round,
      stars: q.stars,
      unit: q.unit,
      topic: q.topic,
      type: q.type,
      prompt: q.prompt,
      userAnswer: timedOut ? "Time expired" : result.userDisplay,
      correctAnswer: result.correctDisplay,
      explanation: q.explanation,
    });
  }

  updateHud();

  const fbEl = document.getElementById("quiz-feedback");
  fbEl.innerHTML = `
    <div class="feedback-box ${result.correct ? "ok" : "bad"}">
      <h4 class="feedback-title">
        ${result.correct ? "✓ CORRECT! RECRUITMENT UNLOCKED!" : timedOut ? "⏰ TIME'S UP! NO TROOP RECRUITED." : "✗ INCORRECT! NO TROOP RECRUITED."}
      </h4>
      ${
        !result.correct
          ? `<div style="margin-bottom:8px;font-size:14px"><strong>Correct Answer:</strong> <span style="color:#4ade80;font-weight:700">${esc(result.correctDisplay)}</span></div>`
          : ""
      }
      <p class="feedback-explain">${esc(q.explanation)}</p>
      <button id="btn-after-quiz" class="px-btn ${result.correct ? "px-btn-gold" : "px-btn-ghost"}" type="button">
        ${result.correct ? `CHOOSE 1 OF 3 (${q.stars}★ TROOPS) →` : "CONTINUE →"}
      </button>
    </div>
  `;

  document.getElementById("btn-after-quiz").addEventListener("click", () => {
    audio.play("click");
    if (result.correct) {
      state.draftOptions = state.army.drawThreeTroops(q.stars);
      renderDraftScreen(q.stars);
    } else {
      advanceAfterQuestion();
    }
  });
}

// ==================== 4. DRAFT 1 OF 3 TROOPS ====================
function renderDraftScreen(stars) {
  state.screen = "draft";
  updateHud();
  const meta = STAR_META[stars];

  stageEl.innerHTML = `
    <section class="pixel-panel">
      <div style="text-align:center;margin-bottom:14px">
        <span class="tag tag-gold" style="color:${meta.color}">${"★".repeat(stars)} RECRUITMENT DRAFT</span>
        <h2 class="pixel-font" style="font-size:15px;margin:10px 0 6px;color:#ffffff">CHOOSE 1 TROOP TO JOIN YOUR ARMY</h2>
        <p style="margin:0;font-size:13px;color:var(--text-muted)">Collect 3 identical troops to auto-merge into a FULL-HP ★★ Elite unit!</p>
      </div>

      <div class="draft-grid">
        ${state.draftOptions
          .map((t) => {
            const ownedCount = state.army.getCountOf(t.id, 1);
            const mergeText =
              ownedCount === 2
                ? "⚡ 2/3 OWNED — PICK TO MERGE INTO FULL-HP ★★ ELITE!"
                : ownedCount === 1
                ? "★ 1/3 OWNED (2 more to merge)"
                : "";
            return `
              <article class="troop-card" style="--star-color:${meta.color}">
                <div class="troop-card-head">
                  <h3 class="troop-card-title">${esc(t.name)}</h3>
                  <span class="tag tag-gold">${t.cp} CP</span>
                </div>
                <div class="troop-sprite-box"><img src="${t.sprite}" alt="${esc(t.name)}" /></div>
                ${mergeText ? `<div class="merge-hint">${mergeText}</div>` : ""}
                <div class="stat-pills">
                  <div class="stat-pill"><span>HP</span><strong>${t.hp}</strong></div>
                  <div class="stat-pill"><span>ATK</span><strong>${t.atk}${t.dmgType === "magic" ? "✦" : ""}</strong></div>
                  <div class="stat-pill"><span>DEF</span><strong>${t.def}</strong></div>
                  <div class="stat-pill"><span>RNG</span><strong>${t.range}</strong></div>
                </div>
                <div class="ability-box">
                  <strong>${esc(t.abilityName)} (${esc(t.role)})</strong>
                  ${esc(t.abilityDesc)}
                </div>
                <button type="button" class="px-btn px-btn-green" data-recruit="${t.id}">RECRUIT UNIT</button>
              </article>
            `;
          })
          .join("")}
      </div>
    </section>
  `;

  stageEl.querySelectorAll("[data-recruit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const troopId = btn.dataset.recruit;
      const roundCfg = ROUNDS[state.round - 1];
      const { merges } = state.army.recruitTroop(troopId, roundCfg.deployCap);
      if (merges.length > 0) {
        audio.play("merge");
        for (const m of merges) {
          showToast(
            `<img src="${m.sprite}" alt="" /><span>⚡ AUTO-MERGE! ${esc(m.name)} upgraded to ${m.tierLabel} (FULL HP • ${m.cp} CP)!</span>`,
            4200
          );
        }
      } else {
        audio.play("recruit");
      }
      updateHud();
      advanceAfterQuestion();
    });
  });
}

function advanceAfterQuestion() {
  state.questionIndex++;
  if (state.questionIndex < QUESTIONS_PER_ROUND) {
    renderDifficultySelect();
  } else {
    renderPrepScreen();
  }
}

// ==================== 5. ARMY PREP & BENCH SWAP ====================
function renderPrepScreen() {
  state.screen = "prep";
  state.prepSelectedActive = null;
  state.prepSelectedBench = null;
  const roundCfg = ROUNDS[state.round - 1];
  state.army.fillActiveFromBench(roundCfg.deployCap);
  updateHud();

  const enemyCp = getRoundEnemyCP(state.round);
  const activeCp = state.army.getActiveCP();

  // Summarize enemy wave counts
  const enemyCounts = new Map();
  for (const id of roundCfg.wave) {
    enemyCounts.set(id, (enemyCounts.get(id) || 0) + 1);
  }

  const renderTile = (u, loc) => {
    const s = computeUnitStats(u.troopId, u.tier);
    const curHp = typeof u.currentHp === "number" ? u.currentHp : s.maxHp;
    const hpPct = Math.max(1, Math.min(100, Math.round((curHp / s.maxHp) * 100)));
    const hpCls = hpPct <= 35 ? "low" : hpPct <= 65 ? "mid" : "";
    const isSel =
      (loc === "active" && state.prepSelectedActive === u.instanceId) ||
      (loc === "bench" && state.prepSelectedBench === u.instanceId);
    return `
      <button type="button" class="unit-tile tier-${u.tier} ${hpPct < 50 ? "wounded" : ""} ${isSel ? "selected" : ""}" data-loc="${loc}" data-uid="${u.instanceId}" title="${esc(s.abilityName)}: ${esc(s.abilityDesc)}">
        <span class="unit-star-tag">${s.stars}★</span>
        ${u.tier >= 2 ? `<span class="unit-tier-tag">${s.tierLabel}</span>` : ""}
        <img src="${s.sprite}" alt="${esc(s.name)}" />
        <div class="unit-tile-name">${esc(s.name)}</div>
        <div class="unit-tile-cp">${s.cp} CP</div>
        <div class="unit-hp-wrap">
          <div class="unit-hp-track"><div class="unit-hp-fill ${hpCls}" style="width:${hpPct}%"></div></div>
          <div class="unit-hp-text">${curHp}/${s.maxHp} HP</div>
        </div>
      </button>
    `;
  };

  stageEl.innerHTML = `
    <section class="pixel-panel">
      <div class="prep-header">
        <div>
          <h2 class="pixel-font" style="font-size:14px;margin:0 0 6px;color:var(--gold)">
            ROUND ${state.round} BATTLE PREPARATION — ${esc(roundCfg.name.toUpperCase())}
          </h2>
          <p style="margin:0;font-size:13px;color:var(--text-muted)">
            v1.1 Survival: Troops do NOT heal between rounds &amp; fallen units are lost permanently! Tap to swap Active vs Bench.
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${state.army.bench.length > 0 ? `<button id="btn-auto-best" class="px-btn px-btn-ghost px-btn-sm" type="button">★ AUTO-BEST SQUAD</button>` : ""}
          <button id="btn-launch-battle" class="px-btn px-btn-gold px-btn-lg" type="button">⚔ START BATTLE!</button>
        </div>
      </div>

      <div class="roster-section-title">
        <span>ENEMY WAVE (${roundCfg.wave.length} UNITS)</span>
        <span style="color:#f87171">ENEMY CP: ${enemyCp}</span>
      </div>
      <div class="enemy-wave-row">
        ${[...enemyCounts.entries()]
          .map(([id, cnt]) => {
            const e = ENEMIES[id];
            return `
              <div class="enemy-mini ${e.isBoss ? "is-boss" : ""}">
                <img src="${e.sprite}" alt="${esc(e.name)}" />
                <span>${cnt > 1 ? `${cnt}× ` : ""}${esc(e.name)}</span>
              </div>
            `;
          })
          .join("")}
      </div>

      <div class="roster-section-title">
        <span>DEPLOYED ARMY (${state.army.active.length} / ${roundCfg.deployCap} SLOTS)</span>
        <span style="color:#4ade80">DEPLOYED CP: ${activeCp}</span>
      </div>
      ${
        state.army.active.length === 0
          ? `<div style="padding:18px;background:#2b1116;border:2px solid var(--red);border-radius:4px;font-size:14px;color:#fca5a5">
               No troops recruited yet! You will face the enemy empty-handed this round — answer questions next round to rally your army!
             </div>`
          : `<div class="unit-grid" id="active-grid">${state.army.active.map((u) => renderTile(u, "active")).join("")}</div>`
      }

      <div class="roster-section-title">
        <span>BENCH RESERVES (${state.army.bench.length} UNITS)</span>
        <span style="color:var(--text-muted)">Tap to swap with a deployed troop</span>
      </div>
      ${
        state.army.bench.length === 0
          ? `<p style="font-size:13px;color:var(--text-muted);margin:4px 0 0">Bench is empty — all recruited troops are currently deployed.</p>`
          : `<div class="unit-grid" id="bench-grid">${state.army.bench.map((u) => renderTile(u, "bench")).join("")}</div>`
      }
    </section>
  `;

  stageEl.querySelectorAll("[data-uid]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.play("click");
      const loc = btn.dataset.loc;
      const uid = btn.dataset.uid;
      if (loc === "active") {
        if (state.prepSelectedBench) {
          state.army.swapUnits(uid, state.prepSelectedBench);
          renderPrepScreen();
        } else {
          state.prepSelectedActive = state.prepSelectedActive === uid ? null : uid;
          renderPrepScreen();
        }
      } else {
        if (state.army.active.length < roundCfg.deployCap) {
          state.army.moveToActive(uid, roundCfg.deployCap);
          renderPrepScreen();
        } else if (state.prepSelectedActive) {
          state.army.swapUnits(state.prepSelectedActive, uid);
          renderPrepScreen();
        } else {
          state.prepSelectedBench = state.prepSelectedBench === uid ? null : uid;
          renderPrepScreen();
        }
      }
    });
  });

  const autoBtn = document.getElementById("btn-auto-best");
  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      audio.play("recruit");
      state.army.autoDeployStrongest(roundCfg.deployCap);
      renderPrepScreen();
    });
  }

  document.getElementById("btn-launch-battle").addEventListener("click", () => {
    audio.play("click");
    renderBattleScreen();
  });
}

// ==================== 6. AUTO-CHESS BATTLE SCREEN ====================
function renderBattleScreen() {
  destroyBattle();
  state.screen = "battle";
  const roundCfg = ROUNDS[state.round - 1];
  updateHud();

  stageEl.innerHTML = `
    <section class="pixel-panel">
      <div class="battle-hud">
        <div class="side-bar">
          <div class="side-bar-label">
            <span style="color:#4ade80">${esc(state.nickname.toUpperCase())}'S ARMY</span>
            <span id="bhud-p-count">${state.army.active.length}/${state.army.active.length}</span>
          </div>
          <div class="hp-track"><div id="bhud-p-hp" class="hp-fill-player" style="width:100%"></div></div>
        </div>
        <div class="vs-badge">R${state.round} VS</div>
        <div class="side-bar">
          <div class="side-bar-label">
            <span style="color:#f87171">${esc(roundCfg.name.toUpperCase())}</span>
            <span id="bhud-e-count">${roundCfg.wave.length}/${roundCfg.wave.length}</span>
          </div>
          <div class="hp-track"><div id="bhud-e-hp" class="hp-fill-enemy" style="width:100%"></div></div>
        </div>
      </div>

      <div class="arena-frame">
        <canvas id="battle-canvas" width="${ARENA_W}" height="${ARENA_H}"></canvas>
        <div id="battle-overlay" class="battle-result-overlay hidden"></div>
      </div>

      <div class="battle-controls">
        <div style="font-size:13px;color:var(--text-muted)">
          Biome: <strong style="color:#ffffff">${esc(roundCfg.biome)}</strong>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button id="btn-speed-1x" class="px-btn px-btn-sm ${state.battleSpeed === 1 ? "px-btn-gold" : "px-btn-ghost"}" type="button">1X SPEED</button>
          <button id="btn-speed-2x" class="px-btn px-btn-sm ${state.battleSpeed === 2 ? "px-btn-gold" : "px-btn-ghost"}" type="button">2X SPEED</button>
          <button id="btn-skip-battle" class="px-btn px-btn-sm px-btn-danger" type="button">SKIP BATTLE &gt;&gt;</button>
        </div>
      </div>
    </section>
  `;

  const canvas = document.getElementById("battle-canvas");
  const pCountEl = document.getElementById("bhud-p-count");
  const eCountEl = document.getElementById("bhud-e-count");
  const pHpEl = document.getElementById("bhud-p-hp");
  const eHpEl = document.getElementById("bhud-e-hp");
  const overlayEl = document.getElementById("battle-overlay");

  state.battleCtrl = new BattleController(canvas, state.army.active, state.round, {
    onSfx: (name) => audio.play(name),
    onHudUpdate: (h) => {
      if (pCountEl) pCountEl.textContent = `${h.playerAlive}/${h.playerTotal}`;
      if (eCountEl) eCountEl.textContent = `${h.enemyAlive}/${h.enemyTotal}`;
      if (pHpEl) pHpEl.style.width = `${h.playerHpPct}%`;
      if (eHpEl) eHpEl.style.width = `${h.enemyHpPct}%`;
    },
    onComplete: (res) => {
      const battleLoss = state.army.applyBattleResults(res.playerStates || []);
      if (res.won) {
        state.roundsWon++;
      } else {
        state.hearts = Math.max(0, state.hearts - 1);
      }
      updateHud();

      const isCampaignOver = state.hearts <= 0 || state.round >= MAX_ROUNDS;
      const heartsIcons = "❤️".repeat(state.hearts) + "🖤".repeat(START_HEARTS - state.hearts);

      let casualtyHtml = "";
      if (battleLoss.fallen.length > 0) {
        const fallenNames = battleLoss.fallen.map((f) => `${f.name}${f.tierLabel ? " " + f.tierLabel : ""}`).join(", ");
        casualtyHtml = `
          <div class="casualty-box">
            <strong>☠ ${battleLoss.fallen.length} Troop${battleLoss.fallen.length > 1 ? "s" : ""} Lost Permanently:</strong><br />
            ${esc(fallenNames)}
          </div>
        `;
      } else if (res.playerTotal > 0) {
        casualtyHtml = `
          <div class="survivor-box">
            <strong>✨ Zero Casualties!</strong> Survivors carry their remaining HP into the next round.
          </div>
        `;
      }

      overlayEl.classList.remove("hidden");
      overlayEl.innerHTML = `
        <div class="battle-result-card ${res.won ? "victory" : "defeat"}">
          <h3>${res.won ? "🏆 VICTORY!" : "💀 DEFEAT!"}</h3>
          <p style="margin:0 0 10px;font-size:14px;color:#e2e8f0">
            ${
              res.won
                ? `Enemy wave crushed! (${res.playerRemaining}/${res.playerTotal} troops standing)`
                : `Your army fell! General loses 1 Heart (${heartsIcons}).`
            }
          </p>
          ${casualtyHtml}
          ${
            res.mvp && res.mvp.dmgDealt > 0
              ? `<div style="font-size:12.5px;color:var(--gold);margin-bottom:14px">
                   ★ Battle MVP: <strong>${esc(res.mvp.name)} ${res.mvp.tierLabel}</strong> (${res.mvp.dmgDealt.toLocaleString()} DMG)
                 </div>`
              : ""
          }
          <button id="btn-post-battle" class="px-btn ${res.won ? "px-btn-gold" : "px-btn-danger"} px-btn-lg" type="button">
            ${isCampaignOver ? "VIEW FINAL REPORT →" : `ADVANCE TO ROUND ${state.round + 1} →`}
          </button>
        </div>
      `;

      document.getElementById("btn-skip-battle").disabled = true;
      document.getElementById("btn-post-battle").addEventListener("click", () => {
        audio.play("click");
        destroyBattle();
        if (isCampaignOver) {
          renderResultsScreen();
        } else {
          state.round++;
          state.questionIndex = 0;
          state.roundQuestionResults = [];
          renderDifficultySelect();
        }
      });
    },
  });

  state.battleCtrl.setSpeed(state.battleSpeed);
  state.battleCtrl.initAndStart();

  const btn1x = document.getElementById("btn-speed-1x");
  const btn2x = document.getElementById("btn-speed-2x");
  const btnSkip = document.getElementById("btn-skip-battle");

  btn1x.addEventListener("click", () => {
    audio.play("click");
    state.battleSpeed = 1;
    state.battleCtrl?.setSpeed(1);
    btn1x.className = "px-btn px-btn-sm px-btn-gold";
    btn2x.className = "px-btn px-btn-sm px-btn-ghost";
  });
  btn2x.addEventListener("click", () => {
    audio.play("click");
    state.battleSpeed = 2;
    state.battleCtrl?.setSpeed(2);
    btn1x.className = "px-btn px-btn-sm px-btn-ghost";
    btn2x.className = "px-btn px-btn-sm px-btn-gold";
  });
  btnSkip.addEventListener("click", () => {
    audio.play("click");
    state.battleCtrl?.skipToEnd();
  });
}

// ==================== 7. ENDGAME SUMMARY & LEADERBOARD ====================
async function renderResultsScreen() {
  destroyBattle();
  clearQuestionTimer();
  stopCampaignClock();
  state.screen = "results";
  state.elapsedSec = Math.max(1, Math.floor((Date.now() - state.startTimeMs) / 1000));
  updateHud();

  const armyPower = state.army.getTotalArmyPower();
  const totalQ = state.correctCount + state.wrongCount;
  const accuracyPct = totalQ > 0 ? Math.round((state.correctCount / totalQ) * 100) : 0;
  const clearedAll = state.hearts > 0 && state.round >= MAX_ROUNDS;

  const { totalScore, breakdown } = calculateFinalScore({
    armyPower,
    roundsWon: state.roundsWon,
    heartsLeft: state.hearts,
    correctCount: state.correctCount,
    playTimeSec: state.elapsedSec,
  });

  stageEl.innerHTML = `
    <section class="results-hero">
      <div class="pixel-font" style="font-size:10px;color:${clearedAll ? "#4ade80" : "#fca5a5"};margin-bottom:6px">
        ${clearedAll ? "★ CAMPAIGN CONQUERED — ALL 10 ROUNDS COMPLETE! ★" : `CAMPAIGN ENDED AT ROUND ${state.round}/10`}
      </div>
      <h2>GENERAL ${esc(state.nickname.toUpperCase())}</h2>
      <div class="big-score">${totalScore.toLocaleString()} PTS</div>
      <div style="font-size:13px;color:var(--text-muted)">
        Army CP (${breakdown.armyPower}) + Wins (${breakdown.victoryBonus}) + Hearts (${breakdown.heartBonus}) + Correct (${breakdown.accuracyBonus}) + Speed (${breakdown.speedBonus})
      </div>
      <div id="rank-banner" style="margin-top:10px;font-family:var(--pixel-font);font-size:10px;color:var(--gold)">
        ${state.mode === "ranked" ? "Submitting score to Hall of Generals..." : "Practice Mode — Switch to Ranked (U8+U9) to compete on Top 10!"}
      </div>

      <div class="summary-grid">
        <div class="summary-box"><span>Total Army Power</span><strong style="color:#4ade80">${armyPower.toLocaleString()} CP</strong></div>
        <div class="summary-box"><span>Play Time</span><strong>${formatDuration(state.elapsedSec)}</strong></div>
        <div class="summary-box"><span>Quiz Accuracy</span><strong>${state.correctCount}✓ / ${state.wrongCount}✗ (${accuracyPct}%)</strong></div>
        <div class="summary-box"><span>Battles Won</span><strong>${state.roundsWon} / ${state.round}</strong></div>
      </div>

      <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px">
        <button id="btn-play-again" class="px-btn px-btn-gold px-btn-lg" type="button">⚔ PLAY AGAIN</button>
        <button id="btn-back-title" class="px-btn px-btn-ghost" type="button">TITLE SCREEN</button>
      </div>
    </section>

    <div class="title-grid">
      <section class="pixel-panel">
        <div class="lb-header">
          <h3 class="pixel-font" style="font-size:11px;margin:0;color:var(--gold)">🏆 TOP 10 HALL OF GENERALS</h3>
          <span id="res-lb-badge" class="lb-badge">LOADING</span>
        </div>
        <div id="res-lb-body"><p style="color:var(--text-muted);font-size:13px">Loading...</p></div>
      </section>

      <section class="pixel-panel">
        <h3 class="pixel-font" style="font-size:11px;margin:0 0 12px;color:#fca5a5">
          📖 WRONG-ANSWER REVISION LOG (${state.wrongLog.length})
        </h3>
        ${
          state.wrongLog.length === 0
            ? `<p style="color:#4ade80;font-weight:700;font-size:14px">Flawless mastery! You answered every single CES question correctly!</p>`
            : `<div class="review-list">
                ${state.wrongLog
                  .map(
                    (w, i) => `
                    <article class="review-item">
                      <div style="font-family:var(--pixel-font);font-size:8px;color:var(--gold);margin-bottom:4px">
                        #${i + 1} • R${w.round} • ${w.stars}★ • UNIT ${w.unit} (${esc(w.topic)})
                      </div>
                      <div class="rev-q">${esc(w.prompt)}</div>
                      <div class="rev-ans">
                        <span class="rev-wrong">Your answer: ${esc(w.userAnswer)}</span>
                        <span class="rev-right">Correct: ${esc(w.correctAnswer)}</span>
                      </div>
                      <div class="rev-exp">${esc(w.explanation)}</div>
                    </article>
                  `
                  )
                  .join("")}
              </div>`
        }
      </section>
    </div>
  `;

  document.getElementById("btn-play-again").addEventListener("click", () => {
    audio.play("click");
    startNewCampaign();
  });
  document.getElementById("btn-back-title").addEventListener("click", () => {
    audio.play("click");
    renderTitleScreen();
  });

  // Submit or fetch leaderboard
  if (state.mode === "ranked") {
    const res = await submitLeaderboardScore({
      name: state.nickname,
      score: totalScore,
      armyPower,
      playTimeSec: state.elapsedSec,
      correct: state.correctCount,
      wrong: state.wrongCount,
      roundsWon: state.roundsWon,
    });
    state.leaderboard = res;
    const rankBanner = document.getElementById("rank-banner");
    if (rankBanner) {
      rankBanner.textContent = res.rank
        ? `★ RECORDED! CURRENT RANK: #${res.rank} ${res.mode === "online" ? "(ONLINE)" : "(LOCAL)"}`
        : "Score saved!";
    }
    renderLeaderboardInto(
      document.getElementById("res-lb-body"),
      document.getElementById("res-lb-badge"),
      res,
      res.entry?.id
    );
  } else {
    const lb = await fetchLeaderboard();
    renderLeaderboardInto(
      document.getElementById("res-lb-body"),
      document.getElementById("res-lb-badge"),
      lb
    );
  }
}

// ==================== GLOBAL CONTROLS & INIT ====================
btnMuteEl.addEventListener("click", () => {
  audio.toggleMute();
  updateMuteUi();
});

btnCodexHudEl.addEventListener("click", () => openCodex(1));
btnCloseCodex.addEventListener("click", () => {
  audio.play("click");
  codexDialog.close();
});
codexDialog.addEventListener("click", (e) => {
  if (e.target === codexDialog) codexDialog.close();
});

// Keyboard shortcuts for MCQ (A-D / 1-4)
window.addEventListener("keydown", (e) => {
  if (state.screen === "quiz" && !state.quizLocked && state.currentQuestion?.type === "mcq") {
    const k = e.key.toLowerCase();
    const map = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
    if (k in map) {
      e.preventDefault();
      submitQuizAnswer(map[k], false);
    }
  }
});

updateMuteUi();
renderTitleScreen();
