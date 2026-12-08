import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { recommendationService } from '../../services/recommendationService';
import { getErrorMessage } from '../../services/api';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/StateMessage';

const empty = { title: '', description: '', category: 'Budget Friendly', estimatedBudget: '', image: '/images/cars/wrap-detail.jpg', imageAlt: '', benefitsText: '', installationTime: '', isFeatured: false, isActive: true };

export default function AdminRecommendations() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  const [form, setForm] = useState(empty); const [editingId, setEditingId] = useState(''); const [saving, setSaving] = useState(false);
  const load = async () => { setLoading(true); setError(''); try { setItems(await recommendationService.adminList()); } catch (e) { setError(getErrorMessage(e, 'Failed to load recommendations.')); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const onChange = (e) => { const { name, value, type, checked } = e.target; setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value })); };
  const startEdit = (r) => { setEditingId(r._id); setForm({ title: r.title || r.name || '', description: r.description || '', category: r.category || 'Budget Friendly', estimatedBudget: r.estimatedBudget ?? r.price ?? '', image: r.image || '', imageAlt: r.imageAlt || '', benefitsText: (r.benefits || []).join('\n'), installationTime: r.installationTime || r.installTime || '', isFeatured: !!(r.isFeatured || r.recommended), isActive: r.isActive !== false }); window.scrollTo({top:0,behavior:'smooth'}); };
  const reset = () => { setEditingId(''); setForm(empty); };
  const submit = async (e) => { e.preventDefault(); setSaving(true); try { const payload = { title: form.title, name: form.title, description: form.description, category: form.category, estimatedBudget: Number(form.estimatedBudget), price: Number(form.estimatedBudget), image: form.image, imageAlt: form.imageAlt, benefits: form.benefitsText.split('\n').map(s=>s.trim()).filter(Boolean), installationTime: form.installationTime, isFeatured: form.isFeatured, isActive: form.isActive }; if (editingId) { await recommendationService.update(editingId, payload); toast.success('Recommendation updated.'); } else { await recommendationService.create(payload); toast.success('Recommendation created.'); } reset(); await load(); } catch (err) { toast.error(getErrorMessage(err, 'Failed to save recommendation.')); } finally { setSaving(false); } };
  const remove = async (id) => { if (!window.confirm('Delete this recommendation?')) return; try { await recommendationService.remove(id); toast.success('Recommendation deleted.'); await load(); } catch (err) { toast.error(getErrorMessage(err, 'Failed to delete recommendation.')); } };

  return (
    <div>
      <div className="admin-page-header"><div><p className="section-kicker">Content Management</p><h1 className="admin-page-title">Recommendations</h1><p className="admin-page-subtitle">Manage smart upgrade recommendations shown on the public site.</p></div><button type="button" className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={load}>Refresh</button></div>
      <div className="admin-card"><div className="admin-card-header"><h2 className="admin-card-title">{editingId ? 'Edit Recommendation' : 'Add New Recommendation'}</h2>{editingId && <button className="admin-btn" type="button" onClick={reset}>Cancel Edit</button>}</div>
        <form onSubmit={submit}><div className="admin-form-grid">
          <div><label className="form-label-brand">Title *</label><input name="title" className="form-control-brand" value={form.title} onChange={onChange} required /></div>
          <div><label className="form-label-brand">Category *</label><select name="category" className="form-select-brand" value={form.category} onChange={onChange}><option>Budget Friendly</option><option>Premium Upgrades</option><option>Safety Improvements</option><option>Modern Technology</option><option>Exterior Styling</option><option>Interior Comfort</option></select></div>
          <div><label className="form-label-brand">Estimated Budget (PKR) *</label><input name="estimatedBudget" type="number" min="0" className="form-control-brand" value={form.estimatedBudget} onChange={onChange} required /></div>
          <div><label className="form-label-brand">Installation Time</label><input name="installationTime" className="form-control-brand" value={form.installationTime} onChange={onChange} /></div>
          <div className="full"><label className="form-label-brand">Description *</label><textarea name="description" rows="3" className="form-control-brand contact-textarea" value={form.description} onChange={onChange} required /></div>
          <div><label className="form-label-brand">Image URL/Path</label><input name="image" className="form-control-brand" value={form.image} onChange={onChange} /></div>
          <div><label className="form-label-brand">Image Alt</label><input name="imageAlt" className="form-control-brand" value={form.imageAlt} onChange={onChange} /></div>
          <div className="full"><label className="form-label-brand">Benefits (one per line)</label><textarea name="benefitsText" rows="4" className="form-control-brand contact-textarea" value={form.benefitsText} onChange={onChange} /></div>
          <div className="full d-flex gap-4 flex-wrap"><label><input type="checkbox" name="isActive" checked={form.isActive} onChange={onChange} /> Active</label><label><input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={onChange} /> Featured</label></div>
        </div><button className="btn-brand btn-brand-primary mt-3" disabled={saving} type="submit">{saving ? 'Saving...' : (editingId ? 'Update Recommendation' : 'Create Recommendation')}</button></form>
      </div>
      <div className="admin-card"><div className="admin-card-header"><h2 className="admin-card-title">All Recommendations ({items.length})</h2></div>
        {loading && <LoadingState title="Loading recommendations..." />}{!loading && error && <ErrorState message={error} onRetry={load} />}{!loading && !error && items.length === 0 && <EmptyState title="No recommendations yet" />}
        {!loading && !error && items.length > 0 && (<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Title</th><th>Category</th><th>Budget</th><th>Status</th><th>Actions</th></tr></thead><tbody>
          {items.map((r) => (<tr key={r._id}><td><strong>{r.title || r.name}</strong></td><td>{r.category}</td><td>PKR {Number(r.estimatedBudget ?? r.price ?? 0).toLocaleString()}</td><td><span className={`admin-badge ${r.isActive ? 'success' : 'muted'}`}>{r.isActive ? 'Active' : 'Inactive'}</span></td><td><div className="admin-actions"><button className="admin-btn" onClick={() => startEdit(r)}>Edit</button><button className="admin-btn danger" onClick={() => remove(r._id)}>Delete</button></div></td></tr>))}
        </tbody></table></div>)}
      </div>
    </div>
  );
}
