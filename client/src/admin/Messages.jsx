import { useEffect, useState } from 'react';
import api from '../api';

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(true);

  const load = () =>
    api
      .get('/contact')
      .then((res) => setMessages(res.data.data))
      .catch(() => setMsg({ type: 'err', text: 'Failed to load messages' }))
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const toggleRead = async (m) => {
    try {
      await api.put(`/contact/${m._id}/read`, { read: !m.read });
      load();
    } catch {
      setMsg({ type: 'err', text: 'Update failed' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await api.delete(`/contact/${id}`);
      load();
    } catch {
      setMsg({ type: 'err', text: 'Delete failed' });
    }
  };

  if (loading) return <div className="loader-wrap"><div className="spinner" /></div>;

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Inbox ({messages.length})</h1>
        <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
          {messages.filter((m) => !m.read).length} unread
        </span>
      </div>

      {msg.text && <div className={`form-msg ${msg.type === 'ok' ? 'ok' : 'err'}`}>{msg.text}</div>}

      {messages.length === 0 ? (
        <div className="empty-state">No messages yet. They'll appear here when visitors use the contact form.</div>
      ) : (
        messages.map((m) => (
          <div key={m._id} className="card" style={{ marginBottom: 16, borderColor: m.read ? 'var(--card-border)' : 'rgba(56,189,248,0.4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <div>
                <strong>{m.name}</strong>{' '}
                <a href={`mailto:${m.email}`} style={{ color: 'var(--accent)', fontSize: '0.88rem' }}>{m.email}</a>
                {!m.read && <span className="badge badge-blue" style={{ marginLeft: 10 }}>NEW</span>}
              </div>
              <div className="mono" style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>
                {new Date(m.createdAt).toLocaleString()}
              </div>
            </div>
            {m.subject && <div style={{ fontWeight: 700, marginTop: 8 }}>Re: {m.subject}</div>}
            <p style={{ color: 'var(--muted)', marginTop: 8, whiteSpace: 'pre-wrap' }}>{m.message}</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
              <button className="btn btn-outline btn-sm" onClick={() => toggleRead(m)}>
                {m.read ? 'Mark Unread' : 'Mark Read'}
              </button>
              <a className="btn btn-outline btn-sm" href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject || 'Your message')}`}>
                Reply ↩
              </a>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(m._id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
