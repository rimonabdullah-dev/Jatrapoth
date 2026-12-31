import './Button.css';

export default function Button({ children, type = 'button', variant = 'primary', size = 'medium', disabled = false, className = '', onClick }) {
  return (
    <button type={type} disabled={disabled} className={`btn btn--${variant} btn--${size} ${className}`.trim()} onClick={onClick}>
      {children}
    </button>
  );
}
