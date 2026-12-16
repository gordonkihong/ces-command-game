// 20 Enemy & Boss Archetypes + 10-Round Balanced Campaign Waves

export const ENEMIES = {
  e_goblin_grunt: {
    id: "e_goblin_grunt", name: "Goblin Grunt", role: "Infantry",
    hp: 205, def: 10, atk: 19, dmgType: "physical", range: 44, atkSpd: 1.0, moveSpd: 60, cp: 105,
    sprite: "assets/sprites/e_goblin_grunt.png", scale: 0.96, vfx: "slash",
    abilityId: null, tags: ["melee"]
  },
  e_goblin_slinger: {
    id: "e_goblin_slinger", name: "Goblin Slinger", role: "Ranged",
    hp: 130, def: 5, atk: 20, dmgType: "physical", range: 185, atkSpd: 1.05, moveSpd: 60, cp: 100,
    sprite: "assets/sprites/e_goblin_slinger.png", scale: 0.94, vfx: "stone",
    abilityId: null, tags: ["ranged"]
  },
  e_orc_brute: {
    id: "e_orc_brute", name: "Orc Brute", role: "Bruiser",
    hp: 340, def: 16, atk: 32, dmgType: "physical", range: 48, atkSpd: 0.85, moveSpd: 54, cp: 170,
    sprite: "assets/sprites/e_orc_brute.png", scale: 1.1, vfx: "heavy_slash",
    abilityId: "fierce_cleave", tags: ["melee"]
  },
  e_goblin_archer: {
    id: "e_goblin_archer", name: "Goblin Archer", role: "Archer",
    hp: 160, def: 6, atk: 28, dmgType: "physical", range: 235, atkSpd: 1.0, moveSpd: 60, cp: 120,
    sprite: "assets/sprites/e_goblin_archer.png", scale: 0.96, vfx: "arrow",
    abilityId: null, tags: ["ranged"]
  },
  e_wolf_rider: {
    id: "e_wolf_rider", name: "Dire Wolf Rider", role: "Cavalry",
    hp: 330, def: 15, atk: 42, dmgType: "physical", range: 52, atkSpd: 1.1, moveSpd: 92, cp: 205,
    sprite: "assets/sprites/e_wolf_rider.png", scale: 1.12, vfx: "lance",
    abilityId: "vanguard_charge", tags: ["melee", "fast", "cavalry"]
  },
  e_skeleton_shield: {
    id: "e_skeleton_shield", name: "Skeleton Shielder", role: "Tank",
    hp: 460, def: 26, atk: 34, dmgType: "physical", range: 48, atkSpd: 0.9, moveSpd: 54, cp: 215,
    sprite: "assets/sprites/e_skeleton_shield.png", scale: 1.04, vfx: "slash",
    abilityId: "shield_wall", tags: ["melee", "tank"]
  },
  e_dark_bowman: {
    id: "e_dark_bowman", name: "Dark Bowman", role: "Marksman",
    hp: 250, def: 10, atk: 46, dmgType: "physical", range: 250, atkSpd: 1.05, moveSpd: 60, cp: 225,
    sprite: "assets/sprites/e_dark_bowman.png", scale: 1.02, vfx: "arrow",
    abilityId: "eagle_eye", tags: ["ranged"]
  },
  e_dark_acolyte: {
    id: "e_dark_acolyte", name: "Dark Acolyte", role: "Healer",
    hp: 300, def: 12, atk: 24, healAmt: 42, dmgType: "magic", range: 195, atkSpd: 0.8, moveSpd: 56, cp: 250,
    sprite: "assets/sprites/e_dark_acolyte.png", scale: 1.02, vfx: "holy_heal",
    abilityId: "blessing_aura", tags: ["ranged", "healer"]
  },
  e_dark_pyro: {
    id: "e_dark_pyro", name: "Dark Pyro", role: "Mage",
    hp: 360, def: 14, atk: 72, dmgType: "magic", range: 235, atkSpd: 0.8, moveSpd: 56, cp: 360,
    sprite: "assets/sprites/e_dark_pyro.png", scale: 1.06, vfx: "fireball",
    abilityId: "ignite", tags: ["ranged", "magic"]
  },
  e_boss_warlord: {
    id: "e_boss_warlord", name: "BOSS: Iron Warlord", role: "Mid-Boss", isBoss: true,
    hp: 1550, def: 46, atk: 102, dmgType: "physical", range: 62, atkSpd: 0.85, moveSpd: 52, cp: 680,
    sprite: "assets/sprites/e_boss_warlord.png", scale: 1.38, vfx: "quake",
    abilityId: "quake_stomp", tags: ["melee", "tank", "boss", "immune_stun"]
  },
  e_dread_knight: {
    id: "e_dread_knight", name: "Dread Knight", role: "Heavy",
    hp: 760, def: 38, atk: 68, dmgType: "physical", range: 52, atkSpd: 0.9, moveSpd: 56, cp: 420,
    sprite: "assets/sprites/e_dread_knight.png", scale: 1.12, vfx: "heavy_slash",
    abilityId: "frontline_cleave", tags: ["melee", "tank"]
  },
  e_frost_necro: {
    id: "e_frost_necro", name: "Frost Necromancer", role: "Control",
    hp: 440, def: 18, atk: 74, dmgType: "magic", range: 240, atkSpd: 0.88, moveSpd: 56, cp: 410,
    sprite: "assets/sprites/e_frost_necro.png", scale: 1.08, vfx: "ice_lance",
    abilityId: "deep_freeze", tags: ["ranged", "magic"]
  },
  e_stone_colossus: {
    id: "e_stone_colossus", name: "Stone Colossus", role: "Golem",
    hp: 1350, def: 56, atk: 88, dmgType: "physical", range: 54, atkSpd: 0.65, moveSpd: 44, cp: 580,
    sprite: "assets/sprites/e_stone_colossus.png", scale: 1.24, vfx: "quake",
    abilityId: "quake_stomp", tags: ["melee", "tank", "immune_stun"]
  },
  e_demon_crossbow: {
    id: "e_demon_crossbow", name: "Demon Crossbowman", role: "Sniper",
    hp: 460, def: 20, atk: 98, dmgType: "physical", range: 255, atkSpd: 0.85, moveSpd: 58, cp: 455,
    sprite: "assets/sprites/e_demon_crossbow.png", scale: 1.06, vfx: "bolt",
    abilityId: "armor_piercer", tags: ["ranged"]
  },
  e_shadow_fiend: {
    id: "e_shadow_fiend", name: "Shadow Fiend", role: "Assassin",
    hp: 640, def: 24, atk: 112, dmgType: "physical", range: 52, atkSpd: 1.25, moveSpd: 94, cp: 540,
    sprite: "assets/sprites/e_shadow_fiend.png", scale: 1.1, vfx: "shadow_slash",
    abilityId: "shadow_dash", tags: ["melee", "fast"]
  },
  e_hell_cannon: {
    id: "e_hell_cannon", name: "Hell Cannon", role: "Artillery",
    hp: 650, def: 28, atk: 145, dmgType: "physical", range: 310, atkSpd: 0.55, moveSpd: 38, cp: 630,
    sprite: "assets/sprites/e_hell_cannon.png", scale: 1.18, vfx: "cannonball",
    abilityId: "shrapnel_blast", tags: ["ranged", "siege"]
  },
  e_abyssal_champ: {
    id: "e_abyssal_champ", name: "Abyssal Champion", role: "Champion",
    hp: 1450, def: 60, atk: 122, dmgType: "physical", range: 58, atkSpd: 0.95, moveSpd: 60, cp: 740,
    sprite: "assets/sprites/e_abyssal_champ.png", scale: 1.22, vfx: "heavy_slash",
    abilityId: "frontline_cleave", tags: ["melee", "tank"]
  },
  e_dark_archmage: {
    id: "e_dark_archmage", name: "Dark Archmage", role: "Archmage",
    hp: 820, def: 30, atk: 140, dmgType: "magic", range: 260, atkSpd: 0.9, moveSpd: 58, cp: 750,
    sprite: "assets/sprites/e_dark_archmage.png", scale: 1.16, vfx: "arcane_orb",
    abilityId: "soul_vortex", tags: ["ranged", "magic"]
  },
  e_dread_healer: {
    id: "e_dread_healer", name: "Dread Healer", role: "Healer",
    hp: 760, def: 28, atk: 65, healAmt: 110, dmgType: "magic", range: 210, atkSpd: 0.85, moveSpd: 58, cp: 580,
    sprite: "assets/sprites/e_dread_healer.png", scale: 1.12, vfx: "holy_heal",
    abilityId: "blessing_aura", tags: ["ranged", "healer"]
  },
  e_boss_dragon: {
    id: "e_boss_dragon", name: "FINAL BOSS: Obsidian Dread Dragon", role: "Final Boss", isBoss: true,
    hp: 3900, def: 78, atk: 195, dmgType: "magic", range: 195, atkSpd: 0.78, moveSpd: 56, cp: 1650,
    sprite: "assets/sprites/e_boss_dragon.png", scale: 1.52, vfx: "dragon_breath",
    abilityId: "inferno_breath", tags: ["ranged", "magic", "boss", "immune_stun"]
  },
};

