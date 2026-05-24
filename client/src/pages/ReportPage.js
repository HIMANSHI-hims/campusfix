import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import './ReportPage.css';

const CATEGORIES = ['Electrical', 'Plumbing', 'Cleanliness', 'Furniture', 'IT & Network', 'Safety', 'Pest Control', 'Other'];
const URGENCIES = [
  { value: 'Low', icon: '🟢', desc: 'Can wait a few days' },
  { value: 'Medium', icon: '🟡', desc: 'Needs attention soon' },
  { value: 'High', icon: '🟠', desc: 'Urgent — affects many' },
  { value: 'Critical', icon: '🔴', desc: 'Immediate action needed' },
];

const categoryIcons = {
  'Electrical': '💡', 'Plumbing': '🚰', 'Cleanliness': '🧹', 'Furniture': '🪑',
  'IT & Network': '💻', 'Safety': '⚠️', 'Pest Control': '🐛', 'Other': '📌'
};

export default function ReportPage() {
  const { addToast } = useToast();
  const [form, setForm] = useState({ title: '', description: '', location: '', category: '', urgency: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.category || !form.urgency) {
      addToast('error', 'Missing Fields', 'Please select a category and urgency level.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/issues', form);
      setSubmitted(data);
      addToast('success', 'Issue Reported!', `Tracking ID: ${data.trackingId}`);
      setForm({ title: '', description: '', location: '', category: '', urgency: '' });
    } catch (err) {
      addToast('error', 'Error', err.response?.data?.message || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-page fade-in">
      <div className="rp-header">
        <h1>Report an Issue</h1>
        <p>Help us keep the campus in top condition. Fill in the details below.</p>
      </div>

      {submitted && (
        <div className="rp-success-banner">
          <div className="rsb-icon">🎉</div>
          <div className="rsb-content">
            <div className="rsb-title">Issue Reported Successfully!</div>
            <div className="rsb-sub">Your tracking ID is <span>{submitted.trackingId}</span> — save it to track your issue anytime.</div>
          </div>
          <button className="rsb-close" onClick={() => setSubmitted(null)}>×</button>
        </div>
      )}

      <div className="rp-body">
        <form onSubmit={handleSubmit} className="rp-form card">
          <div className="form-group">
            <label>Issue Title</label>
            <input name="title" value={form.title} onChange={onChange} placeholder="e.g. Light not working in Room 302" required />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input name="location" value={form.location} onChange={onChange} placeholder="e.g. Block A, 3rd Floor, Room 302" required />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={onChange}
              rows={4} placeholder="Describe the issue in detail..." required />
          </div>

          <div className="form-group">
            <label>Category</label>
            <div className="category-grid">
              {CATEGORIES.map(cat => (
                <button
                  type="button" key={cat}
                  className={`cat-btn ${form.category === cat ? 'active' : ''}`}
                  onClick={() => setForm(f => ({ ...f, category: cat }))}
                >
                  <span>{categoryIcons[cat]}</span>
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Urgency Level</label>
            <div className="urgency-grid">
              {URGENCIES.map(u => (
                <button
                  type="button" key={u.value}
                  className={`urgency-btn urgency-${u.value.toLowerCase()} ${form.urgency === u.value ? 'active' : ''}`}
                  onClick={() => setForm(f => ({ ...f, urgency: u.value }))}
                >
                  <span className="ub-icon">{u.icon}</span>
                  <div>
                    <div className="ub-label">{u.value}</div>
                    <div className="ub-desc">{u.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary rp-submit" disabled={loading}>
            {loading ? <span className="btn-spinner" /> : '📋'}
            {loading ? 'Submitting...' : 'Submit Report'}
          </button>
        </form>

        <div className="rp-sidebar">
          <div className="card rps-tips">
            <h3>💡 Tips for a good report</h3>
            <ul>
              <li>Be specific about the location</li>
              <li>Include the room/block number</li>
              <li>Describe when you noticed it</li>
              <li>Choose the right urgency level</li>
              <li>Add any relevant details</li>
            </ul>
          </div>
          <div className="card rps-info">
            <h3>📌 What happens next?</h3>
            <div className="rps-steps">
              <div className="rps-step"><span>1</span> You get a unique Tracking ID</div>
              <div className="rps-step"><span>2</span> Admin reviews your report</div>
              <div className="rps-step"><span>3</span> Status updates in real time</div>
              <div className="rps-step"><span>4</span> Issue marked resolved ✅</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
