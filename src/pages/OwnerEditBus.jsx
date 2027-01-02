import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Button from '../components/common/Button/Button.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getEditableBus, updateBus } from '../services/bus.js';
import { getRouteCodes } from '../services/route.js';
import './OwnerPages.css';

export default function OwnerEditBus() {
  const { busId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState(undefined); // undefined: loading, null: not found
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    getEditableBus(user.id, busId).then((bus) => {
      if (!cancelled) setValues(bus && { name: bus.name, registration: bus.registration, route: bus.route });
    });
    return () => {
      cancelled = true;
    };
  }, [user.id, busId]);

  if (values === undefined) return <LoadingIndicator />;

  if (values === null) {
    return (
      <div className="owner-page">
        <h1 className="owner-title">Edit bus</h1>
        <p className="owner-error" role="alert">This bus was not found or cannot be edited.</p>
        <Link to="/owner/buses">Back to my buses</Link>
      </div>
    );
  }

  const field = (name) => ({
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const details = { ...values, name: values.name.trim(), registration: values.registration.trim() };
    if (!details.name || !details.registration) {
      setError('Bus name and registration number are required.');
      return;
    }
    try {
      const { needsApproval } = await updateBus(user.id, busId, details);
      navigate('/owner/buses', {
        state: { message: needsApproval ? 'Changes saved. The bus is waiting for approval again.' : 'Changes saved.' },
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="owner-page">
      <h1 className="owner-title">Edit bus</h1>
      <Card>
        <form className="owner-form" onSubmit={handleSubmit} noValidate>
          <Input id="bus-name" label="Bus name" {...field('name')} />
          <Input id="bus-registration" label="Registration number" {...field('registration')} />
          <div className="input-group">
            <label htmlFor="bus-route" className="input-label">Route</label>
            <select id="bus-route" className="select" {...field('route')}>
              {!values.route && <option value="">No route yet</option>}
              {getRouteCodes().map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          {error && <p className="owner-error" role="alert">{error}</p>}
          <Button type="submit">Save changes</Button>
          <Link to="/owner/buses" className="owner-cancel">Cancel</Link>
        </form>
      </Card>
    </div>
  );
}
