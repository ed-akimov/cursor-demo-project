export function filterQuizzesByTopic(quizzes, topic) {
  if (!topic || topic === 'all') {
    return quizzes;
  }

  return quizzes.filter((quiz) => quiz.topic === topic);
}

export function getAvailableTopics(quizzes) {
  const topics = quizzes.map((quiz) => quiz.topic);
  return ['all', ...new Set(topics)];
}
