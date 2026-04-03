import { Link, useLocation } from 'react-router-dom';

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold text-brand-400 hover:text-brand-300 transition-colors"
          >
            <span className="text-2xl">&#9000;</span>
            <span>TypeRacer</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/'
                  ? 'text-brand-400'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Home
            </Link>
            <Link
              to="/typing-test"
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/typing-test'
                  ? 'text-brand-400'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Typing Test
            </Link>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
