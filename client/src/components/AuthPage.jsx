import { useState } from 'react';
import './AuthPage.css';
import { load, save } from '../utils';

// NOTE: demo-only auth stored in localStorage. Replace with your backend API later.
export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const isUp = mode === 'signup';

  const submit = (e) => {
    e.preventDefault();
    setError('');
    const email = form.email.trim().toLowerCase();
    if (isUp && form.name.trim().length < 2) return setError('Enter your full name.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');

    const users = load('et_users', []);
    if (isUp) {
      if (users.some((u) => u.email === email)) return setError('This email already has an account. Sign in instead.');
      const user = { name: form.name.trim(), email, password: btoa(form.password) };
      save('et_users', [...users, user]);
      onAuth({ name: user.name, email });
    } else {
      const user = users.find((u) => u.email === email && u.password === btoa(form.password));
      if (!user) return setError('Email or password is incorrect.');
      onAuth({ name: user.name, email });
    }
  };

  return (
    <div className="auth">
      <section className="auth-hero">
        <div className="brand"><span className="brand-mark">₹</span> SpendWise</div>
        <div>
          <h1>Know where every rupee goes.</h1>
          <p>Track expenses, set a monthly budget and get warned before you overspend.</p>
          <div className="auth-points">
            <div><span>📊</span> Clear monthly reports</div>
            <div><span>🎯</span> Budgets and savings goals</div>
            <div><span>🔔</span> Alerts when you near your limit</div>
          </div>
        </div>
        <small style={{ opacity: 0.5 }}>© {new Date().getFullYear()} SpendWise</small>
      </section>

      <section className="auth-form-side">
        <form className="auth-box" onSubmit={submit} noValidate>
          <h2>{isUp ? 'Create your account' : 'Welcome back'}</h2>
          <p className="sub">{isUp ? 'Takes less than a minute.' : 'Sign in to see your spending.'}</p>

          <div className="auth-tabs">
            <button type="button" className={!isUp ? 'on' : ''} onClick={() => { setMode('signin'); setError(''); }}>Sign in</button>
            <button type="button" className={isUp ? 'on' : ''} onClick={() => { setMode('signup'); setError(''); }}>Sign up</button>
          </div>

          {isUp && (
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input id="name" className="input" value={form.name} onChange={set('name')} autoComplete="name" />
            </div>
          )}
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" className="input" value={form.email} onChange={set('email')} autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="pw">Password</label>
            <div className="pw-wrap">
              <input id="pw" type={show ? 'text' : 'password'} className="input" value={form.password} onChange={set('password')} autoComplete={isUp ? 'new-password' : 'current-password'} />
              <button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
            </div>
          </div>

          {error && <p className="error-text" role="alert">{error}</p>}
          <button className="btn btn-primary">{isUp ? 'Create account' : 'Sign in'}</button>

          <p className="auth-switch">
            {isUp ? 'Already have an account?' : 'New to SpendWise?'}{' '}
            <button type="button" onClick={() => { setMode(isUp ? 'signin' : 'signup'); setError(''); }}>
              {isUp ? 'Sign in' : 'Create an account'}
            </button>
          </p>
        </form>
      </section>
    </div>
  );
}