// Online Top 10 Leaderboard API Client (v2.0: Difficulty Score Multipliers + General/Difficulty Badges)

const LOCAL_KEY = "ces_command_local_lb_v1";

export function calculateFinalScore({
  armyPower,
  roundsWon,
  heartsLeft,
  correctCount,
  playTimeSec,
  difficultyMult = 1.0,
}) {
  const victoryBonus = roundsWon * 250;
  const heartBonus = heartsLeft * 400;
  const accuracyBonus = correctCount * 60;
  const speedBonus = Math.max(0, 1500 - Math.round(playTimeSec));
  const baseScore = Math.round(armyPower + victoryBonus + heartBonus + accuracyBonus + speedBonus);
  const totalScore = Math.round(baseScore * difficultyMult);
  return {
    baseScore,
    difficultyMult,
    totalScore,
    breakdown: {
      armyPower: Math.round(armyPower),
      victoryBonus,
      heartBonus,
      accuracyBonus,
      speedBonus,
    },
  };
}

export function formatDuration(seconds) {
  const s = Math.max(0, Math.round(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function readLocalBoard() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveLocalEntry(payload) {
  const arr = readLocalBoard();
  const entry = {
    id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: String(payload.name || "General").trim().slice(0, 24),
    score: Math.round(payload.score),
    armyPower: Math.round(payload.armyPower || 0),
    playTimeSec: Math.max(1, Math.round(payload.playTimeSec || 1)),
    correct: Math.round(payload.correct || 0),
    wrong: Math.round(payload.wrong || 0),
    roundsWon: Math.round(payload.roundsWon || 0),
    generalId: payload.generalId || "warlord",
    difficultyId: payload.difficultyId || "normal",
    createdAt: new Date().toISOString(),
  };
  arr.push(entry);
  arr.sort((a, b) => b.score - a.score || a.playTimeSec - b.playTimeSec);
  const rank = arr.findIndex((e) => e.id === entry.id) + 1;
  const top10 = arr.slice(0, 10);
  localStorage.setItem(LOCAL_KEY, JSON.stringify(top10));
  return { ok: true, mode: "local", entry, rank, entries: top10 };
}

export async function fetchLeaderboard() {
  try {
    const res = await fetch("/api/leaderboard", {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data?.ok && Array.isArray(data.entries)) {
      return { ok: true, mode: "online", entries: data.entries };
    }
    throw new Error("Invalid leaderboard payload");
  } catch {
    return { ok: true, mode: "local", entries: readLocalBoard() };
  }
}

export async function submitLeaderboardScore(payload) {
  try {
    const res = await fetch("/api/leaderboard", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data?.ok && Array.isArray(data.entries)) {
      return { ok: true, mode: "online", entry: data.entry, rank: data.rank, entries: data.entries };
    }
    throw new Error("Invalid submit response");
  } catch {
    return saveLocalEntry(payload);
  }
}
