import type { TypingStats } from '@/types';

interface ResultsScreenProps {
  stats: TypingStats;
  onRetry: () => void;
  onNewText: () => void;
  onHome: () => void;
}

export function ResultsScreen({
  stats,
  onRetry,
  onNewText,
  onHome,
}: ResultsScreenProps) {
  return (
    <div className="flex flex-col items-center gap-8 py-8">
      <h2 className="text-3xl font-bold text-gray-100">Test Complete!</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-2xl">
        <div className="bg-gray-900 rounded-lg p-6 text-center border border-gray-800">
          <div className="text-4xl font-bold text-brand-400">{stats.wpm}</div>
          <div className="text-gray-500 text-sm mt-1">WPM</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-6 text-center border border-gray-800">
          <div className="text-4xl font-bold text-green-400">
            {stats.accuracy}%
          </div>
          <div className="text-gray-500 text-sm mt-1">Accuracy</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-6 text-center border border-gray-800">
          <div className="text-4xl font-bold text-yellow-400">
            {Math.round(stats.elapsedTime)}s
          </div>
          <div className="text-gray-500 text-sm mt-1">Time</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-6 text-center border border-gray-800">
          <div className="text-4xl font-bold text-red-400">
            {stats.incorrectChars}
          </div>
          <div className="text-gray-500 text-sm mt-1">Errors</div>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 border border-gray-800 w-full max-w-2xl">
        <h3 className="text-sm font-medium text-gray-400 mb-3">Breakdown</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-green-400">
              {stats.correctChars}
            </div>
            <div className="text-gray-500 text-xs">Correct</div>
          </div>
          <div>
            <div className="text-lg font-bold text-red-400">
              {stats.incorrectChars}
            </div>
            <div className="text-gray-500 text-xs">Incorrect</div>
          </div>
          <div>
            <div className="text-lg font-bold text-gray-300">
              {stats.totalKeystrokes}
            </div>
            <div className="text-gray-500 text-xs">Total Keystrokes</div>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-medium transition-colors"
        >
          Retry Same Text
        </button>
        <button
          onClick={onNewText}
          className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg font-medium transition-colors"
        >
          New Text
        </button>
        <button
          onClick={onHome}
          className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg font-medium transition-colors"
        >
          Home
        </button>
      </div>

      <p className="text-gray-600 text-sm">
        Press <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">Tab</kbd> +{' '}
        <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">Enter</kbd> to restart
        &middot;{' '}
        <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">Esc</kbd> to go home
      </p>
    </div>
  );
}
