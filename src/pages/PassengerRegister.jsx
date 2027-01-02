import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Brand from '../components/common/Brand/Brand.jsx';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Button from '../components/common/Button/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';
import './Auth.css';

const empty = { fullName: '', phone: '', email: '', password: '', confirmPassword: '' };

function validate({ fullName, phone, email, password, confirmPassword }) {
  if (!fullName || !phone || !email || !password || !confirmPassword) return 'All fields are required.';
  if (!/^01\d{9}$/.test(phone)) return 'Enter an 11-digit phone number starting with 01.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  if (password !== confirmPassword) return 'Passwords do not match.';
  return '';
}

export default function PassengerRegister() {
  const [values, setValues] = useState(empty);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const field = (name) => ({
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const details = {
      ...values,
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
    };
    const problem = validate(details);
    if (problem) {
      setError(problem);
      return;
    }
    setError('');
    setIsSaving(true);
    try {
      await register(details);
      navigate('/passenger/login', { state: { registered: true } });
    } catch (err) {
      setError(err.message);
      setIsSaving(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-intro">
        <Link to="/passenger" className="auth-brand"><Brand /></Link>
        <p className="auth-headline auth-desktop">Your voice can make the next ride better.</p>
        <p className="auth-tagline auth-desktop">Report buses, follow complaints and save routes.</p>
        <p className="auth-tagline auth-phone">Join to report buses and save your routes.</p>
      </section>

      <main className="auth-main">
        <Card className="auth-card">
          <h1 className="auth-title">Create account</h1>
          {error && <p className="auth-error" role="alert">{error}</p>}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <Input id="full-name" label="Full name" {...field('fullName')} />
            <Input id="phone" label="Phone" type="tel" placeholder="01XXXXXXXXX" {...field('phone')} />
            <Input id="email" label="Email" type="email" {...field('email')} />
            <Input id="password" label="Password" type="password" {...field('password')} />
            <Input id="confirm-password" label="Confirm password" type="password" {...field('confirmPassword')} />
            <Button type="submit" disabled={isSaving}>Create account</Button>
          </form>

          <div className="auth-links">
            <span>Already registered? <Link to="/passenger/login">Log in</Link></span>
          </div>
        </Card>
      </main>
    </div>
  );
}
