import { X, Menu } from 'lucide-react';
import './Navbar.css';
import NavLink from '../NavLink/NavLink.jsx';

export default function Navbar({ brand = 'Jatrapoth', links = [], onToggleMenu, onNavClick, onLogout, mobileOpen = false }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">{brand}</div>
      <nav className={`navbar-links ${mobileOpen ? 'navbar-links--open' : ''}`}>
        {links.map((l, i) => (
          <NavLink key={i} to={l.to} label={l.label} icon={l.icon} onClick={() => { l.onClick?.(); onNavClick?.(); }} />
        ))}
        {onLogout && (
          <button className="navbar-logout" onClick={onLogout}>
            Log out
          </button>
        )}
      </nav>
      <button className="navbar-toggle" onClick={onToggleMenu} aria-label="Toggle menu">
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}
