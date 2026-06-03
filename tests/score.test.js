import { describe, expect, it } from 'vitest';
import { calculateScore, getResultLabel } from '../src/utils/score.js';

describe('calculateScore', () => {
  it('returns percentage for correct answers', () => {
    const questions = [
      { correctAnswer: 'A' },
      { correctAnswer: 'B' },
      { correctAnswer: 'C' }
    ];

    const result = calculateScore(['A', 'wrong', 'C'], questions);

    expect(result).toEqual({
      correctCount: 2,
      total: 3,
      percentage: 67
    });
  });

  it('returns zero score when there are no questions', () => {
    const result = calculateScore([], []);

    expect(result).toEqual({
      correctCount: 0,
      total: 0,
      percentage: 0
    });
  });
});

describe('getResultLabel', () => {
  it('returns a friendly label for each score range', () => {
    expect(getResultLabel(95)).toBe('Excellent');
    expect(getResultLabel(75)).toBe('Good');
    expect(getResultLabel(55)).toBe('Needs practice');
    expect(getResultLabel(20)).toBe('Try again');
  });
});
