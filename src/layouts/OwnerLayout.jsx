import { Outlet } from 'react-router-dom';
import { LayoutDashboard, MessageCircle, BarChart2, Bus } from 'lucide-react';
import Sidebar from '../components/common/Sidebar/Sidebar.jsx';
import Footer from '../components/common/Footer/Footer.jsx';
import './OwnerLayout.css';

const sidebarItems = [
  { to: '/owner', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/owner/buses', label: 'My buses', icon: Bus },
  { to: '/owner/complaints', label: 'Complaints', icon: MessageCircle },
  { to: '/owner/ratings', label: 'Ratings and analytics', icon: BarChart2 },
];

export default function OwnerLayout() {
  return (
    <div className="owner-layout">
      <Sidebar
        items={sidebarItems}
        onLogout={() => {}}
      />
      <div className="owner-main">
        <main className="owner-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
