import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import Button from '../components/common/Button/Button.jsx';
import ConfirmationDialog from '../components/common/ConfirmationDialog/ConfirmationDialog.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getManagedUsers, setUserAccess, setUserRole } from '../services/auth.js';
import './AdminPages.css';

const ACTIONS = {
  Active: [
    { label: 'Suspend', to: 'Suspended', style: 'plain' },
    { label: 'Block', to: 'Blocked', style: 'reject' },
  ],
  Suspended: [{ label: 'Reactivate', to: 'Active', style: 'green' }],
  Blocked: [{ label: 'Unblock', to: 'Active', style: 'green' }],
};

export default function AdminUsers() {
  const [users, setUsers] = useState(null);
  const [query, setQuery] = useState('');
  const [roleChange, setRoleChange] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getManagedUsers().then((list) => {
      if (!cancelled) setUsers(list);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!users) return <LoadingIndicator />;

  const q = query.trim().toLowerCase();
  const shown = users.filter((u) => u.fullName.toLowerCase().includes(q) || u.phone.includes(q));

  const changeAccess = async (id, access) => {
    await setUserAccess(id, access);
    setUsers(await getManagedUsers());
  };

  const confirmRole = async () => {
    const { user, role } = roleChange;
    setRoleChange(null);
    await setUserRole(user.id, role);
    setUsers(await getManagedUsers());
  };

  return (
    <div className="admin-page">
      <div className="admin-top">
        <h1 className="admin-title">Users and roles</h1>
        <input
          type="search"
          className="input admin-search"
          placeholder="Search name or phone"
          aria-label="Search name or phone"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <Card className="admin-card-table">
        {shown.length === 0 ? (
          <p className="admin-muted">No users found.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table admin-table--stack">
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Role</th>
                  <th scope="col">Status</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((u) => (
                  <tr key={u.id}>
                    <td>{u.fullName}</td>
                    <td>
                      <select
                        aria-label={`Role of ${u.fullName}`}
                        value={u.role}
                        onChange={(e) => setRoleChange({ user: u, role: e.target.value })}
                      >
                        <option value="Passenger">Passenger</option>
                        <option value="Owner">Owner</option>
                      </select>
                    </td>
                    <td><span className={`admin-access admin-access--${u.access.toLowerCase()}`}>{u.access}</span></td>
                    <td>
                      <div className="admin-cell-actions">
                        {ACTIONS[u.access].map((a) => (
                          <Button key={a.label} className={`admin-btn admin-btn--${a.style}`} onClick={() => changeAccess(u.id, a.to)}>
                            {a.label}
                          </Button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <ConfirmationDialog
        isOpen={Boolean(roleChange)}
        title="Change role?"
        message={`${roleChange?.user.fullName} will become ${roleChange?.role === 'Owner' ? 'a bus owner' : 'a passenger'}.`}
        confirmLabel="Change role"
        onConfirm={confirmRole}
        onCancel={() => setRoleChange(null)}
      />
    </div>
  );
}
