import './Notification.css';

export default function Notification({ message, type = 'info', onClose }) {
  return (
    <div className={`notification notification--${type}`} role="alert" aria-live="polite">
      <span className="notification-message">{message}</span>
      {onClose && (
        <button className="notification-close" onClick={onClose} aria-label="Close">
          &times;
        </button>
      )}
    </div>
  );
}
