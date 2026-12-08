import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { testimonialService } from '../../services/testimonialService';
import { getErrorMessage } from '../../services/api';
import { resolveImageUrl } from '../../utils/image';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/StateMessage';

const empty = { customerName: '', carModel: '', location: '', rating: 5, review: '', customerImage: '', isApproved: false };

export default function AdminTestimonials() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setError('');
    try { setItems(await testimonialService.adminList()); }
    catch (e) { setError(getErrorMessage(e, 'Failed to load testimonials.')); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : name === 'rating' ? Number(value) : value }));
  };

  const startEdit = (t) => {
    setEditingId(t._id || t.id);
    setForm({
      customerName: t.customerName || t.name || '',
      carModel: t.carModel || t.vehicle || '',
      location: t.location || '',
      rating: Number(t.rating) || 5,
      review: t.review || t.quote || '',
      customerImage: t.customerImage || t.image || t.avatar || '',
      isApproved: !!t.isApproved,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const reset = () => { setEditingId(''); setForm(empty); };

  const save = async (e) => {
    e.preventDefault();
    if (!editingId) return;
    setSaving(true);
    try {
      await testimonialService.update(editingId, {
        customerName: form.customerName.trim(),
        carModel: form.carModel.trim(),
        location: form.location.trim(),
        rating: Number(form.rating) || 5,
        review: form.review.trim(),
        customerImage: form.customerImage.trim(),
        image: form.customerImage.trim(),
        isApproved: !!form.isApproved,
      });
      toast.success('Testimonial updated.');
      reset();
      await load();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to update testimonial.'));
    } finally {
      setSaving(false);
    }
  };

  const setApproval = async (id, isApproved) => {
    setBusyId(id);
    try {
      await testimonialService.approve(id, isApproved);
      toast.success(isApproved ? 'Testimonial approved.' : 'Testimonial unapproved.');
      await load();
    } catch (e) {
      toast.error(getErrorMessage(e, 'Failed to update testimonial.'));
    } finally {
      setBusyId('');
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    setBusyId(id);
    try {
      await testimonialService.remove(id);
      toast.success('Testimonial deleted.');
      if (editingId === id) reset();
      await load();
    } catch (e) {
      toast.error(getErrorMessage(e, 'Failed to delete testimonial.'));
    } finally {
      setBusyId('');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <p className="section-kicker">Content Management</p>
          <h1 className="admin-page-title">Testimonials</h1>
          <p className="admin-page-subtitle">Review, approve, edit, and manage customer testimonials (including avatar image).</p>
        </div>
        <button type="button" className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={load}>Refresh</button>
      </div>

      {editingId && (
        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">Edit Testimonial</h2>
            <button className="admin-btn" type="button" onClick={reset}>Cancel Edit</button>
          </div>
          <form onSubmit={save}>
            <div className="admin-form-grid">
              <div>
                <label className="form-label-brand">Customer Name *</label>
                <input name="customerName" className="form-control-brand" value={form.customerName} onChange={onChange} required />
              </div>
              <div>
                <label className="form-label-brand">Rating *</label>
                <select name="rating" className="form-select-brand" value={form.rating} onChange={onChange}>
                  {[5,4,3,2,1].map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label-brand">Car / Model</label>
                <input name="carModel" className="form-control-brand" value={form.carModel} onChange={onChange} />
              </div>
              <div>
                <label className="form-label-brand">Location</label>
                <input name="location" className="form-control-brand" value={form.location} onChange={onChange} />
              </div>
              <div className="full">
                <label className="form-label-brand">Avatar Image URL / Path</label>
                <input name="customerImage" className="form-control-brand" value={form.customerImage} onChange={onChange} placeholder="/images/avatars/customer.jpg or https://..." />
                <div className="admin-inline-note">Use a public image URL, or a local path like <code>/images/avatars/your-photo.jpg</code> (place the file in <code>public/images/avatars/</code>).</div>
              </div>
              {form.customerImage ? (
                <div className="full" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img src={resolveImageUrl(form.customerImage)} alt="Avatar preview" style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: '50%', border: '1px solid rgba(0,0,0,0.12)' }} />
                  <span className="admin-muted">Avatar preview</span>
                </div>
              ) : null}
              <div className="full">
                <label className="form-label-brand">Review *</label>
                <textarea name="review" rows="4" className="form-control-brand contact-textarea" value={form.review} onChange={onChange} required />
              </div>
              <div className="full">
                <label><input type="checkbox" name="isApproved" checked={form.isApproved} onChange={onChange} /> Approved (visible on website)</label>
              </div>
            </div>
            <button className="btn-brand btn-brand-primary mt-3" disabled={saving} type="submit">{saving ? 'Saving...' : 'Update Testimonial'}</button>
          </form>
        </div>
      )}

      <div className="admin-card">
        <div className="admin-card-header"><h2 className="admin-card-title">All Testimonials ({items.length})</h2></div>
        {loading && <LoadingState title="Loading testimonials..." />}
        {!loading && error && <ErrorState message={error} onRetry={load} />}
        {!loading && !error && items.length === 0 && <EmptyState title="No testimonials yet" />}
        {!loading && !error && items.length > 0 && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Avatar</th>
                  <th>Customer</th>
                  <th>Review</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((t) => {
                  const id = t._id || t.id;
                  const img = t.customerImage || t.image || t.avatar;
                  return (
                    <tr key={id}>
                      <td>
                        {img ? (
                          <img src={resolveImageUrl(img)} alt={t.customerName || t.name} style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: '50%', border: '1px solid rgba(0,0,0,0.1)' }} />
                        ) : (
                          <span className="admin-muted">No image</span>
                        )}
                      </td>
                      <td>
                        <strong>{t.customerName || t.name}</strong>
                        <div className="admin-muted">{t.carModel || t.vehicle}{t.location ? ` • ${t.location}` : ''}</div>
                      </td>
                      <td style={{ minWidth: 260 }}>{t.review || t.quote}</td>
                      <td>{t.rating}/5</td>
                      <td><span className={`admin-badge ${t.isApproved ? 'success' : 'warning'}`}>{t.isApproved ? 'Approved' : 'Pending'}</span></td>
                      <td>
                        <div className="admin-actions">
                          <button className="admin-btn" onClick={() => startEdit(t)}>Edit</button>
                          <button className="admin-btn" disabled={busyId === id} onClick={() => setApproval(id, !t.isApproved)}>{t.isApproved ? 'Unapprove' : 'Approve'}</button>
                          <button className="admin-btn danger" disabled={busyId === id} onClick={() => remove(id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
