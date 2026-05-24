import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './Dashboard.css';

const statusBadge = (status) => {
  const map = { Pending: 'pending', 'In Progress': 'in-progress', Resolved: 'resolved', Rejected: 'rejected' };
  return `badge badge-${map[status] || 'pending'}`;
};
const urgencyBadge = (u) => {
  const map = { Low: 'low', Medium: 'medium', High: 'high', Critical: 'critical' };
  return `badge badge-${map[u] || 'low'}`;
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/issues').then(r => setIssues(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Total Reported', value: issues.length, icon: '📋', color: '#00d4ff' },
    { label: 'Pending', value: issues.filter(i => i.status === 'Pending').length, icon: '⏳', color: '#a78bfa' },
    { label: 'In Progress', value: issues.filter(i => i.status === 'In Progress').length, icon: '🔧', color: '#f5c542' },
    { label: 'Resolved', value: issues.filter(i => i.status === 'Resolved').length, icon: '✅', color: '#00ff9d' },
  ];

  return (
    <div className="dash-page fade-in">
      <div className="dash-header">
        <div>
          <h1>My Dashboard</h1>
          <p>Track all issues you've reported</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/dashboard/report')}>
          + Report New Issue
        </button>
      </div>

      <div className="dash-stats">
        {stats.map((s, i) => (
          <div className="stat-card" key={i} style={{ '--c': s.color }}>
            <div className="sc-icon" style={{ background: `${s.color}18`, color: s.color }}>{s.icon}</div>
            <div className="sc-value" style={{ color: s.color }}>{s.value}</div>
            <div className="sc-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="dash-section">
        <div className="ds-header">
          <h2>My Reported Issues</h2>
          <span className="ds-count">{issues.length} total</span>
        </div>

        {loading ? <div className="loading-spinner" /> : issues.length === 0 ? (
          <div className="empty-state">
            <div className="es-icon">📭</div>
            <h3>No issues reported yet</h3>
            <p>Be the first to make your campus better</p>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard/report')}>Report an Issue</button>
          </div>
        ) : (
          <div className="issues-list">
            {issues.map(issue => (
              <div className="issue-card" key={issue._id}>
                <div className="ic-header">
                  <div className="ic-id">{issue.trackingId}</div>
                  <span className={statusBadge(issue.status)}>{issue.status}</span>
                </div>
                <div className="ic-title">{issue.title}</div>
                <div className="ic-meta">
                  <span>📍 {issue.location}</span>
                  <span>🏷️ {issue.category}</span>
                  <span className={urgencyBadge(issue.urgency)}>{issue.urgency}</span>
                </div>
                <div className="ic-desc">{issue.description}</div>
                {issue.adminNote && (
                  <div className="ic-admin-note">
                    <span>🛡️ Admin Note:</span> {issue.adminNote}
                  </div>
                )}
                <div className="ic-date">{new Date(issue.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
