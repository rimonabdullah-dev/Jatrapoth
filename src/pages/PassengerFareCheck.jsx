import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import Button from '../components/common/Button/Button.jsx';
import { calculateFare, getFareStops } from '../services/fare.js';
import './PassengerFareCheck.css';

export default function PassengerFareCheck() {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const fromParam = searchParams.get('from') || '';
  const toParam = searchParams.get('to') || '';

  const [stops, setStops] = useState([]);
  const [from, setFrom] = useState(fromParam);
  const [to, setTo] = useState(toParam);
  const [fare, setFare] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resultVisible, setResultVisible] = useState(false);
  const [sameStop, setSameStop] = useState(false);

  useEffect(() => {
    getFareStops().then((result) => setStops(result ?? []));
  }, []);

  // When arriving from Home with valid from & to, show fare immediately.
  useEffect(() => {
    if (fromParam && toParam) {
      if (fromParam === toParam) {
        setSameStop(true);
        return;
      }
      setLoading(true);
      calculateFare(fromParam, toParam).then((result) => {
        setFare(result);
        setLoading(false);
        setResultVisible(true);
      });
    }
  }, []);

  const handleFromChange = (e) => {
    setFrom(e.target.value);
    setResultVisible(false);
    setFare(null);
    setSameStop(false);
  };

  const handleToChange = (e) => {
    setTo(e.target.value);
    setResultVisible(false);
    setFare(null);
    setSameStop(false);
  };

  const handleShowFare = () => {
    if (!from || !to) return;
    if (from === to) {
      setSameStop(true);
      setFare(null);
      setResultVisible(false);
      return;
    }
    setSameStop(false);
    setLoading(true);
    setResultVisible(false);
    calculateFare(from, to).then((result) => {
      setFare(result);
      setLoading(false);
      setResultVisible(true);
    });
  };

  return (
    <div className="page-container">
      <section className="fare-check-page">
        <div className="fare-header">
          <h1 className="fare-page-title">Check fare</h1>
          <p className="fare-page-subtitle">Know your fare before you ride.</p>
        </div>

        <Card padding={false} className="fare-form-card">
          <div className="fare-form-body">
            <div className="fare-form-row">
              <label htmlFor="from-select">From</label>
              <select id="from-select" className="input" value={from} onChange={handleFromChange}>
                <option value="">Select stop</option>
                {stops.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="fare-form-row">
              <label htmlFor="to-select">To</label>
              <select id="to-select" className="input" value={to} onChange={handleToChange}>
                <option value="">Select stop</option>
                {stops.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <Button variant="primary" className="fare-btn" onClick={handleShowFare} disabled={!from || !to || from === to}>
              Show fare
            </Button>

            {loading && <p className="fare-loading">Calculating fare...</p>}
            {sameStop && !loading && <p className="fare-same-stop">Choose two different stops.</p>}
          </div>
        </Card>

        {resultVisible && !loading && fare && (
          <div className="fare-result">
            <h2 className="fare-route-title">{from} to {to}</h2>
            <p className="fare-amount">৳ {fare.fare}</p>
            <p className="fare-sample">Sample fare</p>
            <div className="fare-details">
              <div className="fare-detail">
                <span className="fare-detail-label">Distance</span>
                <span className="fare-detail-value">{fare.distance} km</span>
              </div>
              <div className="fare-detail">
                <span className="fare-detail-label">Per km</span>
                <span className="fare-detail-value">{fare.perKm}</span>
              </div>
              <div className="fare-detail">
                <span className="fare-detail-label">Minimum</span>
                <span className="fare-detail-value">৳ {fare.minimum}</span>
              </div>
            </div>
            <Link to="/passenger/report" className="fare-report-link">Charged more? Report it</Link>
          </div>
        )}

        {resultVisible && !loading && !fare && !sameStop && (
          <div className="fare-no-result">
            <p>No fare data available for this route.</p>
            <button className="btn btn--secondary" onClick={() => navigate('/passenger')} style={{ marginTop: '1rem' }}>Back to home</button>
          </div>
        )}
      </section>
    </div>
  );
}
