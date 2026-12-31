import './Select.css';

export default function Select({ id, label, value, onChange, placeholder, required, disabled, error, className = '', children }) {
  return (
    <div className={`input-group ${className}`.trim()}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <select
        id={id}
        className={`select ${error ? 'select--error' : ''}`.trim()}
        value={value ?? ''}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
      >
        {placeholder && <option value="" disabled hidden>{placeholder}</option>}
        {children}
      </select>
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}
