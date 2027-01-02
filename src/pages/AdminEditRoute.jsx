import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Button from '../components/common/Button/Button.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getAdminRoutes, saveRoute, saveStop } from '../services/route.js';
import './AdminPages.css';

const stopForm = (stops, index) =>
  index === null
    ? { name: '', order: String(stops.length + 1), km: '' }
    : { name: stops[index].name, order: String(index + 1), km: String(stops[index].km) };

export default function AdminEditRoute() {
  const { routeId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [route, setRoute] = useState(undefined); // undefined: loading, null: not found
  const [details, setDetails] = useState({ code: '', name: '' });
  const [index, setIndex] = useState(null); // stoppage being edited, null = new one
  const [stop, setStop] = useState({ name: '', order: '1', km: '' });
  const [routeNote, setRouteNote] = useState({});
  const [stopNote, setStopNote] = useState({});
  const wanted = params.get('stop');

  useEffect(() => {
    let cancelled = false;
    getAdminRoutes().then((list) => {
      if (cancelled) return;
      if (!routeId) {
        setRoute({ stops: [] });
        setDetails({ code: '', name: '' });
        return;
      }
      const found = list.find((r) => r.id === routeId) ?? null;
      setRoute(found);
      if (!found) return;
      const at = wanted !== null && found.stops[Number(wanted)] ? Number(wanted) : null;
      setDetails({ code: found.code, name: found.name });
      setIndex(at);
      setStop(stopForm(found.stops, at));
    });
    return () => {
      cancelled = true;
    };
  }, [routeId, wanted]);

  if (route === undefined) return <LoadingIndicator />;

  if (route === null) {
    return (
      <div className="admin-page">
        <h1 className="admin-title">Edit route and stoppage</h1>
        <p className="admin-error" role="alert">This route was not found.</p>
        <Link to="/admin/routes">Back to routes</Link>
      </div>
    );
  }

  const field = (values, set, note) => (key) => ({
    value: values[key],
    onChange: (e) => {
      set((v) => ({ ...v, [key]: e.target.value }));
      note({});
    },
  });
  const routeField = field(details, setDetails, setRouteNote);
  const stopField = field(stop, setStop, setStopNote);

  const submitRoute = async (e) => {
    e.preventDefault();
    try {
      const id = await saveRoute(routeId, details);
      setDetails((d) => ({ code: d.code.trim().toUpperCase(), name: d.name.trim() }));
      setRouteNote({ done: 'Route saved.' });
      if (!routeId) navigate(`/admin/routes/${id}`, { replace: true });
    } catch (err) {
      setRouteNote({ error: err.message });
    }
  };

  const submitStop = async (e) => {
    e.preventDefault();
    try {
      const at = await saveStop(routeId, index, stop);
      const updated = (await getAdminRoutes()).find((r) => r.id === routeId);
      setRoute(updated);
      // After adding, clear the form for the next stoppage; after editing, keep showing it.
      const next = index === null ? null : at;
      setIndex(next);
      setStop(stopForm(updated.stops, next));
      setStopNote({ done: index === null ? 'Stoppage added.' : 'Stoppage saved.' });
    } catch (err) {
      setStopNote({ error: err.message });
    }
  };

  const note = ({ error, done }) => (
    <>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {done && <p className="admin-success" role="status">{done}</p>}
    </>
  );

  return (
    <div className="admin-page">
      <h1 className="admin-title">Edit route and stoppage</h1>
      <Link to="/admin/routes">← Back to routes</Link>

      <div className="admin-two">
        <Card>
          <form className="admin-form" onSubmit={submitRoute} noValidate>
            <h2 className="admin-heading">Route</h2>
            <Input id="route-code" label="Route code" {...routeField('code')} />
            <Input id="route-name" label="Route name" {...routeField('name')} />
            {note(routeNote)}
            <Button type="submit" className="admin-btn admin-btn--amber admin-btn--wide">Save route</Button>
          </form>
        </Card>

        {routeId && (
          <Card>
            <form className="admin-form" onSubmit={submitStop} noValidate>
              <h2 className="admin-heading">Stoppage</h2>
              <Input id="stop-name" label="Name" {...stopField('name')} />
              <Input id="stop-order" label="Order on route" type="number" {...stopField('order')} />
              <Input id="stop-km" label="Distance from start (km)" type="number" {...stopField('km')} />
              {note(stopNote)}
              <Button type="submit" className="admin-btn admin-btn--amber admin-btn--wide">Save stoppage</Button>
            </form>
          </Card>
        )}
      </div>
      {!routeId && <p className="admin-muted">Save the route first, then add its stoppages.</p>}
    </div>
  );
}
