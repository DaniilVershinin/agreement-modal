/**
 * Application-wide TypeScript type definitions.
 */

/** Props for the AgreementModal component */
export interface AgreementModalProps {
  /** Whether the modal is currently visible */
  isOpen: boolean;
  /** Callback fired when the user closes the modal without confirming */
  onClose: () => void;
  /** Callback fired when the user confirms the agreement */
  onConfirm: () => void;
}

/** Return value of the useAgreement hook */
export interface UseAgreementReturn {
  /** Whether the modal is open */
  isModalOpen: boolean;
  /** Whether the user has already confirmed the agreement */
  isConfirmed: boolean;
  /** Open the modal (or execute action directly if already confirmed) */
  openModal: () => void;
  /** Close the modal without confirming */
  closeModal: () => void;
  /** Confirm the agreement and close the modal */
  confirm: () => void;
}

/** Return value of the useCountdown hook */
export interface UseCountdownReturn {
  /** Remaining seconds; 0 means countdown has finished */
  remaining: number;
  /** Whether the countdown is still running */
  isRunning: boolean;
}
