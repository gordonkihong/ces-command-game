// Deterministic Horizontal 2D Auto-Chess Battle Engine + 16-bit Pixel VFX Canvas Renderer
import { computeUnitStats } from "../data/troops.js";
import { ENEMIES, ROUNDS } from "../data/enemies.js";

export const ARENA_W = 960;
export const ARENA_H = 380;
const GROUND_TOP = 248;
const GROUND_BOTTOM = 338;
const FIXED_DT = 1 / 60;
const MAX_SIM_SECONDS = 75;

const imageCache = new Map();

export function preloadImage(src) {
  if (!src) return Promise.resolve(null);
  if (imageCache.has(src)) return imageCache.get(src);
  const p = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imageCache.set(src, p);
  return p;
}

// Seeded PRNG so 1x, 2x, and Skip Battle yield deterministic, fair combat outcomes
function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildActors(playerUnits, roundConfig) {
  const actors = [];
  let uid = 1;

  // Sort player units by range ascending so frontline tanks stand furthest right (closest to enemy)
  const sortedPlayer = [...playerUnits]
    .map((u) => ({
      ...computeUnitStats(u.troopId, u.tier),
      instanceId: u.instanceId,
      startHp: typeof u.currentHp === "number" ? u.currentHp : undefined,
    }))
    .sort((a, b) => a.range - b.range);

  sortedPlayer.forEach((u, idx) => {
    const col = Math.floor(idx / 3);
    const row = idx % 3;
    const laneY = GROUND_TOP + 22 + row * 32 + (col % 2) * 8;
    const startX = Math.max(46, 250 - col * 52 - (u.range > 160 ? 40 : 0));
    actors.push(makeActor(uid++, "player", u, startX, laneY));
  });

  const sortedEnemy = roundConfig.wave
    .map((id) => ({ ...ENEMIES[id], maxHp: ENEMIES[id].hp, tier: 1, tierLabel: "" }))
    .sort((a, b) => a.range - b.range);

  sortedEnemy.forEach((e, idx) => {
    const col = Math.floor(idx / 3);
    const row = idx % 3;
    const laneY = GROUND_TOP + 22 + row * 32 + (col % 2) * 8;
    const startX = Math.min(ARENA_W - 46, 710 + col * 52 + (e.range > 160 ? 40 : 0));
    actors.push(makeActor(uid++, "enemy", e, startX, laneY));
  });

  return actors;
}

function makeActor(uid, team, spec, x, y) {
  const isBulwark = spec.abilityId === "bulwark";
  const initialHp =
    typeof spec.startHp === "number"
      ? Math.max(1, Math.min(spec.maxHp, Math.round(spec.startHp)))
      : spec.maxHp;
  return {
    uid,
    instanceId: spec.instanceId || null,
    team,
    id: spec.id,
    name: spec.name,
    role: spec.role,
    tier: spec.tier || 1,
    tierLabel: spec.tierLabel || "",
    isBoss: !!spec.isBoss,
    sprite: spec.sprite,
    scale: spec.scale || 1.0,
    vfx: spec.vfx || "slash",
    abilityId: spec.abilityId || null,
    tags: spec.tags || [],
    maxHp: spec.maxHp,
    hp: initialHp,
    shield: isBulwark ? Math.round(120 * (spec.tier === 3 ? 2.6 : spec.tier === 2 ? 1.65 : 1)) : 0,
    baseDef: spec.def,
    baseAtk: spec.atk,
    healAmt: spec.healAmt || 0,
    dmgType: spec.dmgType || "physical",
    range: spec.range,
    baseAtkSpd: spec.atkSpd,
    moveSpd: spec.moveSpd || 58,
    x,
    y,
    alive: true,
    deathAnim: 0,
    atkCooldown: 0.35 + (uid % 5) * 0.08,
    hitCount: 0,
    firstStrikeDone: false,
    reviveUsed: false,
    archangelReviveUsed: false,
    // Status effects
    burnTimer: 0,
    burnDps: 0,
    burnTickAcc: 0,
    slowTimer: 0,
    stunTimer: 0,
    defBuffTimer: 0,
    defBuffAmt: 0,
    defShredTimer: 0,
    atkDebuffTimer: 0,
    // Visual anim state
    walkPhase: uid * 1.1,
    lungeTimer: 0,
    flashTimer: 0,
    facing: team === "player" ? 1 : -1,
    dmgDealt: 0,
  };
}

export class BattleController {
  constructor(canvas, playerUnits, roundNum, { onSfx, onComplete, onHudUpdate }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.roundNum = roundNum;
    this.roundConfig = ROUNDS[roundNum - 1];
    this.onSfx = onSfx || (() => {});
    this.onComplete = onComplete || (() => {});
    this.onHudUpdate = onHudUpdate || (() => {});

    this.speed = 1;
    this.running = false;
    this.finished = false;
    this.elapsed = 0;
    this.rng = createRng(roundNum * 9973 + playerUnits.length * 131 + 42);
    this.actors = buildActors(playerUnits, this.roundConfig);
    this.projectiles = [];
    this.effects = [];
    this.popups = [];
    this.shakeTimer = 0;
    this.shakeMag = 0;
    this.bgImg = null;
    this.sprites = new Map();
    this.rafId = null;
    this.lastFrameTime = 0;
    this.accumulator = 0;
    this.hudTick = 0;
    this.mutedSfx = false;
  }

