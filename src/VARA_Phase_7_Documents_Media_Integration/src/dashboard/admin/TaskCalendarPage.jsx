import { useCallback, useEffect, useMemo, useState } from 'react';
import { addTaskComment, assignTask, createTask, deleteTask, getCalendarEvents, getTaskComments, getTaskStats, getTasks, updateTask, updateTaskStatus } from '../../api/tasksApi';
import { getProjects } from '../../api/projectsApi';
import { getTeamMembers } from '../../api/managementApi';
import './TaskCalendarPage.css';

const STATUSES = ['todo', 'in_progress', 'review', 'completed', 'blocked'];
const PRIORITIES = ['low', 'medium', 'high', 'urgent'];
const emptyForm = { title: '', description: '', projectId: '', assignedTo: [], priority: 'medium', status: 'todo', startDate: '', dueDate: '' };
const unwrap = (r) => r?.data?.data ?? r?.data ?? {};
const listFrom = (value, keys) => { for (const key of keys) if (Array.isArray(value?.[key])) return value[key]; return Array.isArray(value) ? value : []; };
const idOf = (x) => x?._id || x?.id || '';
const dateInput = (value) => value ? new Date(value).toISOString().slice(0, 10) : '';
const pretty = (value = '') => value.replaceAll('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export default function TaskCalendarPage() {
  const [tab, setTab] = useState('tasks');
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [team, setTeam] = useState([]);
  const [stats, setStats] = useState({});
  const [events, setEvents] = useState([]);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [commentTask, setCommentTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState('');
  const [month, setMonth] = useState(new Date());

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [taskRes, statRes, projectRes, teamRes] = await Promise.all([
        getTasks({ page: 1, limit: 100 }),
        getTaskStats(),
        getProjects({ page: 1, limit: 100 }),
        getTeamMembers({ page: 1, limit: 100 })
      ]);
      const taskData = unwrap(taskRes);
      setTasks(listFrom(taskData, ['tasks', 'items', 'results']));
      const statsData = unwrap(statRes);
      setStats(statsData?.stats || statsData);

      // Match the exact response shape used by ProjectManagementPage: data.data.projects.
      const projectData = projectRes?.data?.data || {};
      setProjects(listFrom(projectData, ['projects', 'items', 'results']));

      // Match the management API response shape: data.data.users.
      const teamData = teamRes?.data?.data || {};
      setTeam(listFrom(teamData, ['team', 'users', 'items', 'results']));
    } catch (e) {
      console.error('Task page data loading failed:', e);
      setError(e?.response?.data?.message || 'Unable to load task data. Check API connection and permissions.');
    }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const loadCalendar = useCallback(async () => {
    const from = new Date(month.getFullYear(), month.getMonth(), 1);
    const to = new Date(month.getFullYear(), month.getMonth() + 1, 0, 23, 59, 59);
    try { const r = await getCalendarEvents({ from: from.toISOString(), to: to.toISOString() }); setEvents(listFrom(unwrap(r), ['events', 'items'])); }
    catch (e) { setError(e?.response?.data?.message || 'Unable to load calendar events.'); }
  }, [month]);
  useEffect(() => { if (tab === 'calendar') loadCalendar(); }, [tab, loadCalendar]);

  const filtered = useMemo(() => tasks.filter(t => `${t.title || ''} ${t.description || ''}`.toLowerCase().includes(query.toLowerCase()) && (statusFilter === 'all' || t.status === statusFilter)), [tasks, query, statusFilter]);
  const openCreate = () => { setEditing(null); setForm({ ...emptyForm, projectId: idOf(projects[0]) }); setModal(true); };
  const openEdit = (task) => { setEditing(task); setForm({ title: task.title || '', description: task.description || '', projectId: idOf(task.project) || task.projectId || '', assignedTo: (task.assignedTo || []).map(x => typeof x === 'string' ? x : idOf(x)), priority: task.priority || 'medium', status: task.status || 'todo', startDate: dateInput(task.startDate), dueDate: dateInput(task.dueDate) }); setModal(true); };
  const submit = async (e) => { e.preventDefault(); setSaving(true); setError(''); setNotice('');
    const payload = { ...form, startDate: form.startDate || null, dueDate: form.dueDate || null };
    try { if (editing) { const { projectId, ...updates } = payload; await updateTask(idOf(editing), updates); } else await createTask(payload); setModal(false); setNotice(editing ? 'Task updated successfully.' : 'Task created successfully.'); await load(); }
    catch (err) { setError(err?.response?.data?.message || 'Unable to save task. Please check required fields.'); }
    finally { setSaving(false); }
  };
  const changeStatus = async (task, status) => { try { await updateTaskStatus(idOf(task), status); setNotice('Task status updated.'); await load(); } catch (e) { setError(e?.response?.data?.message || 'Status update failed.'); } };
  const remove = async (task) => { if (!window.confirm(`Delete task “${task.title}”?`)) return; try { await deleteTask(idOf(task)); setNotice('Task deleted.'); await load(); } catch (e) { setError(e?.response?.data?.message || 'Delete failed.'); } };
  const openComments = async (task) => { setCommentTask(task); try { const r = await getTaskComments(idOf(task)); setComments(listFrom(unwrap(r), ['comments', 'items'])); } catch { setComments([]); } };
  const sendComment = async (e) => { e.preventDefault(); if (!comment.trim()) return; try { await addTaskComment(idOf(commentTask), comment.trim()); setComment(''); const r = await getTaskComments(idOf(commentTask)); setComments(listFrom(unwrap(r), ['comments', 'items'])); } catch (e2) { setError(e2?.response?.data?.message || 'Comment could not be added.'); } };
  const monthLabel = month.toLocaleDateString('en', { month: 'long', year: 'numeric' });
  const calendarCells = useMemo(() => { const first = new Date(month.getFullYear(), month.getMonth(), 1).getDay(); const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate(); return [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]; }, [month]);
  const eventDate = (e) => dateInput(e.startDate || e.dueDate || e.date || e.start);

  return <main className="vara-workspace">
    <header className="vara-workspace-head"><div><span className="vara-kicker">VARA / WORKSPACE</span><h1>Tasks & Calendar</h1><p>Coordinate project work, team responsibilities and important dates.</p></div><button className="vara-primary" onClick={openCreate}>＋ Create Task</button></header>
    {error && <div className="vara-alert error">{error}</div>}{notice && <div className="vara-alert success">{notice}</div>}
    <section className="vara-stat-grid">{[['Total Tasks', stats.totalTasks ?? stats.total ?? tasks.length], ['To Do', stats.todo ?? tasks.filter(t=>t.status==='todo').length], ['In Progress', stats.inProgress ?? stats.in_progress ?? tasks.filter(t=>t.status==='in_progress').length], ['Completed', stats.completed ?? tasks.filter(t=>t.status==='completed').length]].map(([label,value])=><article className="vara-stat" key={label}><span>{label}</span><strong>{value}</strong></article>)}</section>
    <nav className="vara-tabs"><button className={tab==='tasks'?'active':''} onClick={()=>setTab('tasks')}>Task Directory</button><button className={tab==='calendar'?'active':''} onClick={()=>setTab('calendar')}>Calendar</button></nav>
    {tab === 'tasks' ? <><div className="vara-toolbar"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tasks..."/><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option value="all">All statuses</option>{STATUSES.map(s=><option key={s} value={s}>{pretty(s)}</option>)}</select><button className="vara-secondary" onClick={load}>Refresh</button></div>
      {loading ? <div className="vara-empty">Loading tasks…</div> : <div className="vara-table-wrap"><table className="vara-table"><thead><tr><th>Task</th><th>Project</th><th>Assignees</th><th>Priority</th><th>Due date</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filtered.map(task=><tr key={idOf(task)}><td><b>{task.title}</b><small>{task.description}</small></td><td>{task.project?.name || task.project?.title || projects.find(p=>idOf(p)===(task.projectId || idOf(task.project)))?.name || '—'}</td><td>{(task.assignedTo || []).map(x=>typeof x==='string' ? team.find(u=>idOf(u)===x)?.name || x.slice(-5) : x.name || x.fullName || 'Member').join(', ') || 'Unassigned'}</td><td><span className={`vara-pill ${task.priority}`}>{pretty(task.priority || 'medium')}</span></td><td>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}</td><td><select aria-label="Task status" value={task.status || 'todo'} onChange={e=>changeStatus(task,e.target.value)}>{STATUSES.map(s=><option key={s} value={s}>{pretty(s)}</option>)}</select></td><td><div className="vara-actions"><button onClick={()=>openEdit(task)}>Edit</button><button onClick={()=>openComments(task)}>Comments</button><button className="danger" onClick={()=>remove(task)}>Delete</button></div></td></tr>)}</tbody></table>{!filtered.length && <div className="vara-empty">No tasks found.</div>}</div>}</>
    : <section className="vara-calendar"><div className="vara-calendar-head"><button onClick={()=>setMonth(new Date(month.getFullYear(),month.getMonth()-1,1))}>‹</button><h2>{monthLabel}</h2><button onClick={()=>setMonth(new Date(month.getFullYear(),month.getMonth()+1,1))}>›</button></div><div className="vara-calendar-grid">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><b key={d}>{d}</b>)}{calendarCells.map((day,i)=><article key={i} className="vara-calendar-day">{day && <><strong>{day}</strong>{events.filter(e=>eventDate(e)===`${month.getFullYear()}-${String(month.getMonth()+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`).slice(0,3).map((e,j)=><span key={idOf(e)||j}>{e.title || e.name || 'Calendar event'}</span>)}</>}</article>)}</div><p className="vara-calendar-note">Calendar displays events returned by your existing GET /api/calendar endpoint. Event creation and editing require additional backend routes.</p></section>}
    {modal && <div className="vara-modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false)}}><form className="vara-modal" onSubmit={submit}><div className="vara-modal-head"><div><span className="vara-kicker">TASK DETAILS</span><h2>{editing?'Edit Task':'Create Task'}</h2></div><button type="button" onClick={()=>setModal(false)}>×</button></div><label>Task title<input required minLength="2" maxLength="180" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label><label>Description<textarea maxLength="5000" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><label>Project<select required value={form.projectId} onChange={e=>setForm({...form,projectId:e.target.value})}><option value="">{projects.length ? 'Select project' : 'No projects available'}</option>{projects.map(p=><option key={idOf(p)} value={idOf(p)}>{p.name || p.title || 'Untitled project'}</option>)}</select></label><label>Assign team members<select multiple value={form.assignedTo} onChange={e=>setForm({...form,assignedTo:[...e.target.selectedOptions].map(o=>o.value)})}>{team.map(u=><option key={idOf(u)} value={idOf(u)}>{u.name || u.fullName || u.email}</option>)}</select><small>Use Ctrl or Command to select multiple members.</small></label><div className="vara-form-row"><label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>{PRIORITIES.map(p=><option key={p} value={p}>{pretty(p)}</option>)}</select></label><label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{STATUSES.map(s=><option key={s} value={s}>{pretty(s)}</option>)}</select></label></div><div className="vara-form-row"><label>Start date<input type="date" value={form.startDate} onChange={e=>setForm({...form,startDate:e.target.value})}/></label><label>Due date<input type="date" value={form.dueDate} min={form.startDate || undefined} onChange={e=>setForm({...form,dueDate:e.target.value})}/></label></div><div className="vara-modal-actions"><button type="button" className="vara-secondary" onClick={()=>setModal(false)}>Cancel</button><button className="vara-primary" disabled={saving}>{saving?'Saving…':editing?'Save changes':'Create task'}</button></div></form></div>}
    {commentTask && <div className="vara-modal-backdrop"><section className="vara-modal"><div className="vara-modal-head"><h2>Task comments</h2><button onClick={()=>setCommentTask(null)}>×</button></div><div className="vara-comment-list">{comments.map((c,i)=><article key={idOf(c)||i}><b>{c.user?.name || c.author?.name || 'Team member'}</b><p>{c.message}</p><small>{c.createdAt ? new Date(c.createdAt).toLocaleString() : ''}</small></article>)}{!comments.length && <p>No comments yet.</p>}</div><form onSubmit={sendComment}><label>Add a comment<textarea value={comment} onChange={e=>setComment(e.target.value)} maxLength="3000" required/></label><div className="vara-modal-actions"><button type="button" className="vara-secondary" onClick={()=>setCommentTask(null)}>Close</button><button className="vara-primary">Send comment</button></div></form></section></div>}
  </main>;
}
