import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/admin', label: '📊 Dashboard', end: true },
  { to: '/admin/projects', label: '🚀 Projects' },
  { to: '/admin/skills', label: '🛠 Skills' },
  { to: '/admin/experience', label: '🎓 Experience' },
  { to: '/admin/messages', label: '✉ Messages' },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <div style={{ padding: '0 16px 18px', borderBottom: '1px solid var(--card-border)', marginBottom: 12 }}>
          <strong>Welcome back,</strong>
          <div style={{ color: 'var(--accent)', fontWeight: 700 }}>{admin?.name}</div>
        </div>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : '')}>
            {l.label}
          </NavLink>
        ))}
        <button className="btn btn-outline btn-sm" style={{ marginTop: 'auto' }} onClick={handleLogout}>
          Logout
        </button>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
