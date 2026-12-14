# KeyQuest

A desktop typing game for a physical US, UK, German (DE), Swiss German (DE-CH), Swiss French (FR-CH), or French AZERTY (FR) keyboard. Pick the keyboard in Settings. All 24 levels are playable. Chapter 1 (Fox Run, Neon Dash, Reef Salvage and Sunny Puzzle) teaches the home row. Chapters 2–4 add the top and bottom rows. Type the highlighted keys through an untimed warm-up and then play the game. Mistakes can be corrected by typing the requested key again.

## Local development

Use Node.js 24 or newer and run `npm ci`, then `npm run dev`. Run `npm test` for game rules, `npm run lint` for formatting, lint and types, and `npm run build` for production assets in `dist/`. The static-only Worker configuration targets keyboard.altd.cc. Building does not deploy.

## Adding a level

Create a module like `src/fox.ts` implementing `Level` from `src/game.ts`, or a chapter module like `src/levels/shift.ts` exporting an array of four. Register it in the levels array in `src/levels/index.ts`. Use a stable ID from 1 to 24. Each consecutive group of four forms a chapter. Finishing all four unlocks the next chapter.

Supply a unique title, accent color, nonempty warm-up and game prompts using characters that every deck in `src/keyboard.ts` can type, and a draw function for the 400 × 88 canvas. Prompts are case sensitive. The deck handles input, the demo, glove hints, scoring and saves. Draw the scene from the current frame. Demo playback can advance and rewind the hit count.

## Saves

Stars, the ten best runs and the keyboard choice stay in this browser’s local storage. Settings exports a JSON file and can replace the current save after confirmation. Free practice text stays in memory. Fonts and artwork are served with the site. No accounts, analytics or backend are needed.
