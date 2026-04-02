import { useAgreement } from './hooks/useAgreement';
import { AgreementModal } from './components/AgreementModal';
import styles from './App.module.css';

function App() {
  const { isModalOpen, openModal, closeModal, confirm } = useAgreement();

  return (
    <main className={styles.root}>
      <div className={styles.card}>
        <h1 className={styles.heading}>Демонстрация модального окна</h1>
        <p className={styles.description}>
          Нажмите кнопку ниже, чтобы открыть окно подтверждения соглашения.
          После подтверждения повторное нажатие сразу выполнит действие.
        </p>
        <button
          className={styles.actionButton}
          onClick={openModal}
          data-testid="action-button"
        >
          Выполнить действие
        </button>
      </div>

      <AgreementModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={confirm}
      />
    </main>
  );
}

export default App;
