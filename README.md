# KeyQuest

A desktop typing game for a physical US or Swiss German (DE-CH) keyboard. Pick the keyboard in Settings. Fox Run is the first playable sample. Type the highlighted keys to guide the fox through an untimed warm-up and then collect coins. Mistakes can be corrected by typing the requested key again.

## Local development

Use Node.js 24 or newer and run `npm ci`, then `npm run dev`. Run `npm test` for game rules, `npm run lint` for formatting, lint and types, and `npm run build` for production assets in `dist/`. The static-only Worker configuration targets keyboard.altd.cc. Building does not deploy.

## Adding a level

Create a module like `src/fox.ts` implementing `Level` from `src/game.ts`. Register it in the levels array in `src/main.ts`. Use a stable ID from 1 to 24. Each consecutive group of four forms a chapter. Finishing all four unlocks the next chapter.

Supply a title, accent color, nonempty warm-up and game prompts using characters printed on both the US and DE-CH decks in `src/keyboard.ts`, and a draw function for the 400 × 88 canvas. Prompts are case sensitive. The deck handles input, the demo, glove hints, scoring and saves. Draw the scene from the current frame. Demo playback can advance and rewind the hit count.

## Saves

Stars, the ten best runs and the keyboard choice stay in this browser’s local storage. Settings exports a JSON file and can replace the current save after confirmation. Free practice text stays in memory. Fonts and artwork are served with the site. No accounts, analytics or backend are needed.
