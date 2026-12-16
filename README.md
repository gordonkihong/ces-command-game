# CES Command: Pixel Legion v2.1 (S2 CES Units 8 & 9 Revision Game)

A 16-bit medieval fantasy pixel-art auto-chess web game built for Hong Kong Secondary 2 (EMI) students revising **Citizenship, Economics and Society (Module 2.4 — Unit 8 & Unit 9)**.

## What's New in v2.1
- **Expanded 500-Question Bank (2.5× larger!)**: 250 Unit 8 + 250 Unit 9 questions (`100` per star tier 1★–5★; `125` each of Spelling, MCQ, Fill-in-the-Blank, and Matching) featuring rich business scenarios, spot-the-mistake / `NOT` / `INCORRECT` reverse MCQs, and Hong Kong exam-style `(i)(ii)(iii)(iv)` compound questions.
- **Concept Cooldown Engine**: Prevents drawing back-to-back variants of the same curriculum concept or answer keyword within the same round.
- **Reverse-Question Highlighting & Live Dynamic Counts**: Highlights `NOT` / `INCORRECT` keywords in stems and dynamically displays exact bank counts (`500 Qs` / `250 Qs`).

## Highlights from v2.0
- **3 Playable Generals**: Choose **Warlord** (Melee/Tank/Siege buff + 15% Max-HP Battle Shields), **Grand Archmage** (Magic/Ranged buff + periodic Arcane Meteor), or **Shadow Master** (+15% Crit/Speed/Lifesteal + 1 free Draft Reroll per round + First-Strike Ambush).
- **4 Campaign Difficulties with Score Multipliers**: **Easy (`×0.8`, 0.75× enemies, 4 Hearts, +25% post-battle HP recovery)**, **Normal (`×1.0`)**, **Hard (`×1.35`, 1.25× enemies)**, and **Hell (`×1.8`, 1.5× enemies, 2 Hearts)** — all competing on the Online Top 10 Leaderboard with General & Difficulty badges!
- **40 Unique 16-bit Pixel Troops** (expanded from 5 → **8 troops per star tier**).
- **UI & Tactical Upgrades**: Live Army Status strip on the Question Difficulty screen, Drag-and-Drop + Tap Active↔Bench swapping, Roster Sort (`CP`, `Star ★`, `HP %`, `Role`), Visual Frontline/Midline/Backline Formation Preview, and cleanly structured vertical formatting for compound `(i)(ii)(iii)(iv)` multiple-choice questions!

## Features
- **200 Curated CES Questions** strictly covering **Unit 8 (Economic Performance of Hong Kong)** and **Unit 9 (Economic Globalisation & Hong Kong)** across 1★–5★ difficulty and 4 question types:
  - English Vocabulary Spelling (first-letter + word-length hints)
  - Multiple Choice (4 options + keyboard shortcuts A–D / 1–4)
  - Open Fill-in-the-Blank (forgiving case-insensitive & variant grading)
  - Interactive Matching Pairs (3–5 pairs scaling by star tier)
- **25 Unique 16-bit Pixel Troops** (5 per star tier) with HP, DEF, ATK, Range, Attack Speed, Combat Power, and distinct special abilities + **3-of-a-Kind Auto-Merge** (`★★` Elite & `★★★` Golden Mythic).
- **10-Round Balanced Campaign** featuring 20 custom pixel enemy/boss sprites across 3 biomes (*Emerald Frontier Plains*, *Sunset Fortress Gate*, *Obsidian Volcanic Citadel*), including Mid-Boss (*Iron Warlord*) and Final Boss (*Obsidian Dread Dragon*).
- **Horizontal 2D Auto-Chess Battle Engine** with fixed-timestep deterministic simulation, 1x / 2x speed toggle, instant Skip Battle, pixel particle VFX, and retro 8-bit Web Audio synthesizer (with Mute toggle).
- **Cross-Device Online Top 10 Leaderboard** powered by **Netlify Functions** + **Netlify Blobs** (with automatic `localStorage` fallback when run offline).

## Deploying to GitHub + Netlify
1. Push this `ces-command/` folder to a GitHub repository.
2. Connect the repository to Netlify (or deploy directly with Netlify CLI / Netlify Plugin):
   - **Publish directory**: `public`
   - **Functions directory**: `netlify/functions`
   - **Build command**: *(none required — zero-build ES Modules; Netlify automatically installs `@netlify/blobs` from `package.json`)*
3. The live Top 10 Leaderboard is automatically available at `/api/leaderboard`.