  async initAndStart() {
    const urls = new Set([this.roundConfig.bg, ...this.actors.map((a) => a.sprite)]);
    const loaded = await Promise.all([...urls].map(async (u) => [u, await preloadImage(u)]));
    for (const [u, img] of loaded) {
      if (u === this.roundConfig.bg) this.bgImg = img;
      else this.sprites.set(u, img);
    }
    this.running = true;
    this.lastFrameTime = performance.now();
    this.emitHud();
    this.render();
    this.rafId = requestAnimationFrame((ts) => this.loop(ts));
  }

  setSpeed(mult) {
    this.speed = mult;
  }

  skipToEnd() {
    if (this.finished) return;
    this.mutedSfx = true;
    let safety = 0;
    while (!this.finished && safety < MAX_SIM_SECONDS * 60 + 120) {
      this.stepSim(FIXED_DT);
      safety++;
    }
    this.mutedSfx = false;
    this.render();
    this.emitHud();
  }

  destroy() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  sfx(name) {
    if (!this.mutedSfx) this.onSfx(name);
  }

  loop(ts) {
    if (!this.running) return;
    const rawDt = Math.min(0.08, (ts - this.lastFrameTime) / 1000);
    this.lastFrameTime = ts;
    this.accumulator += rawDt * this.speed;

    while (this.accumulator >= FIXED_DT && !this.finished) {
      this.stepSim(FIXED_DT);
      this.accumulator -= FIXED_DT;
    }

    this.render();

    this.hudTick += rawDt;
    if (this.hudTick >= 0.12 || this.finished) {
      this.hudTick = 0;
      this.emitHud();
    }

    if (!this.finished) {
      this.rafId = requestAnimationFrame((t) => this.loop(t));
    } else {
      // Keep brief visual settle frames
      this.running = false;
    }
  }

  getTeamAura(team) {
    const aliveAllies = this.actors.filter((a) => a.alive && a.team === team);
    const hasBanner = aliveAllies.some((a) => a.abilityId === "royal_banner");
    const hasValkyrie = aliveAllies.some((a) => a.abilityId === "valkyrie_aura");
    const hasBulwark = aliveAllies.some((a) => a.abilityId === "bulwark");
    return {
      atkMult: hasBanner ? 1.18 : 1.0,
      spdMult: (hasBanner ? 1.12 : 1.0) * (hasValkyrie ? 1.15 : 1.0),
      aoeDR: hasBulwark ? 0.85 : 1.0,
    };
  }

  stepSim(dt) {
    this.elapsed += dt;
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);

    const playerAlive = this.actors.filter((a) => a.alive && a.team === "player");
    const enemyAlive = this.actors.filter((a) => a.alive && a.team === "enemy");

    if (playerAlive.length === 0 || enemyAlive.length === 0 || this.elapsed >= MAX_SIM_SECONDS) {
      this.finishBattle(playerAlive, enemyAlive);
      return;
    }

    const auras = {
      player: this.getTeamAura("player"),
      enemy: this.getTeamAura("enemy"),
    };

    // Update actors
    for (const a of this.actors) {
      if (!a.alive) {
        a.deathAnim = Math.min(1, a.deathAnim + dt * 2.4);
        continue;
      }

      if (a.lungeTimer > 0) a.lungeTimer = Math.max(0, a.lungeTimer - dt);
      if (a.flashTimer > 0) a.flashTimer = Math.max(0, a.flashTimer - dt);
      if (a.slowTimer > 0) a.slowTimer = Math.max(0, a.slowTimer - dt);
      if (a.stunTimer > 0) a.stunTimer = Math.max(0, a.stunTimer - dt);
      if (a.defBuffTimer > 0) a.defBuffTimer = Math.max(0, a.defBuffTimer - dt);
      if (a.defShredTimer > 0) a.defShredTimer = Math.max(0, a.defShredTimer - dt);
      if (a.atkDebuffTimer > 0) a.atkDebuffTimer = Math.max(0, a.atkDebuffTimer - dt);

      // Burn DoT
      if (a.burnTimer > 0) {
        a.burnTimer = Math.max(0, a.burnTimer - dt);
        a.burnTickAcc += dt;
        if (a.burnTickAcc >= 0.5) {
          a.burnTickAcc -= 0.5;
          const bDmg = Math.max(2, Math.round(a.burnDps * 0.5));
          this.applyDamage(null, a, bDmg, { isBurn: true, silent: true });
          if (!a.alive) continue;
        }
      }

      if (a.stunTimer > 0) continue;

      const enemies = a.team === "player" ? enemyAlive : playerAlive;
      const allies = a.team === "player" ? playerAlive : enemyAlive;
      if (enemies.length === 0) continue;

      // Nearest enemy
      let nearest = enemies[0];
      let minDist = Math.abs(nearest.x - a.x);
      for (let i = 1; i < enemies.length; i++) {
        const d = Math.abs(enemies[i].x - a.x);
        if (d < minDist) {
          minDist = d;
          nearest = enemies[i];
        }
      }

      const slowFactor = a.slowTimer > 0 ? 0.65 : 1.0;
      const aura = auras[a.team];
      a.atkCooldown = Math.max(0, a.atkCooldown - dt * slowFactor * aura.spdMult);

      // Healers stand near allies if injured ally exists within range
      const injuredAllies = allies
        .filter((al) => al.alive && al.hp < al.maxHp)
        .sort((x, y) => x.hp / x.maxHp - y.hp / y.maxHp);

      if (a.tags.includes("healer") && injuredAllies.length > 0) {
        const targetAlly = injuredAllies[0];
        const distAlly = Math.abs(targetAlly.x - a.x);
        if (distAlly <= a.range) {
          if (a.atkCooldown <= 0) {
            this.performHeal(a, injuredAllies);
            a.atkCooldown = 1 / a.baseAtkSpd;
          }
          continue;
        }
      }

      if (minDist > a.range) {
        const dir = nearest.x > a.x ? 1 : -1;
        a.facing = dir;
        a.x += dir * a.moveSpd * slowFactor * dt;
        a.walkPhase += dt * 10 * slowFactor;
        // Gentle Y alignment toward target lane
        const dy = nearest.y - a.y;
        if (Math.abs(dy) > 14 && a.range < 100) {
          a.y += Math.sign(dy) * 18 * dt;
          a.y = Math.max(GROUND_TOP + 12, Math.min(GROUND_BOTTOM, a.y));
        }
      } else {
        a.facing = nearest.x >= a.x ? 1 : -1;
        if (a.atkCooldown <= 0) {
          this.performAttack(a, nearest, enemies, allies, aura);
          a.atkCooldown = 1 / a.baseAtkSpd;
        }
      }
    }

