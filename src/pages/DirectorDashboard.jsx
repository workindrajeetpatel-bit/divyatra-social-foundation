import React, { useState, useEffect, useCallback } from 'react';
import {
  getAllGrievances,
  markAsRead,
  updateStatus,
  deleteGrievance,
} from '../utils/grievanceStore';
import {
  logout,
  changePassword,
  getAuditLog,
  getSession,
  validatePasswordStrength,
} from '../utils/authStore';
import '../styles/dashboard-panels.css';

const STATUS_OPTIONS = ['Pending', 'Under Review', 'Resolved', 'Rejected'];

const STATUS_COLORS = {
  Pending:       { bg: '#fff7ed', text: '#c05621', border: '#fed7aa' },
  'Under Review': { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
  Resolved:      { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  Rejected:      { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' },
};

function formatDate(iso) {
  return new Date(iso).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

/* ── Grievance Detail Modal ── */
function GrievanceModal({ grievance, onClose, onStatusChange, onDelete }) {
  useEffect(() => {
    markAsRead(grievance.grievanceId);
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [grievance.grievanceId, onClose]);

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Grievance details for ${grievance.fullName}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-card">
        {/* Header */}
        <div className="modal-card__header">
          <div>
            <h2 className="modal-card__title">{grievance.fullName}</h2>
            <p className="modal-card__subtitle">{grievance.grievanceId}</p>
          </div>
          <button
            id="modal-close-btn"
            className="modal-close"
            onClick={onClose}
            aria-label="Close grievance details"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Info Grid */}
        <div className="modal-info-grid">
          <div className="modal-info-item">
            <span className="modal-info-item__label">📞 Phone</span>
            <span className="modal-info-item__value">+91 {grievance.phone}</span>
          </div>
          <div className="modal-info-item">
            <span className="modal-info-item__label">🏛️ Vidhan Sabha</span>
            <span className="modal-info-item__value">{grievance.vidhanSabha}</span>
          </div>
          <div className="modal-info-item">
            <span className="modal-info-item__label">🏘️ Village / Ward</span>
            <span className="modal-info-item__value">{grievance.village}</span>
          </div>
          <div className="modal-info-item">
            <span className="modal-info-item__label">🕐 Submitted</span>
            <span className="modal-info-item__value">{formatDate(grievance.submittedAt)}</span>
          </div>
        </div>

        {/* Description */}
        <div className="modal-description">
          <p className="modal-description__label">📋 Issue Description</p>
          <p className="modal-description__text">{grievance.description}</p>
        </div>

        {/* Actions */}
        <div className="modal-actions">
          <div className="modal-status-group">
            <label htmlFor="modal-status-select" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4, display: 'block' }}>
              Update Status
            </label>
            <div className="select-wrapper" style={{ minWidth: 160 }}>
              <select
                id="modal-status-select"
                value={grievance.status}
                onChange={(e) => onStatusChange(grievance.grievanceId, e.target.value)}
                style={{ padding: '9px 36px 9px 12px', fontSize: '0.875rem' }}
              >
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <button
            id="delete-grievance-btn"
            className="modal-delete-btn"
            onClick={() => {
              if (window.confirm(`Delete grievance from ${grievance.fullName}? This cannot be undone.`)) {
                onDelete(grievance.grievanceId);
                onClose();
              }
            }}
            aria-label="Delete this grievance"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
            </svg>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Change Password Panel ── */
function ChangePasswordPanel() {
  const [currentPw,  setCurrentPw]  = useState('');
  const [newPw,      setNewPw]      = useState('');
  const [confirmPw,  setConfirmPw]  = useState('');
  const [showCur,    setShowCur]    = useState(false);
  const [showNew,    setShowNew]    = useState(false);
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState('');
  const [success,    setSuccess]    = useState(false);

  const getStrength = (pw) => {
    let score = 0;
    if (pw.length >= 8)            score++;
    if (/[A-Z]/.test(pw))          score++;
    if (/[a-z]/.test(pw))          score++;
    if (/[0-9]/.test(pw))          score++;
    if (/[^A-Za-z0-9]/.test(pw))   score++;
    return score;
  };
  const strength      = getStrength(newPw);
  const strengthLabel = ['', 'Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'][strength];
  const strengthColor = ['', '#dc2626',  '#d97706', '#eab308', '#16a34a', '#15803d'][strength];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (newPw !== confirmPw)  { setError('New passwords do not match.'); return; }
    if (newPw === currentPw)  { setError('New password must be different from the current password.'); return; }
    setLoading(true);
    const result = await changePassword(currentPw, newPw);
    setLoading(false);
    if (result.success) { setSuccess(true); setCurrentPw(''); setNewPw(''); setConfirmPw(''); }
    else setError(result.error);
  };

  if (success) return (
    <div className="db-panel">
      <div className="db-changepw-success">
        <span style={{ fontSize: '3rem' }}>✅</span>
        <h2>Password Changed Successfully!</h2>
        <p>Your password has been updated. Use the new password on your next login.</p>
        <button className="db-changepw-btn" onClick={() => setSuccess(false)}>Change Again</button>
      </div>
    </div>
  );

  return (
    <div className="db-panel">
      <div className="db-changepw-card">
        <h2 className="db-changepw-card__title">🔑 Change Password</h2>
        <p className="db-changepw-card__sub">
          Update your director portal password. Minimum 8 characters with uppercase, lowercase, number and special character.
        </p>
        {error && <div className="db-changepw-error" role="alert">⚠️ {error}</div>}
        <form className="db-changepw-form" onSubmit={handleSubmit}>
          <div className="db-field">
            <label htmlFor="cp-current">Current Password</label>
            <div className="db-field__wrap">
              <input id="cp-current" type={showCur ? 'text' : 'password'} value={currentPw}
                onChange={(e) => { setCurrentPw(e.target.value); setError(''); }}
                placeholder="Enter current password" required autoComplete="current-password" />
              <button type="button" className="db-field__eye" onClick={() => setShowCur(v => !v)} tabIndex={-1}>
                {showCur ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
          <div className="db-field">
            <label htmlFor="cp-new">New Password</label>
            <div className="db-field__wrap">
              <input id="cp-new" type={showNew ? 'text' : 'password'} value={newPw}
                onChange={(e) => { setNewPw(e.target.value); setError(''); }}
                placeholder="Enter new password" required autoComplete="new-password" />
              <button type="button" className="db-field__eye" onClick={() => setShowNew(v => !v)} tabIndex={-1}>
                {showNew ? '🙈' : '👁️'}
              </button>
            </div>
            {newPw && (
              <div className="db-strength">
                <div className="db-strength__bar">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="db-strength__seg" style={{ background: i < strength ? strengthColor : '#e5e7eb' }} />
                  ))}
                </div>
                <span style={{ color: strengthColor, fontSize: '0.75rem', fontWeight: 600 }}>{strengthLabel}</span>
              </div>
            )}
          </div>
          <div className="db-field">
            <label htmlFor="cp-confirm">Confirm New Password</label>
            <div className="db-field__wrap">
              <input id="cp-confirm" type="password" value={confirmPw}
                onChange={(e) => { setConfirmPw(e.target.value); setError(''); }}
                placeholder="Re-enter new password" required autoComplete="new-password" />
              {confirmPw && (
                <span className="db-field__match">{newPw === confirmPw ? '✅' : '❌'}</span>
              )}
            </div>
          </div>
          <ul className="db-pw-reqs">
            {[
              { label: 'At least 8 characters',       ok: newPw.length >= 8 },
              { label: 'One uppercase letter (A-Z)',   ok: /[A-Z]/.test(newPw) },
              { label: 'One lowercase letter (a-z)',   ok: /[a-z]/.test(newPw) },
              { label: 'One number (0-9)',             ok: /[0-9]/.test(newPw) },
              { label: 'One special character (@#!)', ok: /[^A-Za-z0-9]/.test(newPw) },
            ].map((r) => (
              <li key={r.label} style={{ color: r.ok ? '#16a34a' : '#9ca3af' }}>
                {r.ok ? '✅' : '○'} {r.label}
              </li>
            ))}
          </ul>
          <button id="cp-submit-btn" type="submit" className="db-changepw-btn"
            disabled={loading || !currentPw || !newPw || !confirmPw || strength < 3}>
            {loading ? 'Updating…' : '🔐 Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ── Audit Log Panel ── */
function AuditLogPanel() {
  const log = getAuditLog();
  const typeConfig = {
    LOGIN_SUCCESS:            { icon: '✅', label: 'Login Success',           color: '#16a34a' },
    LOGIN_FAILED:             { icon: '❌', label: 'Failed Login Attempt',    color: '#dc2626' },
    PASSWORD_CHANGED:         { icon: '🔑', label: 'Password Changed',        color: '#7c3aed' },
    PASSWORD_RESET_TO_DEFAULT:{ icon: '🔄', label: 'Password Reset to Default', color: '#d97706' },
  };
  return (
    <div className="db-panel">
      <div className="db-audit-card">
        <h2 className="db-audit-card__title">📜 Audit Log</h2>
        <p className="db-audit-card__sub">All authentication events stored on this device. Last 100 events shown.</p>
        {log.length === 0 ? (
          <div className="db-audit-empty">No audit events recorded yet. Events will appear here after login/password activity.</div>
        ) : (
          <div className="db-audit-list">
            {log.map((entry) => {
              const cfg = typeConfig[entry.type] || { icon: 'ℹ️', label: entry.type, color: '#6b7280' };
              return (
                <div key={entry.id} className="db-audit-item">
                  <span className="db-audit-item__icon">{cfg.icon}</span>
                  <div className="db-audit-item__body">
                    <span className="db-audit-item__label" style={{ color: cfg.color }}>{cfg.label}</span>
                    {(entry.username || entry.role) && (
                      <span className="db-audit-item__meta">
                        {entry.username && `User: ${entry.username}`}{entry.role && ` · ${entry.role}`}
                      </span>
                    )}
                    <span className="db-audit-item__time">
                      {new Date(entry.timestamp).toLocaleString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric',
                        hour: '2-digit', minute: '2-digit', second: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main Dashboard ── */
export default function DirectorDashboard({ onLogout }) {
  const [grievances,    setGrievances]    = useState([]);
  const [selected,      setSelected]      = useState(null);
  const [filterStatus,  setFilterStatus]  = useState('All');
  const [filterVidhan,  setFilterVidhan]  = useState('All');
  const [searchQuery,   setSearchQuery]   = useState('');
  const [sortBy,        setSortBy]        = useState('newest');
  const [activeTab,     setActiveTab]     = useState('grievances'); // 'grievances' | 'changepw' | 'audit'
  const session = getSession();

  // Load grievances from localStorage
  const loadGrievances = useCallback(() => {
    setGrievances(getAllGrievances());
  }, []);

  useEffect(() => { loadGrievances(); }, [loadGrievances]);

  const handleLogout = () => {
    logout();
    onLogout();
  };

  const handleStatusChange = (id, status) => {
    const updated = updateStatus(id, status);
    setGrievances(updated);
    if (selected?.grievanceId === id) {
      setSelected((prev) => ({ ...prev, status }));
    }
  };

  const handleDelete = (id) => {
    const updated = deleteGrievance(id);
    setGrievances(updated);
  };

  const handleOpen = (g) => {
    setSelected(g);
    const updated = markAsRead(g.grievanceId);
    setGrievances(updated);
  };

  // Derived filters
  const allVidhanSabhas = ['All', ...new Set(grievances.map((g) => g.vidhanSabha))];

  const filtered = grievances
    .filter((g) => filterStatus === 'All' || g.status === filterStatus)
    .filter((g) => filterVidhan === 'All' || g.vidhanSabha === filterVidhan)
    .filter((g) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        g.fullName.toLowerCase().includes(q) ||
        g.village.toLowerCase().includes(q) ||
        g.vidhanSabha.toLowerCase().includes(q) ||
        g.grievanceId.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.submittedAt) - new Date(a.submittedAt);
      if (sortBy === 'oldest') return new Date(a.submittedAt) - new Date(b.submittedAt);
      return 0;
    });

  const unreadCount = grievances.filter((g) => !g.isRead).length;

  // Stats
  const stats = {
    total:   grievances.length,
    pending: grievances.filter((g) => g.status === 'Pending').length,
    resolved: grievances.filter((g) => g.status === 'Resolved').length,
    unread: unreadCount,
  };

  return (
    <main className="director-dashboard" role="main" aria-label="Director Dashboard">
      {/* ── Top Bar ── */}
      <header className="dashboard-topbar">
        <div className="dashboard-topbar__left">
          <h1 className="dashboard-topbar__title">
            Director Dashboard
            {unreadCount > 0 && (
              <span className="dashboard-topbar__badge" aria-label={`${unreadCount} unread`}>
                {unreadCount} new
              </span>
            )}
          </h1>
          <p className="dashboard-topbar__subtitle">
            Welcome, <strong>{session?.displayName || 'Director'}</strong> ·
            Role: <strong>{session?.role || 'DIRECTOR'}</strong> ·
            Logged in at {session?.loginAt ? new Date(session.loginAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : '—'}
          </p>
        </div>
        <div className="dashboard-topbar__actions">
          <button
            id="director-logout-btn"
            className="dashboard-logout-btn"
            onClick={handleLogout}
            aria-label="Logout from director dashboard"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Logout
          </button>
        </div>
      </header>

      {/* ── Tab Navigation ── */}
      <nav className="dashboard-tabs" aria-label="Dashboard sections">
        {[
          { id: 'grievances', label: '📋 Grievances', count: stats.total },
          { id: 'changepw',   label: '🔑 Change Password' },
          { id: 'audit',      label: '📜 Audit Log' },
        ].map((tab) => (
          <button
            key={tab.id}
            id={`dashboard-tab-${tab.id}`}
            className={`dashboard-tab${activeTab === tab.id ? ' dashboard-tab--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className="dashboard-tab__count">{tab.count}</span>
            )}
          </button>
        ))}
      </nav>

      {/* ══════════════════ GRIEVANCES TAB ══════════════════ */}
      {activeTab === 'grievances' && (
        <>
      {/* ── Stats ── */}
      <section className="dashboard-stats" aria-label="Grievance statistics">
        {[
          { label: 'Total',    value: stats.total,   icon: '📋', color: 'var(--brand-orange)' },
          { label: 'Pending',  value: stats.pending,  icon: '⏳', color: '#d97706' },
          { label: 'Resolved', value: stats.resolved, icon: '✅', color: '#16a34a' },
          { label: 'Unread',   value: stats.unread,   icon: '🔔', color: '#7c3aed' },
        ].map((s) => (
          <div key={s.label} className="dashboard-stat-card">
            <span className="dashboard-stat-card__icon" aria-hidden="true">{s.icon}</span>
            <span className="dashboard-stat-card__number" style={{ color: s.color }}>
              {s.value}
            </span>
            <span className="dashboard-stat-card__label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ── Filters ── */}
      <section className="dashboard-filters" aria-label="Grievance filters">
        {/* Search */}
        <div className="dashboard-search-wrap">
          <svg className="dashboard-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            id="dashboard-search"
            type="text"
            className="dashboard-search"
            placeholder="Search by name, village, ID…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search grievances"
          />
          {searchQuery && (
            <button className="dashboard-search-clear" onClick={() => setSearchQuery('')} aria-label="Clear search">✕</button>
          )}
        </div>

        {/* Status Filter */}
        <div className="select-wrapper" style={{ minWidth: 140 }}>
          <select
            id="filter-status"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            aria-label="Filter by status"
            style={{ padding: '10px 36px 10px 12px', fontSize: '0.875rem' }}
          >
            <option value="All">All Status</option>
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Vidhan Sabha Filter */}
        <div className="select-wrapper" style={{ minWidth: 160 }}>
          <select
            id="filter-vidhan"
            value={filterVidhan}
            onChange={(e) => setFilterVidhan(e.target.value)}
            aria-label="Filter by Vidhan Sabha"
            style={{ padding: '10px 36px 10px 12px', fontSize: '0.875rem' }}
          >
            {allVidhanSabhas.map((v) => (
              <option key={v} value={v}>{v === 'All' ? 'All Vidhan Sabhas' : v}</option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="select-wrapper" style={{ minWidth: 140 }}>
          <select
            id="filter-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort grievances"
            style={{ padding: '10px 36px 10px 12px', fontSize: '0.875rem' }}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* Refresh */}
        <button
          id="dashboard-refresh-btn"
          className="dashboard-refresh-btn"
          onClick={loadGrievances}
          aria-label="Refresh grievances"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.5"/>
          </svg>
          Refresh
        </button>
      </section>

      {/* ── Grievance List ── */}
      <section className="dashboard-list" aria-label={`${filtered.length} grievances`}>
        {filtered.length === 0 ? (
          <div className="dashboard-empty" role="status">
            <span className="dashboard-empty__icon" aria-hidden="true">📭</span>
            <p className="dashboard-empty__title">
              {grievances.length === 0 ? 'No grievances yet' : 'No matches found'}
            </p>
            <p className="dashboard-empty__desc">
              {grievances.length === 0
                ? 'Submitted grievances will appear here.'
                : 'Try adjusting your search or filters.'}
            </p>
          </div>
        ) : (
          <div className="grievance-table-wrap" role="region" aria-label="Grievances table">
            <table className="grievance-table" aria-label="All grievances">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Name</th>
                  <th scope="col">Phone</th>
                  <th scope="col">Vidhan Sabha</th>
                  <th scope="col">Village</th>
                  <th scope="col">Submitted</th>
                  <th scope="col">Status</th>
                  <th scope="col"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((g) => {
                  const sc = STATUS_COLORS[g.status] || STATUS_COLORS.Pending;
                  return (
                    <tr
                      key={g.grievanceId}
                      className={`grievance-row${!g.isRead ? ' grievance-row--unread' : ''}`}
                      onClick={() => handleOpen(g)}
                      role="button"
                      tabIndex={0}
                      aria-label={`View grievance from ${g.fullName}`}
                      onKeyDown={(e) => e.key === 'Enter' && handleOpen(g)}
                    >
                      <td className="grievance-row__id">{g.grievanceId}</td>
                      <td className="grievance-row__name">
                        {!g.isRead && <span className="unread-dot" aria-hidden="true" />}
                        {g.fullName}
                      </td>
                      <td>+91 {g.phone}</td>
                      <td>{g.vidhanSabha}</td>
                      <td>{g.village}</td>
                      <td className="grievance-row__date">{formatDate(g.submittedAt)}</td>
                      <td>
                        <span
                          className="status-badge"
                          style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}
                        >
                          {g.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="view-btn"
                          onClick={(e) => { e.stopPropagation(); handleOpen(g); }}
                          aria-label={`View details for ${g.fullName}`}
                        >
                          View →
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Mobile Cards (shown only on small screens) */}
      <section className="dashboard-mobile-cards" aria-label="Grievances list">
        {filtered.length === 0 ? null : filtered.map((g) => {
          const sc = STATUS_COLORS[g.status] || STATUS_COLORS.Pending;
          return (
            <div
              key={g.grievanceId}
              className={`grievance-mobile-card${!g.isRead ? ' grievance-mobile-card--unread' : ''}`}
              onClick={() => handleOpen(g)}
              role="button"
              tabIndex={0}
              aria-label={`View grievance from ${g.fullName}`}
              onKeyDown={(e) => e.key === 'Enter' && handleOpen(g)}
            >
              <div className="grievance-mobile-card__top">
                <div>
                  <p className="grievance-mobile-card__name">
                    {!g.isRead && <span className="unread-dot" aria-hidden="true" />}
                    {g.fullName}
                  </p>
                  <p className="grievance-mobile-card__id">{g.grievanceId}</p>
                </div>
                <span
                  className="status-badge"
                  style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}
                >
                  {g.status}
                </span>
              </div>
              <p className="grievance-mobile-card__meta">
                📍 {g.vidhanSabha} · {g.village}
              </p>
              <p className="grievance-mobile-card__desc">{g.description.slice(0, 120)}{g.description.length > 120 ? '…' : ''}</p>
              <p className="grievance-mobile-card__date">{formatDate(g.submittedAt)}</p>
            </div>
          );
        })}
      </section>

      {/* Modal */}
      {selected && (
        <GrievanceModal
          grievance={selected}
          onClose={() => { setSelected(null); loadGrievances(); }}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}
        </>
      )}{/* end grievances tab */}

      {/* ══════════════════ CHANGE PASSWORD TAB ══════════════════ */}
      {activeTab === 'changepw' && (
        <ChangePasswordPanel />
      )}

      {/* ══════════════════ AUDIT LOG TAB ══════════════════ */}
      {activeTab === 'audit' && (
        <AuditLogPanel />
      )}

      <footer className="footer">
        © {new Date().getFullYear()} Divyayatra Social Foundation — Director Portal
      </footer>
    </main>
  );
}
