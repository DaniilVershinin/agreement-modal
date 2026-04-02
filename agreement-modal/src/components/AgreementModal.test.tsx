import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AgreementModal } from './AgreementModal';

/**
 * Component tests for AgreementModal.
 *
 * Interaction tests (clicks, keyboard) use fireEvent (synchronous) so they
 * compose cleanly with vi.useFakeTimers(). Tests that assert countdown
 * behaviour advance the fake clock with vi.advanceTimersByTime().
 */

const baseProps = {
  isOpen: true,
  onClose: vi.fn(),
  onConfirm: vi.fn(),
};

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.runOnlyPendingTimers();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

// ─── Visibility ───────────────────────────────────────────────────────────────

describe('visibility', () => {
  it('renders nothing when isOpen is false', () => {
    render(<AgreementModal {...baseProps} isOpen={false} />);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('renders the dialog when isOpen is true', () => {
    render(<AgreementModal {...baseProps} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});

// ─── Content ──────────────────────────────────────────────────────────────────

describe('content', () => {
  it('displays the correct heading', () => {
    render(<AgreementModal {...baseProps} />);
    expect(screen.getByText('Согласие с правилами')).toBeInTheDocument();
  });

  it('displays body text mentioning special conditions', () => {
    render(<AgreementModal {...baseProps} />);
    expect(screen.getByText(/особые условия и правила пользования/i)).toBeInTheDocument();
  });

  it('renders a close button with an accessible label', () => {
    render(<AgreementModal {...baseProps} />);
    expect(screen.getByRole('button', { name: /закрыть окно/i })).toBeInTheDocument();
  });

  it('renders Cancel and Confirm buttons', () => {
    render(<AgreementModal {...baseProps} />);
    expect(screen.getByTestId('cancel-button')).toBeInTheDocument();
    expect(screen.getByTestId('confirm-button')).toBeInTheDocument();
  });
});

// ─── Countdown & confirm button ───────────────────────────────────────────────

describe('countdown & confirm button', () => {
  it('shows countdown label and is disabled immediately on open', () => {
    render(<AgreementModal {...baseProps} />);
    const btn = screen.getByTestId('confirm-button');
    expect(btn).toHaveTextContent('Подтвердить (5)');
    expect(btn).toBeDisabled();
  });

  it('decrements the label every second', () => {
    render(<AgreementModal {...baseProps} />);

    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByTestId('confirm-button')).toHaveTextContent('Подтвердить (4)');

    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByTestId('confirm-button')).toHaveTextContent('Подтвердить (2)');
  });

  it('enables the confirm button and removes counter after 5 s', () => {
    render(<AgreementModal {...baseProps} />);
    act(() => { vi.advanceTimersByTime(5000); });
    const btn = screen.getByTestId('confirm-button');
    expect(btn).toHaveTextContent('Подтвердить');
    expect(btn).not.toBeDisabled();
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────────

describe('interactions', () => {
  it('calls onConfirm when confirm button is clicked after countdown', () => {
    const onConfirm = vi.fn();
    render(<AgreementModal {...baseProps} onConfirm={onConfirm} />);
    act(() => { vi.advanceTimersByTime(5000); });
    fireEvent.click(screen.getByTestId('confirm-button'));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it('does not call onConfirm if confirm button is clicked while disabled', () => {
    const onConfirm = vi.fn();
    render(<AgreementModal {...baseProps} onConfirm={onConfirm} />);
    // Button is disabled — clicking a disabled button fires no click handler
    fireEvent.click(screen.getByTestId('confirm-button'));
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('calls onClose when the Cancel button is clicked', () => {
    const onClose = vi.fn();
    render(<AgreementModal {...baseProps} onClose={onClose} />);
    fireEvent.click(screen.getByTestId('cancel-button'));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose when the × close button is clicked', () => {
    const onClose = vi.fn();
    render(<AgreementModal {...baseProps} onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: /закрыть окно/i }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose when Escape key is pressed', () => {
    const onClose = vi.fn();
    render(<AgreementModal {...baseProps} onClose={onClose} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose when the backdrop overlay is clicked', () => {
    const onClose = vi.fn();
    render(<AgreementModal {...baseProps} onClose={onClose} />);
    fireEvent.click(screen.getByTestId('modal-overlay'));
    expect(onClose).toHaveBeenCalled();
  });

  it('does NOT call onClose when clicking inside the dialog', () => {
    const onClose = vi.fn();
    render(<AgreementModal {...baseProps} onClose={onClose} />);
    fireEvent.click(screen.getByRole('dialog'));
    expect(onClose).not.toHaveBeenCalled();
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────────

describe('accessibility', () => {
  it('has aria-modal="true" on the dialog element', () => {
    render(<AgreementModal {...baseProps} />);
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('aria-labelledby references the heading element', () => {
    render(<AgreementModal {...baseProps} />);
    const dialog = screen.getByRole('dialog');
    const labelId = dialog.getAttribute('aria-labelledby')!;
    expect(document.getElementById(labelId)).toHaveTextContent('Согласие с правилами');
  });
});
