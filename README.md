# What $1,000,000,000 Looks Like

A super minimal React + TypeScript + Vite page that mirrors Reckful's copy-and-paste experiment. The interface looks like a notepad: a row of milestone buttons and an editable text area containing the repeated `$100,000` lines.

## Quick start

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` and click any milestone button (for example, "Show $1,000,000,000"). The textarea updates to the exact content for that step, and you can highlight or edit it freely.

## Scripts

- `npm run dev`: Vite development server with hot reload.
- `npm run build`: Production build.
- `npm run preview`: Preview the production build locally.
- `npm run test`: Vitest unit tests for the step generator.
- `npm run test:unit`: Vitest in watch mode.
- `npm run test:e2e`: Playwright end-to-end suite.
- `npm run test:scenario`: Scenario test that selects the $1B milestone in the notepad view.

Playwright commands automatically start the dev server when required.

## How it works

- `src/lib/structure.ts` precomputes the five milestones (row, block, chunk, etc.) and exposes their metadata.
- `src/App.tsx` renders the notepad-style UI: milestone buttons, an editable textarea, a zoom slider that scales the notepad in place when the content gets huge, and a live total that recalculates as you edit.
- `src/__tests__/structure.test.ts` and `src/__tests__/finance.test.ts` validate counts, totals, and blank line separators.
- `tests/scenario.spec.ts` confirms the UI jumps to the billion-dollar block via the new buttons.

## Notes

- The textarea is intentionally plain so you can copy, paste, or tweak the text just like a lightweight editor.
- Drag the zoom slider toward the minimum to squeeze the entire block into the fixed viewport; you can keep typing while zoomed, though the cursor may feel a little floaty. Sliding back to the right snaps to 100% for normal editing.
- The total counter updates in real time as you add or delete `$100,000` entries, showing the percentage of the current milestone.
- A subtle footer nods: "Inspired by Reckful."
- The billion-dollar step still contains 10,000 lines, so pasting into heavyweight editors can take a moment.

Enjoy exploring just how massive one billion dollars can look in a simple notepad. 🎉
