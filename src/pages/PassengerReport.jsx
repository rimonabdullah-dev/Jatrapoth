import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Textarea from '../components/common/Textarea/Textarea.jsx';
import Button from '../components/common/Button/Button.jsx';
import Navbar from '../components/common/Navbar/Navbar.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { addComplaint } from '../services/complaint.js';
import './PassengerReport.css';

export default function PassengerReport() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [bus, setBus] = useState('');
  const [whatHappened, setWhatHappened] = useState('');
  const [when, setWhen] = useState('');
  const [details, setDetails] = useState('');
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/passenger/login', { replace: true });
    }
  }, [user, navigate]);

  if (!user) return null;

  const buses = [
    'Bus A-12 Uttara-Motijheel',
    'Bus A-12 Airport-Farmgate',
    'Bus A-12 Banani-Motijheel',
  ];

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
      setError('Please select an image or video file.');
      return;
    }
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!bus || !whatHappened || !when || !details) {
      setError('All fields are required.');
      return;
    }
    setError('');
    try {
      await addComplaint({ bus, type: whatHappened, when, details });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setBus('');
        setWhatHappened('');
        setWhen('');
        setDetails('');
        setPhoto(null);
        setPhotoPreview(null);
        navigate('/passenger/track');
      }, 1500);
    } catch {
      setError('Failed to submit complaint. Please try again.');
    }
  };

  return (
    <div className="report-page">
      <Navbar brand="Jatrapoth" links={[]} onLogout={logout} mobileOpen={false} />
      <main className="report-main">
        <Card className="report-card">
          <h2 className="report-title">Report a Complaint</h2>
          {error && <p className="report-error">{error}</p>}
          {success && <p className="report-success">Complaint submitted successfully!</p>}

          <form className="report-form" onSubmit={handleSubmit}>
            <select
              value={bus}
              onChange={(e) => setBus(e.target.value)}
              className="report-select"
              required
            >
              <option value="">Select a bus</option>
              {buses.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <Input
              id="what-happened"
              label="What happened"
              type="text"
              value={whatHappened}
              onChange={(e) => setWhatHappened(e.target.value)}
              placeholder="Overcharging, Harassment, Rash driving, Other"
              required
            />

            <Input
              id="when"
              label="When"
              type="datetime-local"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              required
            />

            <Textarea
              id="details"
              label="Details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Provide more details about the incident"
              required
            />

            <div className="report-photo-upload">
              <label className="photo-label">Add photo or video</label>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handlePhotoChange}
                className="photo-input"
              />
              {photoPreview && (
                <div className="photo-preview">
                  {photo.type.startsWith('video/') ? (
                    <video controls className="preview-media" src={photoPreview} />
                  ) : (
                    <img className="preview-media" src={photoPreview} alt="Preview" />
                  )}
                </div>
              )}
            </div>

            <Button variant="primary" type="submit" className="report-btn">
              Submit Complaint
            </Button>

            <div className="report-footer">
              <Link to="/passenger/login">Log out</Link>
            </div>
          </form>
        </Card>
      </main>
    </div>
  );
}
