// Army Management (v2.0): General Synergy Stats, Draft-3, Persistent HP & Permadeath, Sorting & Formation Bands
import { TROOP_BY_ID, computeUnitStats, getTroopsByStar } from "../data/troops.js";

let nextInstanceId = 1;

export class ArmyManager {
  constructor(generalId = "warlord") {
    this.generalId = generalId;
    this.active = []; // deployed units (<= current deployCap)
    this.bench = [];  // reserve units
  }

  reset(generalId = this.generalId) {
    this.generalId = generalId;
    this.active = [];
    this.bench = [];
  }

  drawThreeTroops(stars, excludeIds = []) {
    const all = [...getTroopsByStar(stars)];
    let pool = all.filter((t) => !excludeIds.includes(t.id));
    if (pool.length < 3) pool = all;
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, 3);
  }

  recruitTroop(troopId, deployCap) {
    const stats = computeUnitStats(troopId, 1, this.generalId);
    const unit = {
      instanceId: `u_${nextInstanceId++}`,
      troopId,
      tier: 1,
      maxHp: stats.maxHp,
      currentHp: stats.maxHp,
    };

    if (this.active.length < deployCap) {
      this.active.push(unit);
    } else {
      this.bench.push(unit);
    }

    const merges = this.resolveAutoMerges(deployCap);
    this.fillActiveFromBench(deployCap);
    return { unit, merges };
  }

  resolveAutoMerges(deployCap) {
    const merges = [];
    let merged = true;

    while (merged) {
      merged = false;
      const all = [
        ...this.active.map((u) => ({ u, loc: "active" })),
        ...this.bench.map((u) => ({ u, loc: "bench" })),
      ];

      const groups = new Map();
      for (const item of all) {
        if (item.u.tier >= 3) continue;
        const key = `${item.u.troopId}__${item.u.tier}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(item);
      }

      for (const [, items] of groups) {
        if (items.length >= 3) {
          items.sort((a, b) => a.u.currentHp / a.u.maxHp - b.u.currentHp / b.u.maxHp);
          const trio = items.slice(0, 3);
          const hadActive = trio.some((t) => t.loc === "active");
          const removeIds = new Set(trio.map((t) => t.u.instanceId));

          this.active = this.active.filter((u) => !removeIds.has(u.instanceId));
          this.bench = this.bench.filter((u) => !removeIds.has(u.instanceId));

          const newTier = trio[0].u.tier + 1;
          const stats = computeUnitStats(trio[0].u.troopId, newTier, this.generalId);
          const upgraded = {
            instanceId: `u_${nextInstanceId++}`,
            troopId: trio[0].u.troopId,
            tier: newTier,
            maxHp: stats.maxHp,
            currentHp: stats.maxHp,
          };

          if (hadActive && this.active.length < deployCap) {
            this.active.push(upgraded);
          } else if (this.active.length < deployCap) {
            this.active.push(upgraded);
          } else {
            this.bench.push(upgraded);
          }

          merges.push({
            troopId: upgraded.troopId,
            name: stats.name,
            newTier: upgraded.tier,
            tierLabel: stats.tierLabel,
            cp: stats.cp,
            sprite: stats.sprite,
          });
          merged = true;
          break;
        }
      }
    }

    return merges;
  }

  // Persistent HP + Permadeath (with optional postBattleHealPct for Easy mode: 0.25)
  applyBattleResults(playerStates, postBattleHealPct = 0) {
    const stateMap = new Map(playerStates.map((s) => [s.instanceId, s]));
    const fallen = [];
    const survived = [];

    for (const u of this.active) {
      const outcome = stateMap.get(u.instanceId);
      if (!outcome || !outcome.alive || outcome.hp <= 0) {
        const stats = computeUnitStats(u.troopId, u.tier, this.generalId);
        fallen.push({
          instanceId: u.instanceId,
          troopId: u.troopId,
          name: stats.name,
          tierLabel: stats.tierLabel,
          sprite: stats.sprite,
        });
      } else {
        const healBonus = postBattleHealPct > 0 ? Math.round(u.maxHp * postBattleHealPct) : 0;
        const nextHp = Math.max(1, Math.min(u.maxHp, Math.round(outcome.hp) + healBonus));
        survived.push({ ...u, currentHp: nextHp });
      }
    }

    this.active = survived;
    return {
      fallen,
      survivedCount: survived.length,
    };
  }

  fillActiveFromBench(deployCap) {
    while (this.active.length < deployCap && this.bench.length > 0) {
      this.bench.sort((a, b) => {
        const cpDiff = computeUnitStats(b.troopId, b.tier, this.generalId).cp - computeUnitStats(a.troopId, a.tier, this.generalId).cp;
        if (cpDiff !== 0) return cpDiff;
        return b.currentHp / b.maxHp - a.currentHp / a.maxHp;
      });
      this.active.push(this.bench.shift());
    }
  }

  moveToBench(instanceId) {
    const idx = this.active.findIndex((u) => u.instanceId === instanceId);
    if (idx === -1) return false;
    const [unit] = this.active.splice(idx, 1);
    this.bench.push(unit);
    return true;
  }

  moveToActive(instanceId, deployCap) {
    const idx = this.bench.findIndex((u) => u.instanceId === instanceId);
    if (idx === -1) return false;
    if (this.active.length < deployCap) {
      const [unit] = this.bench.splice(idx, 1);
      this.active.push(unit);
      return true;
    }
    return false;
  }

  swapUnits(activeId, benchId) {
    const aIdx = this.active.findIndex((u) => u.instanceId === activeId);
    const bIdx = this.bench.findIndex((u) => u.instanceId === benchId);
    if (aIdx === -1 || bIdx === -1) return false;
    const temp = this.active[aIdx];
    this.active[aIdx] = this.bench[bIdx];
    this.bench[bIdx] = temp;
    return true;
  }

  autoDeployStrongest(deployCap) {
    const all = [...this.active, ...this.bench];
    all.sort((a, b) => {
      const cpDiff = computeUnitStats(b.troopId, b.tier, this.generalId).cp - computeUnitStats(a.troopId, a.tier, this.generalId).cp;
      if (cpDiff !== 0) return cpDiff;
      return b.currentHp / b.maxHp - a.currentHp / a.maxHp;
    });
    this.active = all.slice(0, deployCap);
    this.bench = all.slice(deployCap);
  }

  // Sort Active & Bench lists by: 'cp' | 'stars' | 'hp' | 'role'
  sortRosters(sortBy = "cp") {
    const comparator = (a, b) => {
      const sa = computeUnitStats(a.troopId, a.tier, this.generalId);
      const sb = computeUnitStats(b.troopId, b.tier, this.generalId);
      if (sortBy === "stars") {
        if (sb.stars !== sa.stars) return sb.stars - sa.stars;
        if (b.tier !== a.tier) return b.tier - a.tier;
        return sb.cp - sa.cp;
      }
      if (sortBy === "hp") {
        const pctDiff = b.currentHp / b.maxHp - a.currentHp / a.maxHp;
        if (Math.abs(pctDiff) > 0.001) return pctDiff;
        return sb.cp - sa.cp;
      }
      if (sortBy === "role") {
        if (sa.range !== sb.range) return sa.range - sb.range;
        return sb.cp - sa.cp;
      }
      // default 'cp'
      if (sb.cp !== sa.cp) return sb.cp - sa.cp;
      return b.currentHp / b.maxHp - a.currentHp / a.maxHp;
    };
    this.active.sort(comparator);
    this.bench.sort(comparator);
  }

  // Group Active troops into Frontline / Midline / Backline formation preview bands
  getFormationBands() {
    const front = [];
    const mid = [];
    const back = [];
    for (const u of this.active) {
      const s = computeUnitStats(u.troopId, u.tier, this.generalId);
      if (s.range <= 64) front.push({ unit: u, stats: s });
      else if (s.range <= 185) mid.push({ unit: u, stats: s });
      else back.push({ unit: u, stats: s });
    }
    return { front, mid, back };
  }

  getActiveCP() {
    return this.active.reduce((sum, u) => sum + computeUnitStats(u.troopId, u.tier, this.generalId).cp, 0);
  }

  getTotalArmyPower() {
    const all = [...this.active, ...this.bench];
    return all.reduce((sum, u) => sum + computeUnitStats(u.troopId, u.tier, this.generalId).cp, 0);
  }

  getTotalUnitCount() {
    return this.active.length + this.bench.length;
  }

  getCountOf(troopId, tier = 1) {
    return [...this.active, ...this.bench].filter((u) => u.troopId === troopId && u.tier === tier).length;
  }
}

export function formatTroopSummary(troopId, tier = 1, generalId = null) {
  const s = computeUnitStats(troopId, tier, generalId);
  const base = TROOP_BY_ID[troopId];
  return { ...s, base };
}
