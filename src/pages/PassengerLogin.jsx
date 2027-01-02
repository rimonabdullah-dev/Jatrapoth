import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Brand from '../components/common/Brand/Brand.jsx';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Button from '../components/common/Button/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { RouteDots, RouteMap } from '../components/common/RouteLine/RouteLine.jsx';
import './Auth.css';

const homeByRole = { Passenger: '/passenger', Owner: '/owner', Admin: '/admin' };

export default function PassengerLogin() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { state } = useLocation();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError('Enter your phone or email and your password.');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      const user = await login({ identifier, password });
      navigate(homeByRole[user.role]);
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-intro">
        <Link to="/passenger" className="auth-brand"><Brand /></Link>
        <RouteMap className="auth-desktop" />
        <RouteDots className="auth-phone-line" />
        <p className="auth-headline auth-desktop">A fairer ride starts with knowing the fare.</p>
        <p className="auth-tagline auth-phone">Log in to report a bus and follow your complaint.</p>
      </section>

      <main className="auth-main">
        <Card className="auth-card">
          <h1 className="auth-title">Welcome back</h1>
          {state?.registered && !error && <p className="auth-success">Account created. Please log in.</p>}
          {error && <p className="auth-error" role="alert">{error}</p>}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <Input id="identifier" label="Phone or email" value={identifier} onChange={(e) => setIdentifier(e.target.value)} />
            <Input id="password" label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Button type="submit" disabled={isLoading}>Log in</Button>
          </form>

          <div className="auth-links">
            <Link to="/passenger/register" className="auth-outline">Create passenger account</Link>
            <div className="auth-links-row">
              <Link to="/passenger">Continue as guest</Link>
              <Link to="/owner/register">Register as bus owner</Link>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
