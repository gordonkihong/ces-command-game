// Army Management: Draft-3, Persistent Active/Bench Roster, 3-of-a-Kind Auto-Merge & Combat Power
import { TROOP_BY_ID, computeUnitStats, getTroopsByStar } from "../data/troops.js";

let nextInstanceId = 1;

export class ArmyManager {
  constructor() {
    this.active = []; // deployed units (<= current deployCap)
    this.bench = [];  // reserve units
  }

  reset() {
    this.active = [];
    this.bench = [];
  }

  drawThreeTroops(stars) {
    const pool = [...getTroopsByStar(stars)];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, 3);
  }

  recruitTroop(troopId, deployCap) {
    const unit = {
      instanceId: `u_${nextInstanceId++}`,
      troopId,
      tier: 1,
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

      // Group by troopId + tier (tier 1 -> 2, tier 2 -> 3)
      const groups = new Map();
      for (const item of all) {
        if (item.u.tier >= 3) continue;
        const key = `${item.u.troopId}__${item.u.tier}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(item);
      }

      for (const [, items] of groups) {
        if (items.length >= 3) {
          const trio = items.slice(0, 3);
          const hadActive = trio.some((t) => t.loc === "active");
          const removeIds = new Set(trio.map((t) => t.u.instanceId));

          this.active = this.active.filter((u) => !removeIds.has(u.instanceId));
          this.bench = this.bench.filter((u) => !removeIds.has(u.instanceId));

          const upgraded = {
            instanceId: `u_${nextInstanceId++}`,
            troopId: trio[0].u.troopId,
            tier: trio[0].u.tier + 1,
          };

          if (hadActive && this.active.length < deployCap) {
            this.active.push(upgraded);
          } else if (this.active.length < deployCap) {
            this.active.push(upgraded);
          } else {
            this.bench.push(upgraded);
          }

          const stats = computeUnitStats(upgraded.troopId, upgraded.tier);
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

  fillActiveFromBench(deployCap) {
    while (this.active.length < deployCap && this.bench.length > 0) {
      // Promote strongest bench unit automatically when a new round raises deployCap
      this.bench.sort(
        (a, b) => computeUnitStats(b.troopId, b.tier).cp - computeUnitStats(a.troopId, a.tier).cp
      );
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
      const sa = computeUnitStats(a.troopId, a.tier);
      const sb = computeUnitStats(b.troopId, b.tier);
      return sb.cp - sa.cp;
    });
    this.active = all.slice(0, deployCap);
    this.bench = all.slice(deployCap);
  }

  getActiveCP() {
    return this.active.reduce((sum, u) => sum + computeUnitStats(u.troopId, u.tier).cp, 0);
  }

  getTotalArmyPower() {
    const all = [...this.active, ...this.bench];
    return all.reduce((sum, u) => sum + computeUnitStats(u.troopId, u.tier).cp, 0);
  }

  getTotalUnitCount() {
    return this.active.length + this.bench.length;
  }

  getCountOf(troopId, tier = 1) {
    return [...this.active, ...this.bench].filter((u) => u.troopId === troopId && u.tier === tier).length;
  }
}

export function formatTroopSummary(troopId, tier = 1) {
  const s = computeUnitStats(troopId, tier);
  const base = TROOP_BY_ID[troopId];
  return { ...s, base };
}
