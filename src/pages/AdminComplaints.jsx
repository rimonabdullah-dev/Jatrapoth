import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import Button from '../components/common/Button/Button.jsx';
import Textarea from '../components/common/Textarea/Textarea.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getAllComplaints, markEvidenceVerified, markOwnerWarned, updateResolutionNote, updateComplaintStatus } from '../services/complaint.js';
import { addWarning } from '../services/owner.js';
import { shortDate } from '../utils/format.js';
import './AdminPages.css';

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let cancelled = false;
    getAllComplaints().then((list) => {
      if (!cancelled) setComplaints(list);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!complaints) return <LoadingIndicator />;

  const selected = complaints.find((c) => c.id === selectedId) ?? complaints[0];

  const run = async (action, done = '') => {
    setBusy(true);
    await action();
    setComplaints(await getAllComplaints());
    setMessage(done);
    setBusy(false);
  };

  // The note is kept as it is typed (the design has no separate save button).
  const changeNote = async (e) => {
    const note = e.target.value;
    setMessage('');
    setComplaints((list) => list.map((c) => (c.id === selected.id ? { ...c, resolutionNote: note } : c)));
    await updateResolutionNote(selected.id, note);
  };

  const warnOwner = () =>
    run(async () => {
      const when = shortDate(selected.when);
      await addWarning({
        ownerId: selected.bus.ownerId,
        busId: selected.bus.id,
        message: `${selected.type} complaint on ${selected.bus.registration} (${when}). Please take action.`,
      });
      await markOwnerWarned(selected.id);
    }, `Warning sent to the owner of ${selected.bus.registration}.`);

  return (
    <div className="admin-page">
      <h1 className="admin-title">Complaints</h1>

      {!selected && <p className="admin-muted">No complaints yet.</p>}

      {selected && (
        <div className="admin-complaints">
          <ul className="admin-complaint-list">
            {complaints.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  className="admin-complaint-item"
                  aria-pressed={c.id === selected.id}
                  onClick={() => {
                    setSelectedId(c.id);
                    setMessage('');
                  }}
                >
                  <strong>{c.type}</strong>
                  <span className="admin-muted">{c.bus.route || 'No route'} · {shortDate(c.when)} · {c.status}</span>
                </button>
              </li>
            ))}
          </ul>

          <Card className="admin-detail">
            <div className="admin-head">
              <h2 className="admin-heading">{selected.type}</h2>
              <span className={`admin-status admin-status--${selected.status.toLowerCase()}`}>{selected.status}</span>
            </div>
            <p className="admin-muted">{selected.bus.name} · {selected.bus.registration} · by {selected.passengerName}</p>
            <p className="admin-details">{selected.details}</p>

            <div className="admin-evidence-row">
              <div className="admin-evidence">
                {!selected.evidence && <span>No photo or video attached</span>}
                {selected.evidence?.type.startsWith('video/') && <video controls src={selected.evidence.url} />}
                {selected.evidence?.type.startsWith('image/') && <img src={selected.evidence.url} alt="Passenger's evidence" />}
              </div>
              <Button
                className="admin-btn admin-btn--outline"
                disabled={busy || !selected.evidence || selected.evidenceVerified}
                onClick={() => run(() => markEvidenceVerified(selected.id))}
              >
                {selected.evidenceVerified ? 'Evidence verified' : 'Mark evidence verified'}
              </Button>
            </div>

            <Textarea id="note" label="Resolution note" rows={3} value={selected.resolutionNote ?? ''} onChange={changeNote} />

            {message && <p className="admin-success" role="status">{message}</p>}

            <div className="admin-actions">
              <Button
                className="admin-btn admin-btn--amber"
                disabled={busy || selected.status !== 'Pending'}
                onClick={() => run(() => updateComplaintStatus(selected.id, 'Reviewed'), 'Marked as reviewed.')}
              >
                Mark reviewed
              </Button>
              <Button
                className="admin-btn admin-btn--green"
                disabled={busy || selected.status === 'Resolved'}
                onClick={() => run(() => updateComplaintStatus(selected.id, 'Resolved'), 'Complaint resolved.')}
              >
                Resolve
              </Button>
              <Button className="admin-btn admin-btn--red admin-warn" disabled={busy || selected.ownerWarned} onClick={warnOwner}>
                {selected.ownerWarned ? 'Owner warned' : 'Warn owner'}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
