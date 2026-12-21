import type { ToastMessage } from '../types/note';

interface ToastContainerProps {
  toasts: ToastMessage[];
}

/** Original QuickNote toast container using exact CSS classes. */
export function ToastContainer({ toasts }: ToastContainerProps) {
  return (
    <div className="ToastContainer">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`Toast ${toast.type === 'error' ? 'Error' : 'Success'} Show`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
