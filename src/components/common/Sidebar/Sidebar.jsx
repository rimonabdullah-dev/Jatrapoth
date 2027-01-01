import { NavLink as RouterNavLink } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({ items = [], onLogout, brand = 'Jatrapoth' }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">{brand}</div>
      <nav className="sidebar-nav">
        {items.map((item, i) => {
          const Icon = item.icon;
          const end = item.to.split('/').filter(Boolean).length <= 1;
          return (
            <div key={i} className="sidebar-item">
              <RouterNavLink
                to={item.to}
                end={end}
                className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`}
              >
                {Icon && <Icon size={18} strokeWidth={2} />}
                <span>{item.label}</span>
              </RouterNavLink>
            </div>
          );
        })}
      </nav>
      {onLogout && (
        <div className="sidebar-footer">
          <button className="sidebar-link btn btn--ghost btn--small" onClick={onLogout}>
            <LogOut size={18} strokeWidth={2} />
            <span>Log out</span>
          </button>
        </div>
      )}
    </aside>
  );
}
