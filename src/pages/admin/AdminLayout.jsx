import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import './admin.css';

const links = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/appointments', label: 'Appointments' },
  { to: '/admin/services', label: 'Services' },
  { to: '/admin/offers', label: 'Offers' },
  { to: '/admin/recommendations', label: 'Recommendations' },
  { to: '/admin/testimonials', label: 'Testimonials' },
  { to: '/admin/gallery', label: 'Gallery' },
  { to: '/admin/contacts', label: 'Contacts' },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.info('Logged out.');
    navigate('/admin/login');
  };

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="container-custom admin-topbar-inner">
          <Link to="/admin" className="admin-brand">
            <span className="admin-brand-mark">A</span>
            <span>
              <span className="admin-brand-title">APEX ADMIN</span>
              <span className="admin-brand-sub">Autoworks Dashboard</span>
            </span>
          </Link>
          <div className="admin-topbar-actions d-flex align-items-center gap-3 flex-wrap">
            <span className="admin-muted admin-topbar-email" style={{ color: 'rgba(255,255,255,0.72)' }}>
              {admin?.email || 'Admin'}
            </span>
            <Link to="/" className="btn-brand btn-brand-outline-light btn-sm-brand">View Site</Link>
            <button type="button" className="btn-brand btn-brand-primary btn-sm-brand" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="admin-nav">
        <div className="container-custom admin-nav-inner">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>

      <main className="admin-page">
        <div className="container-custom">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
