# Step by step — what to do now

## Option A — easiest
1. Download `mausoleum-2.2-lanchyn-with-borystelan.zip`
2. Unzip it on your computer.
3. Open the project folder.
4. Open terminal in that folder.
5. Run:
   ```bash
   npm install
   npm run dev
   ```
6. Open the local address shown in the terminal.

## Option B — GitHub upload
1. Create a new GitHub repository.
2. Open the unzipped project folder.
3. Upload **all files from inside the project folder**, not the outer zip itself.
4. The repository root must contain:
   - `package.json`
   - `vite.config.ts`
   - `index.html`
   - `src/`
   - `public/`
5. After upload, GitHub should show those files directly in the repo root.

## What was added in this version
- Borystelan helper portrait as NPC helper panel
- power symbols sheet
- existing room backgrounds and enemies kept intact

## What you can replace later without touching code
You can replace these image files directly:
- `public/assets/textures/npc/borystelan.png`
- `public/assets/textures/ui/power.symbols.sheet.png`
- any file in `public/assets/textures/heroes/`
- any file in `public/assets/textures/enemies/`
- any file in `public/assets/textures/backgrounds/`

## Important truth
This build is updated and compiled successfully.
But Nazar is **not** separately added yet, because I do not have one exact confirmed Nazar file in the workspace.
