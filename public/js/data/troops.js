// 40 Player Troops (v2.0: 8 per Star Tier, 1★–5★)
// Balanced across Warlord (Melee/Tank/Siege), Grand Archmage (Magic/Ranged/Support), and Shadow Master (Fast/Crit/Poison).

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
  // ==================== 1-STAR (8 TROOPS) ====================
  {
    id: "sword_shield", name: "Sword & Shieldman", stars: 1, role: "Tank", synergy: "warlord",
    hp: 240, def: 16, atk: 20, dmgType: "physical", range: 46, atkSpd: 1.0, moveSpd: 58, cp: 105,
    sprite: "assets/sprites/sword_shield.png", scale: 1.0, vfx: "slash",
    abilityId: "shield_wall", abilityName: "Shield Wall",
    abilityDesc: "Takes 20% less damage from ranged attacks.",
    tags: ["melee", "tank"]
  },
  {
    id: "spearman", name: "Spearman", stars: 1, role: "Reach", synergy: "warlord",
    hp: 195, def: 11, atk: 25, dmgType: "physical", range: 72, atkSpd: 1.0, moveSpd: 60, cp: 105,
    sprite: "assets/sprites/spearman.png", scale: 1.0, vfx: "thrust",
    abilityId: "anti_charge", abilityName: "Anti-Charge",
    abilityDesc: "Deals +40% bonus damage to fast melee and cavalry foes.",
    tags: ["melee", "reach"]
  },
  {
    id: "militia_axeman", name: "Militia Axeman", stars: 1, role: "Bruiser", synergy: "warlord",
    hp: 205, def: 8, atk: 30, dmgType: "physical", range: 48, atkSpd: 0.9, moveSpd: 60, cp: 105,
    sprite: "assets/sprites/militia_axeman.png", scale: 1.0, vfx: "heavy_slash",
    abilityId: "fierce_cleave", abilityName: "Fierce Cleave",
    abilityDesc: "Every 3rd strike deals +35% bonus damage.",
    tags: ["melee"]
  },
  {
    id: "pebble_slinger", name: "Pebble Slinger", stars: 1, role: "Ranged", synergy: "archmage",
    hp: 135, def: 5, atk: 22, dmgType: "physical", range: 195, atkSpd: 1.15, moveSpd: 64, cp: 100,
    sprite: "assets/sprites/pebble_slinger.png", scale: 0.96, vfx: "stone",
    abilityId: "daze_shot", abilityName: "Daze Shot",
    abilityDesc: "20% chance on hit to stun target for 0.6s.",
    tags: ["ranged"]
  },
  {
    id: "camp_medic", name: "Camp Medic", stars: 1, role: "Healer", synergy: "archmage",
    hp: 150, def: 6, atk: 12, healAmt: 24, dmgType: "magic", range: 175, atkSpd: 0.85, moveSpd: 58, cp: 105,
    sprite: "assets/sprites/camp_medic.png", scale: 0.96, vfx: "heal",
    abilityId: "first_aid", abilityName: "First Aid",
    abilityDesc: "Restores 24 HP to the most injured ally every attack cycle.",
    tags: ["ranged", "healer"]
  },
  {
    id: "buckler_recruit", name: "Buckler Recruit", stars: 1, role: "Shield", synergy: "warlord",
    hp: 225, def: 18, atk: 18, dmgType: "physical", range: 44, atkSpd: 1.0, moveSpd: 58, cp: 105,
    sprite: "assets/sprites/buckler_recruit.png", scale: 1.0, vfx: "slash",
    abilityId: "iron_guard", abilityName: "Iron Guard",
    abilityDesc: "Starts every battle with a +50 HP protective shield.",
    tags: ["melee", "tank"]
  },
  {
    id: "apprentice_mage", name: "Apprentice Mage", stars: 1, role: "Caster", synergy: "archmage",
    hp: 130, def: 5, atk: 25, dmgType: "magic", range: 205, atkSpd: 0.95, moveSpd: 58, cp: 105,
    sprite: "assets/sprites/apprentice_mage.png", scale: 0.98, vfx: "arcane_orb",
    abilityId: "arcane_spark", abilityName: "Arcane Spark",
    abilityDesc: "Magic bolt ignores 40% DEF and splashes 35% AoE damage (38px).",
    tags: ["ranged", "magic"]
  },
  {
    id: "night_scout", name: "Night Scout", stars: 1, role: "Scout", synergy: "shadow",
    hp: 155, def: 6, atk: 26, dmgType: "physical", range: 46, atkSpd: 1.3, moveSpd: 92, cp: 105,
    sprite: "assets/sprites/night_scout.png", scale: 0.98, vfx: "shadow_slash",
    abilityId: "quick_ambush", abilityName: "Quick Ambush",
    abilityDesc: "Rapid speed (1.3/s) with 25% critical hit chance.",
    tags: ["melee", "fast", "shadow"]
  },

  // ==================== 2-STAR (8 TROOPS) ====================
  {
    id: "light_cavalry", name: "Light Cavalry", stars: 2, role: "Charger", synergy: "warlord",
    hp: 340, def: 18, atk: 42, dmgType: "physical", range: 54, atkSpd: 1.1, moveSpd: 94, cp: 190,
    sprite: "assets/sprites/light_cavalry.png", scale: 1.12, vfx: "lance",
    abilityId: "vanguard_charge", abilityName: "Vanguard Impact",
    abilityDesc: "Moves 50% faster; first hit deals 1.8x damage & knockback.",
    tags: ["melee", "fast", "cavalry"]
  },
  {
    id: "longbow_archer", name: "Longbow Archer", stars: 2, role: "Marksman", synergy: "archmage",
    hp: 210, def: 8, atk: 38, dmgType: "physical", range: 265, atkSpd: 1.1, moveSpd: 62, cp: 185,
    sprite: "assets/sprites/longbow_archer.png", scale: 1.0, vfx: "arrow",
    abilityId: "eagle_eye", abilityName: "Eagle Eye",
    abilityDesc: "25% critical hit chance dealing 1.5x damage.",
    tags: ["ranged"]
  },
  {
    id: "heavy_crossbow", name: "Heavy Crossbowman", stars: 2, role: "Sniper", synergy: "warlord",
    hp: 230, def: 11, atk: 48, dmgType: "physical", range: 240, atkSpd: 0.8, moveSpd: 56, cp: 185,
    sprite: "assets/sprites/heavy_crossbow.png", scale: 1.0, vfx: "bolt",
    abilityId: "armor_piercer", abilityName: "Armor Piercer",
    abilityDesc: "High-velocity steel bolts ignore 50% of enemy DEF.",
    tags: ["ranged"]
  },
  {
    id: "iron_halberdier", name: "Iron Halberdier", stars: 2, role: "Sweeper", synergy: "warlord",
    hp: 390, def: 22, atk: 36, dmgType: "physical", range: 68, atkSpd: 0.85, moveSpd: 56, cp: 190,
    sprite: "assets/sprites/iron_halberdier.png", scale: 1.06, vfx: "cleave",
    abilityId: "frontline_cleave", abilityName: "Frontline Cleave",
    abilityDesc: "Wide halberd sweep deals 70% splash damage within 48px.",
    tags: ["melee", "reach"]
  },
  {
    id: "battle_cleric", name: "Battle Cleric", stars: 2, role: "Healer", synergy: "archmage",
    hp: 250, def: 12, atk: 20, healAmt: 38, dmgType: "magic", range: 195, atkSpd: 0.8, moveSpd: 56, cp: 180,
    sprite: "assets/sprites/battle_cleric.png", scale: 1.02, vfx: "holy_heal",
    abilityId: "blessing_aura", abilityName: "Blessing Aura",
    abilityDesc: "Heals up to 2 injured allies (+38 HP) & grants +6 DEF for 3s.",
    tags: ["ranged", "healer"]
  },
  {
    id: "battering_ram", name: "Battering Ram", stars: 2, role: "Siege", synergy: "warlord",
    hp: 430, def: 24, atk: 38, dmgType: "physical", range: 48, atkSpd: 0.7, moveSpd: 48, cp: 190,
    sprite: "assets/sprites/battering_ram.png", scale: 1.12, vfx: "quake",
    abilityId: "wall_breaker", abilityName: "Wall Breaker",
    abilityDesc: "Stun-immune; rams foes backward and shreds DEF by 20% (3s).",
    tags: ["melee", "tank", "siege", "immune_stun"]
  },
  {
    id: "ember_adept", name: "Ember Adept", stars: 2, role: "Fire Caster", synergy: "archmage",
    hp: 215, def: 9, atk: 40, dmgType: "magic", range: 225, atkSpd: 0.95, moveSpd: 58, cp: 185,
    sprite: "assets/sprites/ember_adept.png", scale: 1.02, vfx: "fireball",
    abilityId: "cinder_bolt", abilityName: "Cinder Bolt",
    abilityDesc: "Applies Burn (8 dmg/s for 3s) & empowers nearby allies +10% ATK.",
    tags: ["ranged", "magic"]
  },
  {
    id: "venom_rogue", name: "Venom Rogue", stars: 2, role: "Skirmisher", synergy: "shadow",
    hp: 225, def: 9, atk: 36, dmgType: "physical", range: 160, atkSpd: 1.2, moveSpd: 78, cp: 185,
    sprite: "assets/sprites/venom_rogue.png", scale: 1.0, vfx: "venom_dart",
    abilityId: "toxic_darts", abilityName: "Toxic Darts",
    abilityDesc: "Poisons target (10 dmg/s for 3s) and slows movement by 20%.",
    tags: ["ranged", "fast", "shadow"]
  },

  // ==================== 3-STAR (8 TROOPS) ====================
  {
    id: "fire_mage", name: "Fire Mage", stars: 3, role: "AoE Mage", synergy: "archmage",
    hp: 300, def: 12, atk: 68, dmgType: "magic", range: 235, atkSpd: 0.8, moveSpd: 58, cp: 310,
    sprite: "assets/sprites/fire_mage.png", scale: 1.04, vfx: "fireball",
    abilityId: "ignite", abilityName: "Ignite",
    abilityDesc: "Explosive fireball (AoE 68px) applies Burn (12 dmg/s for 3s).",
    tags: ["ranged", "magic"]
  },
  {
    id: "ice_mage", name: "Ice Mage", stars: 3, role: "Control", synergy: "archmage",
    hp: 315, def: 14, atk: 56, dmgType: "magic", range: 240, atkSpd: 0.9, moveSpd: 58, cp: 305,
    sprite: "assets/sprites/ice_mage.png", scale: 1.04, vfx: "ice_lance",
    abilityId: "deep_freeze", abilityName: "Deep Freeze",
    abilityDesc: "Slows targets by 35% (2.5s); every 4th cast freezes target 1.2s.",
    tags: ["ranged", "magic"]
  },
  {
    id: "lightning_mage", name: "Lightning Mage", stars: 3, role: "Chain Mage", synergy: "archmage",
    hp: 290, def: 11, atk: 62, dmgType: "magic", range: 245, atkSpd: 0.95, moveSpd: 58, cp: 310,
    sprite: "assets/sprites/lightning_mage.png", scale: 1.04, vfx: "lightning",
    abilityId: "chain_lightning", abilityName: "Chain Bolt",
    abilityDesc: "Sky lightning arcs across up to 3 foes (100% → 70% → 50%).",
    tags: ["ranged", "magic"]
  },
  {
    id: "tower_shield_knight", name: "Tower Shield Knight", stars: 3, role: "Fortress", synergy: "warlord",
    hp: 660, def: 36, atk: 44, dmgType: "physical", range: 50, atkSpd: 0.85, moveSpd: 52, cp: 300,
    sprite: "assets/sprites/tower_shield_knight.png", scale: 1.1, vfx: "heavy_slash",
    abilityId: "bulwark", abilityName: "Bulwark",
    abilityDesc: "Starts with +120 HP Shield; cuts AoE dmg to nearby allies by 15%.",
    tags: ["melee", "tank"]
  },
  {
    id: "shadow_assassin", name: "Shadow Assassin", stars: 3, role: "Assassin", synergy: "shadow",
    hp: 360, def: 14, atk: 74, dmgType: "physical", range: 50, atkSpd: 1.35, moveSpd: 96, cp: 305,
    sprite: "assets/sprites/shadow_assassin.png", scale: 1.02, vfx: "shadow_slash",
    abilityId: "shadow_dash", abilityName: "Shadow Dash",
    abilityDesc: "Rapid dash, 35% Crit chance, and 15% Lifesteal on every strike.",
    tags: ["melee", "fast", "shadow"]
  },
  {
    id: "viking_berserker", name: "Viking Berserker", stars: 3, role: "Berserker", synergy: "warlord",
    hp: 520, def: 18, atk: 66, dmgType: "physical", range: 50, atkSpd: 1.15, moveSpd: 70, cp: 305,
    sprite: "assets/sprites/viking_berserker.png", scale: 1.08, vfx: "heavy_slash",
    abilityId: "blood_fury", abilityName: "Blood Fury",
    abilityDesc: "Gains up to +45% ATK & +25% Attack Speed as HP drops.",
    tags: ["melee"]
  },
  {
    id: "gale_ranger", name: "Gale Ranger", stars: 3, role: "Multi-Shot", synergy: "archmage",
    hp: 295, def: 12, atk: 52, dmgType: "physical", range: 270, atkSpd: 1.2, moveSpd: 68, cp: 305,
    sprite: "assets/sprites/gale_ranger.png", scale: 1.04, vfx: "arrow",
    abilityId: "twin_volley", abilityName: "Twin Volley",
    abilityDesc: "Fires 2 wind arrows simultaneously hitting up to 2 targets.",
    tags: ["ranged", "fast"]
  },
  {
    id: "phantom_blade", name: "Phantom Blade", stars: 3, role: "Duelist", synergy: "shadow",
    hp: 410, def: 18, atk: 70, dmgType: "physical", range: 54, atkSpd: 1.3, moveSpd: 92, cp: 310,
    sprite: "assets/sprites/phantom_blade.png", scale: 1.06, vfx: "shadow_slash",
    abilityId: "mirage_strike", abilityName: "Mirage Strike",
    abilityDesc: "25% chance to evade incoming attacks and counter-slash!",
    tags: ["melee", "fast", "shadow"]
  },

  // ==================== 4-STAR (8 TROOPS) ====================
  {
    id: "royal_paladin", name: "Royal Paladin", stars: 4, role: "Holy Tank", synergy: "warlord",
    hp: 980, def: 48, atk: 76, dmgType: "physical", range: 56, atkSpd: 0.95, moveSpd: 62, cp: 495,
    sprite: "assets/sprites/royal_paladin.png", scale: 1.14, vfx: "holy_slash",
    abilityId: "sacred_aegis", abilityName: "Sacred Aegis",
    abilityDesc: "Every 4th strike emits a holy wave healing nearby allies (+85 HP).",
    tags: ["melee", "tank"]
  },
  {
    id: "siege_cannon", name: "Siege Cannon", stars: 4, role: "Artillery", synergy: "warlord",
    hp: 490, def: 22, atk: 128, dmgType: "physical", range: 315, atkSpd: 0.55, moveSpd: 40, cp: 500,
    sprite: "assets/sprites/siege_cannon.png", scale: 1.16, vfx: "cannonball",
    abilityId: "shrapnel_blast", abilityName: "Shrapnel Blast",
    abilityDesc: "Huge 88px AoE + knockback; shatters enemy DEF by 25% for 3s.",
    tags: ["ranged", "siege"]
  },
  {
    id: "sky_valkyrie", name: "Sky Valkyrie", stars: 4, role: "Lancer", synergy: "shadow",
    hp: 720, def: 30, atk: 96, dmgType: "physical", range: 76, atkSpd: 1.15, moveSpd: 92, cp: 490,
    sprite: "assets/sprites/sky_valkyrie.png", scale: 1.16, vfx: "holy_lance",
    abilityId: "valkyrie_aura", abilityName: "Valkyrie Descent",
    abilityDesc: "Pierces 2 foes; +30% vs ranged/mages & +15% ally attack speed.",
    tags: ["melee", "fast", "reach"]
  },
  {
    id: "arcane_warlock", name: "Arcane Warlock", stars: 4, role: "Curse Mage", synergy: "archmage",
    hp: 480, def: 20, atk: 104, dmgType: "magic", range: 255, atkSpd: 0.9, moveSpd: 58, cp: 485,
    sprite: "assets/sprites/arcane_warlock.png", scale: 1.08, vfx: "arcane_orb",
    abilityId: "soul_vortex", abilityName: "Soul Vortex",
    abilityDesc: "Every 3rd cast detonates an AoE curse lowering enemy ATK by 20%.",
    tags: ["ranged", "magic"]
  },
  {
    id: "iron_golem", name: "Iron Golem", stars: 4, role: "Juggernaut", synergy: "warlord",
    hp: 1220, def: 56, atk: 82, dmgType: "physical", range: 54, atkSpd: 0.65, moveSpd: 46, cp: 490,
    sprite: "assets/sprites/iron_golem.png", scale: 1.22, vfx: "quake",
    abilityId: "quake_stomp", abilityName: "Quake Stomp",
    abilityDesc: "Stun-immune; every 3rd slam hits AoE (65px) and stuns for 1s.",
    tags: ["melee", "tank", "immune_stun"]
  },
  {
    id: "siege_ballista", name: "Siege Ballista", stars: 4, role: "Piercer", synergy: "warlord",
    hp: 510, def: 24, atk: 118, dmgType: "physical", range: 320, atkSpd: 0.65, moveSpd: 40, cp: 495,
    sprite: "assets/sprites/siege_ballista.png", scale: 1.16, vfx: "bolt",
    abilityId: "skewering_bolt", abilityName: "Skewering Bolt",
    abilityDesc: "Giant ballista bolt pierces straight through up to 3 enemies!",
    tags: ["ranged", "siege"]
  },
  {
    id: "chrono_enchanter", name: "Chrono Enchanter", stars: 4, role: "Chronomancer", synergy: "archmage",
    hp: 460, def: 20, atk: 88, dmgType: "magic", range: 255, atkSpd: 0.95, moveSpd: 58, cp: 490,
    sprite: "assets/sprites/chrono_enchanter.png", scale: 1.08, vfx: "ice_lance",
    abilityId: "time_warp", abilityName: "Time Warp",
    abilityDesc: "Every 3rd cast slows enemies 40% (2.5s) & heals lowest ally (+70 HP).",
    tags: ["ranged", "magic", "healer"]
  },
  {
    id: "shadow_reaper", name: "Shadow Reaper", stars: 4, role: "Executioner", synergy: "shadow",
    hp: 620, def: 26, atk: 112, dmgType: "physical", range: 62, atkSpd: 1.25, moveSpd: 96, cp: 495,
    sprite: "assets/sprites/shadow_reaper.png", scale: 1.14, vfx: "shadow_slash",
    abilityId: "soul_harvest", abilityName: "Soul Harvest",
    abilityDesc: "+50% execute damage to foes below 40% HP & heals 20% of damage dealt.",
    tags: ["melee", "fast", "shadow"]
  },

  // ==================== 5-STAR (8 TROOPS) ====================
  {
    id: "archangel", name: "Archangel", stars: 5, role: "Celestial", synergy: "archmage",
    hp: 1350, def: 55, atk: 125, dmgType: "magic", range: 210, atkSpd: 1.0, moveSpd: 72, cp: 800,
    sprite: "assets/sprites/archangel.png", scale: 1.22, vfx: "celestial_beam",
    abilityId: "divine_grace", abilityName: "Divine Resurrection",
    abilityDesc: "Heals team (+95 HP) every 3rd cast; revives first fallen ally at 50% HP!",
    tags: ["ranged", "magic", "legend"]
  },
  {
    id: "red_dragon", name: "Ancient Red Dragon", stars: 5, role: "Dragon", synergy: "archmage",
    hp: 1620, def: 62, atk: 160, dmgType: "magic", range: 190, atkSpd: 0.8, moveSpd: 64, cp: 810,
    sprite: "assets/sprites/red_dragon.png", scale: 1.32, vfx: "dragon_breath",
    abilityId: "inferno_breath", abilityName: "Inferno Breath",
    abilityDesc: "Sweeping 125px dragonfire cone dealing massive AoE + 25/s Burn.",
    tags: ["ranged", "magic", "legend"]
  },
  {
    id: "storm_titan", name: "Storm Titan", stars: 5, role: "Colossus", synergy: "warlord",
    hp: 1850, def: 72, atk: 145, dmgType: "physical", range: 78, atkSpd: 0.75, moveSpd: 54, cp: 800,
    sprite: "assets/sprites/storm_titan.png", scale: 1.28, vfx: "thunder_hammer",
    abilityId: "tempest_call", abilityName: "Tempest Call",
    abilityDesc: "Every 3rd smash calls 4 sky lightning bolts (heavy AoE + 0.8s stun).",
    tags: ["melee", "tank", "immune_stun", "legend"]
  },
  {
    id: "phoenix_empress", name: "Phoenix Empress", stars: 5, role: "Sorceress", synergy: "archmage",
    hp: 980, def: 38, atk: 168, dmgType: "magic", range: 275, atkSpd: 1.0, moveSpd: 64, cp: 790,
    sprite: "assets/sprites/phoenix_empress.png", scale: 1.2, vfx: "phoenix_bolt",
    abilityId: "rebirth", abilityName: "Rebirth from Ashes",
    abilityDesc: "Twin AoE firebolts; on death once, explodes (240 AoE) & revives at 65% HP!",
    tags: ["ranged", "magic", "legend"]
  },
  {
    id: "imperial_knight", name: "Grand Imperial Knight", stars: 5, role: "Commander", synergy: "warlord",
    hp: 1580, def: 68, atk: 155, dmgType: "physical", range: 64, atkSpd: 1.1, moveSpd: 68, cp: 795,
    sprite: "assets/sprites/imperial_knight.png", scale: 1.24, vfx: "royal_wave",
    abilityId: "royal_banner", abilityName: "Royal Banner",
    abilityDesc: "Global aura: grants ALL friendly troops +18% ATK & +12% Attack Speed!",
    tags: ["melee", "tank", "legend"]
  },
  {
    id: "war_behemoth", name: "War Behemoth", stars: 5, role: "Colossus", synergy: "warlord",
    hp: 2050, def: 76, atk: 138, dmgType: "physical", range: 68, atkSpd: 0.7, moveSpd: 50, cp: 805,
    sprite: "assets/sprites/war_behemoth.png", scale: 1.34, vfx: "quake",
    abilityId: "earthshaker", abilityName: "Earthshaker",
    abilityDesc: "Stun-immune; 95px AoE trample every hit & grants allies +20% DEF aura!",
    tags: ["melee", "tank", "siege", "immune_stun", "legend"]
  },
  {
    id: "astral_sage", name: "Astral Sage", stars: 5, role: "Cosmic Mage", synergy: "archmage",
    hp: 1050, def: 42, atk: 172, dmgType: "magic", range: 280, atkSpd: 0.95, moveSpd: 60, cp: 800,
    sprite: "assets/sprites/astral_sage.png", scale: 1.2, vfx: "celestial_beam",
    abilityId: "starfall_nova", abilityName: "Starfall Nova",
    abilityDesc: "Calls 3 cosmic stars hitting 70px AoE & shields lowest ally (+140 HP)!",
    tags: ["ranged", "magic", "legend"]
  },
  {
    id: "eclipse_sovereign", name: "Eclipse Sovereign", stars: 5, role: "Shadow Lord", synergy: "shadow",
    hp: 1280, def: 46, atk: 178, dmgType: "physical", range: 64, atkSpd: 1.4, moveSpd: 100, cp: 805,
    sprite: "assets/sprites/eclipse_sovereign.png", scale: 1.22, vfx: "shadow_slash",
    abilityId: "eclipse_phantom", abilityName: "Eclipse Phantom",
    abilityDesc: "45% Crit, 25% Lifesteal, 25% Evasion; every 3rd hit unleashes 110px AoE slash!",
    tags: ["melee", "fast", "shadow", "legend"]
  },
];

