import React, { useState } from 'react';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';
import './TrackPage.css';

const statusBadge = (status) => {
  const map = { Pending: 'pending', 'In Progress': 'in-progress', Resolved: 'resolved', Rejected: 'rejected' };
  return `badge badge-${map[status] || 'pending'}`;
};
const urgencyBadge = (u) => {
  const map = { Low: 'low', Medium: 'medium', High: 'high', Critical: 'critical' };
  return `badge badge-${map[u] || 'low'}`;
};

const statusSteps = ['Pending', 'In Progress', 'Resolved'];

export default function TrackPage() {
  const [trackingId, setTrackingId] = useState('');
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const { addToast } = useToast();

  const handleTrack = async e => {
    e.preventDefault();
    if (!trackingId.trim()) return;
    setLoading(true);
    setNotFound(false);
    setIssue(null);
    try {
      const { data } = await api.get(`/issues/track/${trackingId.trim().toUpperCase()}`);
      setIssue(data);
    } catch (err) {
      if (err.response?.status === 404) setNotFound(true);
      else addToast('error', 'Error', 'Could not fetch issue. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const currentStep = statusSteps.indexOf(issue?.status);

  return (
    <div className="track-page fade-in">
      <div className="tp-header">
        <h1>Track an Issue</h1>
        <p>Enter any tracking ID to check the status of a reported campus issue</p>
      </div>

      <form onSubmit={handleTrack} className="tp-search card">
        <div className="tp-search-inner">
          <div className="tp-search-icon">🔍</div>
          <input
            value={trackingId}
            onChange={e => setTrackingId(e.target.value.toUpperCase())}
            placeholder="Enter Tracking ID (e.g. CF-A3X7K2P9)"
            className="tp-input"
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? <span className="btn-spinner" /> : 'Track'}
          </button>
        </div>
      </form>

      {notFound && (
        <div className="tp-not-found card">
          <div className="tnf-icon">🔎</div>
          <h3>Issue Not Found</h3>
          <p>No issue found with tracking ID <strong>{trackingId}</strong>. Check the ID and try again.</p>
        </div>
      )}

      {issue && (
        <div className="tp-result fade-in-up">
          <div className="tpr-top card">
            <div className="tpr-top-left">
              <div className="tpr-id">{issue.trackingId}</div>
              <h2>{issue.title}</h2>
              <div className="tpr-badges">
                <span className={statusBadge(issue.status)}>{issue.status}</span>
                <span className={urgencyBadge(issue.urgency)}>{issue.urgency}</span>
                <span className="badge" style={{ background: 'rgba(100,150,255,0.15)', color: '#7ba5ff' }}>{issue.category}</span>
              </div>
            </div>
          </div>

          {/* Progress tracker */}
          {issue.status !== 'Rejected' && (
            <div className="tpr-progress card">
              <h3>Resolution Progress</h3>
              <div className="progress-steps">
                {statusSteps.map((step, i) => (
                  <React.Fragment key={step}>
                    <div className={`prog-step ${i <= currentStep ? 'done' : ''} ${i === currentStep ? 'current' : ''}`}>
                      <div className="ps-dot">
                        {i < currentStep ? '✓' : i + 1}
                      </div>
                      <div className="ps-label">{step}</div>
                    </div>
                    {i < statusSteps.length - 1 && (
                      <div className={`prog-line ${i < currentStep ? 'done' : ''}`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {issue.status === 'Rejected' && (
            <div className="tpr-rejected card">
              <span>❌</span> This issue was rejected by admin.
              {issue.adminNote && <span> Reason: {issue.adminNote}</span>}
            </div>
          )}

          <div className="tpr-details card">
            <h3>Issue Details</h3>
            <div className="tpr-grid">
              <div className="tpr-field">
                <span className="tf-label">📍 Location</span>
                <span className="tf-val">{issue.location}</span>
              </div>
              <div className="tpr-field">
                <span className="tf-label">🏷️ Category</span>
                <span className="tf-val">{issue.category}</span>
              </div>
              <div className="tpr-field">
                <span className="tf-label">⚡ Urgency</span>
                <span className={urgencyBadge(issue.urgency)}>{issue.urgency}</span>
              </div>
              <div className="tpr-field">
                <span className="tf-label">📅 Reported On</span>
                <span className="tf-val">{new Date(issue.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="tpr-field" style={{ gridColumn: '1 / -1' }}>
                <span className="tf-label">📝 Description</span>
                <span className="tf-val">{issue.description}</span>
              </div>
              {issue.adminNote && (
                <div className="tpr-field" style={{ gridColumn: '1 / -1' }}>
                  <span className="tf-label">🛡️ Admin Note</span>
                  <span className="tf-val" style={{ color: 'var(--accent)' }}>{issue.adminNote}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {!issue && !notFound && (
        <div className="tp-placeholder">
          <div className="tp-ph-icon">🔐</div>
          <h3>Enter a Tracking ID to get started</h3>
          <p>You can track any issue on campus — not just the ones you've reported.</p>
        </div>
      )}
    </div>
  );
}
