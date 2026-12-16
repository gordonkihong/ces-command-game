// 4 Campaign Difficulty Tiers (v2.0): Easy, Normal, Hard, Hell

export const DIFFICULTIES = [
  {
    id: "easy",
    name: "Easy",
    badge: "EASY",
    color: "#4ade80",
    scoreMult: 0.8,
    enemyMult: 0.75,
    startHearts: 4,
    postBattleHealPct: 0.25,
    summary: "0.75× enemies • 4 Hearts • +25% HP recovery after battle",
  },
  {
    id: "normal",
    name: "Normal",
    badge: "NORMAL",
    color: "#38bdf8",
    scoreMult: 1.0,
    enemyMult: 1.0,
    startHearts: 3,
    postBattleHealPct: 0,
    summary: "1.0× enemies • 3 Hearts • No between-round healing",
  },
  {
    id: "hard",
    name: "Hard",
    badge: "HARD",
    color: "#fb923c",
    scoreMult: 1.35,
    enemyMult: 1.25,
    startHearts: 3,
    postBattleHealPct: 0,
    summary: "1.25× enemies • 3 Hearts • High survival pressure",
  },
  {
    id: "hell",
    name: "Hell",
    badge: "HELL",
    color: "#ef4444",
    scoreMult: 1.8,
    enemyMult: 1.5,
    startHearts: 2,
    postBattleHealPct: 0,
    summary: "1.5× enemies • 2 Hearts • Brutal waves, huge ×1.8 score!",
  },
];

export const DIFFICULTY_BY_ID = Object.fromEntries(DIFFICULTIES.map((d) => [d.id, d]));
