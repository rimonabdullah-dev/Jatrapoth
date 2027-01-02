import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getComplaints } from '../services/complaint.js';
import { COMPLAINT_STATUSES } from '../data/complaints.js';
import { shortDate } from '../utils/format.js';
import './PassengerTrack.css';

const stepNotes = { Pending: 'submitted', Reviewed: 'being checked', Resolved: 'not yet' };

export default function PassengerTrack() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [complaints, setComplaints] = useState(null);
  const isPassenger = user?.role === 'Passenger';

  useEffect(() => {
    if (!isPassenger) navigate('/passenger/login', { replace: true });
  }, [isPassenger, navigate]);

  useEffect(() => {
    if (!isPassenger) return;
    let cancelled = false;
    getComplaints(user.id).then((list) => {
      if (!cancelled) setComplaints(list);
    });
    return () => {
      cancelled = true;
    };
  }, [isPassenger, user?.id]);

  if (!isPassenger) return null;

  return (
    <div className="track-page">
      <div className="track-header">
        <h1 className="track-title">My complaints</h1>
        <Link to="/passenger/report" className="track-new">New complaint</Link>
      </div>

      {complaints === null && <p className="track-empty">Loading...</p>}
      {complaints?.length === 0 && <p className="track-empty">No complaints yet.</p>}

      <div className="track-list">
        {complaints?.map((c) => (
          <Card key={c.id}>
            <div className="track-card-head">
              <h2 className="track-type">{c.type}</h2>
              <span className={`track-status status-${c.status.toLowerCase()}`}>{c.status}</span>
            </div>
            <p className="track-meta">{c.bus.name} · {c.bus.route} · {shortDate(c.when)}</p>

            {c.status === 'Resolved' ? (
              <Link to={`/passenger/rating?bus=${c.busId}`} className="track-rate">Rate this bus</Link>
            ) : (
              <ol className="track-steps">
                {COMPLAINT_STATUSES.map((step, i) => {
                  const current = COMPLAINT_STATUSES.indexOf(c.status);
                  const state = i < current ? ' track-step--done' : i === current ? ' track-step--done track-step--current' : '';
                  return (
                    <li key={step} className={`track-step${state}`}>
                      {step}
                      <span className="track-step-note">
                        {' · '}{stepNotes[step]}
                      </span>
                    </li>
                  );
                })}
              </ol>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
