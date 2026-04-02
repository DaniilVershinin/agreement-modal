import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useCountdown } from './useCountdown';

describe('useCountdown', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.runOnlyPendingTimers(); vi.useRealTimers(); });

  it('starts at the given value and isRunning when active=true', () => {
    const { result } = renderHook(() => useCountdown(5, true));
    expect(result.current.remaining).toBe(5);
    expect(result.current.isRunning).toBe(true);
  });

  it('does not run when active=false: remaining stays at initial value and isRunning is false', () => {
    const { result } = renderHook(() => useCountdown(5, false));
    act(() => { vi.advanceTimersByTime(3000); });
    expect(result.current.remaining).toBe(5);
    expect(result.current.isRunning).toBe(false);
  });

  it('decrements by 1 each second while active', () => {
    const { result } = renderHook(() => useCountdown(5, true));

    act(() => { vi.advanceTimersByTime(1000); });
    expect(result.current.remaining).toBe(4);

    act(() => { vi.advanceTimersByTime(3000); });
    expect(result.current.remaining).toBe(1);
  });

  it('stops at 0 and sets isRunning to false', () => {
    const { result } = renderHook(() => useCountdown(5, true));
    act(() => { vi.advanceTimersByTime(5000); });
    expect(result.current.remaining).toBe(0);
    expect(result.current.isRunning).toBe(false);
  });

  it('never goes below 0', () => {
    const { result } = renderHook(() => useCountdown(5, true));
    act(() => { vi.advanceTimersByTime(10_000); });
    expect(result.current.remaining).toBe(0);
  });

  it('resets to initial value and stops when active switches to false', () => {
    const { result, rerender } = renderHook(
      ({ active }: { active: boolean }) => useCountdown(5, active),
      { initialProps: { active: true } }
    );

    act(() => { vi.advanceTimersByTime(3000); });
    expect(result.current.remaining).toBe(2);

    rerender({ active: false });
    expect(result.current.remaining).toBe(5);
    expect(result.current.isRunning).toBe(false);
  });

  it('restarts the countdown when active goes false → true', () => {
    const { result, rerender } = renderHook(
      ({ active }: { active: boolean }) => useCountdown(5, active),
      { initialProps: { active: true } }
    );

    act(() => { vi.advanceTimersByTime(3000); });
    rerender({ active: false });
    rerender({ active: true });

    expect(result.current.remaining).toBe(5);
    act(() => { vi.advanceTimersByTime(1000); });
    expect(result.current.remaining).toBe(4);
  });
});
