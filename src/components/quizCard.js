export function createQuizCard(quiz, onStartQuiz) {
  const card = document.createElement('article');
  card.className = 'quiz-card';
  card.dataset.quizId = quiz.id;

  card.innerHTML = `
    <div class="quiz-card__header">
      <span class="quiz-card__topic">${quiz.topic}</span>
      <span class="quiz-card__difficulty">${quiz.difficulty}</span>
    </div>
    <h2>${quiz.title}</h2>
    <p>${quiz.questions.length} questions · ${quiz.estimatedMinutes} min</p>
    <button type="button">Start quiz</button>
  `;

  card.querySelector('button').addEventListener('click', () => {
    onStartQuiz(quiz.id);
  });

  return card;
}