export const ROUNDS = [
  {
    round: 1, name: "Border Patrol", biome: "Emerald Frontier Plains", bg: "assets/bg/bg_plains.jpg",
    deployCap: 5, isBoss: false,
    wave: ["e_goblin_grunt", "e_goblin_grunt", "e_goblin_slinger"]
  },
  {
    round: 2, name: "Raider Vanguard", biome: "Emerald Frontier Plains", bg: "assets/bg/bg_plains.jpg",
    deployCap: 6, isBoss: false,
    wave: ["e_goblin_grunt", "e_goblin_grunt", "e_orc_brute", "e_goblin_archer", "e_goblin_archer"]
  },
  {
    round: 3, name: "Wolf-Rider Ambush", biome: "Emerald Frontier Plains", bg: "assets/bg/bg_plains.jpg",
    deployCap: 7, isBoss: false,
    wave: ["e_orc_brute", "e_orc_brute", "e_wolf_rider", "e_wolf_rider", "e_goblin_archer", "e_goblin_archer"]
  },
  {
    round: 4, name: "Cursed Garrison", biome: "Sunset Fortress Gate", bg: "assets/bg/bg_fortress.jpg",
    deployCap: 8, isBoss: false,
    wave: ["e_skeleton_shield", "e_skeleton_shield", "e_orc_brute", "e_orc_brute", "e_dark_bowman", "e_dark_bowman", "e_dark_acolyte"]
  },
  {
    round: 5, name: "Iron Warlord's Siege", biome: "Sunset Fortress Gate", bg: "assets/bg/bg_fortress.jpg",
    deployCap: 9, isBoss: true,
    wave: ["e_boss_warlord", "e_skeleton_shield", "e_skeleton_shield", "e_dark_bowman", "e_dark_bowman", "e_dark_pyro"]
  },
  {
    round: 6, name: "Arcane Cult Legion", biome: "Sunset Fortress Gate", bg: "assets/bg/bg_fortress.jpg",
    deployCap: 9, isBoss: false,
    wave: ["e_dread_knight", "e_dread_knight", "e_dark_pyro", "e_dark_pyro", "e_frost_necro", "e_frost_necro", "e_dark_acolyte"]
  },
  {
    round: 7, name: "Siege of Ash Gate", biome: "Sunset Fortress Gate", bg: "assets/bg/bg_fortress.jpg",
    deployCap: 10, isBoss: false,
    wave: ["e_dread_knight", "e_dread_knight", "e_stone_colossus", "e_demon_crossbow", "e_demon_crossbow", "e_dark_pyro", "e_dark_pyro"]
  },
  {
    round: 8, name: "Abyssal Vanguard", biome: "Obsidian Volcanic Citadel", bg: "assets/bg/bg_citadel.jpg",
    deployCap: 10, isBoss: false,
    wave: ["e_stone_colossus", "e_stone_colossus", "e_shadow_fiend", "e_shadow_fiend", "e_frost_necro", "e_frost_necro", "e_hell_cannon"]
  },
  {
    round: 9, name: "Citadel Royal Guard", biome: "Obsidian Volcanic Citadel", bg: "assets/bg/bg_citadel.jpg",
    deployCap: 11, isBoss: false,
    wave: ["e_abyssal_champ", "e_abyssal_champ", "e_stone_colossus", "e_stone_colossus", "e_hell_cannon", "e_hell_cannon", "e_dark_archmage", "e_dark_archmage"]
  },
  {
    round: 10, name: "Obsidian Dread Dragon", biome: "Obsidian Volcanic Citadel", bg: "assets/bg/bg_citadel.jpg",
    deployCap: 12, isBoss: true,
    wave: ["e_boss_dragon", "e_abyssal_champ", "e_abyssal_champ", "e_hell_cannon", "e_hell_cannon", "e_dark_archmage", "e_dark_archmage", "e_dread_healer"]
  },
];

export function getRoundEnemyCP(roundNum) {
  const r = ROUNDS[roundNum - 1];
  if (!r) return 0;
  return r.wave.reduce((sum, id) => sum + (ENEMIES[id]?.cp || 0), 0);
}
