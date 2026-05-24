import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './DashboardLayout.css';

export default function DashboardLayout({ isAdmin }) {
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    addToast('info', 'Logged out', 'See you soon!');
    navigate('/');
  };

  const base = isAdmin ? '/admin' : '/dashboard';

  const navLinks = isAdmin
    ? [
        { to: '/admin', label: 'Dashboard', icon: '⊞', end: true },
        { to: '/admin/feedback', label: 'Feedback', icon: '💬' },
        { to: '/admin/contact', label: 'Contact', icon: '📞' },
      ]
    : [
        { to: '/dashboard', label: 'Dashboard', icon: '⊞', end: true },
        { to: '/dashboard/report', label: 'Report', icon: '📋' },
        { to: '/dashboard/track', label: 'Track', icon: '🔍' },
        { to: '/dashboard/feedback', label: 'Feedback', icon: '💬' },
        { to: '/dashboard/contact', label: 'Contact', icon: '📞' },
      ];

  const roleColors = { student: '#00d4ff', staff: '#00ff9d', admin: '#f5c542' };
  const roleColor = roleColors[user?.role] || '#00d4ff';

  return (
    <div className="dl-wrapper">
      {/* Sidebar */}
      <aside className={`dl-sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="dl-logo">
          <span className="dl-logo-icon">⚡</span>
          <span className="dl-logo-text">Campus<b>Fix</b></span>
        </div>

        <div className="dl-role-tag" style={{ '--role-color': roleColor }}>
          <span className="dl-role-dot" />
          <span>{user?.role?.toUpperCase()}</span>
        </div>

        <nav className="dl-nav">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `dl-nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span className="dl-nav-icon">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="dl-sidebar-footer">
          <div className="dl-user-mini">
            <div className="dl-avatar" style={{ background: `${roleColor}22`, color: roleColor }}>
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div>
              <div className="dl-user-name">{user?.username}</div>
              <div className="dl-user-email">{user?.email}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && <div className="dl-overlay" onClick={() => setMobileOpen(false)} />}

      {/* Main */}
      <main className="dl-main">
        {/* Topbar */}
        <header className="dl-topbar">
          <button className="dl-hamburger" onClick={() => setMobileOpen(!mobileOpen)}>☰</button>
          <div className="dl-topbar-title">
            {isAdmin ? 'Admin Control Center' : `Welcome back, ${user?.username} 👋`}
          </div>
          <div className="dl-topbar-right">
            <div className="dl-profile-wrap">
              <button className="dl-profile-btn" onClick={() => setProfileOpen(!profileOpen)}>
                <div className="dl-avatar lg" style={{ background: `${roleColor}22`, color: roleColor }}>
                  {user?.username?.[0]?.toUpperCase()}
                </div>
                <span className="dl-profile-arrow">{profileOpen ? '▲' : '▼'}</span>
              </button>
              {profileOpen && (
                <div className="dl-profile-dropdown">
                  <div className="dl-profile-header">
                    <div className="dl-avatar xl" style={{ background: `${roleColor}22`, color: roleColor }}>
                      {user?.username?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <div className="dl-pd-name">{user?.username}</div>
                      <div className="dl-pd-email">{user?.email}</div>
                      <span className="badge" style={{ background: `${roleColor}22`, color: roleColor, marginTop: '6px' }}>
                        {user?.role}
                      </span>
                    </div>
                  </div>
                  <hr className="dl-divider" />
                  <button className="dl-logout-btn" onClick={handleLogout}>
                    <span>🚪</span> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dl-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