export const TROOP_BY_ID = Object.fromEntries(TROOPS.map((t) => [t.id, t]));

export function getTroopsByStar(star) {
  return TROOPS.filter((t) => t.stars === star);
}

export function computeUnitStats(troopId, tier = 1, generalId = null) {
  const base = TROOP_BY_ID[troopId];
  const m = MERGE_TIERS[tier] || MERGE_TIERS[1];
  let maxHp = Math.round(base.hp * m.hpMult);
  let atk = Math.round(base.atk * m.atkMult);
  const def = Math.round(base.def * m.defMult);
  let atkSpd = base.atkSpd;
  let moveSpd = base.moveSpd;

  // Apply General Passive Aura preview/stats when generalId provided
  if (generalId === "warlord" && (base.tags.includes("melee") || base.tags.includes("tank") || base.tags.includes("siege"))) {
    maxHp = Math.round(maxHp * 1.15);
    atk = Math.round(atk * 1.12);
  } else if (generalId === "archmage" && (base.tags.includes("magic") || base.tags.includes("ranged"))) {
    atk = Math.round(atk * 1.18);
    atkSpd = +(atkSpd * 1.12).toFixed(2);
  } else if (generalId === "shadow") {
    atkSpd = +(atkSpd * 1.15).toFixed(2);
    moveSpd = Math.round(moveSpd * 1.15);
  }

  return {
    ...base,
    tier,
    tierLabel: m.label,
    maxHp,
    atk,
    def,
    atkSpd,
    moveSpd,
    healAmt: base.healAmt ? Math.round(base.healAmt * m.atkMult) : 0,
    cp: Math.round(base.cp * m.cpMult),
    scale: +(base.scale * m.scaleBonus).toFixed(2),
  };
}
