import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Star } from 'lucide-react';
import Card from '../components/common/Card/Card.jsx';
import Textarea from '../components/common/Textarea/Textarea.jsx';
import Button from '../components/common/Button/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getBuses } from '../services/bus.js';
import { addRating } from '../services/rating.js';
import './PassengerForms.css';

export default function PassengerRating() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const requestedBus = params.get('bus');
  const { user } = useAuth();
  const [buses, setBuses] = useState([]);
  const [busId, setBusId] = useState('');
  const [missing, setMissing] = useState(false);
  const [stars, setStars] = useState(0);
  const [review, setReview] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const isPassenger = user?.role === 'Passenger';

  useEffect(() => {
    if (!isPassenger) navigate('/passenger/login', { replace: true });
  }, [isPassenger, navigate]);

  useEffect(() => {
    let cancelled = false;
    getBuses().then((list) => {
      if (cancelled) return;
      setBuses(list);
      // Never swap in another bus for the one that was asked for.
      if (requestedBus) setBusId(list.some((b) => b.id === requestedBus) ? requestedBus : '');
      else setBusId(list[0]?.id ?? '');
      setMissing(Boolean(requestedBus) && !list.some((b) => b.id === requestedBus));
    });
    return () => {
      cancelled = true;
    };
  }, [requestedBus]);

  if (!isPassenger) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!busId) {
      setError('Choose a bus.');
      return;
    }
    if (!stars) {
      setError('Choose a star rating from 1 to 5.');
      return;
    }
    setError('');
    setIsSaving(true);
    await addRating({ passengerId: user.id, busId, stars, review: review.trim() });
    setStars(0);
    setReview('');
    setIsSaving(false);
    setSaved(true);
  };

  return (
    <div className="pform-page">
      <h1 className="pform-title">Rate your ride</h1>
      <Card>
        <form className="pform" onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <label htmlFor="bus" className="input-label">Bus</label>
            <select
              id="bus"
              className="pform-select"
              value={busId}
              onChange={(e) => { setBusId(e.target.value); setSaved(false); setError(''); }}
            >
              {!busId && <option value="">Select a bus</option>}
              {buses.map((b) => (
                <option key={b.id} value={b.id}>{b.name} · {b.route} · {b.registration}</option>
              ))}
            </select>
          </div>

          {missing && !busId && (
            <p className="pform-error" role="alert">That bus is not in service now, so it cannot be rated.</p>
          )}

          <fieldset className="stars">
            <legend>Your rating: {stars} of 5</legend>
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className={n <= stars ? 'star star--on' : 'star'}>
                <input
                  type="radio"
                  name="stars"
                  value={n}
                  aria-label={`${n} of 5`}
                  checked={stars === n}
                  onChange={() => { setStars(n); setSaved(false); setError(''); }}
                />
                <Star size={32} aria-hidden="true" />
              </label>
            ))}
          </fieldset>

          <Textarea
            id="review"
            label="Review (optional)"
            value={review}
            onChange={(e) => { setReview(e.target.value); setSaved(false); }}
            placeholder="How was the service?"
          />

          {error && <p className="pform-error" role="alert">{error}</p>}
          {saved && <p className="pform-success" role="status">Thank you. Your rating was submitted.</p>}
          <Button type="submit" disabled={isSaving}>Submit rating</Button>
        </form>
      </Card>
    </div>
  );
}
