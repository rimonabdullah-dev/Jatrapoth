import { Outlet } from 'react-router-dom';
import { LayoutDashboard, Check, MessageCircle, Users, Route, SlidersHorizontal, Megaphone, FileBarChart } from 'lucide-react';
import Sidebar from '../components/common/Sidebar/Sidebar.jsx';
import Footer from '../components/common/Footer/Footer.jsx';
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
  return (
    <div className="admin-layout">
      <Sidebar items={sidebarItems} onLogout={() => {}} />
      <div className="admin-main">
        <main className="admin-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
