import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Dashboard() {
  const [counts, setCounts] = useState({ projects: '—', skills: '—', experience: '—', messages: '—', unread: '—' });
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      api.get('/projects'),
      api.get('/skills'),
      api.get('/experiences'),
      api.get('/contact'),
    ])
      .then(([p, s, e, m]) => {
        const unread = m.data.data.filter((x) => !x.read).length;
        setCounts({
          projects: p.data.count,
          skills: s.data.count,
          experience: e.data.count,
          messages: m.data.count,
          unread,
        });
      })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load dashboard stats.'));
  }, []);

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Dashboard</h1>
        <Link to="/" className="btn btn-outline btn-sm">👁 View Site</Link>
      </div>

      {error && <div className="form-msg err">{error}</div>}

      <div className="stats-row" style={{ marginTop: 0 }}>
        <div className="stat-card">
          <div className="stat-value grad-text">{counts.projects}</div>
          <div className="stat-label">Projects</div>
        </div>
        <div className="stat-card">
          <div className="stat-value grad-text">{counts.skills}</div>
          <div className="stat-label">Skills</div>
        </div>
        <div className="stat-card">
          <div className="stat-value grad-text">{counts.experience}</div>
          <div className="stat-label">Timeline Entries</div>
        </div>
        <div className="stat-card">
          <div className="stat-value grad-text">{counts.messages}</div>
          <div className="stat-label">Messages ({counts.unread} unread)</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 32 }}>
        <h3 style={{ marginBottom: 10 }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/admin/projects" className="btn btn-primary btn-sm">+ Add Project</Link>
          <Link to="/admin/skills" className="btn btn-outline btn-sm">Manage Skills</Link>
          <Link to="/admin/experience" className="btn btn-outline btn-sm">Manage Experience</Link>
          <Link to="/admin/messages" className="btn btn-outline btn-sm">Inbox →</Link>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: 18 }}>
          💡 Tip: everything on this site is stored in MongoDB. Edit content here or via the API — no code changes needed.
        </p>
      </div>
    </div>
  );
}
