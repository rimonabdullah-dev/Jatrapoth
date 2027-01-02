import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import Badge from '../components/common/Badge/Badge.jsx';
import Input from '../components/common/Input/Input.jsx';
import Button from '../components/common/Button/Button.jsx';
import ConfirmationDialog from '../components/common/ConfirmationDialog/ConfirmationDialog.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getOwnerBuses, addBus, updateBus, decommissionBus, resubmitBus } from '../services/bus.js';
import { getRouteCodes } from '../services/route.js';
import './OwnerPages.css';

const emptyForm = () => ({ name: '', registration: '', route: getRouteCodes()[0] });

const STATUS_BADGE = {
  Approved: { variant: 'success', label: 'Approved' },
  Pending: { variant: 'warning', label: 'Waiting for approval' },
  Rejected: { variant: 'danger', label: 'Rejected' },
  Decommissioned: { variant: 'warning', label: 'Decommissioned' },
};

export default function OwnerBuses() {
  const { user } = useAuth();
  const [buses, setBuses] = useState(null);
  const [values, setValues] = useState(emptyForm);
  const [error, setError] = useState('');
  const { state } = useLocation();
  const [message, setMessage] = useState(state?.message ?? '');
  const [toRemove, setToRemove] = useState(null);
  const [routeChange, setRouteChange] = useState(null); // { bus, route } waiting for confirmation

  useEffect(() => {
    let cancelled = false;
    getOwnerBuses(user.id).then((list) => {
      if (!cancelled) setBuses(list);
    });
    return () => {
      cancelled = true;
    };
  }, [user.id]);

  const field = (name) => ({
    value: values[name],
    onChange: (e) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      setMessage('');
    },
  });

  const handleAdd = async (e) => {
    e.preventDefault();
    const details = { ...values, name: values.name.trim(), registration: values.registration.trim() };
    if (!details.name || !details.registration) {
      setError('Bus name and registration number are required.');
      return;
    }
    try {
      await addBus(user.id, details);
      setBuses(await getOwnerBuses(user.id));
      setValues(emptyForm());
      setError('');
      setMessage('Bus sent for approval.');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleResubmit = async (bus) => {
    await resubmitBus(user.id, bus.id);
    setBuses(await getOwnerBuses(user.id));
    setMessage(`${bus.registration} was sent for approval again.`);
  };

  const handleRouteChange = async () => {
    const { bus, route } = routeChange;
    setRouteChange(null);
    try {
      await updateBus(user.id, bus.id, { name: bus.name, registration: bus.registration, route });
      setBuses(await getOwnerBuses(user.id));
      setMessage(`${bus.registration} moved to route ${route}. It is waiting for approval again.`);
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleDecommission = async () => {
    const bus = { ...toRemove };
    setToRemove(null);
    await decommissionBus(user.id, bus.id);
    setBuses(await getOwnerBuses(user.id));
    setMessage(`${bus.registration} was ${bus.status === 'Rejected' ? 'removed' : 'decommissioned'}.`);
  };

  if (!buses) return <LoadingIndicator />;

  return (
    <div className="owner-page">
      <h1 className="owner-title">My buses</h1>
      {message && <p className="owner-success" role="status">{message}</p>}
      {buses.length === 0 && <p className="owner-muted">No buses yet.</p>}

      <div className="owner-buses-cols">
        <div className="owner-buses-list">
          {buses.map((bus) => (
            <Card key={bus.id} className="owner-bus">
              <div className="owner-bus-head">
                <h2 className="owner-subtitle">{bus.registration}</h2>
                <Badge variant={STATUS_BADGE[bus.status].variant}>{STATUS_BADGE[bus.status].label}</Badge>
              </div>
              {bus.status === 'Approved' && (
                <div className="owner-bus-side">
                  <label className="owner-route">
                    Route
                    <select
                      className="select"
                      aria-label={`Route for ${bus.registration}`}
                      value={bus.route}
                      onChange={(e) => setRouteChange({ bus: { ...bus }, route: e.target.value })}
                    >
                      {!bus.route && <option value="">No route yet</option>}
                      {getRouteCodes().map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </label>
                  <Link to={`/owner/buses/${bus.id}/edit`} className="btn btn--secondary">Edit</Link>
                  <Button variant="danger" className="btn-outline-danger" onClick={() => setToRemove(bus)}>Decommission</Button>
                </div>
              )}
              {bus.status === 'Rejected' && (
                <div className="owner-bus-side">
                  <Button variant="secondary" onClick={() => handleResubmit(bus)}>Submit again</Button>
                  <Button variant="danger" className="btn-outline-danger" onClick={() => setToRemove(bus)}>Remove</Button>
                </div>
              )}
            </Card>
          ))}
        </div>

        <Card className="owner-add">
          <h2 className="owner-subtitle">Add a bus</h2>
          <form className="owner-form" onSubmit={handleAdd} noValidate>
            <Input id="bus-name" label="Bus name" {...field('name')} />
            <Input id="bus-registration" label="Registration number" {...field('registration')} />
            <div className="input-group">
              <label htmlFor="bus-route" className="input-label">Route</label>
              <select id="bus-route" className="select" {...field('route')}>
                {getRouteCodes().map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            {error && <p className="owner-error" role="alert">{error}</p>}
            <Button type="submit">Submit for approval</Button>
          </form>
        </Card>
      </div>

      <ConfirmationDialog
        isOpen={Boolean(routeChange)}
        title="Change route?"
        message={`${routeChange?.bus.registration} will move to route ${routeChange?.route} and wait for admin approval again. Passengers will not see it until it is approved.`}
        confirmLabel="Change route"
        onConfirm={handleRouteChange}
        onCancel={() => setRouteChange(null)}
      />

      <ConfirmationDialog
        isOpen={Boolean(toRemove)}
        title={toRemove?.status === 'Rejected' ? 'Remove bus?' : 'Decommission bus?'}
        message={`${toRemove?.registration} will be removed from your ${toRemove?.status === 'Rejected' ? 'list' : 'active buses'}.`}
        confirmLabel={toRemove?.status === 'Rejected' ? 'Remove' : 'Decommission'}
        onConfirm={handleDecommission}
        onCancel={() => setToRemove(null)}
      />
    </div>
  );
}
