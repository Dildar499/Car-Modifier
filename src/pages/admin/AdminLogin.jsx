import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import PageHero from '../../components/common/PageHero';
import { useAuth } from '../../context/AuthContext';
import { getErrorMessage } from '../../services/api';
import { carImages } from '../../data/carImages';
import './admin.css';

export default function AdminLogin() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from?.pathname || '/admin';

  if (isAuthenticated) return <Navigate to="/admin" replace />;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password) {
      setError('Email and password are required.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await login({ email: form.email.trim(), password: form.password });
      toast.success('Welcome back, admin.');
      navigate(from, { replace: true });
    } catch (err) {
      const msg = getErrorMessage(err, 'Login failed. Please check your credentials.');
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Admin Access"
        title="Dashboard"
        highlight="Login"
        description="Sign in to manage services, appointments, offers, testimonials, gallery projects, and contact inquiries."
        image={carImages.heroCorolla}
      />
      <section className="section section-light">
        <div className="container-custom">
          <div className="admin-login-wrap">
            <div className="admin-login-card">
              <p className="section-kicker">Secure Admin Area</p>
              <h2 className="admin-login-title">Admin Sign In</h2>
              <p className="admin-login-text">Use your admin credentials. Public registration is disabled.</p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label-brand" htmlFor="adminEmail">Email Address</label>
                  <input
                    id="adminEmail"
                    name="email"
                    type="email"
                    className="form-control-brand"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="admin@example.com"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label-brand" htmlFor="adminPassword">Password</label>
                  <input
                    id="adminPassword"
                    name="password"
                    type="password"
                    className="form-control-brand"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    placeholder="Enter password"
                  />
                </div>
                {error && <p className="admin-error" role="alert">{error}</p>}
                <button type="submit" className="btn-brand btn-brand-primary mt-2" disabled={submitting}>
                  {submitting ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
