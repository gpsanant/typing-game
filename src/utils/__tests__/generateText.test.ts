import { describe, it, expect } from 'vitest';
import { generateText, getRandomPassage } from '../generateText';

describe('generateText', () => {
  it('generates text with correct word count for easy difficulty', () => {
    const text = generateText({ difficulty: 'easy', wordCount: 20 });
    const words = text.split(' ');
    expect(words).toHaveLength(20);
  });

  it('generates text with correct word count for medium difficulty', () => {
    const text = generateText({ difficulty: 'medium', wordCount: 30 });
    const words = text.split(' ');
    expect(words).toHaveLength(30);
  });

  it('generates text with correct word count for hard difficulty', () => {
    const text = generateText({ difficulty: 'hard', wordCount: 25 });
    const words = text.split(' ');
    expect(words).toHaveLength(25);
  });

  it('uses default word count of 50', () => {
    const text = generateText({ difficulty: 'easy' });
    const words = text.split(' ');
    expect(words).toHaveLength(50);
  });

  it('produces deterministic output with same seed', () => {
    const text1 = generateText({ difficulty: 'easy', wordCount: 20, seed: 42 });
    const text2 = generateText({ difficulty: 'easy', wordCount: 20, seed: 42 });
    expect(text1).toBe(text2);
  });

  it('produces different output with different seeds', () => {
    const text1 = generateText({ difficulty: 'easy', wordCount: 20, seed: 42 });
    const text2 = generateText({ difficulty: 'easy', wordCount: 20, seed: 99 });
    expect(text1).not.toBe(text2);
  });

  it('generates non-empty text', () => {
    const text = generateText({ difficulty: 'easy', wordCount: 10 });
    expect(text.length).toBeGreaterThan(0);
  });
});

describe('getRandomPassage', () => {
  it('returns a passage with text, source, and author', () => {
    const passage = getRandomPassage(42);
    expect(passage).toHaveProperty('text');
    expect(passage).toHaveProperty('source');
    expect(passage).toHaveProperty('author');
    expect(passage.text.length).toBeGreaterThan(0);
  });

  it('produces deterministic output with same seed', () => {
    const p1 = getRandomPassage(42);
    const p2 = getRandomPassage(42);
    expect(p1.text).toBe(p2.text);
  });
});
