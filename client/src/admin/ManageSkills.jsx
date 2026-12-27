import { useEffect, useState } from 'react';
import api from '../api';

const CATEGORIES = ['Programming', 'Machine Learning', 'Deep Learning', 'Data', 'Web', 'Tools'];
const EMPTY = { name: '', category: 'Machine Learning', proficiency: 80, order: 0 };

export default function ManageSkills() {
  const [skills, setSkills] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);

  const load = () =>
    api.get('/skills').then((res) => setSkills(res.data.data)).catch(() => setMsg({ type: 'err', text: 'Failed to load skills' }));

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(EMPTY); setEditingId(null); setModal(true); };
  const openEdit = (s) => { setForm({ ...s }); setEditingId(s._id); setModal(true); };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const payload = { ...form, proficiency: Number(form.proficiency), order: Number(form.order) || 0 };
    try {
      if (editingId) await api.put(`/skills/${editingId}`, payload);
      else await api.post('/skills', payload);
      setModal(false);
      setMsg({ type: 'ok', text: editingId ? 'Skill updated ✔' : 'Skill added ✔' });
      load();
    } catch (err) {
      setMsg({ type: 'err', text: err.response?.data?.message || 'Save failed' });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try {
      await api.delete(`/skills/${id}`);
      load();
    } catch {
      setMsg({ type: 'err', text: 'Delete failed' });
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Skills ({skills.length})</h1>
        <button className="btn btn-primary btn-sm" onClick={openCreate}>+ Add Skill</button>
      </div>

      {msg.text && <div className={`form-msg ${msg.type === 'ok' ? 'ok' : 'err'}`}>{msg.text}</div>}

      <table className="table">
        <thead>
          <tr><th>Skill</th><th>Category</th><th>Proficiency</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {skills.map((s) => (
            <tr key={s._id}>
              <td style={{ fontWeight: 600 }}>{s.name}</td>
              <td><span className="badge badge-blue">{s.category}</span></td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 160 }}>
                  <div className="skill-bar" style={{ flex: 1 }}>
                    <div className="skill-fill" style={{ width: `${s.proficiency}%` }} />
                  </div>
                  <span className="mono" style={{ fontSize: '0.8rem' }}>{s.proficiency}%</span>
                </div>
              </td>
              <td>
                <button className="btn btn-outline btn-sm" style={{ marginRight: 8 }} onClick={() => openEdit(s)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
          {skills.length === 0 && (
            <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--muted)' }}>No skills yet — add one!</td></tr>
          )}
        </tbody>
      </table>

      {modal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setModal(false)}>
          <form className="modal" onSubmit={handleSubmit}>
            <h2 className="modal-title">{editingId ? 'Edit Skill' : 'New Skill'}</h2>
            <div className="form-group">
              <label className="form-label">Skill Name *</label>
              <input className="form-input" name="name" value={form.name} onChange={handleChange} required placeholder="PyTorch" />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-select" name="category" value={form.category} onChange={handleChange}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Proficiency (0–100)</label>
                <input className="form-input" type="number" min="0" max="100" name="proficiency" value={form.proficiency} onChange={handleChange} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>{busy ? 'Saving…' : 'Save Skill'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
