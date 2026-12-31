import './LoadingIndicator.css';

export default function LoadingIndicator({ size = 'medium', message = 'Loading...' }) {
  return (
    <div className={`loading loading--${size}`} role="status" aria-label={message}>
      <div className="loading-spinner" />
      <span className="loading-message">{message}</span>
    </div>
  );
}
