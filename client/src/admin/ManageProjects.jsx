import { useEffect, useState } from 'react';
import api from '../api';

const CATEGORIES = ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'Web', 'Other'];
const EMPTY = {
  title: '',
  description: '',
  longDescription: '',
  technologies: '',
  category: 'Machine Learning',
  image: '',
  demoLink: '',
  githubLink: '',
  featured: false,
  order: 0,
};

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);

  const load = () =>
    api.get('/projects').then((res) => setProjects(res.data.data)).catch(() => setMsg({ type: 'err', text: 'Failed to load projects' }));

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(EMPTY); setEditingId(null); setModal(true); };
  const openEdit = (p) => {
    setForm({ ...p, technologies: (p.technologies || []).join(', ') });
    setEditingId(p._id);
    setModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const payload = {
      ...form,
      technologies: form.technologies.split(',').map((t) => t.trim()).filter(Boolean),
      order: Number(form.order) || 0,
    };
    try {
      if (editingId) await api.put(`/projects/${editingId}`, payload);
      else await api.post('/projects', payload);
      setModal(false);
      setMsg({ type: 'ok', text: editingId ? 'Project updated ✔' : 'Project created ✔' });
      load();
    } catch (err) {
      setMsg({ type: 'err', text: err.response?.data?.message || 'Save failed' });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await api.delete(`/projects/${id}`);
      setMsg({ type: 'ok', text: 'Project deleted' });
      load();
    } catch (err) {
      setMsg({ type: 'err', text: err.response?.data?.message || 'Delete failed' });
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1 className="admin-title">Projects ({projects.length})</h1>
        <button className="btn btn-primary btn-sm" onClick={openCreate}>+ Add Project</button>
      </div>

      {msg.text && <div className={`form-msg ${msg.type === 'ok' ? 'ok' : 'err'}`}>{msg.text}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>Title</th><th>Category</th><th>Tech</th><th>Featured</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p._id}>
              <td style={{ fontWeight: 600 }}>{p.title}</td>
              <td><span className="badge badge-blue">{p.category}</span></td>
              <td style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{(p.technologies || []).slice(0, 3).join(', ')}</td>
              <td>{p.featured ? '⭐' : '—'}</td>
              <td>
                <button className="btn btn-outline btn-sm" style={{ marginRight: 8 }} onClick={() => openEdit(p)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
          {projects.length === 0 && (
            <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--muted)' }}>No projects yet — add one!</td></tr>
          )}
        </tbody>
      </table>

      {modal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setModal(false)}>
          <form className="modal" onSubmit={handleSubmit}>
            <h2 className="modal-title">{editingId ? 'Edit Project' : 'New Project'}</h2>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input className="form-input" name="title" value={form.title} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Short Description *</label>
              <textarea className="form-textarea" name="description" value={form.description} onChange={handleChange} required style={{ minHeight: 80 }} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-select" name="category" value={form.category} onChange={handleChange}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Order</label>
                <input className="form-input" type="number" name="order" value={form.order} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Technologies (comma separated)</label>
              <input className="form-input" name="technologies" value={form.technologies} onChange={handleChange} placeholder="Python, PyTorch, FastAPI" />
            </div>
            <div className="form-group">
              <label className="form-label">GitHub Link</label>
              <input className="form-input" name="githubLink" value={form.githubLink} onChange={handleChange} placeholder="https://github.com/..." />
            </div>
            <div className="form-group">
              <label className="form-label">Demo Link</label>
              <input className="form-input" name="demoLink" value={form.demoLink} onChange={handleChange} placeholder="https://..." />
            </div>
            <div className="form-group">
              <label className="form-label">Image URL (optional)</label>
              <input className="form-input" name="image" value={form.image} onChange={handleChange} placeholder="https://...png" />
            </div>
            <div className="form-group" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <input type="checkbox" id="featured" name="featured" checked={form.featured} onChange={handleChange} />
              <label htmlFor="featured" className="form-label" style={{ margin: 0 }}>Featured on homepage</label>
            </div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>{busy ? 'Saving…' : 'Save Project'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
