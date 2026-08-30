import React, { useState, useEffect, useRef } from 'react';
import { login, checkRateLimit, getFailedAttempts } from '../utils/authStore';
import './DirectorLoginPage.css';

export default function DirectorLoginPage({ onLoginSuccess }) {
  const [username,    setUsername]    = useState('');
  const [password,    setPassword]    = useState('');
  const [showPw,      setShowPw]      = useState(false);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');
  const [rlState,     setRlState]     = useState(null);   // rate-limit state
  const [countdown,   setCountdown]   = useState(0);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [showDemo,    setShowDemo]    = useState(false);
  const [copySuccess, setCopySuccess] = useState('');
  const timerRef = useRef(null);

  // Live countdown for lockout
  useEffect(() => {
    if (rlState?.locked && rlState.secondsRemaining > 0) {
      setCountdown(rlState.secondsRemaining);
      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setRlState(null);
            setError('');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [rlState]);

  // Refresh rate-limit state on username change
  useEffect(() => {
    if (username.trim()) {
      const state = checkRateLimit(username.trim());
      if (state.locked) setRlState(state);
      else setRlState(null);
      setFailedAttempts(getFailedAttempts(username.trim()));
    } else {
      setFailedAttempts(0);
    }
  }, [username]);

  const formatCountdown = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(label);
      setTimeout(() => setCopySuccess(''), 2000);
    }).catch(err => {
      console.error('Clipboard copy failed:', err);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) return;

    setLoading(true);
    setError('');

    try {
      const result = await login(username.trim(), password);
      setLoading(false);

      if (result.success) {
        onLoginSuccess(result.session);
      } else {
        setError(result.error);
        setFailedAttempts(getFailedAttempts(username.trim()));
        if (result.rateLimitState?.locked) {
          setRlState(result.rateLimitState);
        }
      }
    } catch (err) {
      setLoading(false);
      setError('An unexpected error occurred. Please try again.');
      console.error('Login error:', err);
    }
  };

  const isLocked = rlState?.locked;

  return (
    <div className="dl-page">
      {/* Background decorative blobs */}
      <div className="dl-page__blob dl-page__blob--1" aria-hidden="true" />
      <div className="dl-page__blob dl-page__blob--2" aria-hidden="true" />

      <div className="dl-card">
        {/* Header */}
        <div className="dl-card__header">
          <div className="dl-card__icon" aria-hidden="true">🔐</div>
          <h1 className="dl-card__title">Director Portal</h1>
          <p className="dl-card__subtitle">
            Divyayatra Social Foundation
          </p>
        </div>

        {/* Role badge */}
        <div className="dl-card__role-badge">
          <span className="dl-card__role-dot" aria-hidden="true" />
          Secure Admin Access
        </div>

        {/* Lockout banner */}
        {isLocked && (
          <div className={`dl-lockout${rlState.isBanned ? ' dl-lockout--ban' : ''}`} role="alert">
            <span className="dl-lockout__icon" aria-hidden="true">
              {rlState.isBanned ? '🚫' : '⏳'}
            </span>
            <div className="dl-lockout__body">
              <strong>
                {rlState.isBanned ? 'Account Banned' : 'Account Locked'}
              </strong>
              <p>
                {rlState.isBanned
                  ? 'Too many failed attempts. Try again in 24 hours.'
                  : `Try again in `}
                {!rlState.isBanned && (
                  <span className="dl-lockout__timer">{formatCountdown(countdown)}</span>
                )}
              </p>
            </div>
          </div>
        )}

        {/* Error message */}
        {error && !isLocked && (
          <div className="dl-error" role="alert">
            <span aria-hidden="true">⚠️</span> {error}
          </div>
        )}

        {/* Form */}
        <form className="dl-form" onSubmit={handleSubmit} noValidate>
          {/* Username */}
          <div className="dl-field">
            <label className="dl-field__label" htmlFor="dl-username">
              Username
            </label>
            <div className="dl-field__input-wrap">
              <span className="dl-field__icon" aria-hidden="true">👤</span>
              <input
                id="dl-username"
                type="text"
                className="dl-field__input"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(''); }}
                disabled={isLocked || loading}
                autoComplete="username"
                spellCheck={false}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="dl-field">
            <label className="dl-field__label" htmlFor="dl-password">
              Password
            </label>
            <div className="dl-field__input-wrap">
              <span className="dl-field__icon" aria-hidden="true">🔑</span>
              <input
                id="dl-password"
                type={showPw ? 'text' : 'password'}
                className="dl-field__input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                disabled={isLocked || loading}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="dl-field__toggle"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                tabIndex={-1}
              >
                {showPw ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            id="dl-submit-btn"
            type="submit"
            className="dl-submit"
            disabled={isLocked || loading || !username.trim() || !password}
          >
            {loading ? (
              <>
                <span className="dl-submit__spinner" aria-hidden="true" />
                Verifying…
              </>
            ) : (
              <>
                🔓 Sign In to Portal
              </>
            )}
          </button>
        </form>

        {/* Security notice */}
        <div className="dl-notice">
          <span aria-hidden="true">🛡️</span>
          <span>
            Authorised access only. All login attempts are logged.
          </span>
        </div>

        {/* Attempts indicator */}
        {!isLocked && (
          <div className="dl-attempts-bar" aria-label={`${failedAttempts} failed attempts`}>
            {Array.from({ length: 5 }).map((_, i) => {
              const active = i < failedAttempts;
              const critical = failedAttempts >= 4;
              const classStr = `dl-attempts-bar__pip${active ? (critical ? ' dl-attempts-bar__pip--critical' : ' dl-attempts-bar__pip--active') : ''}`;
              return <span key={i} className={classStr} aria-hidden="true" />;
            })}
          </div>
        )}

        {/* Demo Credentials Drawer 
        <div className="dl-demo-drawer">
          <button
            type="button"
            className="dl-demo-toggle"
            onClick={() => setShowDemo(v => !v)}
            aria-expanded={showDemo}
          >
            <span>Demo Credentials</span>
            <span className={`dl-demo-toggle__arrow ${showDemo ? 'dl-demo-toggle__arrow--open' : ''}`}>▼</span>
          </button>
          
          {showDemo && (
            <div className="dl-demo-content">
              <p className="dl-demo-text">Click to copy credentials:</p>
              <div className="dl-demo-grid">
                <button
                  type="button"
                  className="dl-demo-btn"
                  onClick={() => handleCopy('director', 'Username')}
                  title="Click to copy username"
                >
                  <span className="dl-demo-btn__label">User</span>
                  <span className="dl-demo-btn__val">director</span>
                  <span className="dl-demo-btn__copy-icon">📋</span>
                </button>
                <button
                  type="button"
                  className="dl-demo-btn"
                  onClick={() => handleCopy('Alpha@2022', 'Password')}
                  title="Click to copy password"
                >
                  <span className="dl-demo-btn__label">Pass</span>
                  <span className="dl-demo-btn__val">Alpha@2022</span>
                  <span className="dl-demo-btn__copy-icon">📋</span>
                </button>
              </div>
              {copySuccess && (
                <div className="dl-demo-toast" role="status">
                  ✓ {copySuccess} copied!
                </div>
              )}
            </div>
          )}
        </div>  */}
      </div>
    </div>
  );
}
