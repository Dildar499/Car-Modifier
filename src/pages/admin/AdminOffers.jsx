import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { offerService } from '../../services/offerService';
import { getErrorMessage } from '../../services/api';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/StateMessage';

const empty = { title: '', description: '', discountPercentage: '', image: '/images/cars/wrap-detail.jpg', imageAlt: '', validFrom: '', validTo: '', eligibleServicesText: '', termsText: '', isActive: true, isFeatured: false, badge: 'Special Offer', eventName: 'Seasonal Offer' };

export default function AdminOffers() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => { setLoading(true); setError(''); try { setItems(await offerService.adminList()); } catch (e) { setError(getErrorMessage(e, 'Failed to load offers.')); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const onChange = (e) => { const { name, value, type, checked } = e.target; setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value })); };
  const startEdit = (o) => { setEditingId(o._id); setForm({ title: o.title || '', description: o.description || '', discountPercentage: o.discountPercentage ?? o.discount ?? '', image: o.image || '', imageAlt: o.imageAlt || '', validFrom: (o.startDate || o.validFrom || '').slice(0,10), validTo: (o.expiryDate || o.validTo || '').slice(0,10), eligibleServicesText: (o.eligibleServices || o.eligible || []).join('\n'), termsText: (o.termsAndConditions || o.terms || []).join('\n'), isActive: o.isActive !== false, isFeatured: !!(o.isFeatured || o.featured), badge: o.badge || 'Special Offer', eventName: o.eventName || o.event || 'Seasonal Offer' }); window.scrollTo({top:0,behavior:'smooth'}); };
  const reset = () => { setEditingId(''); setForm(empty); };

  const submit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      const payload = { title: form.title, description: form.description, discountPercentage: Number(form.discountPercentage), discount: Number(form.discountPercentage), image: form.image, imageAlt: form.imageAlt, startDate: form.validFrom, expiryDate: form.validTo, validFrom: form.validFrom, validTo: form.validTo, eligibleServices: form.eligibleServicesText.split('\n').map(s=>s.trim()).filter(Boolean), eligible: form.eligibleServicesText.split('\n').map(s=>s.trim()).filter(Boolean), termsAndConditions: form.termsText.split('\n').map(s=>s.trim()).filter(Boolean), terms: form.termsText.split('\n').map(s=>s.trim()).filter(Boolean), isActive: form.isActive, isFeatured: form.isFeatured, badge: form.badge, eventName: form.eventName };
      if (editingId) { await offerService.update(editingId, payload); toast.success('Offer updated.'); } else { await offerService.create(payload); toast.success('Offer created.'); }
      reset(); await load();
    } catch (err) { toast.error(getErrorMessage(err, 'Failed to save offer.')); } finally { setSaving(false); }
  };
  const remove = async (id) => { if (!window.confirm('Delete this offer?')) return; try { await offerService.remove(id); toast.success('Offer deleted.'); await load(); } catch (err) { toast.error(getErrorMessage(err, 'Failed to delete offer.')); } };

  return (
    <div>
      <div className="admin-page-header"><div><p className="section-kicker">Content Management</p><h1 className="admin-page-title">Offers</h1><p className="admin-page-subtitle">Manage seasonal promotions and discounts.</p></div><button type="button" className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={load}>Refresh</button></div>
      <div className="admin-card"><div className="admin-card-header"><h2 className="admin-card-title">{editingId ? 'Edit Offer' : 'Add New Offer'}</h2>{editingId && <button className="admin-btn" type="button" onClick={reset}>Cancel Edit</button>}</div>
        <form onSubmit={submit}><div className="admin-form-grid">
          <div><label className="form-label-brand">Title *</label><input name="title" className="form-control-brand" value={form.title} onChange={onChange} required /></div>
          <div><label className="form-label-brand">Discount % *</label><input name="discountPercentage" type="number" min="1" max="100" className="form-control-brand" value={form.discountPercentage} onChange={onChange} required /></div>
          <div><label className="form-label-brand">Event Name</label><input name="eventName" className="form-control-brand" value={form.eventName} onChange={onChange} /></div>
          <div><label className="form-label-brand">Badge</label><input name="badge" className="form-control-brand" value={form.badge} onChange={onChange} /></div>
          <div><label className="form-label-brand">Valid From *</label><input name="validFrom" type="date" className="form-control-brand" value={form.validFrom} onChange={onChange} required /></div>
          <div><label className="form-label-brand">Valid To *</label><input name="validTo" type="date" className="form-control-brand" value={form.validTo} onChange={onChange} required /></div>
          <div className="full"><label className="form-label-brand">Description *</label><textarea name="description" rows="3" className="form-control-brand contact-textarea" value={form.description} onChange={onChange} required /></div>
          <div><label className="form-label-brand">Image URL/Path</label><input name="image" className="form-control-brand" value={form.image} onChange={onChange} /></div>
          <div><label className="form-label-brand">Image Alt</label><input name="imageAlt" className="form-control-brand" value={form.imageAlt} onChange={onChange} /></div>
          <div><label className="form-label-brand">Eligible Services (one per line)</label><textarea name="eligibleServicesText" rows="4" className="form-control-brand contact-textarea" value={form.eligibleServicesText} onChange={onChange} /></div>
          <div><label className="form-label-brand">Terms (one per line)</label><textarea name="termsText" rows="4" className="form-control-brand contact-textarea" value={form.termsText} onChange={onChange} /></div>
          <div className="full d-flex gap-4 flex-wrap"><label><input type="checkbox" name="isActive" checked={form.isActive} onChange={onChange} /> Active</label><label><input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={onChange} /> Featured</label></div>
        </div><button className="btn-brand btn-brand-primary mt-3" disabled={saving} type="submit">{saving ? 'Saving...' : (editingId ? 'Update Offer' : 'Create Offer')}</button></form>
      </div>
      <div className="admin-card"><div className="admin-card-header"><h2 className="admin-card-title">All Offers ({items.length})</h2></div>
        {loading && <LoadingState title="Loading offers..." />}{!loading && error && <ErrorState message={error} onRetry={load} />}{!loading && !error && items.length === 0 && <EmptyState title="No offers yet" />}
        {!loading && !error && items.length > 0 && (<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Title</th><th>Discount</th><th>Validity</th><th>Status</th><th>Actions</th></tr></thead><tbody>
          {items.map((o) => (<tr key={o._id}><td><strong>{o.title}</strong><div className="admin-muted">{o.eventName || o.event}</div></td><td>{o.discountPercentage ?? o.discount}%</td><td>{String(o.startDate || o.validFrom || '').slice(0,10)} to {String(o.expiryDate || o.validTo || '').slice(0,10)}</td><td><span className={`admin-badge ${o.isActive ? 'success' : 'muted'}`}>{o.isActive ? 'Active' : 'Inactive'}</span></td><td><div className="admin-actions"><button className="admin-btn" onClick={() => startEdit(o)}>Edit</button><button className="admin-btn danger" onClick={() => remove(o._id)}>Delete</button></div></td></tr>))}
        </tbody></table></div>)}
      </div>
    </div>
  );
}
