import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Button from '../components/common/Button/Button.jsx';
import Navbar from '../components/common/Navbar/Navbar.jsx';
import { useAuth } from '../hooks/useAuth.js';
import './PassengerRegister.css';

export default function PassengerRegister() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleRegister = () => {
    const phoneRegex = /^01\d{9}$/;
    if (!fullName || !phoneRegex.test(phone) || !email || !password || !confirmPassword) {
      setError('All fields are required.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    // Mock registration via auth service
    register({ role: 'Passenger', username: email, fullName, phone, email, password });
    setSuccess(true);
    setError('');

    setTimeout(() => {
      setSuccess(false);
      navigate('/passenger/login');
    }, 1500);
  };

  return (
    <div className="register-page">
      <Navbar brand="Jatrapoth" links={[]} onLogout={() => {}} mobileOpen={false} />
      <main className="register-main">
        <Card className="register-card">
          <h2 className="register-title">Register</h2>
          {error && <p className="register-error">{error}</p>}
          {success && <p className="register-success">Registration successful! Please log in.</p>}

          <form className="register-form">
            <Input
              id="full-name"
              label="Full Name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              required
            />

            <Input
              id="phone"
              label="Phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01XXXXXXXXX"
              pattern="^01\d{9}$"
              inputMode="numeric"
              required
            />

            <Input
              id="email"
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="enter@email.com"
              required
            />

            <Input
              id="password"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
            />

            <Input
              id="confirm-password"
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              required
            />

            <Button variant="primary" className="register-btn" onClick={handleRegister}>
              {success ? 'Register' : 'Sign Up'}
            </Button>

            <div className="register-footer">
              <Link to="/passenger/login">Already have an account? Log in</Link>
            </div>
          </form>
        </Card>
      </main>
    </div>
  );
}