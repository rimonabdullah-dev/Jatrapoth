import './Textarea.css';

export default function Textarea({ id, label, value, onChange, placeholder, required, disabled, error, rows = 4, className = '' }) {
  return (
    <div className={`input-group ${className}`.trim()}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <textarea
        id={id}
        className={`textarea ${error ? 'textarea--error' : ''}`.trim()}
        value={value ?? ''}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        rows={rows}
      />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}
