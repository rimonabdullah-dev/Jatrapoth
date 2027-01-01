import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getFleetComplaints } from '../services/owner.js';
import './OwnerPages.css';

const formatDate = (when) =>
  new Date(when).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

export default function OwnerComplaints() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getFleetComplaints(user.id).then((list) => {
      if (!cancelled) setComplaints(list);
    });
    return () => {
      cancelled = true;
    };
  }, [user.id]);

  if (!complaints) return <LoadingIndicator />;

  const selected = complaints.find((c) => c.id === selectedId) ?? complaints[0];

  return (
    <div className="owner-page">
      <h1 className="owner-title">Complaints against my buses</h1>
      {!selected && <p className="owner-muted">No complaints against your buses.</p>}

      {selected && (
        <div className="owner-complaints">
          <ul className="owner-complaint-list">
            {complaints.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  className="owner-complaint-item"
                  aria-pressed={c.id === selected.id}
                  onClick={() => setSelectedId(c.id)}
                >
                  <strong>{c.type}</strong>
                  <span className="owner-muted">{c.bus.registration} · {formatDate(c.when)} · {c.status}</span>
                </button>
              </li>
            ))}
          </ul>

          <Card className="owner-detail">
            <div className="owner-detail-head">
              <h2 className="owner-heading">{selected.type}</h2>
              <span className={`owner-status owner-status--${selected.status.toLowerCase()}`}>{selected.status}</span>
            </div>
            <p className="owner-muted">{selected.bus.registration} · route {selected.bus.route} · {formatDate(selected.when)}</p>
            <p>{selected.details}</p>
            <div className="owner-evidence">
              {!selected.evidence && <span>No photo or video attached</span>}
              {selected.evidence?.type.startsWith('video/') && <video controls src={selected.evidence.url} />}
              {selected.evidence?.type.startsWith('image/') && (
                <img src={selected.evidence.url} alt="Passenger's evidence" />
              )}
            </div>
            <p className="owner-muted">Only the admin can verify evidence and resolve a complaint.</p>
          </Card>
        </div>
      )}
    </div>
  );
}
