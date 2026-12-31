import { NavLink as RouterNavLink } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import './MobileNav.css';

export default function MobileNav({ links = [], onLogout }) {
  return (
    <nav className="mobile-nav">
      {links.map((l, i) => {
        const Icon = l.icon;
        const end = l.to.split('/').filter(Boolean).length <= 1;
        return (
          <RouterNavLink
            key={i}
            to={l.to}
            end={end}
            className={({ isActive }) => `mobile-link ${isActive ? 'mobile-link--active' : ''}`}
          >
            {Icon && <Icon size={22} strokeWidth={2} />}
            <span>{l.label}</span>
          </RouterNavLink>
        );
      })}
      {onLogout && (
        <button className="mobile-link" onClick={onLogout}>
          <LogOut size={22} strokeWidth={2} />
          <span>Log out</span>
        </button>
      )}
    </nav>
  );
}
