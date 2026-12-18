import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useIdle } from '../../../src/app/components/useIdle';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useIdle', () => {
  it('starts active and becomes idle after the delay with no mouse movement', () => {
    const { result } = renderHook(() => useIdle(1000));
    expect(result.current).toBe(false);

    act(() => void vi.advanceTimersByTime(999));
    expect(result.current).toBe(false);

    act(() => void vi.advanceTimersByTime(1));
    expect(result.current).toBe(true);
  });

  it('becomes active again when the mouse moves, then idle again', () => {
    const { result } = renderHook(() => useIdle(1000));
    act(() => void vi.advanceTimersByTime(1000));
    expect(result.current).toBe(true);

    act(() => void window.dispatchEvent(new MouseEvent('mousemove')));
    expect(result.current).toBe(false);

    act(() => void vi.advanceTimersByTime(1000));
    expect(result.current).toBe(true);
  });

  it('restarts the wait at every movement', () => {
    const { result } = renderHook(() => useIdle(1000));

    act(() => void vi.advanceTimersByTime(800));
    act(() => void window.dispatchEvent(new MouseEvent('mousemove')));
    act(() => void vi.advanceTimersByTime(800));

    expect(result.current).toBe(false);
  });

  it('stops listening when it goes away', () => {
    const { unmount } = renderHook(() => useIdle(1000));

    unmount();

    expect(() => {
      window.dispatchEvent(new MouseEvent('mousemove'));
      vi.advanceTimersByTime(5000);
    }).not.toThrow();
  });
});
