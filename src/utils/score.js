export function calculateScore(answers, questions) {
  if (!Array.isArray(answers) || !Array.isArray(questions)) {
    throw new TypeError('answers and questions must be arrays');
  }

  const correctCount = answers.filter((answer, index) => {
    return answer === questions[index]?.correctAnswer;
  }).length;

  const percentage = questions.length === 0
    ? 0
    : Math.round((correctCount / questions.length) * 100);

  return {
    correctCount,
    total: questions.length,
    percentage
  };
}

export function getResultLabel(percentage) {
  if (percentage >= 90) return 'Excellent';
  if (percentage >= 70) return 'Good';
  if (percentage >= 50) return 'Needs practice';
  return 'Try again';
}
