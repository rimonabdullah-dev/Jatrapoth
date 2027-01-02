import { useState } from 'react';
import { Link } from 'react-router-dom';
import Brand from '../components/common/Brand/Brand.jsx';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Button from '../components/common/Button/Button.jsx';
import { registerOwner } from '../services/auth.js';
import './Auth.css';
import './OwnerRegister.css';

const empty = { fullName: '', companyName: '', phone: '', email: '', password: '' };

function validate({ fullName, companyName, phone, email, password }) {
  if (!fullName || !companyName || !phone || !email || !password) return 'All fields are required.';
  if (!/^01\d{9}$/.test(phone)) return 'Enter an 11-digit phone number starting with 01.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return '';
}

export default function OwnerRegister() {
  const [values, setValues] = useState(empty);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const field = (name) => ({
    value: values[name],
    onChange: (e) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      setSent(false);
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const details = {
      ...values,
      fullName: values.fullName.trim(),
      companyName: values.companyName.trim(),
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
      await registerOwner(details);
      setValues(empty);
      setSent(true);
    } catch (err) {
      setError(err.message);
    }
    setIsSaving(false);
  };

  return (
    <div className="auth-page owner-register">
      <section className="auth-intro">
        <Link to="/passenger" className="auth-brand"><Brand /></Link>
        <p className="auth-headline">Run a fleet passengers can trust.</p>
        <p className="auth-tagline">An admin must approve your account before you can add buses.</p>
      </section>

      <main className="auth-main">
        <Card className="auth-card">
          <h1 className="auth-title">Register as bus owner</h1>
          {error && <p className="auth-error" role="alert">{error}</p>}
          {sent && <p className="auth-success" role="status">Sent for approval. You can log in after an admin approves your account.</p>}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <Input id="full-name" label="Full name" {...field('fullName')} />
            <Input id="company-name" label="Company name" {...field('companyName')} />
            <Input id="phone" label="Phone" type="tel" placeholder="01XXXXXXXXX" {...field('phone')} />
            <Input id="email" label="Email" type="email" {...field('email')} />
            <Input id="password" label="Password" type="password" {...field('password')} />
            <Button type="submit" disabled={isSaving}>Send for approval</Button>
          </form>

          <div className="auth-links">
            <p>Already registered? <Link to="/passenger/login">Log in</Link></p>
          </div>
        </Card>
      </main>
    </div>
  );
}
