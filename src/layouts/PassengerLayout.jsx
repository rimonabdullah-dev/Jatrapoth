import Brand from '../components/common/Brand/Brand.jsx';
import { useState, useEffect, startTransition } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Home, Ticket, Route, MessageCircle, MapPin, Newspaper, User, LogIn, LayoutDashboard } from 'lucide-react';
import Navbar from '../components/common/Navbar/Navbar.jsx';
import MobileNav from '../components/common/MobileNav/MobileNav.jsx';
import Footer from '../components/common/Footer/Footer.jsx';
import { useAuth } from '../hooks/useAuth.js';
import './PassengerLayout.css';

const desktopLinks = [
  { to: '/passenger', label: 'Home', icon: Home },
  { to: '/passenger/fare', label: 'Fare', icon: Ticket },
  { to: '/passenger/routes', label: 'Routes', icon: Route },
  { to: '/passenger/report', label: 'Report', icon: MessageCircle },
  { to: '/passenger/track', label: 'Track', icon: MapPin },
  { to: '/passenger/news', label: 'News', icon: Newspaper },
  { to: '/passenger/profile', label: 'Profile', icon: User },
  { to: '/passenger/login', label: 'Log in', icon: LogIn },
];

const mobileLinks = [
  { to: '/passenger', label: 'Home', icon: Home },
  { to: '/passenger/fare', label: 'Fare', icon: Ticket },
  { to: '/passenger/routes', label: 'Routes', icon: Route },
  { to: '/passenger/report', label: 'Report', icon: MessageCircle },
  { to: '/passenger/track', label: 'Track', icon: MapPin },
];

const PASSENGER_ONLY = ['/passenger/report', '/passenger/track', '/passenger/profile'];

export default function PassengerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Close the phone menu when the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  // A new page starts at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Owners and admins cannot use the passenger-only pages; give them a way back instead.
  const panel = user && user.role !== 'Passenger' ? `/${user.role.toLowerCase()}` : null;
  const allowed = (l) =>
    !(user && l.to === '/passenger/login') && !(panel && PASSENGER_ONLY.includes(l.to));
  const back = panel ? [{ to: panel, label: 'My panel', icon: LayoutDashboard }] : [];
  const links = [...desktopLinks.filter(allowed), ...back];

  const handleLogout = () => {
    setMobileOpen(false);
    // Same transition as the navigation, so a protected page does not redirect to login first.
    startTransition(() => {
      navigate('/passenger');
      logout();
    });
  };

  return (
    <div className="passenger-layout">
      <Navbar
        brand={<Brand />}
        links={links}
        onLogout={user ? handleLogout : undefined}
        onToggleMenu={() => setMobileOpen((v) => !v)}
        onNavClick={() => setMobileOpen(false)}
        mobileOpen={mobileOpen}
      />
      <main className="passenger-main">
        <Outlet />
      </main>
      <Footer />
      <MobileNav links={[...mobileLinks.filter(allowed), ...back]} />
    </div>
  );
}
