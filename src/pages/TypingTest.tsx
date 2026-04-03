import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTypingEngine } from '@/hooks/useTypingEngine';
import { generateText, getRandomPassage } from '@/utils';
import { TextDisplay } from '@/components/TextDisplay';
import { StatsDisplay } from '@/components/StatsDisplay';
import { ResultsScreen } from '@/components/ResultsScreen';
import type { Difficulty, GameMode, TestDuration, TypingStats } from '@/types';

const TEST_DURATIONS: TestDuration[] = [
  { label: '15s', seconds: 15 },
  { label: '30s', seconds: 30 },
  { label: '60s', seconds: 60 },
  { label: '120s', seconds: 120 },
];

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard'];

export function TypingTest() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialMode = (searchParams.get('mode') as GameMode) || 'timed';
  const initialDifficulty =
    (searchParams.get('difficulty') as Difficulty) || 'medium';

  const [mode, setMode] = useState<GameMode>(initialMode);
  const [difficulty, setDifficulty] = useState<Difficulty>(initialDifficulty);
  const [duration, setDuration] = useState<number>(30);
  const [targetText, setTargetText] = useState('');
  const [finalStats, setFinalStats] = useState<TypingStats | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const tabPressedRef = useRef(false);

  const generateNewText = useCallback(() => {
    if (mode === 'passage') {
      const passage = getRandomPassage();
      return passage.text;
    }
    return generateText({ difficulty, wordCount: 80 });
  }, [mode, difficulty]);

  useEffect(() => {
    setTargetText(generateNewText());
  }, [generateNewText]);

  const handleComplete = useCallback((stats: TypingStats) => {
    setFinalStats(stats);
  }, []);

  const engine = useTypingEngine({
    targetText,
    mode,
    timeLimit: mode === 'timed' ? duration : undefined,
    onComplete: handleComplete,
  });

  // Focus management
  useEffect(() => {
    containerRef.current?.focus();
  }, [targetText, finalStats]);

  const handleRetry = useCallback(() => {
    setFinalStats(null);
    engine.reset();
    setTimeout(() => containerRef.current?.focus(), 0);
  }, [engine]);

  const handleNewText = useCallback(() => {
    setFinalStats(null);
    setTargetText(generateNewText());
    setTimeout(() => containerRef.current?.focus(), 0);
  }, [generateNewText]);

  const handleHome = useCallback(() => {
    navigate('/');
  }, [navigate]);

  // Keyboard shortcuts
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        tabPressedRef.current = true;
        return;
      }

      if (e.key === 'Enter' && tabPressedRef.current) {
        e.preventDefault();
        tabPressedRef.current = false;
        handleNewText();
        return;
      }

      if (e.key !== 'Tab') {
        tabPressedRef.current = false;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        handleHome();
        return;
      }

      if (engine.gameState !== 'completed') {
        engine.handleKeyDown(e);
      }
    },
    [engine, handleNewText, handleHome],
  );

  if (!targetText) return null;

  if (finalStats || engine.gameState === 'completed') {
    const stats = finalStats || engine.stats;
    return (
      <div
        ref={containerRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="outline-none"
      >
        <ResultsScreen
          stats={stats}
          onRetry={handleRetry}
          onNewText={handleNewText}
          onHome={handleHome}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="outline-none flex flex-col gap-6"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode('timed')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              mode === 'timed'
                ? 'bg-brand-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-gray-200'
            }`}
          >
            Timed
          </button>
          <button
            onClick={() => setMode('passage')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              mode === 'passage'
                ? 'bg-brand-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-gray-200'
            }`}
          >
            Passage
          </button>
        </div>

        <div className="flex items-center gap-4">
          {mode === 'timed' && (
            <div className="flex items-center gap-1">
              {TEST_DURATIONS.map((d) => (
                <button
                  key={d.seconds}
                  onClick={() => {
                    setDuration(d.seconds);
                    setTargetText(generateNewText());
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                    duration === d.seconds
                      ? 'bg-yellow-500/20 text-yellow-400'
                      : 'bg-gray-800 text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          )}

          {mode !== 'passage' && (
            <div className="flex items-center gap-1">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-3 py-1.5 rounded text-xs font-medium capitalize transition-colors ${
                    difficulty === d
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-gray-800 text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <StatsDisplay
        stats={engine.stats}
        timeRemaining={engine.timeRemaining}
        gameState={engine.gameState}
      />

      <TextDisplay characters={engine.characters} cursorIndex={engine.cursorIndex} />

      <div className="text-center text-gray-600 text-sm">
        {engine.gameState === 'idle' && (
          <p>Start typing to begin the test...</p>
        )}
        {engine.gameState === 'active' && (
          <p>
            <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">Tab</kbd> +{' '}
            <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">Enter</kbd> to restart
            &middot;{' '}
            <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">Esc</kbd> to go home
          </p>
        )}
      </div>
    </div>
  );
}
