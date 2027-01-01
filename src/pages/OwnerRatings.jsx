import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getFleetPerformance } from '../services/owner.js';
import './OwnerPages.css';

const resultLabels = { best: 'Best performing', attention: 'Needs attention' };

export default function OwnerRatings() {
  const { user } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getFleetPerformance(user.id).then((result) => {
      if (!cancelled) setData(result);
    });
    return () => {
      cancelled = true;
    };
  }, [user.id]);

  if (!data) return <LoadingIndicator />;

  return (
    <div className="owner-page">
      <h1 className="owner-title">Ratings and analytics</h1>

      <Card>
        <h2 className="owner-heading">Fleet performance (sample)</h2>
        {data.rows.length === 0 ? (
          <p className="owner-muted">No approved buses yet.</p>
        ) : (
          <table className="owner-table">
            <thead>
              <tr><th>Bus</th><th>Average rating</th><th>Complaints</th><th>Result</th></tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.registration}</td>
                  <td>{row.average === null ? 'No ratings' : `${row.average.toFixed(1)} of 5`}</td>
                  <td>{row.complaints}</td>
                  <td className={row.result ? `owner-result--${row.result}` : ''}>{resultLabels[row.result] ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      <Card>
        <h2 className="owner-heading">Latest reviews</h2>
        {data.reviews.length === 0 && <p className="owner-muted">No reviews yet.</p>}
        <ul className="owner-list">
          {data.reviews.map((r) => (
            <li key={r.id} className="owner-review">
              <strong>{r.stars} of 5 · {r.registration}</strong>
              <span className="owner-muted">{r.review}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
