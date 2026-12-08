import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { appointmentService } from '../../services/appointmentService';
import { getErrorMessage } from '../../services/api';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/StateMessage';

const STATUSES = ['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];

export default function AdminAppointments() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [busyId, setBusyId] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await appointmentService.list({ limit: 100 });
      setItems(data?.appointments || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load appointments.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((a) => {
      const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
      const hay = [a.customerName, a.email, a.phone, a.carBrand, a.carModel, a.selectedService, a.appointmentDate, a.appointmentTime, a.status]
        .filter(Boolean).join(' ').toLowerCase();
      return matchesStatus && (!q || hay.includes(q));
    });
  }, [items, query, statusFilter]);

  const handleStatus = async (id, status) => {
    setBusyId(id);
    try {
      await appointmentService.updateStatus(id, status);
      toast.success('Appointment status updated.');
      await load();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to update status.'));
    } finally {
      setBusyId('');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this appointment? This action cannot be undone.')) return;
    setBusyId(id);
    try {
      await appointmentService.remove(id);
      toast.success('Appointment deleted.');
      await load();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to delete appointment.'));
    } finally {
      setBusyId('');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <p className="section-kicker">Booking Management</p>
          <h1 className="admin-page-title">Appointments</h1>
          <p className="admin-page-subtitle">View, filter, update status, and manage customer appointment requests.</p>
        </div>
        <button type="button" className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={load}>Refresh</button>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h2 className="admin-card-title">All Appointments ({filtered.length})</h2>
          <div className="admin-toolbar">
            <input className="form-control-brand" placeholder="Search name, phone, service..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <select className="form-select-brand" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All statuses</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {loading && <LoadingState title="Loading appointments..." />}
        {!loading && error && <ErrorState message={error} onRetry={load} />}
        {!loading && !error && filtered.length === 0 && <EmptyState title="No appointments found" message="New bookings will appear here." />}
        {!loading && !error && filtered.length > 0 && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Vehicle</th>
                  <th>Service</th>
                  <th>Appointment</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a._id}>
                    <td>
                      <div><strong>{a.customerName}</strong></div>
                      <div className="admin-muted">{a.email}</div>
                      <div className="admin-muted">{a.phone}</div>
                    </td>
                    <td>
                      <div>{a.carBrand} {a.carModel}</div>
                      <div className="admin-muted">{a.carYear}{a.registrationNumber ? ` • ${a.registrationNumber}` : ''}</div>
                    </td>
                    <td>
                      <div>{a.selectedService}</div>
                      <div className="admin-muted" style={{ textTransform: 'capitalize' }}>{a.modificationCategory}</div>
                    </td>
                    <td>
                      <div>{a.appointmentDate}</div>
                      <div className="admin-muted">{a.appointmentTime}</div>
                    </td>
                    <td>
                      <span className={`admin-badge ${a.status === 'Completed' ? 'success' : a.status === 'Pending' ? 'warning' : a.status === 'Cancelled' ? 'danger' : ''}`}>{a.status}</span>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <select
                          className="form-select-brand"
                          value={a.status}
                          disabled={busyId === a._id}
                          onChange={(e) => handleStatus(a._id, e.target.value)}
                          style={{ minWidth: 140, padding: '8px 10px' }}
                        >
                          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <button type="button" className="admin-btn danger" disabled={busyId === a._id} onClick={() => handleDelete(a._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
