import { calculateScore, getResultLabel } from '../utils/score.js';

export function createQuizPlayer(quiz, selectedAnswers, isSubmitted, onAnswerChange, onSubmit, onBack) {
  const player = document.createElement('section');
  player.className = 'quiz-player';

  const answeredCount = quiz.questions.filter((_, index) => selectedAnswers[index]).length;
  const isComplete = answeredCount === quiz.questions.length;
  const result = isSubmitted && isComplete
    ? calculateScore(selectedAnswers, quiz.questions)
    : null;

  player.innerHTML = `
    <div class="quiz-player__header">
      <div>
        <p class="eyebrow">Now playing</p>
        <h2>${quiz.title}</h2>
        <p>${quiz.topic} · ${quiz.difficulty}</p>
      </div>
      <button class="quiz-player__back" type="button">Back to dashboard</button>
    </div>

    <form class="quiz-player__form">
      ${quiz.questions
        .map((question, questionIndex) => `
          <fieldset class="quiz-question">
            <legend>${questionIndex + 1}. ${question.text}</legend>
            ${question.options
              .map((option) => `
                <label>
                  <input
                    type="radio"
                    name="${question.id}"
                    value="${option}"
                    ${selectedAnswers[questionIndex] === option ? 'checked' : ''}
                  />
                  ${option}
                </label>
              `)
              .join('')}
          </fieldset>
        `)
        .join('')}

      <button type="submit">Check answers</button>
    </form>

    <p class="quiz-player__result" aria-live="polite">
      ${result
        ? `${result.correctCount} / ${result.total} correct · ${result.percentage}% · ${getResultLabel(result.percentage)}`
        : getQuizPlayerHint(isSubmitted, answeredCount, quiz.questions.length)}
    </p>
  `;

  player.querySelector('.quiz-player__back').addEventListener('click', onBack);

  player.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.addEventListener('change', (event) => {
      const questionIndex = quiz.questions.findIndex((question) => question.id === event.target.name);
      onAnswerChange(questionIndex, event.target.value);
    });
  });

  player.querySelector('form').addEventListener('submit', (event) => {
    event.preventDefault();
    onSubmit();
  });

  return player;
}

function getQuizPlayerHint(isSubmitted, answeredCount, totalQuestions) {
  if (isSubmitted && answeredCount < totalQuestions) {
    return `Answer all questions before checking your result (${answeredCount} / ${totalQuestions} answered).`;
  }

  return 'Choose one answer for each question, then check your result.';
}
