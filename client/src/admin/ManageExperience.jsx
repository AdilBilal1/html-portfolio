import { useEffect, useState } from 'react';
import api from '../api';

const EMPTY = {
  role: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
  bullets: '',
  type: 'Work',
  order: 0,
};

export default function ManageExperience() {
  const [items, setItems] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);

  const load = () =>
    api.get('/experiences').then((res) => setItems(res.data.data)).catch(() => setMsg({ type: 'err', text: 'Failed to load' }));

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(EMPTY); setEditingId(null); setModal(true); };
  const openEdit = (e) => {
    setForm({ ...e, bullets: (e.bullets || []).join('\n') });
    setEditingId(e._id);
    setModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setBusy(true);
    const payload = {
      ...form,
      bullets: form.bullets.split('\n').map((b) => b.trim()).filter(Boolean),
      order: Number(form.order) || 0,
    };
    try {
      if (editingId) await api.put(`/experiences/${editingId}`, payload);
      else await api.post('/experiences', payload);
      setModal(false);
      setMsg({ type: 'ok', text: editingId ? 'Entry updated ✔' : 'Entry added ✔' });
      load();
    } catch (err) {
      setMsg({ type: 'err', text: err.response?.data?.message || 'Save failed' });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await api.delete(`/experiences/${id}`);
      load();
    } catch {
      setMsg({ type: 'err', text: 'Delete failed' });
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Experience & Education ({items.length})</h1>
        <button className="btn btn-primary btn-sm" onClick={openCreate}>+ Add Entry</button>
      </div>

      {msg.text && <div className={`form-msg ${msg.type === 'ok' ? 'ok' : 'err'}`}>{msg.text}</div>}

      <table className="table">
        <thead>
          <tr><th>Role</th><th>Company / Institution</th><th>Dates</th><th>Type</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {items.map((e) => (
            <tr key={e._id}>
              <td style={{ fontWeight: 600 }}>{e.role}</td>
              <td>{e.company}</td>
              <td className="mono" style={{ fontSize: '0.8rem' }}>{e.startDate} — {e.current ? 'Present' : e.endDate}</td>
              <td><span className={`badge ${e.type === 'Education' ? 'badge-green' : 'badge-blue'}`}>{e.type}</span></td>
              <td>
                <button className="btn btn-outline btn-sm" style={{ marginRight: 8 }} onClick={() => openEdit(e)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(e._id)}>Delete</button>
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--muted)' }}>No entries yet — add one!</td></tr>
          )}
        </tbody>
      </table>

      {modal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setModal(false)}>
          <form className="modal" onSubmit={handleSubmit}>
            <h2 className="modal-title">{editingId ? 'Edit Entry' : 'New Entry'}</h2>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Role / Degree *</label>
                <input className="form-input" name="role" value={form.role} onChange={handleChange} required placeholder="ML Engineer" />
              </div>
              <div className="form-group">
                <label className="form-label">Company / University *</label>
                <input className="form-input" name="company" value={form.company} onChange={handleChange} required placeholder="Bahria University" />
              </div>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Start Date *</label>
                <input className="form-input" name="startDate" value={form.startDate} onChange={handleChange} required placeholder="Sep 2022" />
              </div>
              <div className="form-group">
                <label className="form-label">End Date</label>
                <input className="form-input" name="endDate" value={form.endDate} onChange={handleChange} placeholder="Present" />
              </div>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Location</label>
                <input className="form-input" name="location" value={form.location} onChange={handleChange} placeholder="Lahore, Pakistan" />
              </div>
              <div className="form-group">
                <label className="form-label">Type</label>
                <select className="form-select" name="type" value={form.type} onChange={handleChange}>
                  <option>Work</option>
                  <option>Education</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea className="form-textarea" name="description" value={form.description} onChange={handleChange} required style={{ minHeight: 70 }} />
            </div>
            <div className="form-group">
              <label className="form-label">Bullet points (one per line)</label>
              <textarea className="form-textarea" name="bullets" value={form.bullets} onChange={handleChange} style={{ minHeight: 90 }} />
            </div>
            <div className="form-group" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <input type="checkbox" id="current" name="current" checked={form.current} onChange={handleChange} />
              <label htmlFor="current" className="form-label" style={{ margin: 0 }}>Currently here</label>
            </div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>{busy ? 'Saving…' : 'Save Entry'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
