import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import './FeedbackPage.css';

export default function FeedbackPage() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: user?.username || '', email: user?.email || '', message: '', rating: 0 });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [feedbacks, setFeedbacks] = useState([]);
  const [hover, setHover] = useState(0);

  useEffect(() => {
    if (user?.role === 'admin') {
      api.get('/feedback').then(r => setFeedbacks(r.data)).catch(() => {});
    }
  }, [user]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.rating) { addToast('error', 'Rating required', 'Please select a star rating'); return; }
    setLoading(true);
    try {
      await api.post('/feedback', form);
      setSubmitted(true);
      addToast('success', 'Feedback Submitted!', 'Thank you for your valuable feedback');
    } catch {
      addToast('error', 'Error', 'Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  if (user?.role === 'admin') {
    return (
      <div className="feedback-page fade-in">
        <div className="fp-header">
          <h1>Feedback Received</h1>
          <p>{feedbacks.length} responses from campus community</p>
        </div>
        {feedbacks.length === 0 ? (
          <div className="empty-state"><div className="es-icon">💬</div><h3>No feedback yet</h3></div>
        ) : (
          <div className="feedback-list">
            {feedbacks.map(fb => (
              <div key={fb._id} className="fb-card card">
                <div className="fbc-header">
                  <div className="fbc-avatar">{fb.name?.[0]?.toUpperCase() || '?'}</div>
                  <div>
                    <div className="fbc-name">{fb.name}</div>
                    <div className="fbc-email">{fb.email}</div>
                  </div>
                  <div className="fbc-stars">
                    {'⭐'.repeat(fb.rating)}
                  </div>
                </div>
                <p className="fbc-msg">{fb.message}</p>
                <div className="fbc-date">{new Date(fb.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="feedback-page fade-in">
      <div className="fp-header">
        <h1>Share Feedback</h1>
        <p>Your feedback helps us improve the campus experience</p>
      </div>

      {submitted ? (
        <div className="fb-success card">
          <div className="fbs-icon">🎉</div>
          <h2>Thank You!</h2>
          <p>Your feedback has been recorded and will help improve campus services.</p>
          <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm({ ...form, message: '', rating: 0 }); }}>
            Submit Another
          </button>
        </div>
      ) : (
        <div className="fb-form-wrap">
          <form onSubmit={handleSubmit} className="fb-form card">
            <div className="form-group">
              <label>Your Name</label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="your@email.com" />
            </div>
            <div className="form-group">
              <label>Overall Rating</label>
              <div className="star-picker">
                {[1,2,3,4,5].map(star => (
                  <button type="button" key={star}
                    className={`star-btn ${star <= (hover || form.rating) ? 'active' : ''}`}
                    onClick={() => setForm(f => ({ ...f, rating: star }))}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}>
                    ★
                  </button>
                ))}
                {form.rating > 0 && <span className="star-label">
                  {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][form.rating]}
                </span>}
              </div>
            </div>
            <div className="form-group">
              <label>Your Message</label>
              <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                rows={5} placeholder="Share your thoughts about the issue reporting system, campus maintenance, response time..." required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }} disabled={loading}>
              {loading ? <span className="btn-spinner" /> : '💬'}
              {loading ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
