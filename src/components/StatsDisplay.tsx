import type { TypingStats } from '@/types';

interface StatsDisplayProps {
  stats: TypingStats;
  timeRemaining: number | null;
  gameState: string;
}

export function StatsDisplay({
  stats,
  timeRemaining,
  gameState,
}: StatsDisplayProps) {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-brand-400">
            {stats.wpm}
          </span>
          <span className="text-gray-500 text-xs">WPM</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold text-green-400">
            {stats.accuracy}%
          </span>
          <span className="text-gray-500 text-xs">Accuracy</span>
        </div>
      </div>
      {timeRemaining !== null && gameState !== 'completed' && (
        <div className="flex flex-col items-center">
          <span
            className={`text-3xl font-bold tabular-nums ${
              timeRemaining <= 10 ? 'text-red-400' : 'text-yellow-400'
            }`}
          >
            {formatTime(timeRemaining)}
          </span>
          <span className="text-gray-500 text-xs">Time Left</span>
        </div>
      )}
      {timeRemaining === null && gameState === 'active' && (
        <div className="flex flex-col items-center">
          <span className="text-3xl font-bold tabular-nums text-gray-300">
            {formatTime(stats.elapsedTime)}
          </span>
          <span className="text-gray-500 text-xs">Elapsed</span>
        </div>
      )}
    </div>
  );
}
