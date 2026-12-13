'use client';

import { useMemo, useState } from 'react';

const STATUS_OPTIONS = ['received', 'reviewed', 'replied', 'archived'];

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }).format(new Date(iso));
  } catch {
    return String(iso || '');
  }
}

export default function AdminInquiriesBoard({ initialInquiries = [] }) {
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [filterType, setFilterType] = useState('all');
  const [search, setSearch] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [feedback, setFeedback] = useState('');

  const counts = useMemo(() => {
    const total = inquiries.length;
    const received = inquiries.filter((r) => r.status === 'received').length;
    const briefs = inquiries.filter((r) => r.inquiry_type === 'project_brief').length;
    const contacts = inquiries.filter((r) => r.inquiry_type === 'contact').length;
    return { total, received, briefs, contacts };
  }, [inquiries]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((row) => {
      if (filterType === 'contact' && row.inquiry_type !== 'contact') return false;
      if (filterType === 'project_brief' && row.inquiry_type !== 'project_brief') return false;
      if (filterType === 'received' && row.status !== 'received') return false;
      if (!q) return true;
      const haystack = [
        row.name,
        row.email,
        row.company,
        row.phone,
        row.service,
        row.services,
        row.scope,
        row.budget,
        row.message,
        String(row.id)
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [inquiries, filterType, search]);

  const refreshRecords = async () => {
    setRefreshing(true);
    setFeedback('');
    try {
      const res = await fetch('/api/inquiries?limit=200', { cache: 'no-store' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to load records');
      setInquiries(json.inquiries || []);
    } catch (err) {
      setFeedback(err.message);
    } finally {
      setRefreshing(false);
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    setBusyId(id);
    setFeedback('');
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Update failed');
      setInquiries((prev) => prev.map((item) => (item.id === id ? json.inquiry : item)));
    } catch (err) {
      setFeedback(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete inquiry #${id} from ${name}?`)) return;
    setBusyId(id);
    setFeedback('');
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Delete failed');
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setFeedback(err.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      {/* KPI Summary */}
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <span>Total Inquiries</span>
          <strong>{counts.total}</strong>
        </div>
        <div className="admin-stat-card">
          <span>New / Unread</span>
          <strong>{counts.received}</strong>
        </div>
        <div className="admin-stat-card">
          <span>Project Briefs</span>
          <strong>{counts.briefs}</strong>
        </div>
        <div className="admin-stat-card">
          <span>Contact Messages</span>
          <strong>{counts.contacts}</strong>
        </div>
      </div>

      {/* Controls */}
      <div className="admin-toolbar">
        <div className="filter-bar" style={{ marginBottom: 0 }}>
          {[
            ['all', 'All Records', counts.total],
            ['received', 'New', counts.received],
            ['project_brief', 'Project Briefs', counts.briefs],
            ['contact', 'Contact', counts.contacts]
          ].map(([key, label, count]) => (
            <button
              key={key}
              type="button"
              className={`filter-btn ${filterType === key ? 'active' : ''}`}
              onClick={() => setFilterType(key)}
            >
              {label} <span>{String(count).padStart(2, '0')}</span>
            </button>
          ))}
        </div>

        <div className="admin-search-row">
          <input
            type="search"
            className="admin-search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, company, service..."
            aria-label="Search inquiries"
          />
          <button type="button" className="pill pill-line" onClick={refreshRecords} disabled={refreshing}>
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div className="form-status show error" style={{ marginBottom: '20px' }} role="alert">
          {feedback}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="form-card" style={{ textAlign: 'center', padding: '56px 24px' }}>
          <h3 style={{ fontSize: '22px' }}>No matching inquiry records</h3>
          <p style={{ marginTop: '8px', color: 'var(--muted)' }}>
            New submissions from Contact and Discuss Project will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="admin-records-list">
          {filtered.map((row) => (
            <article key={row.id} className="admin-record-card">
              <div className="admin-record-head">
                <div className="admin-record-badges">
                  <span className="pcs-badge">
                    {row.inquiry_type === 'project_brief' ? 'Project Brief' : 'Contact'}
                  </span>
                  <span className="admin-ref-id">Ref #{row.id}</span>
                  <span className="admin-date">{formatDate(row.created_at)}</span>
                </div>

                <div className="admin-record-actions">
                  <label htmlFor={`status-${row.id}`} className="sr-only">Inquiry status</label>
                  <select
                    id={`status-${row.id}`}
                    className={`admin-status-select status-${row.status}`}
                    value={row.status}
                    disabled={busyId === row.id}
                    onChange={(e) => handleStatusChange(row.id, e.target.value)}
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt.charAt(0).toUpperCase() + opt.slice(1)}
                      </option>
                    ))}
                  </select>
                  <a href={`mailto:${row.email}?subject=Re: Your inquiry with beel (Ref #${row.id})`} className="admin-reply-link">
                    Reply ↗
                  </a>
                  <button
                    type="button"
                    className="admin-delete-btn"
                    disabled={busyId === row.id}
                    onClick={() => handleDelete(row.id, row.name)}
                    aria-label={`Delete inquiry ${row.id}`}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="admin-record-sender">
                <h3>{row.name}</h3>
                <div className="admin-sender-meta">
                  <a href={`mailto:${row.email}`}>{row.email}</a>
                  {row.phone && <span>· {row.phone}</span>}
                  {row.company && <span>· {row.company}</span>}
                </div>
              </div>

              <div className="admin-record-tags">
                {row.service && <span className="project-tag"><strong>Service:</strong> {row.service}</span>}
                {row.services && <span className="project-tag"><strong>Capabilities:</strong> {row.services}</span>}
                {row.scope && <span className="project-tag"><strong>Scope:</strong> {row.scope}</span>}
                {row.timeline && <span className="project-tag"><strong>Timeline:</strong> {row.timeline}</span>}
                {row.budget && <span className="project-tag"><strong>Budget:</strong> {row.budget}</span>}
              </div>

              <p className="admin-record-message">{row.message}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
