import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User } from 'lucide-react';
import Brand from '../components/common/Brand/Brand.jsx';
import { RouteDots } from '../components/common/RouteLine/RouteLine.jsx';
import Card from '../components/common/Card/Card.jsx';
import Button from '../components/common/Button/Button.jsx';
import Select from '../components/common/Select/Select.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getFareStops } from '../services/fare.js';
import { getAnnouncements } from '../services/announcement.js';
import './PassengerHome.css';

export default function PassengerHome() {
  const navigate = useNavigate();
  const { user } = useAuth();
  // Reporting, tracking and the profile are for passengers (guests are asked to log in).
  const passengerTools = !user || user.role === 'Passenger';
  const [stops, setStops] = useState([]);
  useEffect(() => {
    getFareStops().then((result) => setStops(result ?? []));
  }, []);
  const [latest, setLatest] = useState(null);
  useEffect(() => {
    getAnnouncements('Passengers').then((list) => setLatest(list[0] ?? null));
  }, []);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const checkFare = () => {
    if (from && to && from !== to) {
      navigate(`/passenger/fare?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
    }
  };

  const quickLinks = [
    { label: 'Find a route', desc: 'See stoppages and the buses on each route.', short: 'Stops and buses', to: '/passenger/routes' },
    { label: 'Report a bus', desc: 'Add a photo or video as evidence.', phoneLabel: 'Overcharged or harassed?', short: 'Report the bus with a photo or video', to: '/passenger/report', alert: true },
    { label: 'Track complaint', desc: 'Pending, reviewed or resolved.', short: 'See its status', to: '/passenger/track' },
  ];

  return (
    <div className="page-container">
      <section className="home-hero">
        <div className="home-hero-content">
          <div className="home-intro">
            <div className="home-top home-phone">
              <span className="home-brand"><Brand /></span>
              {!user && <Link to="/passenger/login" className="home-login">Log in</Link>}
            </div>
            <h1 className="home-hero-title">Know your fare before you ride.</h1>
            <p className="home-hero-subtitle home-desktop">Check fares on Dhaka local buses, find your route and report problems. Fare checks need no account.</p>
            <p className="home-hero-subtitle home-phone">Check fares on Dhaka local buses. No account needed.</p>
            <RouteDots stops={2} className="home-route home-desktop" />
          </div>

          <div className="fare-card">
            <h2 className="fare-card-title home-desktop">Check fare</h2>
            <div className="fare-fields">
              <Select id="home-from" label="From" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Select stop">
                {stops.map((s) => <option key={s} value={s}>{s}</option>)}
              </Select>
              <Select id="home-to" label="To" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Select stop">
                {stops.map((s) => <option key={s} value={s}>{s}</option>)}
              </Select>
            </div>
            {from && to && from === to && <p className="fare-card-note">Choose two different stops.</p>}
            <Button variant="primary" onClick={checkFare} disabled={!from || !to || from === to}>
              <span className="home-desktop">Show fare</span>
              <span className="home-phone">Check fare</span>
            </Button>
          </div>
        </div>
      </section>

      <section className="home-quick-links">
        {quickLinks.filter((q) => passengerTools || q.to === '/passenger/routes').map((q) => (
          <Link key={q.to} to={q.to} className={`card quick-link-card ${q.alert ? 'quick-link-card--alert' : ''}`}>
            <h3 className="quick-link-title home-desktop">{q.label}</h3>
            <h3 className="quick-link-title home-phone">{q.phoneLabel ?? q.label}</h3>
            <p className="quick-link-desc home-desktop">{q.desc}</p>
            <p className="quick-link-desc home-phone">{q.short}</p>
          </Link>
        ))}
      </section>

      <section className="home-cta">
        <Card className="home-cta-card">
          <User size={24} />
          <div>
            <h3>Announcements</h3>
            {latest && <p>{latest.title}. {latest.message}</p>}
            <p className="home-cta-links">
              <Link to="/passenger/news">Announcements</Link>
              {passengerTools && <Link to="/passenger/profile">My profile</Link>}
            </p>
          </div>
        </Card>
      </section>
    </div>
  );
}
