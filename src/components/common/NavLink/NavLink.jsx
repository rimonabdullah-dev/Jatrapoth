import { NavLink as RouterNavLink } from 'react-router-dom';
import './NavLink.css';

export default function NavLink({ to, label, icon: Icon, onClick, className = '' }) {
  const end = to.split('/').filter(Boolean).length <= 1;
  return (
    <RouterNavLink
      to={to}
      end={end}
      className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''} ${className}`.trim()}
      onClick={onClick}
    >
      {Icon && <Icon size={18} strokeWidth={2} />}
      <span>{label}</span>
    </RouterNavLink>
  );
}
