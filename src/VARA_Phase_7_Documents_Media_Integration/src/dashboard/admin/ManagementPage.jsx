import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Users, UserRound, RefreshCw, Pencil, UserCheck, UserX, Trash2, X, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { createManagedUser, deleteManagedUser, getClients, getTeamMembers, updateManagedUser, updateManagedUserStatus } from "../../api/managementApi";
import "./ManagementPage.css";

const emptyForm = { name: "", email: "", password: "", role: "client" };
const messageFrom = (error) => error?.response?.data?.message || error?.message || "Something went wrong. Please try again.";

export default function ManagementPage({ type = "clients" }) {
  const isClients = type === "clients";
  const title = isClients ? "Client Management" : "Team Management";
  const subtitle = isClients ? "Manage client accounts and access." : "Manage your studio team and account access.";
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const canDelete = user?.role === "super_admin";

  const loadUsers = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const params = { page, limit: 10, search: search.trim() };
      if (status !== "all") params.isActive = status === "active" ? "true" : "false";
      const response = isClients ? await getClients(params) : await getTeamMembers(params);
      const result = response.data?.data || {};
      setUsers(result.users || []);
      setPagination(result.pagination || { page, limit: 10, total: 0, totalPages: 1 });
    } catch (err) { setError(messageFrom(err)); }
    finally { setLoading(false); }
  }, [isClients, page, search, status]);

  useEffect(() => { loadUsers(); }, [loadUsers]);
  const activeCount = useMemo(() => users.filter((item) => item.isActive).length, [users]);
  const openCreate = () => { setEditing(null); setForm({ ...emptyForm, role: isClients ? "client" : "team" }); setModal(true); setError(""); };
  const openEdit = (item) => { setEditing(item); setForm({ name: item.name || "", email: item.email || "", password: "", role: item.role }); setModal(true); setError(""); };
  const closeModal = () => { setModal(false); setEditing(null); setForm(emptyForm); };
  const submit = async (event) => {
    event.preventDefault(); setSaving(true); setError(""); setNotice("");
    try {
      if (editing) await updateManagedUser(editing._id || editing.id, { name: form.name.trim(), email: form.email.trim() });
      else await createManagedUser({ name: form.name.trim(), email: form.email.trim(), password: form.password, role: isClients ? "client" : "team" });
      closeModal(); setNotice(editing ? "Account details updated." : "Account created successfully."); await loadUsers();
    } catch (err) { setError(messageFrom(err)); }
    finally { setSaving(false); }
  };
  const toggleStatus = async (item) => {
    const id = item._id || item.id;
    setBusyId(id); setError(""); setNotice("");
    try { await updateManagedUserStatus(id, !item.isActive); setNotice(`Account ${item.isActive ? "deactivated" : "activated"}.`); await loadUsers(); }
    catch (err) { setError(messageFrom(err)); }
    finally { setBusyId(""); }
  };
  const removeUser = async (item) => {
    if (!canDelete) return;
    if (!window.confirm(`Delete ${item.name}'s account? This action cannot be undone.`)) return;
    const id = item._id || item.id; setBusyId(id); setError(""); setNotice("");
    try { await deleteManagedUser(id); setNotice("Account deleted successfully."); if (users.length === 1 && page > 1) setPage(page - 1); else await loadUsers(); }
    catch (err) { setError(messageFrom(err)); }
    finally { setBusyId(""); }
  };

  return <main className="vara-management">
    <div className="vara-management-top"><Link to="/admin" className="vara-back"><ArrowLeft size={16}/> Admin dashboard</Link><span className="vara-management-kicker">PEOPLE & ACCESS</span></div>
    <header className="vara-management-header"><div><p className="vara-management-eyebrow">VARA STUDIO / ADMINISTRATION</p><h1>{title}</h1><p>{subtitle}</p></div><button className="vara-primary-btn" onClick={openCreate}><Plus size={17}/> Add {isClients ? "client" : "team member"}</button></header>
    <section className="vara-management-stats"><article><span>{isClients ? "CLIENT ACCOUNTS" : "TEAM ACCOUNTS"}</span><strong>{pagination.total}</strong><small>Total registered</small></article><article><span>ACTIVE ON THIS PAGE</span><strong>{activeCount}</strong><small>Currently enabled</small></article><article><span>INACTIVE ON THIS PAGE</span><strong>{users.length - activeCount}</strong><small>Currently disabled</small></article></section>
    <section className="vara-management-panel"><div className="vara-management-toolbar"><div><h2>{isClients ? "Client directory" : "Team directory"}</h2><p>Search, review and manage account access.</p></div><button className="vara-icon-btn" onClick={loadUsers} disabled={loading} aria-label="Refresh list"><RefreshCw size={17}/></button></div>
      <div className="vara-management-filters"><label className="vara-search"><Search size={17}/><input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search by name or email"/></label><select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Filter account status"><option value="all">All statuses</option><option value="active">Active</option><option value="inactive">Inactive</option></select></div>
      {error && <div className="vara-alert vara-alert-error">{error}</div>}{notice && <div className="vara-alert vara-alert-success">{notice}</div>}
      <div className="vara-table-wrap"><table className="vara-people-table"><thead><tr><th>PERSON</th><th>ROLE</th><th>STATUS</th><th>JOINED</th><th className="vara-actions-head">ACTIONS</th></tr></thead><tbody>
        {loading ? <tr><td colSpan="5" className="vara-empty">Loading accounts…</td></tr> : users.length === 0 ? <tr><td colSpan="5" className="vara-empty"><Users size={25}/><strong>No accounts found</strong><span>Try changing your search or filters.</span></td></tr> : users.map((item) => <tr key={item._id || item.id}><td><div className="vara-person-cell"><span className="vara-person-avatar">{(item.name || "U").trim().charAt(0).toUpperCase()}</span><div><strong>{item.name}</strong><small>{item.email}</small></div></div></td><td><span className="vara-role-pill">{item.role === "client" ? "Client" : "Team"}</span></td><td><span className={`vara-status-pill ${item.isActive ? "is-active" : "is-inactive"}`}><i/>{item.isActive ? "Active" : "Inactive"}</span></td><td>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "—"}</td><td><div className="vara-row-actions"><button title="Edit account" onClick={() => openEdit(item)} disabled={busyId === (item._id || item.id)}><Pencil size={15}/></button><button title={item.isActive ? "Deactivate account" : "Activate account"} onClick={() => toggleStatus(item)} disabled={busyId === (item._id || item.id)}>{item.isActive ? <UserX size={15}/> : <UserCheck size={15}/>}</button>{canDelete && <button className="is-danger" title="Delete account" onClick={() => removeUser(item)} disabled={busyId === (item._id || item.id)}><Trash2 size={15}/></button>}</div></td></tr>)}
      </tbody></table></div>
      <footer className="vara-management-pagination"><span>Showing {users.length ? (page - 1) * 10 + 1 : 0} to {(page - 1) * 10 + users.length} of {pagination.total}</span><div><button disabled={page <= 1 || loading} onClick={() => setPage((v) => v - 1)} aria-label="Previous page"><ChevronLeft size={17}/></button><span>Page {page} of {Math.max(pagination.totalPages || 1, 1)}</span><button disabled={page >= (pagination.totalPages || 1) || loading} onClick={() => setPage((v) => v + 1)} aria-label="Next page"><ChevronRight size={17}/></button></div></footer>
    </section>
    {modal && <div className="vara-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) closeModal(); }}><section className="vara-modal" role="dialog" aria-modal="true" aria-labelledby="vara-modal-title"><div className="vara-modal-heading"><div><span>ACCOUNT DETAILS</span><h2 id="vara-modal-title">{editing ? "Edit account" : `Add ${isClients ? "client" : "team member"}`}</h2></div><button onClick={closeModal} aria-label="Close"><X size={19}/></button></div><form onSubmit={submit}><label>Full name<input required minLength="2" maxLength="100" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}/></label><label>Email address<input required type="email" maxLength="160" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}/></label>{!editing && <label>Temporary password<input required type="password" minLength="12" maxLength="128" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}/><small>Use at least 12 characters. Share securely with the account holder.</small></label>}{error && <div className="vara-alert vara-alert-error">{error}</div>}<div className="vara-modal-actions"><button type="button" className="vara-secondary-btn" onClick={closeModal}>Cancel</button><button type="submit" className="vara-primary-btn" disabled={saving}>{saving ? "Saving…" : editing ? "Save changes" : "Create account"}</button></div></form></section></div>}
  </main>;
}
