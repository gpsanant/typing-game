import { GameState } from './engine';

export interface TypingStats {
  rawWpm: number;
  netWpm: number;
  accuracy: number;
  totalTime: number;
  errorCount: number;
  totalCharacters: number;
  correctCharacters: number;
}

/**
 * Calculate raw WPM: (total characters typed / 5) / minutes elapsed
 */
export function calculateRawWpm(totalChars: number, elapsedMs: number): number {
  if (elapsedMs <= 0) return 0;
  const minutes = elapsedMs / 60000;
  return Math.round((totalChars / 5) / minutes);
}

/**
 * Calculate net WPM: (correct characters / 5) / minutes elapsed
 */
export function calculateNetWpm(correctChars: number, elapsedMs: number): number {
  if (elapsedMs <= 0) return 0;
  const minutes = elapsedMs / 60000;
  return Math.round((correctChars / 5) / minutes);
}

/**
 * Calculate accuracy: (correct keystrokes / total keystrokes) * 100
 */
export function calculateAccuracy(correctKeystrokes: number, totalKeystrokes: number): number {
  if (totalKeystrokes === 0) return 100;
  return Math.round((correctKeystrokes / totalKeystrokes) * 1000) / 10;
}

/**
 * Compute full stats from a GameState
 */
export function computeStats(state: GameState): TypingStats {
  const now = Date.now();
  const startTime = state.startTime ?? now;
  const endTime = state.endTime ?? now;
  const elapsedMs = endTime - startTime;
  const errorCount = state.errors.filter(Boolean).length;
  const correctChars = state.position - errorCount;

  return {
    rawWpm: calculateRawWpm(state.position, elapsedMs),
    netWpm: calculateNetWpm(Math.max(0, correctChars), elapsedMs),
    accuracy: calculateAccuracy(state.correctKeystrokes, state.totalKeystrokes),
    totalTime: elapsedMs / 1000,
    errorCount,
    totalCharacters: state.position,
    correctCharacters: Math.max(0, correctChars),
  };
}

/**
 * Compute live stats during gameplay
 */
export function computeLiveStats(state: GameState): { wpm: number; accuracy: number } {
  if (!state.isStarted || !state.startTime) {
    return { wpm: 0, accuracy: 100 };
  }

  const elapsedMs = Date.now() - state.startTime;
  const errorCount = state.errors.slice(0, state.position).filter(Boolean).length;
  const correctChars = state.position - errorCount;

  return {
    wpm: calculateNetWpm(Math.max(0, correctChars), elapsedMs),
    accuracy: calculateAccuracy(state.correctKeystrokes, state.totalKeystrokes),
  };
}
