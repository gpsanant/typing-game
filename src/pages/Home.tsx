import { Link } from 'react-router-dom';
import type { GameModeConfig } from '@/types';

const gameModes: GameModeConfig[] = [
  {
    id: 'typing-test',
    title: 'Classic Typing Test',
    description:
      'Test your typing speed and accuracy with timed tests. Choose your difficulty and duration.',
    icon: '\u23F1',
    path: '/typing-test',
  },
  {
    id: 'passage-mode',
    title: 'Passage Mode',
    description:
      'Type famous quotes and passages. No time limit - focus on accuracy and flow.',
    icon: '\uD83D\uDCDD',
    path: '/typing-test?mode=passage',
  },
  {
    id: 'practice',
    title: 'Practice Mode',
    description:
      'Practice with different difficulty levels. Build your speed gradually.',
    icon: '\uD83C\uDFAF',
    path: '/typing-test?difficulty=easy',
  },
];

export function Home() {
  return (
    <div className="flex flex-col items-center gap-12 py-8">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-100 mb-4">
          Type<span className="text-brand-400">Racer</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-lg">
          All games related to typing. Test your speed, improve your accuracy,
          and become a keyboard master.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {gameModes.map((mode) => (
          <Link
            key={mode.id}
            to={mode.path}
            className="group bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-brand-500/50 hover:bg-gray-900/80 transition-all duration-200"
          >
            <div className="text-4xl mb-4">{mode.icon}</div>
            <h2 className="text-lg font-semibold text-gray-100 mb-2 group-hover:text-brand-400 transition-colors">
              {mode.title}
            </h2>
            <p className="text-sm text-gray-500">{mode.description}</p>
          </Link>
        ))}
      </div>

      <div className="text-center text-gray-600 text-sm">
        <p>
          Press{' '}
          <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">
            Tab
          </kbd>{' '}
          +{' '}
          <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400">
            Enter
          </kbd>{' '}
          to quickly restart any test
        </p>
      </div>
    </div>
  );
}
