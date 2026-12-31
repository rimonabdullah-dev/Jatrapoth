import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bus, MessageCircle, Megaphone } from 'lucide-react';
import Card from '../components/common/Card/Card.jsx';
import Button from '../components/common/Button/Button.jsx';
import { calculateFare, getFareStops } from '../services/fare.js';
import './PassengerFareCheck.css';

export default function PassengerFareCheck() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const fromParam = searchParams.get('from') || 'Uttara';
  const toParam = searchParams.get('to') || 'Farmgate';
  const [from, setFrom] = useState(fromParam);
  const [to, setTo] = useState(toParam);
  const [fare, setFare] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stops, setStops] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getFareStops().then((result) => setStops(result ?? []));
  }, []);

  useEffect(() => {
    calculateFare(from, to).then((result) => {
      setFare(result);
      setLoading(false);
    });
  }, [from, to]);

  return (
    <div className="page-container">
      <section className="fare-check-page">
        <div className="fare-header">
          <h1 className="fare-page-title">Check fare</h1>
          <p className="fare-page-subtitle">Know your fare before you ride.</p>
        </div>

        <Card padding={false} className="fare-form-card">
          <div className="fare-form-body">
            <h2 className="fare-form-title">Calculate fare</h2>

            <div className="fare-form-row">
              <label htmlFor="from-select">From</label>
              <select id="from-select" className="input" value={from} onChange={(e) => {
                setFrom(e.target.value);
                setLoading(true);
              }}>
                {stops.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="fare-form-row">
              <label htmlFor="to-select">To</label>
              <select id="to-select" className="input" value={to} onChange={(e) => {
                setTo(e.target.value);
                setLoading(true);
              }}>
                {stops.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {loading && <p className="fare-loading">Calculating fare...</p>}

            {!loading && !fare && <p className="fare-not-found">Fare not available for this route.</p>}
          </div>
        </Card>

        {fare && (
          <div className="fare-result">
            <h2 className="fare-result-title">Fare result</h2>

            <div className="fare-route-info">
              <p className="fare-route-label">From</p>
              <p className="fare-route-value">{from}</p>
            </div>

            <div className="fare-route-info">
              <p className="fare-route-label">To</p>
              <p className="fare-route-value">{to}</p>
            </div>

            <div className="fare-details">
              <p className="fare-distance">Distance: <span>{fare.distance} km</span></p>
              <p className="fare-per-km">Per km: <span>৳ {fare.perKm} per km</span></p>
              <p className="fare-minimum">Minimum: <span>৳ {fare.minimum}</span></p>
              <p className="fare-final">Total: <span>৳ {fare.fare}</span></p>
            </div>

            <Button variant="primary" className="fare-btn">
              <Bus size={18} /> Check again
            </Button>
          </div>
        )}

        {!fare && loading || (!fare && !loading) && (
          <div className="fare-no-result">
            <p>No fare data available for this route. The fare calculation service may need configuration.</p>
            <button className="btn btn--secondary" onClick={() => navigate('/passenger')} style={{ marginTop: '1rem' }}>Back to home</button>
          </div>
        )}

        <section className="fare-features">
          <Card padding={false} className="features-card">
            <h3 className="features-title">Journey details</h3>
            <ul className="features-list">
              <li className="features-item">
                <Bus size={20} /> Regular bus service on Dhaka routes
              </li>
              <li className="features-item">
                <MessageCircle size={20} /> Fare checked instantly
              </li>
              <li className="features-item">
                <Megaphone size={20} /> No account needed
              </li>
            </ul>
          </Card>
        </section>
      </section>
    </div>
  );
}
