import { getStore, getDeployStore } from "@netlify/blobs";

const MAX_SCORE = 999_999_999;
const MAX_TIME = 999_999;
const MAX_NAME_LEN = 24;

function getLeaderboardStore(context) {
  const isProd = context?.deploy?.context === "production";
  if (isProd) {
    return getStore({ name: "ces-leaderboard-prod", consistency: "strong" });
  }
  return getDeployStore({ name: "ces-leaderboard-preview", consistency: "strong" });
}

function sanitizeName(raw) {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NAME_LEN);
}

function makeSortableKey(score, playTimeSec, id) {
  const clampedScore = Math.max(0, Math.min(MAX_SCORE, Math.round(score)));
  const invScore = String(MAX_SCORE - clampedScore).padStart(9, "0");
  const clampedTime = Math.max(0, Math.min(MAX_TIME, Math.round(playTimeSec)));
  const padTime = String(clampedTime).padStart(6, "0");
  return `scores/${invScore}_${padTime}_${id}`;
}

export default async (req, context) => {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  };

  try {
    const store = getLeaderboardStore(context);

    if (req.method === "GET") {
      const { blobs } = await store.list({ prefix: "scores/" });
      const sortedKeys = blobs
        .map((b) => b.key)
        .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
        .slice(0, 10);

      const entries = (
        await Promise.all(
          sortedKeys.map(async (key) => {
            try {
              return await store.get(key, { type: "json" });
            } catch {
              return null;
            }
          })
        )
      ).filter(Boolean);

      return new Response(JSON.stringify({ ok: true, entries }), { status: 200, headers });
    }

    if (req.method === "POST") {
      const body = await req.json();
      const name = sanitizeName(body?.name);
      if (!name) {
        return new Response(JSON.stringify({ ok: false, error: "Nickname is required." }), {
          status: 400,
          headers,
        });
      }

      const score = Number(body?.score);
      const armyPower = Number(body?.armyPower ?? 0);
      const playTimeSec = Number(body?.playTimeSec ?? 0);
      const correct = Number(body?.correct ?? 0);
      const wrong = Number(body?.wrong ?? 0);
      const roundsWon = Number(body?.roundsWon ?? 0);

      if (!Number.isFinite(score) || score < 0 || score > 500000) {
        return new Response(JSON.stringify({ ok: false, error: "Invalid score." }), {
          status: 400,
          headers,
        });
      }

      const id = crypto.randomUUID();
      const generalId = ["warlord", "archmage", "shadow"].includes(body?.generalId)
        ? body.generalId
        : "warlord";
      const difficultyId = ["easy", "normal", "hard", "hell"].includes(body?.difficultyId)
        ? body.difficultyId
        : "normal";

      const entry = {
        id,
        name,
        score: Math.round(score),
        armyPower: Math.max(0, Math.round(armyPower)),
        playTimeSec: Math.max(1, Math.round(playTimeSec)),
        correct: Math.max(0, Math.min(50, Math.round(correct))),
        wrong: Math.max(0, Math.min(50, Math.round(wrong))),
        roundsWon: Math.max(0, Math.min(10, Math.round(roundsWon))),
        generalId,
        difficultyId,
        createdAt: new Date().toISOString(),
      };

      const key = makeSortableKey(entry.score, entry.playTimeSec, id);
      await store.setJSON(key, entry, { onlyIfNew: true });

      const { blobs } = await store.list({ prefix: "scores/" });
      const sortedKeys = blobs
        .map((b) => b.key)
        .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
      const rankIndex = sortedKeys.indexOf(key);
      const top10Keys = sortedKeys.slice(0, 10);

      const entries = (
        await Promise.all(
          top10Keys.map(async (k) => {
            try {
              return await store.get(k, { type: "json" });
            } catch {
              return null;
            }
          })
        )
      ).filter(Boolean);

      return new Response(
        JSON.stringify({
          ok: true,
          entry,
          rank: rankIndex >= 0 ? rankIndex + 1 : null,
          entries,
        }),
        { status: 201, headers }
      );
    }

    return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
      status: 405,
      headers,
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: "Leaderboard service error", detail: String(err?.message || err) }),
      { status: 500, headers }
    );
  }
};

export const config = {
  path: "/api/leaderboard",
};
