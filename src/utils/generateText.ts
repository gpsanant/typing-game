import { easyWords } from '@/data/easyWords';
import { mediumWords } from '@/data/mediumWords';
import { hardWords } from '@/data/hardWords';
import { passages } from '@/data/passages';
import type { Difficulty, GenerateTextOptions } from '@/types';
import { createSeededRandom } from './seededRandom';

function getWordList(difficulty: Difficulty): string[] {
  switch (difficulty) {
    case 'easy':
      return easyWords;
    case 'medium':
      return mediumWords;
    case 'hard':
      return hardWords;
  }
}

export function generateText(options: GenerateTextOptions): string {
  const { difficulty, wordCount = 50, seed } = options;
  const wordList = getWordList(difficulty);
  const random = seed !== undefined ? createSeededRandom(seed) : Math.random;

  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    const index = Math.floor(random() * wordList.length);
    words.push(wordList[index]);
  }

  return words.join(' ');
}

export function getRandomPassage(seed?: number): {
  text: string;
  source: string;
  author: string;
} {
  const random = seed !== undefined ? createSeededRandom(seed) : Math.random;
  const index = Math.floor(random() * passages.length);
  return passages[index];
}
