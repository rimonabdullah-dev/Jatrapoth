import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Check } from 'lucide-react';
import Card from '../components/common/Card/Card.jsx';
import Badge from '../components/common/Badge/Badge.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getRoutes, getFavouriteRoutes, saveFavouriteRoute, removeFavouriteRoute } from '../services/route.js';
import './PassengerRoutes.css';

const STOP_COLORS = ['#1f6f5f', '#3b82f6', '#f59e0b', '#dc2626'];

export default function PassengerRoutes() {
  const [routes, setRoutes] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getRoutes(), getFavouriteRoutes()]).then(([routeList, favIds]) => {
      setRoutes(routeList ?? []);
      setFavourites((favIds ?? []).map((id) => id));
      setLoading(false);
    });
  }, []);

  const id = new URLSearchParams(window.location.search).get('id');
  const selected = id ? routes.find((route) => route.id === id) : null;
  const notFound = !loading && Boolean(id) && !selected;

  const toggleFavourite = async (id) => {
    const isFav = favourites.includes(id);
    try {
      const result = isFav
        ? await removeFavouriteRoute(id)
        : await saveFavouriteRoute(id);
      if (!result.success) return;
      setFavourites((prev) => (isFav ? prev.filter((f) => f !== id) : [...prev, id]));
    } catch {
      /* keep state unchanged on failure */
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="routes-loading">
          <LoadingIndicator />
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="page-container">
        <div className="routes-empty">
          <h1>Route not found</h1>
          <p>The route you are looking for does not exist.</p>
          <Link to="/passenger/routes" className="btn btn--primary">Browse routes</Link>
        </div>
      </div>
    );
  }

  if (selected) {
    return <RouteDetail route={selected} favourites={favourites} onToggleFavourite={toggleFavourite} />;
  }

  return (
    <div className="page-container">
      <section className="routes-page">
        <header className="routes-header">
          <h1 className="routes-title">Routes</h1>
          <p className="routes-subtitle">Find a route, see the stops and check the fare.</p>
        </header>

        <div className="routes-list">
          {routes.map((route) => (
            <Card key={route.id} className="route-card">
              <div className="route-card-head">
                <span className="route-badge">{route.name}</span>
                <Badge variant="primary">{route.busCount} buses (sample)</Badge>
                <button
                  type="button"
                  className="route-fav"
                  onClick={() => toggleFavourite(route.id)}
                  aria-pressed={favourites.includes(route.id)}
                  aria-label={favourites.includes(route.id) ? 'Remove from favourites' : 'Save to favourites'}
                >
                  {favourites.includes(route.id) ? <Check size={18} /> : <Bookmark size={18} />}
                </button>
              </div>

              <h2 className="route-heading">
                {route.from} <span aria-hidden="true">→</span> {route.to}
              </h2>

              <ol className="route-stops">
                {route.stops.map((stop, s) => (
                  <li key={`${route.id}-${s}`} className={`route-stop ${s === 0 ? 'route-stop--start' : ''} ${s === route.stops.length - 1 ? 'route-stop--end' : ''}`}>
                    <span
                      className="route-stop-dot"
                      style={{ backgroundColor: STOP_COLORS[s % STOP_COLORS.length] }}
                      aria-hidden="true"
                    />
                    <span className="route-stop-name">{stop}</span>
                  </li>
                ))}
              </ol>

              <div className="route-actions">
                <Link className="btn btn--secondary" to={`/passenger/routes?id=${route.id}`}>View details</Link>
                <Link className="btn btn--primary" to={`/passenger/fare?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`}>
                  Check fare on this route
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

function RouteDetail({ route, favourites, onToggleFavourite }) {
  const isFav = favourites.includes(route.id);
  return (
    <div className="page-container">
      <section className="routes-page">
        <header className="routes-header">
          <h1 className="routes-title">Route details</h1>
          <p className="routes-subtitle">{route.name} · {route.from} to {route.to}</p>
        </header>

        <Card padding={false} className="route-detail-card">
          <div className="route-detail-body">
            <div className="route-detail-head">
              <div>
                <span className="route-badge">{route.name}</span>
                <h2 className="route-detail-heading">{route.from} → {route.to}</h2>
              </div>
              <div className="route-detail-actions">
                <Badge variant="primary">{route.busCount} buses (sample)</Badge>
                <button
                  type="button"
                  className="route-fav"
                  onClick={() => onToggleFavourite(route.id)}
                  aria-pressed={isFav}
                  aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'}
                >
                  {isFav ? <Check size={18} /> : <Bookmark size={18} />}
                  {isFav ? 'Saved' : 'Save to favourites'}
                </button>
              </div>
            </div>

            <ol className="route-stops route-stops--vertical">
              {route.stops.map((stop, s) => (
                <li key={`${route.id}-${s}`} className={`route-stop ${s === 0 ? 'route-stop--start' : ''} ${s === route.stops.length - 1 ? 'route-stop--end' : ''}`}>
                  <span className="route-stop-index">{s + 1}</span>
                  <span className="route-stop-name">{stop}</span>
                  {s === 0 && <Badge variant="success">Origin</Badge>}
                  {s === route.stops.length - 1 && <Badge variant="warning">Destination</Badge>}
                </li>
              ))}
            </ol>

            <div className="route-detail-actions">
              <Link className="btn btn--primary" to={`/passenger/fare?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`}>
                Check fare on this route
              </Link>
              <Link className="btn btn--secondary" to="/passenger/routes">Back to routes</Link>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
