import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { serviceService } from '../../services/serviceService';
import { getErrorMessage } from '../../services/api';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/StateMessage';

const empty = { title: '', description: '', shortDescription: '', category: 'exterior', startingPrice: '', image: '/images/cars/wrap-detail.jpg', imageAlt: '', duration: '', benefitsText: '', includesText: '', isFeatured: false, isActive: true };

export default function AdminServices() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => { setLoading(true); setError(''); try { setItems(await serviceService.adminList()); } catch (e) { setError(getErrorMessage(e, 'Failed to load services.')); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const onChange = (e) => { const { name, value, type, checked } = e.target; setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value })); };
  const startEdit = (s) => { setEditingId(s._id); setForm({ title: s.title || s.name || '', description: s.description || '', shortDescription: s.shortDescription || '', category: s.categoryKey || s.category || 'exterior', startingPrice: s.startingPrice ?? s.price ?? '', image: s.image || '', imageAlt: s.imageAlt || '', duration: s.estimatedDuration || s.duration || '', benefitsText: (s.benefits || []).join('\n'), includesText: (s.includes || []).join('\n'), isFeatured: !!s.isFeatured, isActive: s.isActive !== false }); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const reset = () => { setEditingId(''); setForm(empty); };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        name: form.title.trim(),
        description: form.description.trim(),
        shortDescription: form.shortDescription.trim(),
        category: form.category,
        categoryKey: form.category,
        startingPrice: Number(form.startingPrice),
        price: Number(form.startingPrice),
        image: form.image.trim(),
        imageAlt: form.imageAlt.trim(),
        duration: form.duration.trim(),
        estimatedDuration: form.duration.trim(),
        benefits: form.benefitsText.split('\n').map((s) => s.trim()).filter(Boolean),
        includes: form.includesText.split('\n').map((s) => s.trim()).filter(Boolean),
        isFeatured: form.isFeatured,
        isActive: form.isActive,
      };
      if (editingId) { await serviceService.update(editingId, payload); toast.success('Service updated.'); }
      else { await serviceService.create(payload); toast.success('Service created.'); }
      reset();
      await load();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to save service.'));
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => { if (!window.confirm('Delete this service?')) return; try { await serviceService.remove(id); toast.success('Service deleted.'); await load(); } catch (err) { toast.error(getErrorMessage(err, 'Failed to delete service.')); } };

  return (
    <div>
      <div className="admin-page-header"><div><p className="section-kicker">Content Management</p><h1 className="admin-page-title">Services</h1><p className="admin-page-subtitle">Create, update, and manage services shown on the public website.</p></div><button type="button" className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={load}>Refresh</button></div>
      <div className="admin-card">
        <div className="admin-card-header"><h2 className="admin-card-title">{editingId ? 'Edit Service' : 'Add New Service'}</h2>{editingId && <button className="admin-btn" onClick={reset} type="button">Cancel Edit</button>}</div>
        <form onSubmit={submit}>
          <div className="admin-form-grid">
            <div><label className="form-label-brand">Title *</label><input name="title" className="form-control-brand" value={form.title} onChange={onChange} required /></div>
            <div><label className="form-label-brand">Category *</label><select name="category" className="form-select-brand" value={form.category} onChange={onChange}><option value="exterior">Exterior</option><option value="interior">Interior</option><option value="performance">Performance</option><option value="care">Car Care</option></select></div>
            <div><label className="form-label-brand">Starting Price (PKR) *</label><input name="startingPrice" type="number" className="form-control-brand" value={form.startingPrice} onChange={onChange} required min="0" /></div>
            <div><label className="form-label-brand">Duration *</label><input name="duration" className="form-control-brand" value={form.duration} onChange={onChange} placeholder="e.g. 2-4 hours" required /></div>
            <div className="full"><label className="form-label-brand">Short Description *</label><input name="shortDescription" className="form-control-brand" value={form.shortDescription} onChange={onChange} required /></div>
            <div className="full"><label className="form-label-brand">Description *</label><textarea name="description" rows="4" className="form-control-brand contact-textarea" value={form.description} onChange={onChange} required /></div>
            <div><label className="form-label-brand">Image URL/Path *</label><input name="image" className="form-control-brand" value={form.image} onChange={onChange} placeholder="/images/cars/..." required /></div>
            <div><label className="form-label-brand">Image Alt</label><input name="imageAlt" className="form-control-brand" value={form.imageAlt} onChange={onChange} /></div>
            <div><label className="form-label-brand">Benefits (one per line)</label><textarea name="benefitsText" rows="4" className="form-control-brand contact-textarea" value={form.benefitsText} onChange={onChange} /></div>
            <div><label className="form-label-brand">Includes (one per line)</label><textarea name="includesText" rows="4" className="form-control-brand contact-textarea" value={form.includesText} onChange={onChange} /></div>
            <div className="full d-flex gap-4 flex-wrap"><label><input type="checkbox" name="isActive" checked={form.isActive} onChange={onChange} /> Active</label><label><input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={onChange} /> Featured</label></div>
          </div>
          <button className="btn-brand btn-brand-primary mt-3" disabled={saving} type="submit">{saving ? 'Saving...' : (editingId ? 'Update Service' : 'Create Service')}</button>
        </form>
      </div>

      <div className="admin-card">
        <div className="admin-card-header"><h2 className="admin-card-title">All Services ({items.length})</h2></div>
        {loading && <LoadingState title="Loading services..." />}
        {!loading && error && <ErrorState message={error} onRetry={load} />}
        {!loading && !error && items.length === 0 && <EmptyState title="No services yet" message="Create your first service using the form above." />}
        {!loading && !error && items.length > 0 && (
          <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Title</th><th>Category</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>
            {items.map((s) => (<tr key={s._id}><td><strong>{s.title || s.name}</strong><div className="admin-muted">{s.shortDescription}</div></td><td style={{textTransform:'capitalize'}}>{s.categoryKey || s.category}</td><td>PKR {Number(s.startingPrice ?? s.price ?? 0).toLocaleString()}</td><td><span className={`admin-badge ${s.isActive ? 'success' : 'muted'}`}>{s.isActive ? 'Active' : 'Inactive'}</span></td><td><div className="admin-actions"><button className="admin-btn" onClick={() => startEdit(s)}>Edit</button><button className="admin-btn danger" onClick={() => remove(s._id)}>Delete</button></div></td></tr>))}
          </tbody></table></div>
        )}
      </div>
    </div>
  );
}
