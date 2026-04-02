import { useEffect, useRef } from 'react';
import { useCountdown } from '../hooks/useCountdown';
import type { AgreementModalProps } from '../types';
import styles from './AgreementModal.module.css';

const COUNTDOWN_SECONDS = 5;

export function AgreementModal({ isOpen, onClose, onConfirm }: AgreementModalProps) {
  const { remaining, isRunning } = useCountdown(COUNTDOWN_SECONDS, isOpen);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const confirmBtnRef = useRef<HTMLButtonElement>(null);

  // Focus the close button when modal opens
  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const confirmLabel = isRunning
    ? `Подтвердить (${remaining})`
    : 'Подтвердить';

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      data-testid="modal-overlay"
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="agreement-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={styles.header}>
          <h2 id="agreement-title" className={styles.title}>
            Согласие с правилами
          </h2>
          <button
            ref={closeBtnRef}
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Закрыть окно"
            data-testid="close-button"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className={styles.body}>
          <p className={styles.text}>
            Для данной функции применяются особые условия и правила пользования,
            их необходимо подтвердить, нажав на кнопку Подтвердить
          </p>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <button
            className={styles.cancelButton}
            onClick={onClose}
            data-testid="cancel-button"
          >
            Отмена
          </button>
          <button
            ref={confirmBtnRef}
            className={styles.confirmButton}
            onClick={onConfirm}
            disabled={isRunning}
            aria-disabled={isRunning}
            data-testid="confirm-button"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