    // Update projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.t += dt / p.duration;
      if (p.t >= 1) {
        p.onImpact();
        this.projectiles.splice(i, 1);
      }
    }

    // Update effects
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.t += dt;
      if (e.t >= e.duration) this.effects.splice(i, 1);
    }

    // Update floating popups
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pop = this.popups[i];
      pop.t += dt;
      pop.y -= 28 * dt;
      if (pop.t >= pop.duration) this.popups.splice(i, 1);
    }
  }

  performHeal(healer, injuredAllies) {
    healer.lungeTimer = 0.22;
    this.sfx("heal");
    const count = healer.abilityId === "blessing_aura" ? 2 : 1;
    const targets = injuredAllies.slice(0, count);
    for (const al of targets) {
      const amount = healer.healAmt || 24;
      al.hp = Math.min(al.maxHp, al.hp + amount);
      if (healer.abilityId === "blessing_aura") {
        al.defBuffTimer = 3.0;
        al.defBuffAmt = 6;
      }
      this.spawnEffect("heal_ring", al.x, al.y - 24, "#4ade80", 0.45, 24);
      this.spawnPopup(al.x, al.y - 54, `+${amount}`, "#4ade80");
    }
  }

  performAttack(attacker, target, enemies, allies, aura) {
    attacker.hitCount++;
    attacker.lungeTimer = 0.22;

    // Archangel special: periodic team heal & once-per-battle ally resurrection!
    if (attacker.abilityId === "divine_grace") {
      if (!attacker.archangelReviveUsed) {
        const fallen = this.actors.find((al) => al.team === attacker.team && !al.alive && al.uid !== attacker.uid);
        if (fallen) {
          attacker.archangelReviveUsed = true;
          fallen.alive = true;
          fallen.deathAnim = 0;
          fallen.hp = Math.round(fallen.maxHp * 0.5);
          fallen.burnTimer = 0;
          fallen.stunTimer = 0;
          this.sfx("merge");
          this.spawnEffect("nova", fallen.x, fallen.y - 26, "#fde047", 0.65, 52);
          this.spawnPopup(fallen.x, fallen.y - 68, "REVIVED!", "#fde047");
        }
      }
      if (attacker.hitCount % 3 === 0) {
        const healAmt = Math.round(95 * (attacker.tier === 3 ? 2.2 : attacker.tier === 2 ? 1.5 : 1));
        for (const al of allies) {
          if (al.alive) {
            al.hp = Math.min(al.maxHp, al.hp + healAmt);
            this.spawnEffect("heal_ring", al.x, al.y - 24, "#fde047", 0.4, 22);
          }
        }
        this.spawnPopup(attacker.x, attacker.y - 68, `TEAM +${healAmt}`, "#fde047");
      }
    }

    const baseAtk = attacker.baseAtk * aura.atkMult * (attacker.atkDebuffTimer > 0 ? 0.8 : 1.0);
    const isRangedAttack = attacker.range >= 120;

    // Instant sky-lightning or melee vs projectile
    if (attacker.vfx === "lightning") {
      this.sfx("lightning");
      const chain = [target];
      const others = enemies
        .filter((e) => e.alive && e.uid !== target.uid)
        .sort((a, b) => Math.abs(a.x - target.x) - Math.abs(b.x - target.x))
        .slice(0, 2);
      chain.push(...others);
      const mults = [1.0, 0.7, 0.5];
      let prevX = target.x;
      let prevY = 30;
      chain.forEach((foe, idx) => {
        this.spawnLightning(prevX, prevY, foe.x, foe.y - 26, "#facc15");
        prevX = foe.x;
        prevY = foe.y - 26;
        this.resolveHit(attacker, foe, baseAtk * mults[idx], { isRanged: true, isAoE: idx > 0 });
      });
      return;
    }

    if (attacker.vfx === "dragon_breath") {
      this.sfx("fire");
      this.triggerShake(0.25, 5);
      const dir = attacker.facing;
      this.spawnEffect("breath", attacker.x + dir * 32, attacker.y - 34, attacker.isBoss ? "#c026d3" : "#f97316", 0.5, 130, dir);
      const inCone = enemies.filter((e) => {
        const dx = (e.x - attacker.x) * dir;
        return e.alive && dx >= -10 && dx <= 165;
      });
      const hitList = inCone.length > 0 ? inCone : [target];
      for (const foe of hitList) {
        this.resolveHit(attacker, foe, baseAtk, { isRanged: true, isAoE: true });
        foe.burnTimer = 3.0;
        foe.burnDps = Math.round(25 * (attacker.tier === 3 ? 2.2 : attacker.tier === 2 ? 1.5 : 1));
      }
      return;
    }

    if (attacker.vfx === "celestial_beam") {
      this.sfx("magic");
      this.spawnBeam(attacker.x + attacker.facing * 20, attacker.y - 38, target.x, target.y - 28, "#fef08a");
      this.resolveHit(attacker, target, baseAtk, { isRanged: true });
      return;
    }

    if (isRangedAttack) {
      const projStyle = attacker.vfx;
      const dist = Math.max(80, Math.abs(target.x - attacker.x));
      const dur = Math.min(0.45, Math.max(0.16, dist / 640));
      this.sfx(projStyle === "cannonball" ? "cannon" : projStyle === "fireball" || projStyle === "phoenix_bolt" ? "fire" : projStyle === "ice_lance" ? "ice" : "bow");

      const tx = target.x;
      const ty = target.y - 26;
      this.projectiles.push({
        style: projStyle,
        x0: attacker.x + attacker.facing * 18,
        y0: attacker.y - 32,
        x1: tx,
        y1: ty,
        t: 0,
        duration: dur,
        arc: projStyle === "arrow" ? 42 : projStyle === "cannonball" ? 56 : projStyle === "stone" ? 30 : 8,
        onImpact: () => {
          if (!attacker.alive && attacker.abilityId !== "rebirth") return;
          const liveEnemies = this.actors.filter((e) => e.alive && e.team !== attacker.team);
          const impactTarget = target.alive ? target : liveEnemies[0];
          if (!impactTarget) return;

          if (attacker.abilityId === "ignite" || attacker.abilityId === "rebirth") {
            const radius = attacker.abilityId === "rebirth" ? 72 : 68;
            this.spawnEffect("explosion", impactTarget.x, impactTarget.y - 24, "#f97316", 0.42, radius);
            for (const foe of liveEnemies) {
              if (Math.abs(foe.x - impactTarget.x) <= radius) {
                this.resolveHit(attacker, foe, baseAtk * (foe.uid === impactTarget.uid ? 1.0 : 0.72), { isRanged: true, isAoE: true });
                if (attacker.abilityId === "ignite") {
                  foe.burnTimer = 3.0;
                  foe.burnDps = Math.round(12 * (attacker.tier === 3 ? 2.4 : attacker.tier === 2 ? 1.6 : 1));
                }
              }
            }
          } else if (attacker.abilityId === "shrapnel_blast") {
            this.triggerShake(0.22, 6);
            this.spawnEffect("explosion", impactTarget.x, impactTarget.y - 22, "#fb923c", 0.5, 88);
            for (const foe of liveEnemies) {
              if (Math.abs(foe.x - impactTarget.x) <= 88) {
                this.resolveHit(attacker, foe, baseAtk * (foe.uid === impactTarget.uid ? 1.0 : 0.75), { isRanged: true, isAoE: true });
                foe.defShredTimer = 3.0;
                if (!foe.tags.includes("immune_stun")) {
                  foe.x = Math.max(36, Math.min(ARENA_W - 36, foe.x + attacker.facing * 20));
                }
              }
            }
          } else if (attacker.abilityId === "deep_freeze") {
            this.spawnEffect("frost", impactTarget.x, impactTarget.y - 24, "#38bdf8", 0.4, 34);
            this.resolveHit(attacker, impactTarget, baseAtk, { isRanged: true });
            impactTarget.slowTimer = 2.5;
            if (attacker.hitCount % 4 === 0 && !impactTarget.tags.includes("immune_stun")) {
              impactTarget.stunTimer = Math.max(impactTarget.stunTimer, 1.2);
              this.spawnPopup(impactTarget.x, impactTarget.y - 60, "FROZEN!", "#38bdf8");
            }
          } else if (attacker.abilityId === "soul_vortex") {
            if (attacker.hitCount % 3 === 0) {
              this.spawnEffect("nova", impactTarget.x, impactTarget.y - 24, "#a855f7", 0.5, 75);
              for (const foe of liveEnemies) {
                if (Math.abs(foe.x - impactTarget.x) <= 75) {
                  this.resolveHit(attacker, foe, baseAtk * 1.15, { isRanged: true, isAoE: true });
                  foe.atkDebuffTimer = 3.0;
                }
              }
              this.spawnPopup(impactTarget.x, impactTarget.y - 62, "CURSED!", "#c084fc");
            } else {
              this.spawnEffect("hit_spark", impactTarget.x, impactTarget.y - 26, "#c084fc", 0.25, 20);
              this.resolveHit(attacker, impactTarget, baseAtk, { isRanged: true });
            }
          } else {
            this.spawnEffect("hit_spark", impactTarget.x, impactTarget.y - 26, "#fde047", 0.22, 16);
            this.resolveHit(attacker, impactTarget, baseAtk, { isRanged: true });
            if (attacker.abilityId === "daze_shot" && this.rng() < 0.2 && !impactTarget.tags.includes("immune_stun")) {
              impactTarget.stunTimer = Math.max(impactTarget.stunTimer, 0.6);
              this.spawnPopup(impactTarget.x, impactTarget.y - 58, "STUN!", "#facc15");
            }
          }
        },
      });
      return;
    }

    // MELEE ATTACKS
    this.sfx(attacker.vfx === "thunder_hammer" || attacker.vfx === "quake" ? "cannon" : "sword");
    this.spawnEffect("slash", target.x - attacker.facing * 6, target.y - 28, attacker.vfx === "holy_slash" || attacker.vfx === "royal_wave" ? "#fde047" : attacker.vfx === "shadow_slash" ? "#c084fc" : "#e2e8f0", 0.24, 30, attacker.facing);

    let dmg = baseAtk;
    if (attacker.abilityId === "fierce_cleave" && attacker.hitCount % 3 === 0) {
      dmg *= 1.35;
    }
    if (attacker.abilityId === "vanguard_charge" && !attacker.firstStrikeDone) {
      attacker.firstStrikeDone = true;
      dmg *= 1.8;
      if (!target.tags.includes("immune_stun")) {
        target.x = Math.max(36, Math.min(ARENA_W - 36, target.x + attacker.facing * 26));
      }
      this.spawnPopup(target.x, target.y - 62, "CHARGE!", "#fbbf24");
    }

    // Special AoE / Cleave / Pierce Melee
    if (attacker.abilityId === "frontline_cleave") {
      this.resolveHit(attacker, target, dmg, { isRanged: false });
      for (const foe of enemies) {
        if (foe.alive && foe.uid !== target.uid && Math.abs(foe.x - target.x) <= 48) {
          this.resolveHit(attacker, foe, dmg * 0.7, { isRanged: false, isAoE: true });
        }
      }
    } else if (attacker.abilityId === "valkyrie_aura") {
      const targets = [target, ...enemies.filter((e) => e.alive && e.uid !== target.uid && Math.abs(e.x - target.x) <= 56).slice(0, 1)];
      for (const foe of targets) {
        const bonus = foe.tags.includes("ranged") || foe.tags.includes("magic") ? 1.3 : 1.0;
        this.resolveHit(attacker, foe, dmg * bonus, { isRanged: false });
      }
    } else if (attacker.abilityId === "quake_stomp" && attacker.hitCount % 3 === 0) {
      this.triggerShake(0.24, 6);
      this.spawnEffect("nova", target.x, target.y - 16, "#f59e0b", 0.45, 68);
      for (const foe of enemies) {
        if (foe.alive && Math.abs(foe.x - target.x) <= 68) {
          this.resolveHit(attacker, foe, dmg * 1.15, { isRanged: false, isAoE: true });
          if (!foe.tags.includes("immune_stun")) {
            foe.stunTimer = Math.max(foe.stunTimer, 1.0);
          }
        }
      }
      this.spawnPopup(target.x, target.y - 64, "QUAKE!", "#f59e0b");
    } else if (attacker.abilityId === "tempest_call" && attacker.hitCount % 3 === 0) {
      this.sfx("lightning");
      this.triggerShake(0.28, 7);
      this.resolveHit(attacker, target, dmg, { isRanged: false });
      const bolts = enemies.filter((e) => e.alive).slice(0, 4);
      for (const foe of bolts) {
        this.spawnLightning(foe.x, 18, foe.x, foe.y - 26, "#60a5fa");
        this.resolveHit(attacker, foe, dmg * 0.9, { isRanged: true, isAoE: true, forceMagic: true });
        if (!foe.tags.includes("immune_stun")) foe.stunTimer = Math.max(foe.stunTimer, 0.8);
      }
      this.spawnPopup(attacker.x, attacker.y - 72, "TEMPEST!", "#60a5fa");
    } else if (attacker.abilityId === "royal_banner") {
      // Golden crescent wave cleaves nearby foes too
      this.resolveHit(attacker, target, dmg, { isRanged: false });
      for (const foe of enemies) {
        if (foe.alive && foe.uid !== target.uid && Math.abs(foe.x - target.x) <= 62) {
          this.resolveHit(attacker, foe, dmg * 0.65, { isRanged: false, isAoE: true });
        }
      }
    } else {
      this.resolveHit(attacker, target, dmg, { isRanged: false });
    }

    // Paladin Sacred Aegis every 4th hit
    if (attacker.abilityId === "sacred_aegis" && attacker.hitCount % 4 === 0) {
      this.sfx("heal");
      const heal = Math.round(85 * (attacker.tier === 3 ? 2.2 : attacker.tier === 2 ? 1.5 : 1));
      this.spawnEffect("heal_ring", attacker.x, attacker.y - 24, "#fde047", 0.5, 85);
      for (const al of allies) {
        if (al.alive && Math.abs(al.x - attacker.x) <= 95) {
          al.hp = Math.min(al.maxHp, al.hp + heal);
          al.defBuffTimer = 3.0;
          al.defBuffAmt = 10;
        }
      }
      this.spawnPopup(attacker.x, attacker.y - 68, `AEGIS +${heal}`, "#fde047");
    }
  }

  resolveHit(attacker, target, rawAtk, { isRanged = false, isAoE = false, forceMagic = false } = {}) {
    if (!target.alive) return;

    let effAtk = rawAtk;
    // Spearman anti-charge bonus vs fast / cavalry
    if (attacker.abilityId === "anti_charge" && (target.tags.includes("fast") || target.tags.includes("cavalry"))) {
      effAtk *= 1.4;
    }

    // Critical hits
    let isCrit = false;
    const critChance = attacker.abilityId === "shadow_dash" ? 0.35 : attacker.abilityId === "eagle_eye" ? 0.25 : 0.05;
    if (this.rng() < critChance) {
      isCrit = true;
      effAtk *= 1.5;
    }

    let effDef = target.baseDef + (target.defBuffTimer > 0 ? target.defBuffAmt : 0);
    if (target.defShredTimer > 0) effDef *= 0.75;

    const isMagic = forceMagic || attacker.dmgType === "magic";
    let defFactor = isMagic ? 0.36 : 0.6;
    if (attacker.abilityId === "armor_piercer") defFactor *= 0.5;

    let dmg = Math.max(4, Math.round(effAtk - Math.floor(effDef * defFactor)));

    // Shield Wall 20% ranged DR
    if (isRanged && target.abilityId === "shield_wall") {
      dmg = Math.max(3, Math.round(dmg * 0.8));
    }
    // Bulwark nearby AoE DR
    if (isAoE) {
      const targetAura = this.getTeamAura(target.team);
      dmg = Math.max(3, Math.round(dmg * targetAura.aoeDR));
    }

    this.applyDamage(attacker, target, dmg, { isCrit });

    // Shadow Assassin lifesteal
    if (attacker.abilityId === "shadow_dash" && attacker.alive) {
      const heal = Math.max(4, Math.round(dmg * 0.15));
      attacker.hp = Math.min(attacker.maxHp, attacker.hp + heal);
    }
  }

  applyDamage(attacker, target, dmg, { isCrit = false, isBurn = false, silent = false } = {}) {
    if (!target.alive) return;
    let remaining = dmg;
    if (target.shield > 0) {
      const absorbed = Math.min(target.shield, remaining);
      target.shield -= absorbed;
      remaining -= absorbed;
    }
    target.hp -= remaining;
    target.flashTimer = 0.12;
    if (attacker) attacker.dmgDealt += dmg;

    if (!silent) {
      this.spawnPopup(
        target.x + (this.rng() - 0.5) * 16,
        target.y - 50,
        isCrit ? `${dmg}!` : `${dmg}`,
        isCrit ? "#fde047" : target.team === "enemy" ? "#ffffff" : "#fca5a5",
        isCrit
      );
    } else if (isBurn) {
      this.spawnPopup(target.x, target.y - 46, `${dmg}`, "#fb923c");
    }

    if (target.hp <= 0) {
      // Phoenix Empress Rebirth from Ashes!
      if (target.abilityId === "rebirth" && !target.reviveUsed) {
        target.reviveUsed = true;
        target.hp = Math.round(target.maxHp * 0.65);
        this.sfx("fire");
        this.triggerShake(0.3, 7);
        this.spawnEffect("explosion", target.x, target.y - 26, "#fb923c", 0.6, 150);
        this.spawnPopup(target.x, target.y - 72, "REBIRTH!", "#fb923c", true);
        const foes = this.actors.filter((e) => e.alive && e.team !== target.team && Math.abs(e.x - target.x) <= 150);
        const novaDmg = Math.round(240 * (target.tier === 3 ? 2.2 : target.tier === 2 ? 1.5 : 1));
        for (const f of foes) {
          this.applyDamage(target, f, novaDmg, { isCrit: false });
        }
        return;
      }

      target.hp = 0;
      target.alive = false;
      target.deathAnim = 0;
      this.spawnEffect("poof", target.x, target.y - 20, "#94a3b8", 0.35, 22);
    }
  }

  finishBattle(playerAlive, enemyAlive) {
    if (this.finished) return;
    this.finished = true;
    let won = false;
    if (enemyAlive.length === 0 && playerAlive.length > 0) {
      won = true;
    } else if (playerAlive.length === 0) {
      won = false;
    } else {
      // Time-limit tiebreaker by HP percentage remaining
      const pPct = playerAlive.reduce((s, a) => s + a.hp, 0) / Math.max(1, this.actors.filter((a) => a.team === "player").reduce((s, a) => s + a.maxHp, 0));
      const ePct = enemyAlive.reduce((s, a) => s + a.hp, 0) / Math.max(1, this.actors.filter((a) => a.team === "enemy").reduce((s, a) => s + a.maxHp, 0));
      won = pPct >= ePct;
    }

    this.sfx(won ? "victory" : "defeat");
    this.emitHud();

    // Find MVP
    const playerActors = this.actors.filter((a) => a.team === "player");
    playerActors.sort((a, b) => b.dmgDealt - a.dmgDealt);
    const mvp = playerActors[0] || null;

    this.onComplete({
      won,
      playerRemaining: playerAlive.length,
      playerTotal: playerActors.length,
      enemyRemaining: enemyAlive.length,
      enemyTotal: this.actors.filter((a) => a.team === "enemy").length,
      durationSec: Math.round(this.elapsed),
      mvp: mvp ? { name: mvp.name, tierLabel: mvp.tierLabel, dmgDealt: Math.round(mvp.dmgDealt) } : null,
      playerStates: playerActors.map((a) => ({
        instanceId: a.instanceId,
        alive: a.alive && a.hp > 0,
        hp: a.alive ? Math.max(1, Math.round(a.hp)) : 0,
        maxHp: a.maxHp,
      })),
    });
  }

  emitHud() {
    const pAll = this.actors.filter((a) => a.team === "player");
    const eAll = this.actors.filter((a) => a.team === "enemy");
    this.onHudUpdate({
      playerAlive: pAll.filter((a) => a.alive).length,
      playerTotal: pAll.length,
      enemyAlive: eAll.filter((a) => a.alive).length,
      enemyTotal: eAll.length,
      playerHpPct: Math.round((pAll.reduce((s, a) => s + Math.max(0, a.hp), 0) / Math.max(1, pAll.reduce((s, a) => s + a.maxHp, 0))) * 100),
      enemyHpPct: Math.round((eAll.reduce((s, a) => s + Math.max(0, a.hp), 0) / Math.max(1, eAll.reduce((s, a) => s + a.maxHp, 0))) * 100),
    });
  }

  triggerShake(dur, mag) {
    this.shakeTimer = Math.max(this.shakeTimer, dur);
    this.shakeMag = Math.max(this.shakeMag, mag);
  }

  spawnEffect(type, x, y, color, duration, radius, dir = 1) {
    this.effects.push({ type, x, y, color, t: 0, duration, radius, dir });
  }

  spawnLightning(x0, y0, x1, y1, color) {
    const pts = [{ x: x0, y: y0 }];
    const steps = 6;
    for (let i = 1; i < steps; i++) {
      const frac = i / steps;
      pts.push({
        x: x0 + (x1 - x0) * frac + (this.rng() - 0.5) * 26,
        y: y0 + (y1 - y0) * frac + (this.rng() - 0.5) * 14,
      });
    }
    pts.push({ x: x1, y: y1 });
    this.effects.push({ type: "lightning", pts, color, t: 0, duration: 0.24 });
  }

  spawnBeam(x0, y0, x1, y1, color) {
    this.effects.push({ type: "beam", x0, y0, x1, y1, color, t: 0, duration: 0.28 });
  }

  spawnPopup(x, y, text, color, big = false) {
    this.popups.push({ x, y, text, color, big, t: 0, duration: 0.85 });
  }

  render() {
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = false;
    ctx.save();

    if (this.shakeTimer > 0) {
      const sx = (Math.random() - 0.5) * this.shakeMag * 2;
      const sy = (Math.random() - 0.5) * this.shakeMag * 1.4;
      ctx.translate(sx, sy);
    }

    // 1. Background
    if (this.bgImg) {
      ctx.drawImage(this.bgImg, 0, 0, ARENA_W, ARENA_H);
      // Slight bottom lane readability vignette
      const grad = ctx.createLinearGradient(0, GROUND_TOP - 20, 0, ARENA_H);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(1, "rgba(0,0,0,0.22)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, GROUND_TOP - 20, ARENA_W, ARENA_H - GROUND_TOP + 20);
    } else {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(0, 0, ARENA_W, ARENA_H);
    }

    // 2. Sort actors by Y depth (painter's algorithm)
    const sorted = [...this.actors].sort((a, b) => a.y - b.y);
    for (const a of sorted) {
      if (!a.alive && a.deathAnim >= 1) continue;
      this.drawActor(ctx, a);
    }

    // 3. Projectiles
    for (const p of this.projectiles) {
      this.drawProjectile(ctx, p);
    }

    // 4. Effects
    for (const e of this.effects) {
      this.drawEffect(ctx, e);
    }

    // 5. Floating popups
    for (const pop of this.popups) {
      const alpha = Math.max(0, 1 - pop.t / pop.duration);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = pop.big ? "bold 16px 'Press Start 2P', monospace" : "bold 12px 'Press Start 2P', monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = "#000000";
      ctx.fillText(pop.text, pop.x + 2, pop.y + 2);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    }

    ctx.restore();
  }

  drawActor(ctx, a) {
    const img = this.sprites.get(a.sprite);
    const baseSize = 72 * a.scale;
    const bob = a.alive ? Math.abs(Math.sin(a.walkPhase)) * 3.5 : 0;
    const lunge = a.lungeTimer > 0 ? Math.sin((a.lungeTimer / 0.22) * Math.PI) * 14 * a.facing : 0;
    const drawX = Math.round(a.x + lunge);
    const drawY = Math.round(a.y - bob);

    ctx.save();
    if (!a.alive) {
      ctx.globalAlpha = Math.max(0, 1 - a.deathAnim);
    }

    // Ground shadow
    ctx.fillStyle = a.isBoss ? "rgba(185, 28, 28, 0.45)" : "rgba(0, 0, 0, 0.36)";
    ctx.beginPath();
    ctx.ellipse(a.x, a.y + 2, baseSize * 0.3, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tier II / III aura ring under feet
    if (a.alive && a.tier >= 2) {
      ctx.strokeStyle = a.tier === 3 ? "#fbbf24" : "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(a.x, a.y + 2, baseSize * 0.34, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw pixel sprite
    if (img) {
      ctx.save();
      ctx.translate(drawX, drawY);
      // Native player sprites face right (+1), native enemy sprites face left (-1)
      const nativeFacing = a.team === "player" ? 1 : -1;
      if (a.facing !== nativeFacing) {
        ctx.scale(-1, 1);
      }
      if (a.flashTimer > 0) {
        ctx.filter = "brightness(2.3) contrast(1.2)";
      } else if (a.slowTimer > 0) {
        ctx.filter = "hue-rotate(150deg) saturate(1.4)";
      }
      ctx.drawImage(img, -baseSize / 2, -baseSize + 6, baseSize, baseSize);
      ctx.restore();
    } else {
      ctx.fillStyle = a.team === "player" ? "#3b82f6" : "#ef4444";
      ctx.fillRect(drawX - 16, drawY - 40, 32, 40);
    }

    // HP & Shield Bar
    if (a.alive) {
      const barW = a.isBoss ? 68 : 42;
      const barH = a.isBoss ? 7 : 5;
      const bx = Math.round(a.x - barW / 2);
      const by = Math.round(a.y - baseSize + 2);

      ctx.fillStyle = "#090d16";
      ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
      const hpRatio = Math.max(0, a.hp / a.maxHp);
      ctx.fillStyle = a.team === "player" ? (hpRatio > 0.35 ? "#22c55e" : "#facc15") : (a.isBoss ? "#dc2626" : "#ef4444");
      ctx.fillRect(bx, by, Math.round(barW * hpRatio), barH);

      if (a.shield > 0) {
        const shRatio = Math.min(1, a.shield / a.maxHp);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(bx, by - 3, Math.max(4, Math.round(barW * shRatio)), 2);
      }

      // Status micro-icons
      if (a.burnTimer > 0) {
        ctx.fillStyle = "#f97316";
        ctx.fillRect(bx + barW + 3, by, 5, 5);
      }
      if (a.stunTimer > 0) {
        ctx.fillStyle = "#fde047";
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "center";
        ctx.fillText("★", a.x, by - 4);
      }
      if (a.tier >= 2) {
        ctx.fillStyle = a.tier === 3 ? "#fbbf24" : "#e2e8f0";
        ctx.font = "bold 9px monospace";
        ctx.textAlign = "center";
        ctx.fillText(a.tierLabel, a.x, by - 4);
      }
    }

    ctx.restore();
  }

  drawProjectile(ctx, p) {
    const x = p.x0 + (p.x1 - p.x0) * p.t;
    const y = p.y0 + (p.y1 - p.y0) * p.t - Math.sin(p.t * Math.PI) * p.arc;
    const dir = p.x1 >= p.x0 ? 1 : -1;

    ctx.save();
    if (p.style === "arrow" || p.style === "bolt") {
      ctx.strokeStyle = p.style === "bolt" ? "#e2e8f0" : "#fde68a";
      ctx.lineWidth = p.style === "bolt" ? 3 : 2;
      ctx.beginPath();
      ctx.moveTo(x - dir * 10, y);
      ctx.lineTo(x + dir * 6, y);
      ctx.stroke();
    } else if (p.style === "fireball" || p.style === "phoenix_bolt") {
      ctx.fillStyle = "#f97316";
      ctx.fillRect(x - 6, y - 6, 12, 12);
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(x - 3, y - 3, 6, 6);
    } else if (p.style === "ice_lance") {
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(x - 8, y - 3, 16, 6);
      ctx.fillStyle = "#e0f2fe";
      ctx.fillRect(x - 4, y - 2, 8, 4);
    } else if (p.style === "cannonball") {
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f97316";
      ctx.fillRect(x - dir * 8, y - 2, 4, 4);
    } else if (p.style === "arcane_orb") {
      ctx.fillStyle = "#a855f7";
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e9d5ff";
      ctx.fillRect(x - 2, y - 2, 4, 4);
    } else {
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(x - 3, y - 3, 6, 6);
    }
    ctx.restore();
  }

  drawEffect(ctx, e) {
    const prog = e.t / e.duration;
    const alpha = Math.max(0, 1 - prog);
    ctx.save();
    ctx.globalAlpha = alpha;

    if (e.type === "explosion" || e.type === "nova") {
      const r = e.radius * (0.35 + prog * 0.65);
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(e.x, e.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = e.color;
      ctx.globalAlpha = alpha * 0.32;
      ctx.beginPath();
      ctx.arc(e.x, e.y, r * 0.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (e.type === "heal_ring") {
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(e.x, e.y - prog * 16, e.radius * (0.6 + prog * 0.4), 0, Math.PI * 2);
      ctx.stroke();
    } else if (e.type === "slash") {
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      const startAng = e.dir > 0 ? -0.9 : Math.PI - 0.9;
      ctx.arc(e.x, e.y, e.radius * 0.7, startAng, startAng + 1.8);
      ctx.stroke();
    } else if (e.type === "frost" || e.type === "hit_spark" || e.type === "poof") {
      ctx.fillStyle = e.color;
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + prog * 1.4;
        const dist = e.radius * prog;
        ctx.fillRect(e.x + Math.cos(ang) * dist - 3, e.y + Math.sin(ang) * dist - 3, 6, 6);
      }
    } else if (e.type === "lightning") {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 5;
      ctx.beginPath();
      e.pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.stroke();
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    } else if (e.type === "beam") {
      ctx.strokeStyle = e.color;
      ctx.lineWidth = 7 * alpha;
      ctx.beginPath();
      ctx.moveTo(e.x0, e.y0);
      ctx.lineTo(e.x1, e.y1);
      ctx.stroke();
    } else if (e.type === "breath") {
      ctx.fillStyle = e.color;
      ctx.globalAlpha = alpha * 0.55;
      ctx.beginPath();
      ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x + e.dir * e.radius, e.y - 34);
      ctx.lineTo(e.x + e.dir * e.radius, e.y + 34);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.globalAlpha = alpha * 0.65;
      ctx.beginPath();
      ctx.moveTo(e.x, e.y);
      ctx.lineTo(e.x + e.dir * (e.radius * 0.7), e.y - 16);
      ctx.lineTo(e.x + e.dir * (e.radius * 0.7), e.y + 16);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }
}
