import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';
import './AdminDashboard.css';

const CATEGORIES = ['All', 'Electrical', 'Plumbing', 'Cleanliness', 'Furniture', 'IT & Network', 'Safety', 'Pest Control', 'Other'];
const URGENCIES = ['All', 'Low', 'Medium', 'High', 'Critical'];
const STATUSES = ['All', 'Pending', 'In Progress', 'Resolved', 'Rejected'];

const statusBadge = (s) => {
  const map = { Pending: 'pending', 'In Progress': 'in-progress', Resolved: 'resolved', Rejected: 'rejected' };
  return `badge badge-${map[s] || 'pending'}`;
};
const urgencyBadge = (u) => {
  const map = { Low: 'low', Medium: 'medium', High: 'high', Critical: 'critical' };
  return `badge badge-${map[u] || 'low'}`;
};

export default function AdminDashboard() {
  const { addToast } = useToast();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: 'All', urgency: 'All', status: 'All' });
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [updateForm, setUpdateForm] = useState({ status: '', adminNote: '' });

  const fetchIssues = () => {
    setLoading(true);
    api.get('/issues').then(r => setIssues(r.data)).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(fetchIssues, []);

  const filtered = issues.filter(i => {
    if (filters.category !== 'All' && i.category !== filters.category) return false;
    if (filters.urgency !== 'All' && i.urgency !== filters.urgency) return false;
    if (filters.status !== 'All' && i.status !== filters.status) return false;
    if (search && !i.title.toLowerCase().includes(search.toLowerCase()) &&
        !i.trackingId.toLowerCase().includes(search.toLowerCase()) &&
        !i.location.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stats = [
    { label: 'Total Issues', value: issues.length, icon: '📋', color: '#00d4ff' },
    { label: 'Pending', value: issues.filter(i => i.status === 'Pending').length, icon: '⏳', color: '#a78bfa' },
    { label: 'In Progress', value: issues.filter(i => i.status === 'In Progress').length, icon: '🔧', color: '#f5c542' },
    { label: 'Resolved', value: issues.filter(i => i.status === 'Resolved').length, icon: '✅', color: '#00ff9d' },
    { label: 'Critical', value: issues.filter(i => i.urgency === 'Critical').length, icon: '🔴', color: '#ff4757' },
  ];

  const openUpdate = (issue) => {
    setSelected(issue);
    setUpdateForm({ status: issue.status, adminNote: issue.adminNote || '' });
  };

  const handleUpdate = async () => {
    if (!updateForm.status) return;
    setUpdating(true);
    try {
      await api.put(`/issues/${selected._id}`, updateForm);
      addToast('success', 'Issue Updated', `Status changed to ${updateForm.status}`);
      setSelected(null);
      fetchIssues();
    } catch {
      addToast('error', 'Error', 'Failed to update issue');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="admin-page fade-in">
      <div className="admin-header">
        <div>
          <h1>Admin Control Center</h1>
          <p>Manage all reported campus issues</p>
        </div>
        <button className="btn btn-outline" onClick={fetchIssues}>↻ Refresh</button>
      </div>

      {/* Stats */}
      <div className="admin-stats">
        {stats.map((s, i) => (
          <div className="stat-card" key={i} style={{ '--c': s.color }}>
            <div className="sc-icon" style={{ background: `${s.color}18`, color: s.color }}>{s.icon}</div>
            <div className="sc-value" style={{ color: s.color }}>{s.value}</div>
            <div className="sc-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="admin-filters card">
        <input className="af-search" placeholder="🔍  Search by title, ID, or location..."
          value={search} onChange={e => setSearch(e.target.value)} />
        <div className="af-selects">
          <select value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={filters.urgency} onChange={e => setFilters(f => ({ ...f, urgency: e.target.value }))}>
            {URGENCIES.map(u => <option key={u}>{u}</option>)}
          </select>
          <select value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="af-count">{filtered.length} of {issues.length} issues</div>
      </div>

      {/* Table */}
      {loading ? <div className="loading-spinner" /> : (
        <div className="admin-table-wrap card">
          {filtered.length === 0 ? (
            <div className="empty-state" style={{ padding: '40px' }}>
              <div className="es-icon">🔎</div>
              <h3>No issues match your filters</h3>
              <p>Try adjusting the filters above</p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Tracking ID</th>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Category</th>
                  <th>Urgency</th>
                  <th>Status</th>
                  <th>Reporter</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(issue => (
                  <tr key={issue._id} className={`at-row urgency-row-${issue.urgency.toLowerCase()}`}>
                    <td><span className="at-id">{issue.trackingId}</span></td>
                    <td><span className="at-title">{issue.title}</span></td>
                    <td><span className="at-loc">📍 {issue.location}</span></td>
                    <td>{issue.category}</td>
                    <td><span className={urgencyBadge(issue.urgency)}>{issue.urgency}</span></td>
                    <td><span className={statusBadge(issue.status)}>{issue.status}</span></td>
                    <td>
                      <div className="at-reporter">
                        <span>{issue.reporterName}</span>
                        <span className="at-role">{issue.reporterRole}</span>
                      </div>
                    </td>
                    <td>{new Date(issue.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td>
                    <td>
                      <button className="btn btn-outline at-update-btn" onClick={() => openUpdate(issue)}>
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Update Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-id">{selected.trackingId}</div>
                <h3>{selected.title}</h3>
              </div>
              <button className="modal-close" onClick={() => setSelected(null)}>×</button>
            </div>
            <div className="modal-body">
              <div className="modal-info">
                <span className={urgencyBadge(selected.urgency)}>{selected.urgency}</span>
                <span>📍 {selected.location}</span>
                <span>🏷️ {selected.category}</span>
              </div>
              <p className="modal-desc">{selected.description}</p>
              <div className="form-group">
                <label>Update Status</label>
                <div className="status-picker">
                  {['Pending', 'In Progress', 'Resolved', 'Rejected'].map(s => (
                    <button type="button" key={s}
                      className={`sp-btn ${updateForm.status === s ? 'active' : ''} sp-${s.toLowerCase().replace(' ', '-')}`}
                      onClick={() => setUpdateForm(f => ({ ...f, status: s }))}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>Admin Note (optional)</label>
                <textarea value={updateForm.adminNote}
                  onChange={e => setUpdateForm(f => ({ ...f, adminNote: e.target.value }))}
                  rows={3} placeholder="Add a note for the reporter..." />
              </div>
              <div className="modal-actions">
                <button className="btn btn-outline" onClick={() => setSelected(null)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleUpdate} disabled={updating}>
                  {updating ? <span className="btn-spinner" /> : null}
                  {updating ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
