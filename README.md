# Cursor Demo Project

A tiny JavaScript/Vite project created for demonstrating Cursor features in a screencast.

## What it contains

- A small quiz dashboard.
- JSON data that is convenient for Tab autocomplete demos.
- Components and utilities spread across folders.
- A test with an intentional failing edge case for Agent mode.
- A demo script in `docs/demo-script.md`.

## Install and run

```bash
npm install
npm start
```

## Run tests

```bash
npm test
```

One test is intentionally designed to fail before Cursor fixes the bug in `src/utils/score.js`.

## Suggested Cursor demos

1. Use Tab autocomplete in `src/data/quizzes.json`.
2. Use Edit mode to add descriptions to quizzes and render them in cards.
3. Use Agent mode to run tests, detect the failing edge case and fix it.
4. Ask for a project-wide feature: search by quiz title and question text.
5. Ask for a refactor: move filtering logic and add tests.
