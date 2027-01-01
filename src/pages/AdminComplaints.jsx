import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import Button from '../components/common/Button/Button.jsx';
import Textarea from '../components/common/Textarea/Textarea.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getAllComplaints, markEvidenceVerified, updateResolutionNote, updateComplaintStatus } from '../services/complaint.js';
import { findBus } from '../services/bus.js';
import { addWarning } from '../services/owner.js';
import './AdminPages.css';

const formatDate = (when) =>
  new Date(when).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

    useEffect(() => {
    let cancelled = false;
    getAllComplaints().then((list) => {
      if (cancelled) return;
      setComplaints(list);
      if (list.length) {
        const first = list[0];
        setSelectedId((prev) => prev ?? first.id);
        setNote(first.resolutionNote || '');
      }
    });
    return () => { cancelled = true; };
  }, []);

  const handleSelect = (id) => {
    setSelectedId(id);
    const sel = complaints.find((c) => c.id === id);
    if (sel) setNote(sel.resolutionNote || '');
  };

  if (!complaints) return <LoadingIndicator />;

  const selected = complaints.find((c) => c.id === selectedId) ?? complaints[0];

  const handleVerifyEvidence = async () => {
    if (!selected) return;
    setBusy(true);
    await markEvidenceVerified(selected.id);
    setComplaints(await getAllComplaints());
    setBusy(false);
  };

  const handleStatus = async (status) => {
    if (!selected) return;
    setBusy(true);
    await updateComplaintStatus(selected.id, status);
    setComplaints(await getAllComplaints());
    setBusy(false);
  };

  const handleSaveNote = async () => {
    if (!selected) return;
    setBusy(true);
    await updateResolutionNote(selected.id, note.trim());
    setComplaints(await getAllComplaints());
    setBusy(false);
  };

  const handleWarn = async () => {
    if (!selected) return;
    const bus = findBus(selected.busId);
    if (!bus) return;
    setBusy(true);
    await addWarning({ ownerId: bus.ownerId, message: `Warning regarding complaint ${selected.id} on ${bus.registration}.` });
    setBusy(false);
  };

  return (
    <div className="admin-page">
      <h1 className="admin-title">Complaints</h1>

      {complaints.length === 0 && <p className="admin-muted">No complaints yet.</p>}

      {complaints.length > 0 && (
        <div className="admin-complaints">
          <ul className="admin-complaint-list">
            {complaints.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  className="admin-complaint-item"
                  aria-pressed={c.id === selected?.id}
                  onClick={() => handleSelect(c.id)}
                >
                  <strong>{c.type}</strong>
                  <span className="admin-muted">{c.bus?.registration || '—'} · {formatDate(c.when)} · {c.status}</span>
                </button>
              </li>
            ))}
          </ul>

          {selected && (
            <Card className="admin-detail">
              <div className="admin-detail-head">
                <h2 className="admin-heading">{selected.type}</h2>
                <span className={`admin-status admin-status--${selected.status.toLowerCase()}`}>{selected.status}</span>
              </div>
              <p className="admin-muted">{selected.bus?.name} · {selected.bus?.registration} · route {selected.bus?.route || 'no route yet'} · {formatDate(selected.when)}</p>
              <p><strong>Passenger:</strong> {selected.passengerId}</p>
              <p>{selected.details}</p>

              <div className="admin-evidence">
                {!selected.evidence && <span>No photo or video attached</span>}
                {selected.evidence?.type.startsWith('video/') && <video controls src={selected.evidence.url} />}
                {selected.evidence?.type.startsWith('image/') && <img src={selected.evidence.url} alt="Evidence" />}
              </div>

              <div className="admin-actions">
                <Button size="sm" onClick={handleVerifyEvidence} disabled={busy || !selected.evidence || selected.evidenceVerified}>
                  {selected.evidenceVerified ? 'Evidence verified' : 'Mark evidence verified'}
                </Button>
                <Button size="sm" onClick={() => handleStatus('Reviewed')} disabled={busy || selected.status === 'Reviewed'}>Mark reviewed</Button>
                <Button size="sm" onClick={() => handleStatus('Resolved')} disabled={busy || selected.status === 'Resolved'}>Resolve</Button>
                <Button size="sm" variant="danger" onClick={handleWarn} disabled={busy}>Warn owner</Button>
              </div>

              <div className="admin-note">
                <Textarea
                  id="note"
                  label="Resolution note (admin only)"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
                <Button size="sm" onClick={handleSaveNote} disabled={busy}>Save note</Button>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}