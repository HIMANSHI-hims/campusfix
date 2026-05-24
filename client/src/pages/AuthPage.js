import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import './AuthPage.css';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', email: '', identifier: '', password: '', role: 'student' });
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate(user.role === 'admin' ? '/admin' : '/dashboard');
  }, [user, navigate]);

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'register') {
        const { data } = await api.post('/auth/register', form);
        login(data.user, data.token);
        addToast('success', 'Account Created!', `Welcome to CampusFix, ${data.user.username}!`);
        navigate(data.user.role === 'admin' ? '/admin' : '/dashboard');
      } else {
        const { data } = await api.post('/auth/login', { identifier: form.identifier, password: form.password });
        login(data.user, data.token);
        addToast('success', 'Welcome back!', `Logged in as ${data.user.username}`);
        navigate(data.user.role === 'admin' ? '/admin' : '/dashboard');
      }
    } catch (err) {
      addToast('error', 'Error', err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { value: 'student', label: 'Student', icon: '🎓', desc: 'Report & track campus issues' },
    { value: 'staff', label: 'Staff', icon: '👔', desc: 'Manage & report issues' },
    { value: 'admin', label: 'Admin', icon: '🛡️', desc: 'Full administrative access' },
  ];

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-grid" />
        <div className="auth-orb1" />
        <div className="auth-orb2" />
      </div>

      <div className="auth-left">
        <a href="/" className="auth-back">← Back to Home</a>
        <div className="auth-brand">
          <div className="auth-brand-icon">⚡</div>
          <div>
            <div className="auth-brand-name">Campus<b>Fix</b></div>
            <div className="auth-brand-sub">Civic Issue Tracker</div>
          </div>
        </div>
        <div className="auth-tagline">
          <h2>Report. Track. <span>Resolve.</span></h2>
          <p>The fastest way to fix campus issues — from broken lights to clogged drains.</p>
        </div>
        <div className="auth-features">
          {['Real-time issue tracking', 'Unique tracking IDs', 'Role-based dashboards', 'Instant admin alerts'].map((f, i) => (
            <div key={i} className="auth-feature"><span>✓</span> {f}</div>
          ))}
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-tabs">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Sign In</button>
            <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {mode === 'register' && (
              <div className="form-group fade-in-up">
                <label>Username</label>
                <input name="username" value={form.username} onChange={onChange} placeholder="john_doe" required />
              </div>
            )}

            {mode === 'register' && (
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" value={form.email} onChange={onChange} placeholder="you@college.edu" required />
              </div>
            )}

            {mode === 'login' && (
              <div className="form-group">
                <label>Username or Email</label>
                <input name="identifier" value={form.identifier} onChange={onChange} placeholder="john_doe  or  you@college.edu" required />
              </div>
            )}

            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" value={form.password} onChange={onChange} placeholder="••••••••" required />
            </div>

            {mode === 'register' && (
              <div className="form-group fade-in-up">
                <label>Login As</label>
                <div className="role-picker">
                  {roles.map(r => (
                    <button
                      type="button"
                      key={r.value}
                      className={`role-btn ${form.role === r.value ? 'active' : ''}`}
                      onClick={() => setForm(f => ({ ...f, role: r.value }))}
                    >
                      <span className="role-icon">{r.icon}</span>
                      <span className="role-label">{r.label}</span>
                      <span className="role-desc">{r.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
              {loading ? <span className="btn-spinner" /> : null}
              {loading ? 'Please wait...' : mode === 'login' ? '→ Sign In' : '→ Create Account'}
            </button>
          </form>

          <div className="auth-switch">
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
              {mode === 'login' ? 'Register' : 'Sign In'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
