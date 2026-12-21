interface ConfirmModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

/** Original QuickNote confirmation modal using exact CSS classes. */
export function ConfirmModal({ isOpen, onCancel, onConfirm }: ConfirmModalProps) {
  return (
    <div id="confirmModal" className={`ConfirmModal ${isOpen ? 'Active' : ''}`}>
      <div className="ModalBackdrop" onClick={onCancel} />
      <div className="ModalBox">
        <div className="ModalIcon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6" />
          </svg>
        </div>
        <h3>Erase All Notes?</h3>
        <p>This action cannot be undone. All your saved entries will be permanently removed.</p>
        <div className="ModalActions">
          <button
            id="cancelModalBtn"
            className="ModalCancelBtn"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            id="confirmModalBtn"
            className="ModalConfirmBtn"
            type="button"
            onClick={onConfirm}
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
}
