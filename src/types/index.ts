export type Difficulty = 'easy' | 'medium' | 'hard';

export type CharacterStatus = 'correct' | 'incorrect' | 'pending';

export type GameState = 'idle' | 'active' | 'completed';

export type GameMode = 'timed' | 'passage';

export interface CharacterState {
  char: string;
  status: CharacterStatus;
}

export interface TypingStats {
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalKeystrokes: number;
  elapsedTime: number;
}

export interface TypingEngineState {
  characters: CharacterState[];
  cursorIndex: number;
  gameState: GameState;
  stats: TypingStats;
  timeRemaining: number | null;
}

export interface GenerateTextOptions {
  difficulty: Difficulty;
  wordCount?: number;
  seed?: number;
}

export interface GameModeConfig {
  id: string;
  title: string;
  description: string;
  icon: string;
  path: string;
}

export interface TestDuration {
  label: string;
  seconds: number;
}
