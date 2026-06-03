---
name: fix-bug-with-test
description: Fix bugs in the vanilla JavaScript quiz app by first reproducing the issue with a focused Vitest regression test. Use when the user reports broken scoring, filtering, rendering, or invalid quiz behavior.
---

# Fix Bug With Test

## Workflow

1. Reproduce the bug with the smallest focused test that fails before the fix.
2. Keep the test close to the affected module and follow `.cursor/rules/tests.mdc`.
3. Fix only the behavior needed to make the regression test pass.
4. Run `npm test` for logic changes.
5. Run `npm run lint` when editing JavaScript source or tests.
6. Summarize the bug, the fix, and the command results.

## Project Conventions

- Prefer pure helpers in `src/utils/` for logic bugs.
- Keep DOM changes inside `src/components/` or `src/app.js`.
- Do not refactor unrelated code while fixing a bug.
- If the bug is caused by quiz data, validate `src/data/quizzes.json` before changing app code.

## Example Request

"Фильтр по теме показывает не те карточки, исправь."
