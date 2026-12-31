import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Button from '../components/common/Button/Button.jsx';
import Navbar from '../components/common/Navbar/Navbar.jsx';
import Footer from '../components/common/Footer/Footer.jsx';
import './PassengerLogin.css';

const roles = ['Passenger', 'Owner', 'Admin'];

export default function PassengerLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Passenger');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError('');
    setIsLoading(true);
    try {
      // Mock login - redirect based on role after a brief delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      setIsLoading(false);
      // Navigate to appropriate dashboard based on role
      if (role === 'Owner') {
        navigate('/owner');
      } else if (role === 'Admin') {
        navigate('/admin');
      } else {
        navigate('/passenger');
      }
    } catch {
      setIsLoading(false);
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="login-page">
      <Navbar brand="Jatrapoth" links={[]} onLogout={() => {}} mobileOpen={false} />
      <main className="login-main">
        <Card className="login-card">
          <h2 className="login-title">Welcome to Jatrapoth</h2>
          <p className="login-subtitle">Log in to continue</p>

          {error && <p className="login-error">{error}</p>}

          <div className="login-form">
            <select
              className="login-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <Input
              id="username"
              label="Username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />

            <Input
              id="password"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />

            <Button
              variant="primary"
              className="login-btn"
              onClick={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Sign In'}
            </Button>

            <div className="login-footer">
              <Link to="/passenger/fare">Fare check</Link>
              <Link to="/passenger/routes">Routes</Link>
            </div>
          </div>
        </Card>
      </main>
      <Footer />
    </div>
  );
}