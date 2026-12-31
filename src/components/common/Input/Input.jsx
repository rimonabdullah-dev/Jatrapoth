import './Input.css';

export default function Input({ id, label, type = 'text', value, onChange, placeholder, required, disabled, error, className = '' }) {
  return (
    <div className={`input-group ${className}`.trim()}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <input
        id={id}
        type={type}
        className={`input ${error ? 'input--error' : ''}`.trim()}
        value={value ?? ''}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
      />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}
