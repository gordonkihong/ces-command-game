// 3 Playable Generals (v2.0): Warlord, Grand Archmage, Shadow Master

export const GENERALS = [
  {
    id: "warlord",
    name: "Warlord",
    title: "Vanguard & Siege Commander",
    shortBadge: "WAR",
    color: "#ef4444",
    portrait: "assets/sprites/gen_warlord.png",
    passiveName: "Iron Discipline",
    passiveDesc: "All Melee, Tank & Siege troops gain +15% Max HP and +12% ATK.",
    signatureName: "Iron Vanguard",
    signatureDesc: "Every allied troop starts each battle with a 15% Max-HP Shield (absorbs damage before real persistent HP!).",
    synergyTags: ["melee", "tank", "siege"],
  },
  {
    id: "archmage",
    name: "Grand Archmage",
    title: "Arcane & Elemental Master",
    shortBadge: "MAG",
    color: "#38bdf8",
    portrait: "assets/sprites/gen_archmage.png",
    passiveName: "Arcane Mastery",
    passiveDesc: "All Magic & Ranged troops gain +18% ATK and +12% Attack Speed.",
    signatureName: "Arcane Meteor",
    signatureDesc: "Every 7s in battle, drops an elemental meteor dealing scaling AoE magic damage (120 + 45 × Round) + 0.6s stun!",
    synergyTags: ["magic", "ranged", "healer"],
  },
  {
    id: "shadow",
    name: "Shadow Master",
    title: "Covert Tactician & Assassin Lord",
    shortBadge: "SHD",
    color: "#a855f7",
    portrait: "assets/sprites/gen_shadow.png",
    passiveName: "Phantom Reflex",
    passiveDesc: "All troops gain +15% Crit Chance, +15% Move/Attack Speed & 10% Lifesteal on critical hits.",
    signatureName: "Covert Intel",
    signatureDesc: "1 Free 'Reroll Draft' per round when picking 1 of 3 troops + First-Strike Ambush (+25% dmg for first 3.5s).",
    synergyTags: ["fast", "shadow"],
  },
];

export const GENERAL_BY_ID = Object.fromEntries(GENERALS.map((g) => [g.id, g]));
