import data from './data/quizzes.json';
import { createQuizCard } from './components/quizCard.js';
import { createQuizPlayer } from './components/quizPlayer.js';
import { filterQuizzesByTopic, getAvailableTopics } from './utils/filters.js';

const app = document.querySelector('#app');
const state = {
  selectedTopic: 'all',
  activeQuizId: null,
  selectedAnswers: [],
  isSubmitted: false
};

function render() {
  const topics = getAvailableTopics(data.quizzes);
  const visibleQuizzes = filterQuizzesByTopic(data.quizzes, state.selectedTopic);
  const activeQuiz = data.quizzes.find((quiz) => quiz.id === state.activeQuizId);

  app.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Cursor demo project</p>
      <h1>Mini quiz dashboard</h1>
      <p>Use this small project to show Tab autocomplete, Edit mode and Agent mode.</p>
    </section>

    <section class="toolbar">
      <label for="topic-select">Topic</label>
      <select id="topic-select">
        ${topics
          .map((topic) => `<option value="${topic}" ${topic === state.selectedTopic ? 'selected' : ''}>${topic}</option>`)
          .join('')}
      </select>
    </section>

    <section class="quiz-grid" id="quiz-grid"></section>
  `;

  app.querySelector('#topic-select').addEventListener('change', (event) => {
    state.selectedTopic = event.target.value;
    state.activeQuizId = null;
    state.selectedAnswers = [];
    state.isSubmitted = false;
    render();
  });

  const grid = app.querySelector('#quiz-grid');
  if (activeQuiz) {
    grid.appendChild(createQuizPlayer(
      activeQuiz,
      state.selectedAnswers,
      state.isSubmitted,
      handleAnswerChange,
      handleSubmitQuiz,
      handleBackToDashboard
    ));
    return;
  }

  visibleQuizzes.forEach((quiz) => grid.appendChild(createQuizCard(quiz, handleStartQuiz)));
}

function handleStartQuiz(quizId) {
  state.activeQuizId = quizId;
  state.selectedAnswers = [];
  state.isSubmitted = false;
  render();
}

function handleAnswerChange(questionIndex, answer) {
  state.selectedAnswers[questionIndex] = answer;
  state.isSubmitted = false;
  render();
}

function handleSubmitQuiz() {
  state.isSubmitted = true;
  render();
}

function handleBackToDashboard() {
  state.activeQuizId = null;
  state.selectedAnswers = [];
  state.isSubmitted = false;
  render();
}

render();
