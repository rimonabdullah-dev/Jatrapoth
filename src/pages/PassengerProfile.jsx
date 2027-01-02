import { useState, useEffect, startTransition } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Button from '../components/common/Button/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { getRoutes, getFavouriteRoutes } from '../services/route.js';
import './PassengerForms.css';

export default function PassengerProfile() {
  const navigate = useNavigate();
  const { user, logout, updateProfile } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [favourites, setFavourites] = useState(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const isPassenger = user?.role === 'Passenger';

  useEffect(() => {
    if (!isPassenger) navigate('/passenger/login', { replace: true });
  }, [isPassenger, navigate]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([getRoutes(), getFavouriteRoutes()]).then(([routes, ids]) => {
      if (!cancelled) setFavourites(routes.filter((r) => ids.includes(r.id)));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!isPassenger) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaved(false);
    const details = { fullName: fullName.trim(), phone: phone.trim() };
    if (!details.fullName || !details.phone) {
      setError('Full name and phone are required.');
      return;
    }
    if (!/^01\d{9}$/.test(details.phone)) {
      setError('Enter an 11-digit phone number starting with 01.');
      return;
    }
    setError('');
    setIsSaving(true);
    try {
      await updateProfile(details);
      setFullName(details.fullName);
      setPhone(details.phone);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    }
    setIsSaving(false);
  };

  const handleLogout = () => {
    startTransition(() => {
      navigate('/passenger');
      logout();
    });
  };

  return (
    <div className="pform-page profile-page">
      <h1 className="pform-title">My profile</h1>
      <Card>
        <form className="pform" onSubmit={handleSubmit} noValidate>
          <Input id="profile-name" label="Full name" value={fullName} onChange={(e) => { setFullName(e.target.value); setSaved(false); }} />
          <Input id="profile-phone" label="Phone" type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setSaved(false); }} />
          {error && <p className="pform-error" role="alert">{error}</p>}
          {saved && <p className="pform-success" role="status">Changes saved.</p>}
          <Button type="submit" variant="secondary" disabled={isSaving}>Save changes</Button>
        </form>
      </Card>

      <div className="profile-side">
        <Card>
          <h2 className="pform-subtitle">Favourite routes</h2>
          {favourites?.length === 0 && (
            <p className="pform-muted">No favourite routes yet. <Link to="/passenger/routes">Browse routes</Link></p>
          )}
          <ul className="pform-list">
            {favourites?.map((r) => (
              <li key={r.id}>
                <Link to="/passenger/routes"><span className="pform-badge">{r.name}</span> {r.from} to {r.to}</Link>
              </li>
            ))}
          </ul>
        </Card>

        <Link to="/passenger/rating" className="pform-link pform-link--primary">Rate a bus</Link>
        {/* Desktop has these in the top bar. */}
        <Link to="/passenger/news" className="pform-link pform-phone">Announcements</Link>
        <Button variant="ghost" className="pform-phone pform-logout" onClick={handleLogout}>Log out</Button>
      </div>
    </div>
  );
}
