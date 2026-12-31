import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Search, RefreshCw, Pencil, Trash2, X, FolderKanban, CalendarDays, MapPin, Users } from "lucide-react";
import { getProjects, getProjectStats, createProject, updateProject, updateProjectStatus, deleteProject } from "../../api/projectsApi";
import { getClients, getTeamMembers } from "../../api/managementApi";
import "./ProjectManagementPage.css";

const EMPTY = { name: "", description: "", projectType: "residential", location: "", address: "", startDate: "", expectedCompletionDate: "", budget: "", coverImage: "", status: "planning", clientId: "", teamMemberIds: [] };
const STATUSES = ["planning", "not_started", "in_progress", "on_hold", "completed", "cancelled"];
const label = (value = "") => value.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
const messageFrom = (error) => error?.response?.data?.message || error?.message || "Something went wrong. Please try again.";
const dateInput = (value) => value ? new Date(value).toISOString().slice(0, 10) : "";

export default function ProjectManagementPage() {
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState({ total: 0, planning: 0, in_progress: 0, completed: 0 });
  const [clients, setClients] = useState([]);
  const [team, setTeam] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 1 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const params = { page, limit: 10, search: search.trim() };
      if (status !== "all") params.status = status;
      const [projectResponse, statsResponse] = await Promise.all([getProjects(params), getProjectStats()]);
      const result = projectResponse.data?.data || {};
      setProjects(result.projects || []);
      setPagination(result.pagination || { page, total: 0, totalPages: 1 });
      setStats(statsResponse.data?.data || { total: 0, planning: 0, in_progress: 0, completed: 0 });
    } catch (err) { setError(messageFrom(err)); }
    finally { setLoading(false); }
  }, [page, search, status]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    Promise.all([getClients({ page: 1, limit: 100 }), getTeamMembers({ page: 1, limit: 100 })])
      .then(([clientRes, teamRes]) => {
        setClients(clientRes.data?.data?.users || []);
        setTeam(teamRes.data?.data?.users || []);
      })
      .catch((err) => setError(messageFrom(err)));
  }, []);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setError(""); setModal(true); };
  const openEdit = (project) => {
    setEditing(project);
    setForm({ name: project.name || "", description: project.description || "", projectType: project.projectType || "other", location: project.location || "", address: project.address || "", startDate: dateInput(project.startDate), expectedCompletionDate: dateInput(project.expectedCompletionDate), budget: project.budget ?? "", coverImage: project.coverImage || "", status: project.status || "planning", clientId: project.client?._id || "", teamMemberIds: (project.teamMembers || []).map((member) => member._id) });
    setError(""); setModal(true);
  };
  const closeModal = () => { setModal(false); setEditing(null); setForm(EMPTY); };
  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const submit = async (event) => {
    event.preventDefault(); setSaving(true); setError(""); setNotice("");
    const payload = { ...form, name: form.name.trim(), budget: Number(form.budget || 0), startDate: form.startDate || null, expectedCompletionDate: form.expectedCompletionDate || null, clientId: form.clientId || null };
    try {
      if (editing) await updateProject(editing._id, payload); else await createProject(payload);
      closeModal(); setNotice(editing ? "Project details updated." : "Project created successfully."); await load();
    } catch (err) { setError(messageFrom(err)); }
    finally { setSaving(false); }
  };
  const changeStatus = async (project, nextStatus) => {
    setBusyId(project._id); setError(""); setNotice("");
    try { await updateProjectStatus(project._id, nextStatus); setNotice("Project status updated."); await load(); }
    catch (err) { setError(messageFrom(err)); }
    finally { setBusyId(""); }
  };
  const remove = async (project) => {
    if (!window.confirm(`Delete project “${project.name}”? This cannot be undone.`)) return;
    setBusyId(project._id); setError(""); setNotice("");
    try { await deleteProject(project._id); setNotice("Project deleted successfully."); if (projects.length === 1 && page > 1) setPage((p) => p - 1); else await load(); }
    catch (err) { setError(messageFrom(err)); }
    finally { setBusyId(""); }
  };
  const activeCount = useMemo(() => projects.filter((p) => p.status === "in_progress").length, [projects]);

  return <main className="vara-projects-admin">
    <div className="vpa-top"><Link to="/admin" className="vpa-back"><ArrowLeft size={16}/> Admin dashboard</Link><span>PROJECT OPERATIONS</span></div>
    <header className="vpa-header"><div><p>VARA STUDIO / ADMINISTRATION</p><h1>Project Management</h1><span>Organise projects, clients, timelines and delivery progress.</span></div><button className="vpa-primary" onClick={openCreate}><Plus size={17}/> Create project</button></header>
    <section className="vpa-stats"><article><span>TOTAL PROJECTS</span><strong>{stats.total ?? 0}</strong><small>Across the studio</small></article><article><span>IN PROGRESS</span><strong>{stats.in_progress ?? activeCount}</strong><small>Currently underway</small></article><article><span>IN PLANNING</span><strong>{stats.planning ?? 0}</strong><small>Preparing to begin</small></article><article><span>COMPLETED</span><strong>{stats.completed ?? 0}</strong><small>Delivered projects</small></article></section>
    <section className="vpa-panel"><div className="vpa-toolbar"><div><h2>Project directory</h2><p>Review and manage your studio projects.</p></div><button className="vpa-icon" onClick={load} disabled={loading} aria-label="Refresh projects"><RefreshCw size={17}/></button></div>
      <div className="vpa-filters"><label><Search size={17}/><input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search project or location"/></label><select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="all">All statuses</option>{STATUSES.map((item) => <option key={item} value={item}>{label(item)}</option>)}</select></div>
      {error && <div className="vpa-alert error">{error}</div>}{notice && <div className="vpa-alert success">{notice}</div>}
      <div className="vpa-table-wrap"><table><thead><tr><th>PROJECT</th><th>CLIENT</th><th>TYPE</th><th>TIMELINE</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>
        {loading ? <tr><td colSpan="6" className="vpa-empty">Loading projects…</td></tr> : projects.length === 0 ? <tr><td colSpan="6" className="vpa-empty"><FolderKanban size={26}/><strong>No projects found</strong><span>Create a project or adjust your filters.</span></td></tr> : projects.map((project) => <tr key={project._id}><td><div className="vpa-project-name"><span>{project.coverImage ? <img src={project.coverImage} alt=""/> : <FolderKanban size={18}/>}</span><div><strong>{project.name}</strong><small><MapPin size={12}/>{project.location || "Location not set"}</small></div></div></td><td>{project.client?.name || "Unassigned"}</td><td>{label(project.projectType)}</td><td>{project.startDate ? new Date(project.startDate).toLocaleDateString() : "Not set"}<small className="vpa-due">{project.expectedCompletionDate ? `Due ${new Date(project.expectedCompletionDate).toLocaleDateString()}` : "No due date"}</small></td><td><select className={`vpa-status status-${project.status}`} value={project.status} disabled={busyId === project._id} onChange={(e) => changeStatus(project, e.target.value)}>{STATUSES.map((item) => <option key={item} value={item}>{label(item)}</option>)}</select></td><td><div className="vpa-actions"><button title="Edit project" onClick={() => openEdit(project)}><Pencil size={15}/></button><button title="Delete project" className="danger" onClick={() => remove(project)} disabled={busyId === project._id}><Trash2 size={15}/></button></div></td></tr>)}
      </tbody></table></div>
      <footer className="vpa-pagination"><span>Showing {projects.length ? (page - 1) * 10 + 1 : 0} to {(page - 1) * 10 + projects.length} of {pagination.total || 0}</span><div><button disabled={page <= 1 || loading} onClick={() => setPage((p) => p - 1)}>Previous</button><span>Page {page} of {Math.max(pagination.totalPages || 1, 1)}</span><button disabled={page >= (pagination.totalPages || 1) || loading} onClick={() => setPage((p) => p + 1)}>Next</button></div></footer>
    </section>
    {modal && <div className="vpa-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) closeModal(); }}><section className="vpa-modal" role="dialog" aria-modal="true" aria-labelledby="vpa-modal-title"><div className="vpa-modal-head"><div><span>PROJECT DETAILS</span><h2 id="vpa-modal-title">{editing ? "Edit project" : "Create project"}</h2></div><button onClick={closeModal} aria-label="Close"><X size={19}/></button></div><form onSubmit={submit}>
      <label>Project name<input required minLength="2" maxLength="160" value={form.name} onChange={(e) => setField("name", e.target.value)}/></label>
      <label>Description<textarea maxLength="5000" rows="3" value={form.description} onChange={(e) => setField("description", e.target.value)}/></label>
      <div className="vpa-form-grid"><label>Project type<select value={form.projectType} onChange={(e) => setField("projectType", e.target.value)}>{["residential", "commercial", "interior", "architecture", "renovation", "other"].map((v) => <option key={v} value={v}>{label(v)}</option>)}</select></label><label>Status<select value={form.status} onChange={(e) => setField("status", e.target.value)}>{STATUSES.map((v) => <option key={v} value={v}>{label(v)}</option>)}</select></label></div>
      <div className="vpa-form-grid"><label>Location<input value={form.location} onChange={(e) => setField("location", e.target.value)} maxLength="250"/></label><label>Budget<input type="number" min="0" step="0.01" value={form.budget} onChange={(e) => setField("budget", e.target.value)}/></label></div>
      <label>Full address<input value={form.address} onChange={(e) => setField("address", e.target.value)} maxLength="500"/></label>
      <div className="vpa-form-grid"><label>Start date<input type="date" value={form.startDate} onChange={(e) => setField("startDate", e.target.value)}/></label><label>Expected completion<input type="date" min={form.startDate || undefined} value={form.expectedCompletionDate} onChange={(e) => setField("expectedCompletionDate", e.target.value)}/></label></div>
      <label>Cover image URL<input type="url" placeholder="https://…" value={form.coverImage} onChange={(e) => setField("coverImage", e.target.value)}/></label>
      <label>Assign client<select value={form.clientId} onChange={(e) => setField("clientId", e.target.value)}><option value="">No client assigned</option>{clients.filter((c) => c.isActive).map((c) => <option key={c._id} value={c._id}>{c.name} · {c.email}</option>)}</select></label>
      <fieldset><legend><Users size={15}/> Assign team members</legend><div className="vpa-team-options">{team.filter((m) => m.isActive).length ? team.filter((m) => m.isActive).map((member) => <label key={member._id}><input type="checkbox" checked={form.teamMemberIds.includes(member._id)} onChange={(e) => setField("teamMemberIds", e.target.checked ? [...form.teamMemberIds, member._id] : form.teamMemberIds.filter((id) => id !== member._id))}/>{member.name}</label>) : <small>No active team members available.</small>}</div></fieldset>
      {error && <div className="vpa-alert error">{error}</div>}<div className="vpa-modal-actions"><button type="button" className="vpa-secondary" onClick={closeModal}>Cancel</button><button type="submit" className="vpa-primary" disabled={saving}>{saving ? "Saving…" : editing ? "Save changes" : "Create project"}</button></div>
    </form></section></div>}
  </main>;
}
