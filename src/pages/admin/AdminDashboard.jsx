import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { getErrorMessage } from '../../services/api';
import { LoadingState, ErrorState } from '../../components/common/StateMessage';

const cards = [
  { key: 'totalAppointments', label: 'Total Appointments' },
  { key: 'pendingAppointments', label: 'Pending Appointments' },
  { key: 'confirmedAppointments', label: 'Confirmed Appointments' },
  { key: 'completedAppointments', label: 'Completed Appointments' },
  { key: 'totalServices', label: 'Total Services' },
  { key: 'totalRecommendations', label: 'Total Recommendations' },
  { key: 'activeOffers', label: 'Active Offers' },
  { key: 'contactInquiries', label: 'Contact Inquiries' },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await adminService.getStats();
      setStats(data);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load dashboard stats.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <p className="section-kicker">Admin Overview</p>
          <h1 className="admin-page-title">Dashboard</h1>
          <p className="admin-page-subtitle">Live statistics from MongoDB through the backend API.</p>
        </div>
        <button type="button" className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={load}>Refresh</button>
      </div>

      {loading && <div className="admin-card"><LoadingState title="Loading dashboard..." message="Fetching real-time stats." /></div>}
      {!loading && error && <div className="admin-card"><ErrorState message={error} onRetry={load} /></div>}

      {!loading && !error && stats && (
        <>
          <div className="admin-grid">
            {cards.map((card) => (
              <div className="admin-stat" key={card.key}>
                <div className="admin-stat-label">{card.label}</div>
                <div className="admin-stat-value">{stats[card.key] ?? 0}</div>
                <div className="admin-stat-meta">Live from database</div>
              </div>
            ))}
          </div>

          <div className="admin-card" style={{ marginTop: 20 }}>
            <div className="admin-card-header">
              <h2 className="admin-card-title">Quick Actions</h2>
            </div>
            <div className="admin-actions">
              <Link to="/admin/appointments" className="admin-btn primary">Manage Appointments</Link>
              <Link to="/admin/services" className="admin-btn">Manage Services</Link>
              <Link to="/admin/offers" className="admin-btn">Manage Offers</Link>
              <Link to="/admin/testimonials" className="admin-btn">Review Testimonials</Link>
              <Link to="/admin/contacts" className="admin-btn">View Inquiries</Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
