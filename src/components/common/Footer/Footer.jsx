import './Footer.css';

export default function Footer({ text = 'Jatrapoth. All rights reserved.' }) {
  return (
    <footer className="footer">
      <p>{text}</p>
    </footer>
  );
}
