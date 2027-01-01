import { useState } from 'react';
import { Outlet, useNavigate, Navigate } from 'react-router-dom';
import { LayoutDashboard, MessageCircle, BarChart2, Bus } from 'lucide-react';
import Sidebar from '../components/common/Sidebar/Sidebar.jsx';
import Navbar from '../components/common/Navbar/Navbar.jsx';
import Footer from '../components/common/Footer/Footer.jsx';
import { useAuth } from '../hooks/useAuth.js';
import './OwnerLayout.css';

const sidebarItems = [
  { to: '/owner', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/owner/buses', label: 'My buses', icon: Bus },
  { to: '/owner/complaints', label: 'Complaints', icon: MessageCircle },
  { to: '/owner/ratings', label: 'Ratings and analytics', icon: BarChart2 },
];

export default function OwnerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    setMobileOpen(false);
    logout();
    navigate('/passenger/login');
  };
  // Mock route guard: only a logged-in (approved) owner gets in.
  if (user?.role !== 'Owner') return <Navigate to="/passenger/login" replace />;

  return (
    <div className="owner-layout">
      <Sidebar
        items={sidebarItems}
        onLogout={handleLogout}
      />
      <div className="owner-mobile-nav">
        <Navbar
          brand="Jatrapoth"
          links={sidebarItems}
          onToggleMenu={() => setMobileOpen((v) => !v)}
          onNavClick={() => setMobileOpen(false)}
          mobileOpen={mobileOpen}
          onLogout={handleLogout}
        />
      </div>
      <div className="owner-main">
        <main className="owner-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
