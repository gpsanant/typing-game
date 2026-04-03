import './styles/theme.css';
import './styles/layout.css';
import { GameState } from './game/engine';
import { SpeedTest, GameMode, TIME_OPTIONS, WORD_OPTIONS } from './game/modes/speed-test';
import { TypingStats } from './game/stats';
import { renderTypingArea, renderResults } from './components/renderer';

// ---------- State ----------
let currentMode: GameMode = { type: 'time', seconds: 30 };
let game: SpeedTest | null = null;
let liveWpm = 0;
let liveAccuracy = 100;
let timerRemaining: number | null = null;

// ---------- Theme ----------
function initTheme(): void {
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
  updateThemeIcon();
}

function toggleTheme(): void {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  if (isLight) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  }
  updateThemeIcon();
}

function updateThemeIcon(): void {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  btn.textContent = isLight ? '🌙' : '☀️';
}

// ---------- Mode selection ----------
function renderModeSelector(): string {
  const timeButtons = TIME_OPTIONS.map((s) => {
    const active = currentMode.type === 'time' && currentMode.seconds === s;
    return `<button class="mode-btn${active ? ' mode-btn--active' : ''}" data-mode="time" data-value="${s}">${s}s</button>`;
  }).join('');

  const wordButtons = WORD_OPTIONS.map((w) => {
    const active = currentMode.type === 'words' && currentMode.count === w;
    return `<button class="mode-btn${active ? ' mode-btn--active' : ''}" data-mode="words" data-value="${w}">${w} words</button>`;
  }).join('');

  return `
    <div class="mode-selector">
      <div>
        <div class="mode-selector__label">Time</div>
        <div class="mode-selector__group">${timeButtons}</div>
      </div>
      <div>
        <div class="mode-selector__label">Words</div>
        <div class="mode-selector__group">${wordButtons}</div>
      </div>
    </div>
  `;
}

function handleModeClick(e: Event): void {
  const target = e.target as HTMLElement;
  if (!target.classList.contains('mode-btn')) return;

  const modeType = target.dataset.mode;
  const value = Number(target.dataset.value);

  if (modeType === 'time') {
    currentMode = { type: 'time', seconds: value };
  } else if (modeType === 'words') {
    currentMode = { type: 'words', count: value };
  }

  startGame();
}

// ---------- Rendering ----------
function renderApp(): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <nav class="nav">
      <div class="nav__title">TypeRush</div>
      <div class="nav__actions">
        <button class="theme-toggle" id="theme-toggle" aria-label="Toggle theme"></button>
      </div>
    </nav>
    <main class="main" id="main-content">
      ${renderModeSelector()}
      <div class="typing-area" id="typing-area" tabindex="0">
        <div class="typing-area__text" id="text-display"></div>
        <div class="focus-overlay" id="focus-overlay">
          <div class="focus-overlay__text">Click to focus</div>
        </div>
      </div>
      <div class="stats-bar" id="stats-bar"></div>
    </main>
    <footer class="footer">
      TypeRush &mdash; Speed Typing Test
    </footer>
  `;

  updateThemeIcon();
  bindEvents();
}

function bindEvents(): void {
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  const mainContent = document.getElementById('main-content');
  mainContent?.addEventListener('click', handleModeClick);
}

function updateStatsBar(): void {
  const bar = document.getElementById('stats-bar');
  if (!bar) return;

  const parts: string[] = [];

  if (timerRemaining !== null) {
    parts.push(`
      <div class="stat">
        <div class="stat__value">${timerRemaining}</div>
        <div class="stat__label">Seconds</div>
      </div>
    `);
  }

  parts.push(`
    <div class="stat">
      <div class="stat__value">${liveWpm}</div>
      <div class="stat__label">WPM</div>
    </div>
  `);

  parts.push(`
    <div class="stat">
      <div class="stat__value">${liveAccuracy}%</div>
      <div class="stat__label">Accuracy</div>
    </div>
  `);

  bar.innerHTML = parts.join('');
}

function showResults(stats: TypingStats): void {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  mainContent.innerHTML = renderModeSelector() + renderResults(stats);

  // Bind restart
  document.getElementById('restart-btn')?.addEventListener('click', () => startGame());

  // Bind mode selector in results view
  mainContent.addEventListener('click', handleModeClick);

  // Tab+Enter restart via global keydown
  let tabPressed = false;
  const handleRestart = (e: KeyboardEvent) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      tabPressed = true;
      return;
    }
    if (e.key === 'Enter' && tabPressed) {
      e.preventDefault();
      tabPressed = false;
      document.removeEventListener('keydown', handleRestart);
      startGame();
      return;
    }
    tabPressed = false;
  };
  document.addEventListener('keydown', handleRestart);
}

// ---------- Game lifecycle ----------
function startGame(): void {
  if (game) {
    game.destroy();
  }

  liveWpm = 0;
  liveAccuracy = 100;
  timerRemaining = currentMode.type === 'time' ? currentMode.seconds : null;

  renderApp();

  const typingArea = document.getElementById('typing-area') as HTMLElement;
  const overlay = document.getElementById('focus-overlay') as HTMLElement;
  const textDisplay = document.getElementById('text-display') as HTMLElement;

  game = new SpeedTest(currentMode, {
    onStateChange: (state: GameState) => {
      textDisplay.innerHTML = renderTypingArea(state);
    },
    onTimerTick: (remaining: number) => {
      timerRemaining = remaining;
      updateStatsBar();
    },
    onLiveStats: (wpm: number, accuracy: number) => {
      liveWpm = wpm;
      liveAccuracy = accuracy;
      updateStatsBar();
    },
    onComplete: (stats: TypingStats) => {
      showResults(stats);
    },
  });

  game.attach(typingArea, overlay);
  updateStatsBar();
}

// ---------- Init ----------
initTheme();
startGame();
