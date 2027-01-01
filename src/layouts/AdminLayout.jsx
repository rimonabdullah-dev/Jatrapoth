import { useState } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Check, MessageCircle, Users, Route, SlidersHorizontal, Megaphone, FileBarChart } from 'lucide-react';
import Sidebar from '../components/common/Sidebar/Sidebar.jsx';
import Navbar from '../components/common/Navbar/Navbar.jsx';
import Footer from '../components/common/Footer/Footer.jsx';
import { useAuth } from '../hooks/useAuth.js';
import './AdminLayout.css';

const sidebarItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/approvals', label: 'Approvals', icon: Check },
  { to: '/admin/complaints', label: 'Complaints', icon: MessageCircle },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/routes', label: 'Routes', icon: Route },
  { to: '/admin/fare-rate', label: 'Fare rate', icon: SlidersHorizontal },
  { to: '/admin/announcements', label: 'Announcements', icon: Megaphone },
  { to: '/admin/reports', label: 'Reports', icon: FileBarChart },
];

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (user?.role !== 'Admin') return <Navigate to="/passenger/login" replace />;

  const handleLogout = () => {
    setMobileOpen(false);
    logout();
    navigate('/passenger/login');
  };
  return (
    <div className="admin-layout">
      <Sidebar items={sidebarItems} onLogout={handleLogout} />
      <div className="admin-mobile-nav">
        <Navbar
          brand="Jatrapoth"
          links={sidebarItems}
          onToggleMenu={() => setMobileOpen((v) => !v)}
          onNavClick={() => setMobileOpen(false)}
          onLogout={handleLogout}
          mobileOpen={mobileOpen}
        />
      </div>
      <div className="admin-main">
        <main className="admin-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
