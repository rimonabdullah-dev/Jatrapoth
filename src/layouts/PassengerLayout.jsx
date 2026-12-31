import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Home, Ticket, Route, MessageCircle, MapPin, Newspaper, User, LogIn } from 'lucide-react';
import Navbar from '../components/common/Navbar/Navbar.jsx';
import MobileNav from '../components/common/MobileNav/MobileNav.jsx';
import Footer from '../components/common/Footer/Footer.jsx';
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

export default function PassengerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="passenger-layout">
      <Navbar
        brand="Jatrapoth"
        links={desktopLinks}
        onToggleMenu={() => setMobileOpen((v) => !v)}
        onNavClick={() => setMobileOpen(false)}
        mobileOpen={mobileOpen}
      />
      <main className="passenger-main">
        <Outlet />
      </main>
      <Footer />
      <MobileNav links={mobileLinks} />
    </div>
  );
}
