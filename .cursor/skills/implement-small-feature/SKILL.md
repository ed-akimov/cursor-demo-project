---
name: implement-small-feature
description: Implement small beginner-friendly features in the vanilla JavaScript Vite app. Use when adding UI behavior, components, filters, sorting, counters, or simple dashboard enhancements.
---

# Implement Small Feature

## Workflow

1. Read the relevant files in `src/app.js`, `src/components/`, `src/utils/`, and `src/styles.css`.
2. Keep the feature small enough to explain during a Cursor demo.
3. Put pure logic in `src/utils/` and DOM-building code in `src/components/`.
4. Use plain DOM APIs; do not introduce React, Vue, routing, state libraries, or storage.
5. Add focused tests for new helper logic.
6. Run `npm test` and `npm run lint` when the change includes JavaScript.

## Style Notes

- Use named `function` declarations for exported helpers.
- Use arrow functions for callbacks.
- Use single quotes in JavaScript and semicolons outside template literals.
- Prefer clear names over clever abstractions.

## Example Request

"Добавь сортировку квизов по сложности."
