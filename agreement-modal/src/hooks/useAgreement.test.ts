import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useAgreement } from './useAgreement';

describe('useAgreement', () => {
  beforeEach(() => {
    vi.spyOn(window, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('initialises with modal closed and not confirmed', () => {
    const { result } = renderHook(() => useAgreement());
    expect(result.current.isModalOpen).toBe(false);
    expect(result.current.isConfirmed).toBe(false);
  });

  it('opens modal when openModal is called for the first time', () => {
    const { result } = renderHook(() => useAgreement());

    act(() => { result.current.openModal(); });

    expect(result.current.isModalOpen).toBe(true);
  });

  it('closes modal without confirming when closeModal is called', () => {
    const { result } = renderHook(() => useAgreement());

    act(() => { result.current.openModal(); });
    act(() => { result.current.closeModal(); });

    expect(result.current.isModalOpen).toBe(false);
    expect(result.current.isConfirmed).toBe(false);
  });

  it('confirms agreement, closes modal and shows alert', () => {
    const { result } = renderHook(() => useAgreement());

    act(() => { result.current.openModal(); });
    act(() => { result.current.confirm(); });

    expect(result.current.isConfirmed).toBe(true);
    expect(result.current.isModalOpen).toBe(false);
    expect(window.alert).toHaveBeenCalledWith('Действие выполнено');
  });

  it('skips modal and fires alert immediately when already confirmed', () => {
    const { result } = renderHook(() => useAgreement());

    // First confirmation
    act(() => { result.current.openModal(); });
    act(() => { result.current.confirm(); });
    vi.clearAllMocks();

    // Second click
    act(() => { result.current.openModal(); });

    expect(result.current.isModalOpen).toBe(false);
    expect(window.alert).toHaveBeenCalledWith('Действие выполнено');
  });
});
