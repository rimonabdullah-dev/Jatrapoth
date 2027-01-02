import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getAdminRoutes } from '../services/route.js';
import './AdminPages.css';

export default function AdminRoutes() {
  const [routes, setRoutes] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getAdminRoutes().then((list) => {
      if (!cancelled) setRoutes(list);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!routes) return <LoadingIndicator />;

  return (
    <div className="admin-page">
      <div className="admin-top">
        <h1 className="admin-title">Routes and stoppages</h1>
        <Link to="/admin/routes/new" className="btn admin-btn admin-btn--amber">+ New route</Link>
      </div>

      {routes.map((route) => (
        <Card key={route.id} className="admin-card-table">
          <div className="admin-route-head">
            <span className="admin-code">{route.code}</span>
            <h2 className="admin-heading">{route.name || 'No name yet'}</h2>
            <Link to={`/admin/routes/${route.id}`} className="btn admin-btn admin-btn--plain">Edit route</Link>
          </div>

          {route.stops.length === 0 ? (
            <p className="admin-muted">No stoppages yet.</p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th scope="col">Order</th>
                    <th scope="col">Stoppage</th>
                    <th scope="col">Distance from start</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {route.stops.map((stop, i) => (
                    <tr key={stop.name}>
                      <td>{i + 1}</td>
                      <td>{stop.name}</td>
                      <td>{stop.km} km</td>
                      <td>
                        <Link to={`/admin/routes/${route.id}?stop=${i}`} className="admin-link" aria-label={`Edit ${stop.name}`}>Edit</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <Link to={`/admin/routes/${route.id}?stop=new`} className="admin-add-stop">+ Add stoppage</Link>
        </Card>
      ))}
    </div>
  );
}
