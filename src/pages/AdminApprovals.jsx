import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import Button from '../components/common/Button/Button.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getPendingOwners, approveOwner, rejectOwner } from '../services/auth.js';
import { getPendingBuses, approveBus, rejectBus } from '../services/bus.js';
import './AdminPages.css';

const fetchPending = async () => Promise.all([getPendingOwners(), getPendingBuses()]);

export default function AdminApprovals() {
  const [owners, setOwners] = useState(null);
  const [buses, setBuses] = useState(null);
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchPending().then(([o, b]) => {
      if (cancelled) return;
      setOwners(o);
      setBuses(b);
    });
    return () => { cancelled = true; };
  }, []);

  const handleOwner = async (id, action) => {
    setBusyId(id);
    await action(id);
    const [o, b] = await fetchPending();
    setOwners(o);
    setBuses(b);
    setBusyId(null);
  };

  const handleBus = async (id, action) => {
    setBusyId(id);
    await action(id);
    const [, b] = await fetchPending();
    setBuses(b);
    setBusyId(null);
  };

  if (!owners || !buses) return <LoadingIndicator />;

  return (
    <div className="admin-page">
      <h1 className="admin-title">Approvals</h1>

      <Card>
        <h2 className="admin-heading">Waiting bus owners</h2>
        {owners.length === 0 && <p className="admin-muted">No owners waiting for approval.</p>}
        {owners.length > 0 && (
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Company</th>
                <th scope="col">Registered</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {owners.map((o) => (
                <tr key={o.id}>
                  <td>{o.fullName}</td>
                  <td>{o.companyName}</td>
                  <td>—</td>
                  <td>
                    <Button size="sm" onClick={() => handleOwner(o.id, approveOwner)} disabled={busyId === o.id}>Approve</Button>
                    <Button size="sm" variant="danger" onClick={() => handleOwner(o.id, rejectOwner)} disabled={busyId === o.id}>Reject</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      <Card>
        <h2 className="admin-heading">Waiting buses</h2>
        {buses.length === 0 && <p className="admin-muted">No buses waiting for approval.</p>}
        {buses.length > 0 && (
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Registration</th>
                <th scope="col">Company</th>
                <th scope="col">Route</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {buses.map((b) => (
                <tr key={b.id}>
                  <td>{b.registration}</td>
                  <td>{b.name}</td>
                  <td>{b.route || 'no route yet'}</td>
                  <td>
                    <Button size="sm" onClick={() => handleBus(b.id, approveBus)} disabled={busyId === b.id}>Approve</Button>
                    <Button size="sm" variant="danger" onClick={() => handleBus(b.id, rejectBus)} disabled={busyId === b.id}>Reject</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}