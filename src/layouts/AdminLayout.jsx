import { Outlet, useNavigate, Navigate, NavLink } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar/Sidebar.jsx';
import { useAuth } from '../hooks/useAuth.js';
// The design gives the admin panel the same sidebar and phone header as the owner panel.
import './OwnerLayout.css';

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/approvals', label: 'Approvals' },
  { to: '/admin/complaints', label: 'Complaints' },
  { to: '/admin/users', label: 'Users' },
  { to: '/admin/routes', label: 'Routes' },
  { to: '/admin/fare-rate', label: 'Fare rate' },
  { to: '/admin/announcements', label: 'Announcements' },
  { to: '/admin/reports', label: 'Reports' },
];

const brand = <>Jatra<span className="owner-brand-accent">poth</span></>;

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/passenger/login');
  };

  // Mock route guard: only the admin gets in.
  if (user?.role !== 'Admin') return <Navigate to="/passenger/login" replace />;

  return (
    <div className="owner-layout">
      <Sidebar items={links} onLogout={handleLogout} brand={brand} />

      <header className="owner-topnav">
        <div className="owner-topnav-brand">{brand}</div>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/admin'} className={({ isActive }) => (isActive ? 'owner-toplink owner-toplink--active' : 'owner-toplink')}>
              {l.label}
            </NavLink>
          ))}
          <button type="button" className="owner-toplink owner-toplink--logout" onClick={handleLogout}>
            Log out
          </button>
        </nav>
      </header>

      <main className="owner-content">
        <Outlet />
      </main>
    </div>
  );
}
