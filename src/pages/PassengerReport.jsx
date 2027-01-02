import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Textarea from '../components/common/Textarea/Textarea.jsx';
import Button from '../components/common/Button/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getBuses } from '../services/bus.js';
import { addComplaint } from '../services/complaint.js';
import { COMPLAINT_TYPES } from '../data/complaints.js';
import './PassengerReport.css';

export default function PassengerReport() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [buses, setBuses] = useState([]);
  const [busId, setBusId] = useState('');
  const [type, setType] = useState('');
  const [when, setWhen] = useState('');
  const [details, setDetails] = useState('');
  const [evidence, setEvidence] = useState(null);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const isPassenger = user?.role === 'Passenger';

  useEffect(() => {
    if (!isPassenger) navigate('/passenger/login', { replace: true });
  }, [isPassenger, navigate]);

  useEffect(() => {
    let cancelled = false;
    getBuses().then((list) => {
      if (cancelled) return;
      setBuses(list);
      setBusId(list[0]?.id ?? '');
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!isPassenger) return null;

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
      setError('Please choose a photo or a video.');
      e.target.value = '';
      return;
    }
    setError('');
    setEvidence({ name: file.name, type: file.type, url: URL.createObjectURL(file) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!busId || !type || !when || !details.trim()) {
      setError('Choose what happened and fill in when and details.');
      return;
    }
    if (new Date(when) > new Date()) {
      setError('The incident time cannot be in the future.');
      return;
    }
    setError('');
    setIsSaving(true);
    await addComplaint({ passengerId: user.id, busId, type, when, details: details.trim(), evidence });
    navigate('/passenger/track');
  };

  return (
    <div className="report-page">
      <h1 className="report-title">Report a bus</h1>
      <Card>
        <form className="report-form" onSubmit={handleSubmit} noValidate>
          <div className="report-col">
            <div className="input-group">
              <label htmlFor="bus" className="input-label">Bus</label>
              <select id="bus" className="report-select" value={busId} onChange={(e) => setBusId(e.target.value)}>
                {buses.map((b) => (
                  <option key={b.id} value={b.id}>{b.name} · {b.route} · {b.registration}</option>
                ))}
              </select>
            </div>

            {/* Phone design: choice buttons. Desktop design: a select. */}
            <fieldset className="report-types">
              <legend className="input-label">What happened?</legend>
              {COMPLAINT_TYPES.map((t) => (
                <label key={t} className="report-type">
                  <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} />
                  <span>{t}</span>
                </label>
              ))}
            </fieldset>
            <div className="input-group report-type-select">
              <label htmlFor="type" className="input-label">What happened?</label>
              <select id="type" className="report-select" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">Choose one</option>
                {COMPLAINT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <Input id="when" label="When" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
            <Textarea
              id="details"
              label="Details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Tell us what happened"
            />
          </div>

          <div className="report-col">
            <label className="report-upload">
              <input type="file" accept="image/*,video/*" onChange={handleFile} />
              <span>+ Add photo or video<span className="report-wide"> evidence</span></span>
            </label>
            {evidence && (
              evidence.type.startsWith('video/')
                ? <video controls className="preview-media" src={evidence.url} />
                : <img className="preview-media" src={evidence.url} alt={evidence.name} />
            )}

            {error && <p className="report-error" role="alert">{error}</p>}
            <Button type="submit" disabled={isSaving}>Submit complaint</Button>
            <p className="report-note report-wide">You can follow the status on the Track page after submitting.</p>
          </div>
        </form>
      </Card>
    </div>
  );
}
