import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getOwnerDashboard } from '../services/owner.js';
import { shortDate } from '../utils/format.js';
import './OwnerPages.css';

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getOwnerDashboard(user.id).then((result) => {
      if (!cancelled) setData(result);
    });
    return () => {
      cancelled = true;
    };
  }, [user.id]);

  if (!data) return <LoadingIndicator />;

  const stats = [
    { label: 'Active buses', value: data.activeBuses, tone: 'plain' },
    { label: 'Open complaints', value: data.openComplaints, tone: 'danger' },
    { label: 'Average rating', value: data.averageRating ? `${data.averageRating} / 5` : 'No ratings', tone: 'accent' },
  ];

  return (
    <div className="owner-page">
      <h1 className="owner-title">{user.companyName || 'Dashboard'}</h1>

      <div className="owner-stats">
        {stats.map((s) => (
          <Card key={s.label} className={`owner-stat owner-stat--${s.tone}`}>
            <p className="owner-muted">{s.label}</p>
            <p className="owner-stat-value">{s.value}</p>
          </Card>
        ))}
      </div>

      {data.warnings.map((w) => (
        <Card key={w.id} className="owner-warning">
          <h2 className="owner-subtitle">Warning from admin · {shortDate(w.date)}</h2>
          <p>{w.message}</p>
        </Card>
      ))}

      <Card>
        <h2 className="owner-subtitle">Notifications and announcements</h2>
        {data.notices.length === 0 && <p className="owner-muted">Nothing new.</p>}
        <ul className="owner-list">
          {data.notices.map((n) => (
            <li key={n.id} className="owner-notice">
              <span>{n.message}</span>
              <span className="owner-muted">{shortDate(n.date)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
