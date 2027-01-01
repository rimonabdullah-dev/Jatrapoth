import { Outlet, useNavigate, Navigate, NavLink } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar/Sidebar.jsx';
import { useAuth } from '../hooks/useAuth.js';
import './OwnerLayout.css';

const links = [
  { to: '/owner', label: 'Dashboard' },
  { to: '/owner/buses', label: 'My buses' },
  { to: '/owner/complaints', label: 'Complaints' },
  { to: '/owner/ratings', label: 'Ratings and analytics' },
];

const brand = <>Jatra<span className="owner-brand-accent">poth</span></>;

export default function OwnerLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/passenger/login');
  };

  // Mock route guard: only a logged-in (approved) owner gets in.
  if (user?.role !== 'Owner') return <Navigate to="/passenger/login" replace />;

  return (
    <div className="owner-layout">
      <Sidebar items={links} onLogout={handleLogout} brand={brand} />

      {/* Phone design: every link is visible in the header. */}
      <header className="owner-topnav">
        <div className="owner-topnav-brand">{brand}</div>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/owner'} className={({ isActive }) => (isActive ? 'owner-toplink owner-toplink--active' : 'owner-toplink')}>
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
