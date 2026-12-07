import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import useStudents from '../hooks/useStudents';

/**
 * ToastContainer component
 * Displays real-time success, error, and informational notifications.
 */
export function ToastContainer() {
  const { toasts, dismissToast } = useStudents();

  if (!toasts.length) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'error':
        return <AlertCircle size={18} />;
      case 'info':
        return <Info size={18} />;
      default:
        return <CheckCircle2 size={18} />;
    }
  };

  return (
    <div className="toast-container" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.type}`} role="alert">
          <span className="toast-icon">{getIcon(toast.type)}</span>
          <span className="toast-message">{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default ToastContainer;
