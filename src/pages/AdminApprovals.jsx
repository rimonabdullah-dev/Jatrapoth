import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import Button from '../components/common/Button/Button.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getPendingOwners, approveOwner, rejectOwner } from '../services/auth.js';
import { getPendingBuses, approveBus, rejectBus } from '../services/bus.js';
import { shortDate } from '../utils/format.js';
import './AdminPages.css';

const fetchPending = async () => Promise.all([getPendingOwners(), getPendingBuses()]);

export default function AdminApprovals() {
  const [lists, setLists] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetchPending().then(([owners, buses]) => {
      if (!cancelled) setLists({ owners, buses });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const decide = async (action, id, done) => {
    setBusy(true);
    await action(id);
    const [owners, buses] = await fetchPending();
    setLists({ owners, buses });
    setMessage(done);
    setBusy(false);
  };

  if (!lists) return <LoadingIndicator />;

  const { owners, buses } = lists;

  const row = (id, title, detail, approve, reject) => (
    <li key={id}>
      <Card className="admin-row">
        <div className="admin-row-text">
          <strong>{title}</strong>
          <span className="admin-muted">{detail}</span>
        </div>
        <div className="admin-row-actions">
          <Button className="admin-btn admin-btn--green" disabled={busy} onClick={() => decide(approve, id, `${title} was approved.`)}>Approve</Button>
          <Button className="admin-btn admin-btn--reject" disabled={busy} onClick={() => decide(reject, id, `${title} was rejected.`)}>Reject</Button>
        </div>
      </Card>
    </li>
  );

  return (
    <div className="admin-page">
      <h1 className="admin-title">Approvals</h1>
      {message && <p className="admin-success" role="status">{message}</p>}

      <h2 className="admin-section">Bus owners ({owners.length} waiting)</h2>
      {owners.length === 0 && <p className="admin-muted">No owners waiting for approval.</p>}
      <ul className="admin-rows">
        {owners.map((o) =>
          row(o.id, o.fullName, `${o.companyName} · registered ${shortDate(o.registeredAt)}`, approveOwner, rejectOwner),
        )}
      </ul>

      <h2 className="admin-section">Buses ({buses.length} waiting)</h2>
      {buses.length === 0 && <p className="admin-muted">No buses waiting for approval.</p>}
      <ul className="admin-rows">
        {buses.map((b) =>
          row(b.id, b.registration, `${b.name} · ${b.route ? `route ${b.route}` : 'no route yet'}`, approveBus, rejectBus),
        )}
      </ul>
    </div>
  );
}
