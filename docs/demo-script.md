# Cursor demo script

## 1. Tab autocomplete

Open `src/data/quizzes.json` and start adding a new quiz object after the second quiz.

Start typing:

```json
{
  "id": "rest-methods",
  "title": "REST methods",
  "topic": "Web architecture",
  "difficulty": "beginner",
  "estimatedMinutes": 5,
  "questions": [
    {
      "id": "q1",
      "text": "Which HTTP method is usually used to read data?",
      "options": [
        "GET",
```

Cursor should suggest the rest of the options, correctAnswer field and closing JSON structure.

## 2. Edit mode

Ask Cursor to do a controlled change:

> Add a short description field to every quiz in `src/data/quizzes.json`, then show that description in `src/components/quizCard.js`.

Good thing to show: Cursor touches the data file and the component, then you review the diff.

## 3. Agent mode

Ask Cursor Agent:

> Run the tests, find the failing test, fix the bug, and run the tests again.

Expected result: Agent should run `npm test`, notice that `calculateScore([], [])` returns `NaN`, fix `src/utils/score.js`, and run tests again.

## 4. Project-wide change

Ask Cursor:

> Add a search input that filters quizzes by title and question text.

Good thing to show: it has to update state, UI rendering and filtering logic.

## 5. Refactoring demo

Ask Cursor:

> Move the quiz filtering logic into a separate utility function and add tests for it.

Good thing to show: Cursor creates or updates multiple related files.
