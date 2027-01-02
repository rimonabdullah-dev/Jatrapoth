import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Check } from 'lucide-react';
import Card from '../components/common/Card/Card.jsx';
import Badge from '../components/common/Badge/Badge.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getRoutes, getFavouriteRoutes, saveFavouriteRoute, removeFavouriteRoute } from '../services/route.js';
import './PassengerRoutes.css';

export default function PassengerRoutes() {
  const [routes, setRoutes] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const allSuggestions = routes.flatMap((route) => [route.name, route.from, route.to, ...route.stops]).filter((v, i, a) => a.indexOf(v) === i);
  const suggestions = query.trim() ? allSuggestions.filter((s) => s.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 8) : allSuggestions.slice(0, 8);

  useEffect(() => {
    Promise.all([getRoutes(), getFavouriteRoutes()]).then(([routeList, favIds]) => {
      setRoutes(routeList ?? []);
      setFavourites(favIds ?? []);
      setLoading(false);
    });
  }, []);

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

  const filtered = routes.filter((route) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    if (route.name.toLowerCase().includes(q)) return true;
    if (route.title.toLowerCase().includes(q)) return true;
    if (`${route.from} to ${route.to}`.toLowerCase().includes(q)) return true;
    return route.stops.some((stop) => stop.toLowerCase().includes(q));
  });

  return (
    <div className="page-container">
      <section className="routes-page">
        <header className="routes-header">
          <h1 className="routes-title">Routes</h1>
        </header>

        <div className="routes-search-wrap">
          <input
            type="text"
            className="input routes-search"
            placeholder="Search stoppage or bus"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            aria-label="Search stoppage or bus"
          />
          {showSuggestions && suggestions.length > 0 && (
            <ul className="routes-suggestions">
              {suggestions.map((s) => (
                <li key={s}>
                  <button type="button" onMouseDown={() => { setQuery(s); setShowSuggestions(false); }}>
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="routes-list">
          {filtered.length === 0 && <p className="routes-empty">No route or stoppage found.</p>}
          {filtered.map((route) => {
            const isFav = favourites.includes(route.id);
            return (
              <Card key={route.id} className="route-card">
                <div className="route-card-head">
                  <span className="route-badge">{route.name}</span>
                  <span className="route-subtitle">{route.title}</span>
                  <Badge variant="primary">{route.busCount} {route.busCount === 1 ? 'bus' : 'buses'} (sample)</Badge>
                </div>

                <ol className="route-stops">
                  {route.stops.map((stop, s) => (
                    <li key={`${route.id}-${s}`} className="route-stop">{stop}</li>
                  ))}
                </ol>

                <div className="route-actions">
                  <Link className="btn btn--primary" to={`/passenger/fare?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`}>
                    Check fare on this route
                  </Link>
                  <button
                    type="button"
                    className="btn btn--secondary route-fav"
                    onClick={() => toggleFavourite(route.id)}
                    aria-pressed={isFav}
                  >
                    {isFav ? <Check size={18} /> : <Bookmark size={18} />}
                    Save to favourites
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}