import { useState, useCallback, useRef, useEffect } from 'react';
import type {
  CharacterState,
  GameState,
  TypingStats,
  TypingEngineState,
  GameMode,
} from '@/types';

interface UseTypingEngineOptions {
  targetText: string;
  mode: GameMode;
  timeLimit?: number;
  onComplete?: (stats: TypingStats) => void;
}

function initCharacters(text: string): CharacterState[] {
  return text.split('').map((char) => ({
    char,
    status: 'pending' as const,
  }));
}

export function useTypingEngine(
  options: UseTypingEngineOptions,
): TypingEngineState & {
  handleKeyDown: (e: KeyboardEvent | React.KeyboardEvent) => void;
  reset: () => void;
} {
  const { targetText, mode, timeLimit, onComplete } = options;

  const [characters, setCharacters] = useState<CharacterState[]>(() =>
    initCharacters(targetText),
  );
  const [cursorIndex, setCursorIndex] = useState(0);
  const [gameState, setGameState] = useState<GameState>('idle');
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctChars, setCorrectChars] = useState(0);
  const [incorrectChars, setIncorrectChars] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(
    mode === 'timed' && timeLimit ? timeLimit : null,
  );

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const getStats = useCallback((): TypingStats => {
    const minutes = elapsedTime / 60;
    const wpm = minutes > 0 ? Math.round((correctChars / 5) / minutes) : 0;
    const accuracy =
      totalKeystrokes > 0
        ? Math.round((correctChars / totalKeystrokes) * 100)
        : 100;

    return {
      wpm,
      accuracy,
      correctChars,
      incorrectChars,
      totalKeystrokes,
      elapsedTime,
    };
  }, [correctChars, incorrectChars, totalKeystrokes, elapsedTime]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const completeGame = useCallback(() => {
    setGameState('completed');
    stopTimer();
    const stats = getStats();
    onCompleteRef.current?.(stats);
  }, [stopTimer, getStats]);

  // Timer effect
  useEffect(() => {
    if (gameState === 'active' && startTime !== null) {
      timerRef.current = setInterval(() => {
        const now = Date.now();
        const elapsed = (now - startTime) / 1000;
        setElapsedTime(elapsed);

        if (mode === 'timed' && timeLimit) {
          const remaining = Math.max(0, timeLimit - elapsed);
          setTimeRemaining(remaining);
          if (remaining <= 0) {
            completeGame();
          }
        }
      }, 100);

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      };
    }
  }, [gameState, startTime, mode, timeLimit, completeGame]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent | React.KeyboardEvent) => {
      if (gameState === 'completed') return;

      const key = e.key;

      // Ignore modifier keys and special keys
      if (
        key === 'Shift' ||
        key === 'Control' ||
        key === 'Alt' ||
        key === 'Meta' ||
        key === 'CapsLock' ||
        key === 'Tab' ||
        key === 'Escape' ||
        key === 'Enter'
      ) {
        return;
      }

      if (key === 'Backspace') {
        if (cursorIndex > 0) {
          const newIndex = cursorIndex - 1;
          setCursorIndex(newIndex);
          setCharacters((prev) => {
            const next = [...prev];
            next[newIndex] = { ...next[newIndex], status: 'pending' };
            return next;
          });
        }
        return;
      }

      // Only process single character keys
      if (key.length !== 1) return;

      // Start the game on first keystroke
      if (gameState === 'idle') {
        setGameState('active');
        setStartTime(Date.now());
      }

      if (cursorIndex >= targetText.length) return;

      const isCorrect = key === targetText[cursorIndex];

      setTotalKeystrokes((prev) => prev + 1);
      if (isCorrect) {
        setCorrectChars((prev) => prev + 1);
      } else {
        setIncorrectChars((prev) => prev + 1);
      }

      setCharacters((prev) => {
        const next = [...prev];
        next[cursorIndex] = {
          ...next[cursorIndex],
          status: isCorrect ? 'correct' : 'incorrect',
        };
        return next;
      });

      const newIndex = cursorIndex + 1;
      setCursorIndex(newIndex);

      // Check if passage is complete
      if (mode === 'passage' && newIndex >= targetText.length) {
        // Use setTimeout to ensure state updates are applied first
        setTimeout(() => completeGame(), 0);
      }
    },
    [gameState, cursorIndex, targetText, mode, completeGame],
  );

  const reset = useCallback(() => {
    stopTimer();
    setCharacters(initCharacters(targetText));
    setCursorIndex(0);
    setGameState('idle');
    setTotalKeystrokes(0);
    setCorrectChars(0);
    setIncorrectChars(0);
    setStartTime(null);
    setElapsedTime(0);
    setTimeRemaining(mode === 'timed' && timeLimit ? timeLimit : null);
  }, [targetText, mode, timeLimit, stopTimer]);

  // Reset when targetText changes
  useEffect(() => {
    reset();
  }, [targetText]); // eslint-disable-line react-hooks/exhaustive-deps

  const stats = getStats();

  return {
    characters,
    cursorIndex,
    gameState,
    stats,
    timeRemaining,
    handleKeyDown,
    reset,
  };
}
