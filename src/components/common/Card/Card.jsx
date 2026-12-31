import './Card.css';

export default function Card({ children, className = '', padding = true }) {
  return (
    <div className={`card ${padding ? 'card--padded' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}
