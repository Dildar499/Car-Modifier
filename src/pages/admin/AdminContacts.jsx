import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { contactService } from '../../services/contactService';
import { getErrorMessage } from '../../services/api';
import { LoadingState, ErrorState, EmptyState } from '../../components/common/StateMessage';

const STATUSES = ['New', 'Read', 'Replied', 'Closed'];

export default function AdminContacts() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [busyId, setBusyId] = useState('');
  const load = async () => { setLoading(true); setError(''); try { setItems(await contactService.list()); } catch (e) { setError(getErrorMessage(e, 'Failed to load contact messages.')); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const setStatus = async (id, status) => { setBusyId(id); try { await contactService.updateStatus(id, status); toast.success('Contact status updated.'); await load(); } catch (e) { toast.error(getErrorMessage(e, 'Failed to update status.')); } finally { setBusyId(''); } };
  const remove = async (id) => { if (!window.confirm('Delete this message?')) return; setBusyId(id); try { await contactService.remove(id); toast.success('Message deleted.'); await load(); } catch (e) { toast.error(getErrorMessage(e, 'Failed to delete message.')); } finally { setBusyId(''); } };

  return (
    <div>
      <div className="admin-page-header"><div><p className="section-kicker">Inbox</p><h1 className="admin-page-title">Contact Inquiries</h1><p className="admin-page-subtitle">View and manage messages submitted from the contact form.</p></div><button type="button" className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={load}>Refresh</button></div>
      <div className="admin-card"><div className="admin-card-header"><h2 className="admin-card-title">Messages ({items.length})</h2></div>
        {loading && <LoadingState title="Loading messages..." />}{!loading && error && <ErrorState message={error} onRetry={load} />}{!loading && !error && items.length === 0 && <EmptyState title="No messages yet" />}
        {!loading && !error && items.length > 0 && (<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Contact</th><th>Subject</th><th>Message</th><th>Status</th><th>Actions</th></tr></thead><tbody>
          {items.map((m) => (<tr key={m._id}><td><strong>{m.name}</strong><div className="admin-muted">{m.email}</div><div className="admin-muted">{m.phone}</div></td><td>{m.subject}</td><td style={{minWidth:260}}>{m.message}</td><td><span className={`admin-badge ${m.status === 'New' ? 'warning' : m.status === 'Closed' ? 'muted' : 'success'}`}>{m.status}</span></td><td><div className="admin-actions"><select className="form-select-brand" style={{minWidth:130,padding:'8px 10px'}} value={m.status} disabled={busyId===m._id} onChange={(e)=>setStatus(m._id,e.target.value)}>{STATUSES.map(s=><option key={s} value={s}>{s}</option>)}</select><button className="admin-btn danger" disabled={busyId===m._id} onClick={()=>remove(m._id)}>Delete</button></div></td></tr>))}
        </tbody></table></div>)}
      </div>
    </div>
  );
}
