// 25 Player Troops (5 per Star Tier, 1★–5★)
// Exact stats, ranges, combat power (CP) and abilities per approved Game Design Document.

export const STAR_META = {
  1: { label: "1★ Basic", color: "#94a3b8", bg: "#1e293b", timerSec: 24 },
  2: { label: "2★ Corps", color: "#4ade80", bg: "#143524", timerSec: 30 },
  3: { label: "3★ Arcane", color: "#60a5fa", bg: "#172554", timerSec: 35 },
  4: { label: "4★ Heroic", color: "#c084fc", bg: "#3b1764", timerSec: 45 },
  5: { label: "5★ Mythic", color: "#fbbf24", bg: "#451a03", timerSec: 54 },
};

export const MERGE_TIERS = {
  1: { label: "", hpMult: 1.0, atkMult: 1.0, defMult: 1.0, cpMult: 1.0, scaleBonus: 1.0 },
  2: { label: "★★", hpMult: 1.85, atkMult: 1.85, defMult: 1.3, cpMult: 2.1, scaleBonus: 1.12 },
  3: { label: "★★★", hpMult: 3.3, atkMult: 3.3, defMult: 1.65, cpMult: 4.0, scaleBonus: 1.24 },
};

export const TROOPS = [
  // ==================== 1-STAR ====================
  {
    id: "sword_shield", name: "Sword & Shieldman", stars: 1, role: "Tank",
    hp: 240, def: 16, atk: 20, dmgType: "physical", range: 46, atkSpd: 1.0, moveSpd: 58, cp: 105,
    sprite: "assets/sprites/sword_shield.png", scale: 1.0, vfx: "slash",
    abilityId: "shield_wall", abilityName: "Shield Wall",
    abilityDesc: "Takes 20% less damage from ranged attacks.",
    tags: ["melee", "tank"]
  },
  {
    id: "spearman", name: "Spearman", stars: 1, role: "Reach",
    hp: 195, def: 11, atk: 25, dmgType: "physical", range: 72, atkSpd: 1.0, moveSpd: 60, cp: 105,
    sprite: "assets/sprites/spearman.png", scale: 1.0, vfx: "thrust",
    abilityId: "anti_charge", abilityName: "Anti-Charge",
    abilityDesc: "Deals +40% bonus damage to fast melee and cavalry foes.",
    tags: ["melee", "reach"]
  },
  {
    id: "militia_axeman", name: "Militia Axeman", stars: 1, role: "Bruiser",
    hp: 205, def: 8, atk: 30, dmgType: "physical", range: 48, atkSpd: 0.9, moveSpd: 60, cp: 105,
    sprite: "assets/sprites/militia_axeman.png", scale: 1.0, vfx: "heavy_slash",
    abilityId: "fierce_cleave", abilityName: "Fierce Cleave",
    abilityDesc: "Every 3rd strike deals +35% bonus damage.",
    tags: ["melee"]
  },
  {
    id: "pebble_slinger", name: "Pebble Slinger", stars: 1, role: "Ranged",
    hp: 135, def: 5, atk: 22, dmgType: "physical", range: 195, atkSpd: 1.15, moveSpd: 64, cp: 100,
    sprite: "assets/sprites/pebble_slinger.png", scale: 0.96, vfx: "stone",
    abilityId: "daze_shot", abilityName: "Daze Shot",
    abilityDesc: "20% chance on hit to stun target for 0.6s.",
    tags: ["ranged"]
  },
  {
    id: "camp_medic", name: "Camp Medic", stars: 1, role: "Healer",
    hp: 150, def: 6, atk: 12, healAmt: 24, dmgType: "magic", range: 175, atkSpd: 0.85, moveSpd: 58, cp: 105,
    sprite: "assets/sprites/camp_medic.png", scale: 0.96, vfx: "heal",
    abilityId: "first_aid", abilityName: "First Aid",
    abilityDesc: "Restores 24 HP to the most injured ally every attack cycle.",
    tags: ["ranged", "healer"]
  },

  // ==================== 2-STAR ====================
  {
    id: "light_cavalry", name: "Light Cavalry", stars: 2, role: "Charger",
    hp: 340, def: 18, atk: 42, dmgType: "physical", range: 54, atkSpd: 1.1, moveSpd: 94, cp: 190,
    sprite: "assets/sprites/light_cavalry.png", scale: 1.12, vfx: "lance",
    abilityId: "vanguard_charge", abilityName: "Vanguard Impact",
    abilityDesc: "Moves 50% faster; first hit deals 1.8x damage & knockback.",
    tags: ["melee", "fast", "cavalry"]
  },
  {
    id: "longbow_archer", name: "Longbow Archer", stars: 2, role: "Marksman",
    hp: 210, def: 8, atk: 38, dmgType: "physical", range: 265, atkSpd: 1.1, moveSpd: 62, cp: 185,
    sprite: "assets/sprites/longbow_archer.png", scale: 1.0, vfx: "arrow",
    abilityId: "eagle_eye", abilityName: "Eagle Eye",
    abilityDesc: "25% critical hit chance dealing 1.5x damage.",
    tags: ["ranged"]
  },
  {
    id: "heavy_crossbow", name: "Heavy Crossbowman", stars: 2, role: "Sniper",
    hp: 230, def: 11, atk: 48, dmgType: "physical", range: 240, atkSpd: 0.8, moveSpd: 56, cp: 185,
    sprite: "assets/sprites/heavy_crossbow.png", scale: 1.0, vfx: "bolt",
    abilityId: "armor_piercer", abilityName: "Armor Piercer",
    abilityDesc: "High-velocity steel bolts ignore 50% of enemy DEF.",
    tags: ["ranged"]
  },
  {
    id: "iron_halberdier", name: "Iron Halberdier", stars: 2, role: "Sweeper",
    hp: 390, def: 22, atk: 36, dmgType: "physical", range: 68, atkSpd: 0.85, moveSpd: 56, cp: 190,
    sprite: "assets/sprites/iron_halberdier.png", scale: 1.06, vfx: "cleave",
    abilityId: "frontline_cleave", abilityName: "Frontline Cleave",
    abilityDesc: "Wide halberd sweep deals 70% splash damage within 48px.",
    tags: ["melee", "reach"]
  },
  {
    id: "battle_cleric", name: "Battle Cleric", stars: 2, role: "Healer",
    hp: 250, def: 12, atk: 20, healAmt: 38, dmgType: "magic", range: 195, atkSpd: 0.8, moveSpd: 56, cp: 180,
    sprite: "assets/sprites/battle_cleric.png", scale: 1.02, vfx: "holy_heal",
    abilityId: "blessing_aura", abilityName: "Blessing Aura",
    abilityDesc: "Heals up to 2 injured allies (+38 HP) & grants +6 DEF for 3s.",
    tags: ["ranged", "healer"]
  },

  // ==================== 3-STAR ====================
  {
    id: "fire_mage", name: "Fire Mage", stars: 3, role: "AoE Mage",
    hp: 300, def: 12, atk: 68, dmgType: "magic", range: 235, atkSpd: 0.8, moveSpd: 58, cp: 310,
    sprite: "assets/sprites/fire_mage.png", scale: 1.04, vfx: "fireball",
    abilityId: "ignite", abilityName: "Ignite",
    abilityDesc: "Explosive fireball (AoE 68px) applies Burn (12 dmg/s for 3s).",
    tags: ["ranged", "magic"]
  },
  {
    id: "ice_mage", name: "Ice Mage", stars: 3, role: "Control",
    hp: 315, def: 14, atk: 56, dmgType: "magic", range: 240, atkSpd: 0.9, moveSpd: 58, cp: 305,
    sprite: "assets/sprites/ice_mage.png", scale: 1.04, vfx: "ice_lance",
    abilityId: "deep_freeze", abilityName: "Deep Freeze",
    abilityDesc: "Slows targets by 35% (2.5s); every 4th cast freezes target 1.2s.",
    tags: ["ranged", "magic"]
  },
  {
    id: "lightning_mage", name: "Lightning Mage", stars: 3, role: "Chain Mage",
    hp: 290, def: 11, atk: 62, dmgType: "magic", range: 245, atkSpd: 0.95, moveSpd: 58, cp: 310,
    sprite: "assets/sprites/lightning_mage.png", scale: 1.04, vfx: "lightning",
    abilityId: "chain_lightning", abilityName: "Chain Bolt",
    abilityDesc: "Sky lightning arcs across up to 3 foes (100% → 70% → 50%).",
    tags: ["ranged", "magic"]
  },
  {
    id: "tower_shield_knight", name: "Tower Shield Knight", stars: 3, role: "Fortress",
    hp: 660, def: 36, atk: 44, dmgType: "physical", range: 50, atkSpd: 0.85, moveSpd: 52, cp: 300,
    sprite: "assets/sprites/tower_shield_knight.png", scale: 1.1, vfx: "heavy_slash",
    abilityId: "bulwark", abilityName: "Bulwark",
    abilityDesc: "Starts with +120 HP Shield; cuts AoE dmg to nearby allies by 15%.",
    tags: ["melee", "tank"]
  },
  {
    id: "shadow_assassin", name: "Shadow Assassin", stars: 3, role: "Assassin",
    hp: 360, def: 14, atk: 74, dmgType: "physical", range: 50, atkSpd: 1.35, moveSpd: 96, cp: 305,
    sprite: "assets/sprites/shadow_assassin.png", scale: 1.02, vfx: "shadow_slash",
    abilityId: "shadow_dash", abilityName: "Shadow Dash",
    abilityDesc: "Rapid dash, 35% Crit chance, and 15% Lifesteal on every strike.",
    tags: ["melee", "fast"]
  },

  // ==================== 4-STAR ====================
  {
    id: "royal_paladin", name: "Royal Paladin", stars: 4, role: "Holy Tank",
    hp: 980, def: 48, atk: 76, dmgType: "physical", range: 56, atkSpd: 0.95, moveSpd: 62, cp: 495,
    sprite: "assets/sprites/royal_paladin.png", scale: 1.14, vfx: "holy_slash",
    abilityId: "sacred_aegis", abilityName: "Sacred Aegis",
    abilityDesc: "Every 4th strike emits a holy wave healing nearby allies (+85 HP).",
    tags: ["melee", "tank"]
  },
  {
    id: "siege_cannon", name: "Siege Cannon", stars: 4, role: "Artillery",
    hp: 490, def: 22, atk: 128, dmgType: "physical", range: 315, atkSpd: 0.55, moveSpd: 40, cp: 500,
    sprite: "assets/sprites/siege_cannon.png", scale: 1.16, vfx: "cannonball",
    abilityId: "shrapnel_blast", abilityName: "Shrapnel Blast",
    abilityDesc: "Huge 88px AoE + knockback; shatters enemy DEF by 25% for 3s.",
    tags: ["ranged", "siege"]
  },
  {
    id: "sky_valkyrie", name: "Sky Valkyrie", stars: 4, role: "Lancer",
    hp: 720, def: 30, atk: 96, dmgType: "physical", range: 76, atkSpd: 1.15, moveSpd: 92, cp: 490,
    sprite: "assets/sprites/sky_valkyrie.png", scale: 1.16, vfx: "holy_lance",
    abilityId: "valkyrie_aura", abilityName: "Valkyrie Descent",
    abilityDesc: "Pierces 2 foes; +30% vs ranged/mages & +15% ally attack speed.",
    tags: ["melee", "fast", "reach"]
  },
  {
    id: "arcane_warlock", name: "Arcane Warlock", stars: 4, role: "Curse Mage",
    hp: 480, def: 20, atk: 104, dmgType: "magic", range: 255, atkSpd: 0.9, moveSpd: 58, cp: 485,
    sprite: "assets/sprites/arcane_warlock.png", scale: 1.08, vfx: "arcane_orb",
    abilityId: "soul_vortex", abilityName: "Soul Vortex",
    abilityDesc: "Every 3rd cast detonates an AoE curse lowering enemy ATK by 20%.",
    tags: ["ranged", "magic"]
  },
  {
    id: "iron_golem", name: "Iron Golem", stars: 4, role: "Juggernaut",
    hp: 1220, def: 56, atk: 82, dmgType: "physical", range: 54, atkSpd: 0.65, moveSpd: 46, cp: 490,
    sprite: "assets/sprites/iron_golem.png", scale: 1.22, vfx: "quake",
    abilityId: "quake_stomp", abilityName: "Quake Stomp",
    abilityDesc: "Stun-immune; every 3rd slam hits AoE (65px) and stuns for 1s.",
    tags: ["melee", "tank", "immune_stun"]
  },

  // ==================== 5-STAR ====================
  {
    id: "archangel", name: "Archangel", stars: 5, role: "Celestial",
    hp: 1350, def: 55, atk: 125, dmgType: "magic", range: 210, atkSpd: 1.0, moveSpd: 72, cp: 800,
    sprite: "assets/sprites/archangel.png", scale: 1.22, vfx: "celestial_beam",
    abilityId: "divine_grace", abilityName: "Divine Resurrection",
    abilityDesc: "Heals team (+95 HP) every 3rd cast; revives first fallen ally at 50% HP!",
    tags: ["ranged", "magic", "legend"]
  },
  {
    id: "red_dragon", name: "Ancient Red Dragon", stars: 5, role: "Dragon",
    hp: 1620, def: 62, atk: 160, dmgType: "magic", range: 190, atkSpd: 0.8, moveSpd: 64, cp: 810,
    sprite: "assets/sprites/red_dragon.png", scale: 1.32, vfx: "dragon_breath",
    abilityId: "inferno_breath", abilityName: "Inferno Breath",
    abilityDesc: "Sweeping 125px dragonfire cone dealing massive AoE + 25/s Burn.",
    tags: ["ranged", "magic", "legend"]
  },
  {
    id: "storm_titan", name: "Storm Titan", stars: 5, role: "Colossus",
    hp: 1850, def: 72, atk: 145, dmgType: "physical", range: 78, atkSpd: 0.75, moveSpd: 54, cp: 800,
    sprite: "assets/sprites/storm_titan.png", scale: 1.28, vfx: "thunder_hammer",
    abilityId: "tempest_call", abilityName: "Tempest Call",
    abilityDesc: "Every 3rd smash calls 4 sky lightning bolts (heavy AoE + 0.8s stun).",
    tags: ["melee", "tank", "immune_stun", "legend"]
  },
  {
    id: "phoenix_empress", name: "Phoenix Empress", stars: 5, role: "Sorceress",
    hp: 980, def: 38, atk: 168, dmgType: "magic", range: 275, atkSpd: 1.0, moveSpd: 64, cp: 790,
    sprite: "assets/sprites/phoenix_empress.png", scale: 1.2, vfx: "phoenix_bolt",
    abilityId: "rebirth", abilityName: "Rebirth from Ashes",
    abilityDesc: "Twin AoE firebolts; on death once, explodes (240 AoE) & revives at 65% HP!",
    tags: ["ranged", "magic", "legend"]
  },
  {
    id: "imperial_knight", name: "Grand Imperial Knight", stars: 5, role: "Commander",
    hp: 1580, def: 68, atk: 155, dmgType: "physical", range: 64, atkSpd: 1.1, moveSpd: 68, cp: 795,
    sprite: "assets/sprites/imperial_knight.png", scale: 1.24, vfx: "royal_wave",
    abilityId: "royal_banner", abilityName: "Royal Banner",
    abilityDesc: "Global aura: grants ALL friendly troops +18% ATK & +12% Attack Speed!",
    tags: ["melee", "tank", "legend"]
  },
];

export const TROOP_BY_ID = Object.fromEntries(TROOPS.map((t) => [t.id, t]));

export function getTroopsByStar(star) {
  return TROOPS.filter((t) => t.stars === star);
}

export function computeUnitStats(troopId, tier = 1) {
  const base = TROOP_BY_ID[troopId];
  const m = MERGE_TIERS[tier] || MERGE_TIERS[1];
  return {
    ...base,
    tier,
    tierLabel: m.label,
    maxHp: Math.round(base.hp * m.hpMult),
    atk: Math.round(base.atk * m.atkMult),
    def: Math.round(base.def * m.defMult),
    healAmt: base.healAmt ? Math.round(base.healAmt * m.atkMult) : 0,
    cp: Math.round(base.cp * m.cpMult),
    scale: +(base.scale * m.scaleBonus).toFixed(2),
  };
}
