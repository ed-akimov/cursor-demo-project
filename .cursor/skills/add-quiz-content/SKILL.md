---
name: add-quiz-content
description: Add or edit quiz content in src/data/quizzes.json while preserving the project data shape. Use when the user asks to add a quiz, add questions, change answers, or update quiz topics.
---

# Add Quiz Content

## Workflow

1. Read `src/data/quizzes.json` and `.cursor/rules/quiz-data.mdc`.
2. Preserve the existing JSON shape and key order.
3. When adding a quiz, append it to the end of the `quizzes` array.
4. Keep quiz `id` values globally unique and question `id` values unique within each quiz.
5. Make sure every `correctAnswer` exactly matches one string in `options`.
6. After editing, verify the JSON is valid and run the relevant tests or lint command if the change touches app behavior.

## Content Guidelines

- Reuse existing topics when possible so the filter dropdown stays compact.
- Use beginner-friendly wording because this is a Cursor training demo project.
- Prefer realistic but short examples that are easy to explain during a lecture.
- Do not add comments to JSON.

## Example Request

"Добавь квиз по основам Git на 3 вопроса."
