# AGENTS.md

Guidance for AI agents working in this repository.

## Cursor Cloud specific instructions

### Overview

Single-page **vanilla JavaScript + Vite** quiz dashboard. No backend, database, or Docker. All runtime behavior is in the browser; content lives in `src/data/quizzes.json`.

### Services

| Service | Required? | Command |
|---------|-----------|---------|
| Vite dev server | Yes (for UI / E2E) | `npm start` → http://localhost:5173/ (`--host 0.0.0.0`) |
| Vitest | No (automated checks) | `npm test` |
| ESLint | No (static analysis) | `npm run lint` |

Run the dev server in a **tmux** session if it must stay up across commands (see cloud agent tmux conventions).

### Node and package manager

- Use **npm** (`package-lock.json` at repo root).
- Node **^20.19** or **>=22.12** (from Vite’s engine range). The VM typically has Node 22.

### Dependency install gotcha

If `npm run lint` or `npm test` fails with `Permission denied` on `eslint` / `vitest`, `node_modules/.bin` may have been copied without executable bits. Fix with a clean install:

```bash
rm -rf node_modules && npm install
```

Do not rely on a pre-populated `node_modules` tree without reinstalling.

### Lint / test / run

Standard commands (also in `README.md`):

- `npm run lint` — ESLint on `src/` and `tests/`
- `npm test` — Vitest (`vitest run`)
- `npm start` — Vite dev server

There is no separate production build script; `npm start` is the development server.

### Manual E2E flow

1. Open http://localhost:5173/
2. Use topic filter on the dashboard (optional)
3. **Start quiz** on a card → answer all questions → **Check answers** → score line appears
4. **Back to dashboard** returns to the card grid

See `docs/demo-script.md` for Cursor feature demos (Tab on JSON, Agent fixing `score.js`, etc.).

### Project conventions

Follow `.cursor/rules/demo-project.mdc`: ES modules, no frameworks, components return `HTMLElement`, no `localStorage`. Quiz shape rules are in `quiz-data.mdc`.
