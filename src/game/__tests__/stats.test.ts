import { describe, it, expect } from 'vitest';
import {
  calculateRawWpm,
  calculateNetWpm,
  calculateAccuracy,
  computeStats,
} from '../stats';
import { createGameState, processInput } from '../engine';

describe('stats', () => {
  it('calculates raw WPM correctly', () => {
    // 50 characters in 1 minute = 10 WPM
    expect(calculateRawWpm(50, 60000)).toBe(10);
  });

  it('calculates net WPM correctly', () => {
    // 25 correct chars in 30 seconds = (25/5) / 0.5 = 10 WPM
    expect(calculateNetWpm(25, 30000)).toBe(10);
  });

  it('calculates accuracy correctly', () => {
    // 90 correct out of 100 total = 90%
    expect(calculateAccuracy(90, 100)).toBe(90);
  });

  it('returns 0 WPM when elapsed time is zero', () => {
    expect(calculateRawWpm(100, 0)).toBe(0);
    expect(calculateNetWpm(100, 0)).toBe(0);
  });

  it('returns 0 WPM when elapsed time is negative', () => {
    expect(calculateRawWpm(100, -1000)).toBe(0);
    expect(calculateNetWpm(100, -1000)).toBe(0);
  });

  it('returns 100% accuracy when no input', () => {
    expect(calculateAccuracy(0, 0)).toBe(100);
  });

  it('computes full stats from game state', () => {
    let state = createGameState('hello');
    state = processInput(state, 'h');
    state = processInput(state, 'e');
    state = processInput(state, 'l');
    state = processInput(state, 'l');
    state = processInput(state, 'o');

    // Force known times for deterministic test
    const stateWithTimes = {
      ...state,
      startTime: 1000,
      endTime: 61000,
    };

    const stats = computeStats(stateWithTimes);
    expect(stats.netWpm).toBe(1); // 5 chars / 5 / 1 min = 1
    expect(stats.rawWpm).toBe(1);
    expect(stats.accuracy).toBe(100);
    expect(stats.errorCount).toBe(0);
    expect(stats.totalCharacters).toBe(5);
    expect(stats.totalTime).toBe(60);
  });

  it('handles errors in stats computation', () => {
    let state = createGameState('abc');
    state = processInput(state, 'a');
    state = processInput(state, 'x'); // error
    state = processInput(state, 'c');

    const stateWithTimes = {
      ...state,
      startTime: 0,
      endTime: 60000,
    };

    const stats = computeStats(stateWithTimes);
    expect(stats.errorCount).toBe(1);
    expect(stats.accuracy).toBe(66.7); // 2/3
    expect(stats.correctCharacters).toBe(2);
  });
});
