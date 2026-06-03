# Project Skills

This folder contains project-level Cursor skills. Each skill lives in its own directory and has a `SKILL.md` file with YAML frontmatter and task instructions.

Skills are different from rules:

- Rules in `.cursor/rules/` describe project conventions and can be attached automatically.
- Skills in `.cursor/skills/` describe reusable workflows that the agent should use for specific kinds of tasks.

## Skills in This Demo Project

### `add-quiz-content`

Use this skill when adding or editing quiz data in `src/data/quizzes.json`.

It demonstrates how a skill can guide the agent through a content workflow: preserve JSON shape, keep IDs unique, make `correctAnswer` match an option exactly, and keep quiz content beginner-friendly.

### `fix-bug-with-test`

Use this skill when fixing broken scoring, filtering, rendering, or data behavior.

It demonstrates a test-first repair workflow: reproduce the bug with a focused Vitest test, make the smallest fix, then run tests and lint.

### `implement-small-feature`

Use this skill when adding a small UI feature to the vanilla JavaScript app.

It demonstrates how a skill can keep implementation work aligned with project architecture: pure logic in `src/utils/`, DOM code in `src/components/` or `src/app.js`, no frameworks, and focused tests for helper logic.

### `prepare-cursor-lecture-demo`

Use this skill when preparing examples for a Cursor training lecture.

It demonstrates how a skill can shape the final explanation, not just the code: pick a small visible task, name the Cursor feature being shown, and produce a short presenter script.
