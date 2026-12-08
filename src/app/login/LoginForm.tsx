'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { FiArrowLeft, FiCheck, FiEye, FiEyeOff, FiLock, FiMail } from 'react-icons/fi';
import '../crux-landing.css';
import './login.css';
import { currentUser, forgotPassword, login, register } from '../../lib/cruxAuth';

type Mode = 'signin' | 'signup' | 'forgot';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Lockup() {
  return (
    <a className="lockup" href="/" aria-label="CRUX Invoice home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/logo-icon.png" alt="" width={36} height={36} className="lockup-icon" />
      <span className="lockup-crux">Crux</span>
      <span className="lockup-pill">Invoice</span>
    </a>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  useEffect(() => {
    if (currentUser()) router.replace('/dashboard');
  }, [router]);

  async function onSignIn(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!EMAIL_RE.test(email.trim())) return setError('Enter a valid email address.');
    if (!password) return setError('Enter your password.');
    setBusy(true);
    const r = await login(email.trim(), password, remember);
    setBusy(false);
    if (r.success && r.data?.user) {
      setPassword('');
      router.push('/dashboard');
    } else {
      setError(r.message || 'Email or password is incorrect.');
    }
  }

  async function onSignUp(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!name.trim()) return setError('Enter your name.');
    if (!EMAIL_RE.test(email.trim())) return setError('Enter a valid email address.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    if (password !== confirm) return setError('Passwords do not match.');
    setBusy(true);
    const r = await register(name.trim(), email.trim(), password, remember);
    setBusy(false);
    if (r.success && r.data?.user) {
      setPassword('');
      setConfirm('');
      router.push('/dashboard');
    } else {
      setError(r.message || 'Could not create your account. Try again.');
    }
  }

  async function onForgot(e: FormEvent) {
    e.preventDefault();
    setError('');
    setNotice('');
    if (!EMAIL_RE.test(email.trim())) return setError('Enter the email you signed up with.');
    setBusy(true);
    const r = await forgotPassword(email.trim());
    setBusy(false);
    if (r.success) setNotice(r.message || 'If that email has an account, a reset link is on its way.');
    else setError(r.message || 'Could not send the reset email. Please try again.');
  }

  return (
    <div className="crux-site crux-auth">
      {/* Brand panel */}
      <aside className="auth-brand">
        <Lockup />
        <div className="auth-brand-copy">
          <h1>
            Your invoices,
            <br />
            now on the web.
          </h1>
          <p>Sign in on the web — same experience as the CRUX Invoice mobile app.</p>
          <ul>
            {[
              'GST invoices with CGST & SGST worked out',
              'Customers, products and stock in one place',
              'Paid, pending and overdue at a glance',
            ].map((t) => (
              <li key={t}>
                <span aria-hidden="true">
                  <FiCheck />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="auth-brand-foot">The Invoice for everyone · Made in Pune, India</p>
      </aside>

      {/* Form */}
      <main className="auth-main">
        <div className="auth-top">
          <a className="auth-back" href="/">
            <FiArrowLeft aria-hidden="true" /> Back to website
          </a>
          <span className="auth-mobile-logo">
            <Lockup />
          </span>
        </div>

        <div className="auth-card">
          {mode === 'signin' ? (
            <form onSubmit={onSignIn} noValidate>
              <h2>Welcome back</h2>
              <p className="auth-sub">Sign in to continue managing your invoices.</p>

              <label className="auth-field">
                <span>Email</span>
                <div className="auth-input">
                  <FiMail aria-hidden="true" />
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@business.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </label>

              <label className="auth-field">
                <span className="auth-label-row">
                  Password
                  <button
                    type="button"
                    className="auth-link"
                    onClick={() => {
                      setMode('forgot');
                      setError('');
                    }}
                  >
                    Forgot password?
                  </button>
                </span>
                <div className="auth-input">
                  <FiLock aria-hidden="true" />
                  <input
                    type={show ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="auth-eye"
                    onClick={() => setShow((s) => !s)}
                    aria-label={show ? 'Hide password' : 'Show password'}
                  >
                    {show ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </label>

              <label className="auth-check">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                <span>Keep me signed in</span>
              </label>

              {error && (
                <p className="auth-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="auth-btn" disabled={busy}>
                {busy ? <span className="auth-spin" aria-hidden="true" /> : null}
                {busy ? 'Signing in…' : 'Sign in'}
              </button>

              <p className="auth-foot">
                New to CRUX?{' '}
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => {
                    setMode('signup');
                    setError('');
                  }}
                >
                  Create a web account
                </button>
              </p>
            </form>
          ) : mode === 'signup' ? (
            <form onSubmit={onSignUp} noValidate>
              <h2>Create your account</h2>
              <p className="auth-sub">Register on CRUX web. You can use the same login in the mobile app.</p>

              <label className="auth-field">
                <span>Name</span>
                <div className="auth-input">
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Your business or full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </label>

              <label className="auth-field">
                <span>Email</span>
                <div className="auth-input">
                  <FiMail aria-hidden="true" />
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@business.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </label>

              <label className="auth-field">
                <span>Password</span>
                <div className="auth-input">
                  <FiLock aria-hidden="true" />
                  <input
                    type={show ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </label>

              <label className="auth-field">
                <span>Confirm password</span>
                <div className="auth-input">
                  <FiLock aria-hidden="true" />
                  <input
                    type={show ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Repeat password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    required
                  />
                </div>
              </label>

              <label className="auth-check">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                <span>Keep me signed in</span>
              </label>

              {error && (
                <p className="auth-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="auth-btn" disabled={busy}>
                {busy ? <span className="auth-spin" aria-hidden="true" /> : null}
                {busy ? 'Creating account…' : 'Create account'}
              </button>

              <p className="auth-foot">
                Already have an account?{' '}
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => {
                    setMode('signin');
                    setError('');
                  }}
                >
                  Sign in
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={onForgot} noValidate>
              <h2>Reset your password</h2>
              <p className="auth-sub">Enter your account email and we&apos;ll send you a reset link.</p>

              <label className="auth-field">
                <span>Email</span>
                <div className="auth-input">
                  <FiMail aria-hidden="true" />
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@business.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </label>

              {error && (
                <p className="auth-error" role="alert">
                  {error}
                </p>
              )}
              {notice && (
                <p className="auth-notice" role="status">
                  {notice}
                </p>
              )}

              <button type="submit" className="auth-btn" disabled={busy}>
                {busy ? <span className="auth-spin" aria-hidden="true" /> : null}
                {busy ? 'Sending…' : 'Send reset link'}
              </button>

              <p className="auth-foot">
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => {
                    setMode('signin');
                    setError('');
                    setNotice('');
                  }}
                >
                  <FiArrowLeft aria-hidden="true" /> Back to sign in
                </button>
              </p>
            </form>
          )}
        </div>

        <p className="auth-legal">CRUX Invoice · by Prakrut Systems</p>
      </main>
    </div>
  );
}
