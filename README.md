# CES Command: Pixel Legion v1.1 (S2 CES Units 8 & 9 Revision Game)

A 16-bit medieval fantasy pixel-art auto-chess web game built for Hong Kong Secondary 2 (EMI) students revising **Citizenship, Economics and Society (Module 2.4 — Unit 8 & Unit 9)**.

## What's New in v1.1
- **Extended Question Timers (+17–20%)**: `1★ 24s` / `2★ 30s` / `3★ 35s` / `4★ 45s` / `5★ 54s`.
- **Persistent HP & Permadeath Survival**: Troops no longer heal between rounds (including Bench reserves), and fallen troops are permanently lost. Surviving troops carry their remaining HP forward — making in-battle healers and **full-HP 3-of-a-kind merges** essential tactical tools!
- **Reinforced Enemy Waves (+15–20%)**: All 20 enemy archetypes and early Rounds 1–3 have been buffed to create a gripping survival campaign.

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
