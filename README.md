# Mausoleum 2.2: Lanchyn — playable first slice

This is a **playable** Vite + Phaser + TypeScript first slice for an indie game prototype.

## Current status
- 12 connected rooms
- 2 playable heroes: Marta and Serhiy
- 3 enemy types
- 1 boss fight in room 12
- shrines for full heal + hero switch
- save / checkpoint / pause / game over / victory
- integrated custom backgrounds, enemies, props, symbols, and Borystelan helper NPC
- GitHub Pages workflow included
- StackBlitz instructions included

## Honest limits
- Nazar is **not** wired yet because his confirmed image is still missing.
- A few art files are still temporary stand-ins and can be swapped later by keeping the same filenames.
- This is a polished vertical-slice prototype, not a full commercial release.

## Run locally
```bash
npm install
npm run dev
```

## Build production version
```bash
npm run build
npm run preview
```

## Show build quickly
- local run: `npm run dev`
- production preview: `npm run build && npm run preview`
- GitHub Pages: use the included workflow in `.github/workflows/deploy.yml`

## Folders to read first
- `docs/QUICK_START.md`
- `docs/GITHUB_WEB_UPLOAD.md`
- `docs/GITHUB_PAGES.md`
- `docs/STACKBLITZ.md`
- `docs/COPILOT_PROMPTS.md`
- `docs/ASSET_MAP.md`
- `prompts/`
