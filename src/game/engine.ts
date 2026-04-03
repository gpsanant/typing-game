export interface GameState {
  text: string;
  position: number;
  errors: boolean[];
  startTime: number | null;
  endTime: number | null;
  totalKeystrokes: number;
  correctKeystrokes: number;
  isComplete: boolean;
  isStarted: boolean;
}

export function createGameState(text: string): GameState {
  return {
    text,
    position: 0,
    errors: new Array(text.length).fill(false),
    startTime: null,
    endTime: null,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    isComplete: false,
    isStarted: false,
  };
}

export function processInput(state: GameState, char: string): GameState {
  if (state.isComplete) return state;
  if (state.text.length === 0) return state;

  const next = { ...state, errors: [...state.errors] };

  if (!next.isStarted) {
    next.isStarted = true;
    next.startTime = Date.now();
  }

  next.totalKeystrokes++;

  if (char === state.text[state.position]) {
    next.correctKeystrokes++;
    next.position++;
  } else {
    next.errors[state.position] = true;
    next.position++;
  }

  if (next.position >= next.text.length) {
    next.isComplete = true;
    next.endTime = Date.now();
  }

  return next;
}

export function processBackspace(state: GameState): GameState {
  if (state.isComplete) return state;
  if (state.position === 0) return state;

  const next = { ...state, errors: [...state.errors] };
  next.position--;
  return next;
}

export function forceEnd(state: GameState): GameState {
  if (state.isComplete) return state;

  return {
    ...state,
    isComplete: true,
    endTime: Date.now(),
  };
}

export function getErrorCount(state: GameState): number {
  return state.errors.filter(Boolean).length;
}
