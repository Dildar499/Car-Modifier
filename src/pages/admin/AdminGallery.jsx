import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { galleryService } from '../../services/galleryService';
import { getErrorMessage } from '../../services/api';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/StateMessage';

const empty = { title: '', description: '', carModel: '', category: 'exterior', image: '', imageAlt: '', beforeImage: '', beforeAlt: '', afterImage: '', afterAlt: '', isFeatured: false };

export default function AdminGallery() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  const [form, setForm] = useState(empty); const [editingId, setEditingId] = useState(''); const [saving, setSaving] = useState(false);
  const load = async () => { setLoading(true); setError(''); try { setItems(await galleryService.list()); } catch (e) { setError(getErrorMessage(e, 'Failed to load gallery items.')); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const onChange = (e) => { const { name, value, type, checked } = e.target; setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value })); };
  const startEdit = (g) => { setEditingId(g._id || g.id); setForm({ title: g.title || '', description: g.description || '', carModel: g.carModel || '', category: g.category || 'exterior', image: g.image || '', imageAlt: g.imageAlt || '', beforeImage: g.beforeImage || '', beforeAlt: g.beforeAlt || '', afterImage: g.afterImage || '', afterAlt: g.afterAlt || '', isFeatured: !!g.isFeatured }); window.scrollTo({top:0,behavior:'smooth'}); };
  const reset = () => { setEditingId(''); setForm(empty); };
  const submit = async (e) => { e.preventDefault(); setSaving(true); try { const payload = { ...form }; if (form.category !== 'before-after') { payload.beforeImage = ''; payload.afterImage = ''; } if (!payload.image && payload.afterImage) payload.image = payload.afterImage; if (editingId) { await galleryService.update(editingId, payload); toast.success('Gallery item updated.'); } else { await galleryService.create(payload); toast.success('Gallery item created.'); } reset(); await load(); } catch (err) { toast.error(getErrorMessage(err, 'Failed to save gallery item.')); } finally { setSaving(false); } };
  const remove = async (id) => { if (!window.confirm('Delete this gallery item?')) return; try { await galleryService.remove(id); toast.success('Gallery item deleted.'); await load(); } catch (err) { toast.error(getErrorMessage(err, 'Failed to delete gallery item.')); } };

  return (
    <div>
      <div className="admin-page-header"><div><p className="section-kicker">Content Management</p><h1 className="admin-page-title">Gallery</h1><p className="admin-page-subtitle">Manage project photos and before/after transformations.</p></div><button type="button" className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={load}>Refresh</button></div>
      <div className="admin-card"><div className="admin-card-header"><h2 className="admin-card-title">{editingId ? 'Edit Gallery Item' : 'Add Gallery Item'}</h2>{editingId && <button className="admin-btn" type="button" onClick={reset}>Cancel Edit</button>}</div>
        <form onSubmit={submit}><div className="admin-form-grid">
          <div><label className="form-label-brand">Title *</label><input name="title" className="form-control-brand" value={form.title} onChange={onChange} required /></div>
          <div><label className="form-label-brand">Category *</label><select name="category" className="form-select-brand" value={form.category} onChange={onChange}><option value="exterior">Exterior</option><option value="interior">Interior</option><option value="performance">Performance</option><option value="before-after">Before & After</option></select></div>
          <div className="full"><label className="form-label-brand">Description</label><textarea name="description" rows="3" className="form-control-brand contact-textarea" value={form.description} onChange={onChange} /></div>
          <div><label className="form-label-brand">Car Model</label><input name="carModel" className="form-control-brand" value={form.carModel} onChange={onChange} /></div>
          <div><label className="form-label-brand">Image URL/Path</label><input name="image" className="form-control-brand" value={form.image} onChange={onChange} placeholder="/images/cars/..." /></div>
          <div><label className="form-label-brand">Image Alt</label><input name="imageAlt" className="form-control-brand" value={form.imageAlt} onChange={onChange} /></div>
          {form.category === 'before-after' && (<><div><label className="form-label-brand">Before Image</label><input name="beforeImage" className="form-control-brand" value={form.beforeImage} onChange={onChange} /></div><div><label className="form-label-brand">After Image</label><input name="afterImage" className="form-control-brand" value={form.afterImage} onChange={onChange} /></div></>)}
          <div className="full"><label><input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={onChange} /> Featured</label></div>
        </div><button className="btn-brand btn-brand-primary mt-3" disabled={saving} type="submit">{saving ? 'Saving...' : (editingId ? 'Update Gallery Item' : 'Create Gallery Item')}</button></form>
      </div>
      <div className="admin-card"><div className="admin-card-header"><h2 className="admin-card-title">Gallery Items ({items.length})</h2></div>
        {loading && <LoadingState title="Loading gallery..." />}{!loading && error && <ErrorState message={error} onRetry={load} />}{!loading && !error && items.length === 0 && <EmptyState title="No gallery items yet" />}
        {!loading && !error && items.length > 0 && (<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Title</th><th>Category</th><th>Car</th><th>Actions</th></tr></thead><tbody>
          {items.map((g) => (<tr key={g._id || g.id}><td><strong>{g.title}</strong><div className="admin-muted">{g.description}</div></td><td style={{textTransform:'capitalize'}}>{g.category}</td><td>{g.carModel || '—'}</td><td><div className="admin-actions"><button className="admin-btn" onClick={() => startEdit(g)}>Edit</button><button className="admin-btn danger" onClick={() => remove(g._id || g.id)}>Delete</button></div></td></tr>))}
        </tbody></table></div>)}
      </div>
    </div>
  );
}
