import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTypingEngine } from '../useTypingEngine';

describe('useTypingEngine', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('initializes with idle state and pending characters', () => {
    const { result } = renderHook(() =>
      useTypingEngine({ targetText: 'hello', mode: 'passage' }),
    );

    expect(result.current.gameState).toBe('idle');
    expect(result.current.cursorIndex).toBe(0);
    expect(result.current.characters).toHaveLength(5);
    expect(result.current.characters.every((c) => c.status === 'pending')).toBe(
      true,
    );
  });

  it('starts game on first keystroke', () => {
    const { result } = renderHook(() =>
      useTypingEngine({ targetText: 'hello', mode: 'passage' }),
    );

    act(() => {
      result.current.handleKeyDown(
        new KeyboardEvent('keydown', { key: 'h' }),
      );
    });

    expect(result.current.gameState).toBe('active');
  });

  it('tracks correct characters', () => {
    const { result } = renderHook(() =>
      useTypingEngine({ targetText: 'hi', mode: 'passage' }),
    );

    act(() => {
      result.current.handleKeyDown(
        new KeyboardEvent('keydown', { key: 'h' }),
      );
    });

    expect(result.current.characters[0].status).toBe('correct');
    expect(result.current.cursorIndex).toBe(1);
  });

  it('tracks incorrect characters', () => {
    const { result } = renderHook(() =>
      useTypingEngine({ targetText: 'hi', mode: 'passage' }),
    );

    act(() => {
      result.current.handleKeyDown(
        new KeyboardEvent('keydown', { key: 'x' }),
      );
    });

    expect(result.current.characters[0].status).toBe('incorrect');
    expect(result.current.cursorIndex).toBe(1);
  });

  it('handles backspace correctly', () => {
    const { result } = renderHook(() =>
      useTypingEngine({ targetText: 'hi', mode: 'passage' }),
    );

    act(() => {
      result.current.handleKeyDown(
        new KeyboardEvent('keydown', { key: 'h' }),
      );
    });

    expect(result.current.cursorIndex).toBe(1);
    expect(result.current.characters[0].status).toBe('correct');

    act(() => {
      result.current.handleKeyDown(
        new KeyboardEvent('keydown', { key: 'Backspace' }),
      );
    });

    expect(result.current.cursorIndex).toBe(0);
    expect(result.current.characters[0].status).toBe('pending');
  });

  it('does not go below index 0 on backspace', () => {
    const { result } = renderHook(() =>
      useTypingEngine({ targetText: 'hi', mode: 'passage' }),
    );

    act(() => {
      result.current.handleKeyDown(
        new KeyboardEvent('keydown', { key: 'Backspace' }),
      );
    });

    expect(result.current.cursorIndex).toBe(0);
    expect(result.current.gameState).toBe('idle');
  });

  it('calculates accuracy correctly', () => {
    const { result } = renderHook(() =>
      useTypingEngine({ targetText: 'ab', mode: 'passage' }),
    );

    act(() => {
      result.current.handleKeyDown(
        new KeyboardEvent('keydown', { key: 'a' }),
      );
    });

    act(() => {
      result.current.handleKeyDown(
        new KeyboardEvent('keydown', { key: 'x' }),
      );
    });

    // 1 correct out of 2 total = 50%
    expect(result.current.stats.accuracy).toBe(50);
    expect(result.current.stats.correctChars).toBe(1);
    expect(result.current.stats.incorrectChars).toBe(1);
    expect(result.current.stats.totalKeystrokes).toBe(2);
  });

  it('resets state correctly', () => {
    const { result } = renderHook(() =>
      useTypingEngine({ targetText: 'hello', mode: 'passage' }),
    );

    act(() => {
      result.current.handleKeyDown(
        new KeyboardEvent('keydown', { key: 'h' }),
      );
    });

    act(() => {
      result.current.reset();
    });

    expect(result.current.gameState).toBe('idle');
    expect(result.current.cursorIndex).toBe(0);
    expect(result.current.characters.every((c) => c.status === 'pending')).toBe(
      true,
    );
  });

  it('ignores modifier keys', () => {
    const { result } = renderHook(() =>
      useTypingEngine({ targetText: 'hi', mode: 'passage' }),
    );

    act(() => {
      result.current.handleKeyDown(
        new KeyboardEvent('keydown', { key: 'Shift' }),
      );
    });

    expect(result.current.gameState).toBe('idle');
    expect(result.current.cursorIndex).toBe(0);
  });
});
