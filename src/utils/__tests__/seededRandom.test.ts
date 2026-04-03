import { describe, it, expect } from 'vitest';
import { createSeededRandom } from '../seededRandom';

describe('createSeededRandom', () => {
  it('produces deterministic sequence', () => {
    const rng1 = createSeededRandom(42);
    const rng2 = createSeededRandom(42);
    for (let i = 0; i < 100; i++) {
      expect(rng1()).toBe(rng2());
    }
  });

  it('produces values between 0 and 1', () => {
    const rng = createSeededRandom(123);
    for (let i = 0; i < 1000; i++) {
      const val = rng();
      expect(val).toBeGreaterThanOrEqual(0);
      expect(val).toBeLessThanOrEqual(1);
    }
  });

  it('produces different sequences for different seeds', () => {
    const rng1 = createSeededRandom(42);
    const rng2 = createSeededRandom(99);
    const values1 = Array.from({ length: 10 }, () => rng1());
    const values2 = Array.from({ length: 10 }, () => rng2());
    expect(values1).not.toEqual(values2);
  });
});
