import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getAllComplaints } from '../services/complaint.js';
import { getPendingBuses, getActiveBuses } from '../services/bus.js';
import { getAllPassengers, getPendingOwners } from '../services/auth.js';
import { shortDate } from '../utils/format.js';
import './AdminPages.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [latest, setLatest] = useState([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      getAllComplaints(),
      getPendingBuses(),
      getActiveBuses(),
      getPendingOwners(),
      getAllPassengers(),
    ]).then(([complaints, pendingBuses, activeBuses, owners, passengers]) => {
      if (cancelled) return;
      setStats({
        pendingComplaints: complaints.filter((c) => c.status === 'Pending').length,
        waitingForApproval: owners.length + pendingBuses.length,
        activeBuses: activeBuses.length,
        passengers: passengers.length,
      });
      setLatest(complaints.slice(0, 5));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!stats) return <LoadingIndicator />;

  const cards = [
    { label: 'Pending complaints', value: stats.pendingComplaints, tone: 'danger' },
    { label: 'Waiting for approval', value: stats.waitingForApproval, tone: 'accent' },
    { label: 'Active buses', value: stats.activeBuses },
    { label: 'Passengers', value: stats.passengers },
  ];

  return (
    <div className="admin-page">
      <h1 className="admin-title">Dashboard</h1>

      <div className="admin-stats">
        {cards.map((c) => (
          <Card key={c.label} className={c.tone ? `admin-stat admin-stat--${c.tone}` : 'admin-stat'}>
            <p className="admin-stat-label">{c.label}</p>
            <p className="admin-stat-value">{c.value}</p>
          </Card>
        ))}
      </div>

      <Card>
        <div className="admin-head">
          <h2 className="admin-heading">Latest complaints</h2>
          <Link to="/admin/complaints">See all</Link>
        </div>
        {latest.length === 0 && <p className="admin-muted">No complaints yet.</p>}
        {latest.length > 0 && (
          <div className="admin-table-wrap">
            <table className="admin-table admin-table--stack">
              <thead>
                <tr>
                  <th scope="col">Type</th>
                  <th scope="col">Bus</th>
                  <th scope="col">Route</th>
                  <th scope="col">Date</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {latest.map((c) => (
                  <tr key={c.id}>
                    <td>{c.type}</td>
                    <td>{c.bus.name}</td>
                    <td>{c.bus.route || 'No route yet'}</td>
                    <td>{shortDate(c.when)}</td>
                    <td><span className={`admin-status admin-status--${c.status.toLowerCase()}`}>{c.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}