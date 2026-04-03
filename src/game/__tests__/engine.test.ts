import { describe, it, expect } from 'vitest';
import {
  createGameState,
  processInput,
  processBackspace,
  forceEnd,
  getErrorCount,
} from '../engine';

describe('engine', () => {
  it('creates initial game state correctly', () => {
    const state = createGameState('hello');
    expect(state.text).toBe('hello');
    expect(state.position).toBe(0);
    expect(state.errors.length).toBe(5);
    expect(state.startTime).toBeNull();
    expect(state.endTime).toBeNull();
    expect(state.isComplete).toBe(false);
    expect(state.isStarted).toBe(false);
  });

  it('advances cursor on correct input', () => {
    const state = createGameState('abc');
    const next = processInput(state, 'a');
    expect(next.position).toBe(1);
    expect(next.correctKeystrokes).toBe(1);
    expect(next.errors[0]).toBe(false);
    expect(next.isStarted).toBe(true);
    expect(next.startTime).not.toBeNull();
  });

  it('marks error on incorrect input', () => {
    const state = createGameState('abc');
    const next = processInput(state, 'z');
    expect(next.position).toBe(1);
    expect(next.errors[0]).toBe(true);
    expect(next.correctKeystrokes).toBe(0);
    expect(next.totalKeystrokes).toBe(1);
  });

  it('handles backspace correctly', () => {
    let state = createGameState('abc');
    state = processInput(state, 'a');
    expect(state.position).toBe(1);
    state = processBackspace(state);
    expect(state.position).toBe(0);
  });

  it('does not backspace past position 0', () => {
    const state = createGameState('abc');
    const next = processBackspace(state);
    expect(next.position).toBe(0);
  });

  it('sets startTime on first keystroke', () => {
    const state = createGameState('abc');
    expect(state.startTime).toBeNull();
    const next = processInput(state, 'a');
    expect(next.startTime).not.toBeNull();
    expect(next.isStarted).toBe(true);
  });

  it('completes game when all characters typed', () => {
    let state = createGameState('ab');
    state = processInput(state, 'a');
    state = processInput(state, 'b');
    expect(state.isComplete).toBe(true);
    expect(state.endTime).not.toBeNull();
  });

  it('handles empty text edge case', () => {
    const state = createGameState('');
    const next = processInput(state, 'a');
    expect(next.position).toBe(0);
    expect(next.isComplete).toBe(false);
  });

  it('does not process input after completion', () => {
    let state = createGameState('a');
    state = processInput(state, 'a');
    expect(state.isComplete).toBe(true);
    const after = processInput(state, 'b');
    expect(after.position).toBe(1);
    expect(after.totalKeystrokes).toBe(1);
  });

  it('forceEnd sets isComplete and endTime', () => {
    let state = createGameState('hello');
    state = processInput(state, 'h');
    const ended = forceEnd(state);
    expect(ended.isComplete).toBe(true);
    expect(ended.endTime).not.toBeNull();
  });

  it('getErrorCount returns correct count', () => {
    let state = createGameState('abc');
    state = processInput(state, 'a');
    state = processInput(state, 'x');
    state = processInput(state, 'c');
    expect(getErrorCount(state)).toBe(1);
  });
});
