import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, Megaphone, User } from 'lucide-react';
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
    { label: 'Find a route', desc: 'See stoppages and the buses on each route.', icon: MapPin, to: '/passenger/routes' },
    { label: 'Report a bus', desc: 'Add a photo or video as evidence.', icon: Megaphone, to: '/passenger/report' },
    { label: 'Track complaint', desc: 'Pending, reviewed or resolved.', icon: Search, to: '/passenger/track' },
  ];

  return (
    <div className="page-container">
      <section className="home-hero">
        <div className="home-hero-content">
          <h1 className="home-hero-title">Know your fare before you ride.</h1>

          <Card padding={false} className="fare-card">
            <div className="fare-card-body">
              <h2 className="fare-card-title">Check fare</h2>
              <Select id="home-from" label="From" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Select stop">
                {stops.map((s) => <option key={s} value={s}>{s}</option>)}
              </Select>
              <Select id="home-to" label="To" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Select stop">
                {stops.map((s) => <option key={s} value={s}>{s}</option>)}
              </Select>
              {from && to && from === to && <p className="fare-card-note">Choose two different stops.</p>}
              <Button variant="primary" onClick={checkFare} disabled={!from || !to || from === to}>Check fare</Button>
            </div>
          </Card>
        </div>
      </section>

      <section className="home-quick-links">
        {quickLinks.filter((q) => passengerTools || q.to === '/passenger/routes').map((q, i) => {
          const Icon = q.icon;
          return (
            <Card key={i} className="quick-link-card">
              <div className="quick-link-icon"><Icon size={24} /></div>
              <h3 className="quick-link-title">{q.label}</h3>
              <p className="quick-link-desc">{q.desc}</p>
              <Button variant="secondary" onClick={() => navigate(q.to)}>Open</Button>
            </Card>
          );
        })}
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
