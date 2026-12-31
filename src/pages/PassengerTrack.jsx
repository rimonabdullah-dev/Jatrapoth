import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import Button from '../components/common/Button/Button.jsx';
import Navbar from '../components/common/Navbar/Navbar.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getComplaints } from '../services/complaint.js';
import './PassengerTrack.css';

export default function PassengerTrack() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/passenger/login', { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    async function load() {
      const data = await getComplaints();
      if (!cancelled) {
        setComplaints(data);
        setLoadingData(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [user]);

  if (!user) return null;

  const statusColor = (status) => {
    if (status === 'Pending') return 'status-pending';
    if (status === 'Reviewed') return 'status-reviewed';
    if (status === 'Resolved') return 'status-resolved';
    return '';
  };

  return (
    <div className="track-page">
      <Navbar brand="Jatrapoth" links={[]} onLogout={logout} mobileOpen={false} />
      <main className="track-main">
        <div className="track-header">
          <h2 className="track-title">My complaints</h2>
          <Button
            variant="primary"
            type="button"
            className="track-new-btn"
            onClick={() => navigate('/passenger/report')}
          >
            New complaint
          </Button>
        </div>

        {loadingData ? (
          <p className="track-loading">Loading...</p>
        ) : complaints.length === 0 ? (
          <p className="track-empty">No complaints yet.</p>
        ) : (
          <div className="track-list">
            {complaints.map((c) => (
              <Card key={c.id} className="track-card">
                <div className="track-card-head">
                  <span className="track-bus">{c.bus}</span>
                  <span className={`track-status ${statusColor(c.status)}`}>
                    {c.status}
                  </span>
                </div>
                <div className="track-type">{c.type}</div>
                <div className="track-when">{c.when}</div>
                <div className="track-details">{c.details}</div>
                {c.status === 'Resolved' && (
                  <Button
                    variant="primary"
                    type="button"
                    className="track-rate-btn"
                    onClick={() => navigate('/passenger/rating')}
                  >
                    Rate this bus
                  </Button>
                )}
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
