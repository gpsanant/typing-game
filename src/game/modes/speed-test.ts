import { wordList } from '../../data/words';
import {
  GameState,
  createGameState,
  processInput,
  processBackspace,
  forceEnd,
} from '../engine';
import { createInputHandler, setupFocusManagement } from '../input';
import { computeStats, computeLiveStats, TypingStats } from '../stats';

export type GameMode =
  | { type: 'time'; seconds: number }
  | { type: 'words'; count: number };

export const TIME_OPTIONS = [15, 30, 60];
export const WORD_OPTIONS = [25, 50];

function pickRandomWords(count: number): string[] {
  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(Math.random() * wordList.length);
    words.push(wordList[idx]);
  }
  return words;
}

function generateText(mode: GameMode): string {
  if (mode.type === 'words') {
    return pickRandomWords(mode.count).join(' ');
  }
  // For time mode, generate enough words to last the duration
  return pickRandomWords(200).join(' ');
}

export interface SpeedTestCallbacks {
  onStateChange: (state: GameState) => void;
  onTimerTick: (remaining: number) => void;
  onLiveStats: (wpm: number, accuracy: number) => void;
  onComplete: (stats: TypingStats) => void;
}

export class SpeedTest {
  private state: GameState;
  private mode: GameMode;
  private callbacks: SpeedTestCallbacks;
  private timerInterval: ReturnType<typeof setInterval> | null = null;
  private statsInterval: ReturnType<typeof setInterval> | null = null;
  private cleanupInput: (() => void) | null = null;
  private cleanupFocus: (() => void) | null = null;
  private container: HTMLElement | null = null;

  constructor(mode: GameMode, callbacks: SpeedTestCallbacks) {
    this.mode = mode;
    this.callbacks = callbacks;
    const text = generateText(mode);
    this.state = createGameState(text);
  }

  getState(): GameState {
    return this.state;
  }

  attach(container: HTMLElement, overlay: HTMLElement): void {
    this.container = container;

    this.cleanupInput = createInputHandler(container, {
      onChar: (char) => this.handleChar(char),
      onBackspace: () => this.handleBackspace(),
      onRestart: () => this.restart(),
    });

    this.cleanupFocus = setupFocusManagement(container, overlay);
    this.callbacks.onStateChange(this.state);
    container.focus();
  }

  private handleChar(char: string): void {
    if (this.state.isComplete) return;

    const wasStarted = this.state.isStarted;
    this.state = processInput(this.state, char);
    this.callbacks.onStateChange(this.state);

    if (!wasStarted && this.state.isStarted) {
      this.startTimers();
    }

    if (this.state.isComplete) {
      this.finish();
    }
  }

  private handleBackspace(): void {
    if (this.state.isComplete) return;
    this.state = processBackspace(this.state);
    this.callbacks.onStateChange(this.state);
  }

  private startTimers(): void {
    // Live stats update every second
    this.statsInterval = setInterval(() => {
      if (this.state.isStarted && !this.state.isComplete) {
        const live = computeLiveStats(this.state);
        this.callbacks.onLiveStats(live.wpm, live.accuracy);
      }
    }, 1000);

    // Countdown timer for time-based mode
    if (this.mode.type === 'time') {
      let remaining = this.mode.seconds;
      this.callbacks.onTimerTick(remaining);

      this.timerInterval = setInterval(() => {
        remaining--;
        this.callbacks.onTimerTick(remaining);

        if (remaining <= 0) {
          this.state = forceEnd(this.state);
          this.finish();
        }
      }, 1000);
    }
  }

  private finish(): void {
    this.clearTimers();
    const stats = computeStats(this.state);
    this.callbacks.onComplete(stats);
  }

  private clearTimers(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    if (this.statsInterval) {
      clearInterval(this.statsInterval);
      this.statsInterval = null;
    }
  }

  restart(): void {
    this.clearTimers();
    if (this.cleanupInput) this.cleanupInput();
    if (this.cleanupFocus) this.cleanupFocus();

    const text = generateText(this.mode);
    this.state = createGameState(text);

    if (this.container) {
      const overlay = this.container.querySelector('.focus-overlay') as HTMLElement;
      this.attach(this.container, overlay);
    }
  }

  destroy(): void {
    this.clearTimers();
    if (this.cleanupInput) this.cleanupInput();
    if (this.cleanupFocus) this.cleanupFocus();
  }
}
