import { useState, useCallback } from 'react';
import type { UseAgreementReturn } from '../types';

export function useAgreement(): UseAgreementReturn {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const openModal = useCallback(() => {
    if (isConfirmed) {
      alert('Действие выполнено');
      return;
    }
    setIsModalOpen(true);
  }, [isConfirmed]);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const confirm = useCallback(() => {
    setIsConfirmed(true);
    setIsModalOpen(false);
    alert('Действие выполнено');
  }, []);

  return { isModalOpen, isConfirmed, openModal, closeModal, confirm };
}
