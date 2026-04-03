import { GameState } from '../game/engine';
import { TypingStats } from '../game/stats';

export function renderTypingArea(state: GameState): string {
  let html = '';
  for (let i = 0; i < state.text.length; i++) {
    let cls = 'char char--untyped';
    if (i < state.position) {
      cls = state.errors[i] ? 'char char--incorrect' : 'char char--correct';
    } else if (i === state.position) {
      cls = 'char char--untyped char--current';
    }
    const ch = state.text[i] === ' ' ? '&nbsp;' : escapeHtml(state.text[i]);
    html += `<span class="${cls}">${ch}</span>`;
  }
  return html;
}

export function renderResults(stats: TypingStats): string {
  return `
    <div class="results">
      <h2 class="results__title">Results</h2>
      <div class="results__grid">
        <div class="results__card">
          <div class="results__card-value">${stats.netWpm}</div>
          <div class="results__card-label">Net WPM</div>
        </div>
        <div class="results__card">
          <div class="results__card-value">${stats.rawWpm}</div>
          <div class="results__card-label">Raw WPM</div>
        </div>
        <div class="results__card">
          <div class="results__card-value">${stats.accuracy}%</div>
          <div class="results__card-label">Accuracy</div>
        </div>
        <div class="results__card">
          <div class="results__card-value">${stats.totalTime.toFixed(1)}s</div>
          <div class="results__card-label">Time</div>
        </div>
        <div class="results__card">
          <div class="results__card-value">${stats.errorCount}</div>
          <div class="results__card-label">Errors</div>
        </div>
        <div class="results__card">
          <div class="results__card-value">${stats.totalCharacters}</div>
          <div class="results__card-label">Characters</div>
        </div>
      </div>
      <button class="restart-btn" id="restart-btn">
        <span>Restart</span>
      </button>
      <div class="restart-hint">or press Tab + Enter</div>
    </div>
  `;
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
