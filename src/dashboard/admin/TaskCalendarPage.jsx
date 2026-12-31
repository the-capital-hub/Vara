
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  addTaskComment, createTask, deleteTask, getCalendarEvents,
  getTaskComments, getTaskStats, getTasks, updateTask,
  updateTaskStatus
} from "../../api/tasksApi";
import { getProjects } from "../../api/projectsApi";
import { getTeamMembers } from "../../api/managementApi";
import {
  LayoutDashboard, Users, UserRound, FolderKanban, ListTodo,
  CalendarDays, FileText, Settings, CircleHelp, Bell, Search,
  Plus, ChevronDown, Menu, X, Clock3, CircleCheck, Circle,
  Eye, MessageSquare, Pencil, Trash2, ChevronLeft, ChevronRight,
  AlertCircle, RefreshCw, MapPin, Calendar, UserRoundCheck
} from "lucide-react";
import "./TaskCalendarPage.css";

const STATUSES = ["todo", "in_progress", "review", "completed", "blocked"];
const PRIORITIES = ["low", "medium", "high", "urgent"];

const emptyForm = {
  title: "",
  description: "",
  projectId: "",
  assignedTo: [],
  priority: "medium",
  status: "todo",
  startDate: "",
  dueDate: ""
};

const unwrap = r => r?.data?.data ?? r?.data ?? {};

const listFrom = (value, keys) => {
  for (const key of keys) {
    if (Array.isArray(value?.[key])) return value[key];
  }
  return Array.isArray(value) ? value : [];
};

const idOf = item => item?._id || item?.id || "";

const pretty = value =>
  String(value || "").replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());

const dateInput = value =>
  value ? new Date(value).toISOString().slice(0, 10) : "";

const formatDate = value =>
  value
    ? new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      })
    : "Not scheduled";

const NAVIGATION = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin" },
  { label: "Clients", icon: Users, path: "/admin/clients" },
  { label: "Team", icon: UserRound, path: "/admin/team" },
  { label: "Projects", icon: FolderKanban, path: "/admin/projects" },
  { label: "Tasks", icon: ListTodo, path: "/admin/tasks" },
  { label: "Calendar", icon: CalendarDays, path: "/admin/calendar" },
  { label: "Documents", icon: FileText, path: "/admin/documents" }
];

const COLUMNS = [
  { status: "todo", label: "To Do", icon: Circle, tone: "todo" },
  { status: "in_progress", label: "In Progress", icon: Clock3, tone: "progress" },
  { status: "review", label: "Review", icon: Eye, tone: "review" },
  { status: "completed", label: "Completed", icon: CircleCheck, tone: "completed" }
];

export default function TaskCalendarPage() {
  const [tab, setTab] = useState("tasks");
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [team, setTeam] = useState([]);
  const [stats, setStats] = useState({});
  const [events, setEvents] = useState([]);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [commentTask, setCommentTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");

  const [month, setMonth] = useState(new Date());
  const [mobileMenu, setMobileMenu] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [taskRes, statRes, projectRes, teamRes] = await Promise.all([
        getTasks({ page: 1, limit: 100 }),
        getTaskStats(),
        getProjects({ page: 1, limit: 100 }),
        getTeamMembers({ page: 1, limit: 100 })
      ]);

      const taskData = unwrap(taskRes);
      setTasks(listFrom(taskData, ["tasks", "items", "results"]));

      const statsData = unwrap(statRes);
      setStats(statsData?.stats || statsData);

      const projectData = projectRes?.data?.data || {};
      setProjects(listFrom(projectData, ["projects", "items", "results"]));

      const teamData = teamRes?.data?.data || {};
      setTeam(listFrom(teamData, ["team", "users", "items", "results"]));
    } catch (e) {
      console.error("Task page data loading failed:", e);
      setError(
        e?.response?.data?.message ||
        "Unable to load task data. Check API connection and permissions."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const loadCalendar = useCallback(async () => {
    const from = new Date(month.getFullYear(), month.getMonth(), 1);
    const to = new Date(
      month.getFullYear(), month.getMonth() + 1, 0, 23, 59, 59
    );

    try {
      const response = await getCalendarEvents({
        from: from.toISOString(),
        to: to.toISOString()
      });
      setEvents(listFrom(unwrap(response), ["events", "items"]));
    } catch (e) {
      setError(e?.response?.data?.message || "Unable to load calendar events.");
    }
  }, [month]);

  useEffect(() => {
    if (tab === "calendar") loadCalendar();
  }, [tab, loadCalendar]);

  const getAssigneeIds = task =>
    (task.assignedTo || []).map(item =>
      typeof item === "string" ? item : idOf(item)
    );

  const filtered = useMemo(() => {
    return tasks.filter(task => {
      const text = `${task.title || ""} ${task.description || ""}`.toLowerCase();
      const matchesSearch = text.includes(query.toLowerCase());
      const matchesStatus = statusFilter === "all" || task.status === statusFilter;
      const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
      const matchesProject = projectFilter === "all" ||
        (task.projectId || idOf(task.project)) === projectFilter;
      const matchesAssignee = assigneeFilter === "all" ||
        getAssigneeIds(task).includes(assigneeFilter);

      return matchesSearch && matchesStatus &&
        matchesPriority && matchesProject && matchesAssignee;
    });
  }, [tasks, query, statusFilter, priorityFilter, projectFilter, assigneeFilter]);

  const openCreate = status => {
    setEditing(null);
    setForm({
      ...emptyForm,
      projectId: idOf(projects[0]),
      status: status || "todo"
    });
    setModal(true);
  };

  const openEdit = task => {
    setEditing(task);
    setForm({
      title: task.title || "",
      description: task.description || "",
      projectId: idOf(task.project) || task.projectId || "",
      assignedTo: getAssigneeIds(task),
      priority: task.priority || "medium",
      status: task.status || "todo",
      startDate: dateInput(task.startDate),
      dueDate: dateInput(task.dueDate)
    });
    setModal(true);
  };

  const submit = async e => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    const payload = {
      ...form,
      startDate: form.startDate || null,
      dueDate: form.dueDate || null
    };

    try {
      if (editing) {
        const { projectId, ...updates } = payload;
        await updateTask(idOf(editing), updates);
      } else {
        await createTask(payload);
      }

      setModal(false);
      setNotice(editing ? "Task updated successfully." : "Task created successfully.");
      await load();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Unable to save task. Please check required fields."
      );
    } finally {
      setSaving(false);
    }
  };

  const changeStatus = async (task, status) => {
    setError("");
    setNotice("");

    try {
      await updateTaskStatus(idOf(task), status);
      setNotice("Task status updated.");
      await load();
    } catch (e) {
      setError(e?.response?.data?.message || "Status update failed.");
    }
  };

  const remove = async task => {
    if (!window.confirm(`Delete task “${task.title}”?`)) return;

    try {
      await deleteTask(idOf(task));
      setNotice("Task deleted.");
      await load();
    } catch (e) {
      setError(e?.response?.data?.message || "Delete failed.");
    }
  };

  const openComments = async task => {
    setCommentTask(task);
    setComments([]);
    setComment("");

    try {
      const response = await getTaskComments(idOf(task));
      setComments(listFrom(unwrap(response), ["comments", "items"]));
    } catch {
      setComments([]);
    }
  };

  const sendComment = async e => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      await addTaskComment(idOf(commentTask), comment.trim());
      setComment("");
      const response = await getTaskComments(idOf(commentTask));
      setComments(listFrom(unwrap(response), ["comments", "items"]));
    } catch (e2) {
      setError(e2?.response?.data?.message || "Comment could not be added.");
    }
  };

  const projectName = task =>
    task.project?.name ||
    task.project?.title ||
    projects.find(project =>
      idOf(project) === (task.projectId || idOf(task.project))
    )?.name ||
    task.project?.title ||
    "—";

  const assigneeNames = task =>
    (task.assignedTo || []).map(item => {
      if (typeof item === "string") {
        const member = team.find(user => idOf(user) === item);
        return member?.name || member?.fullName || member?.email || item.slice(-5);
      }
      return item.name || item.fullName || item.email || "Member";
    });

  const statsCards = [
    {
      label: "Total Tasks",
      value: stats.totalTasks ?? stats.total ?? tasks.length,
      icon: FolderKanban,
      tone: "sand"
    },
    {
      label: "To Do",
      value: stats.todo ?? tasks.filter(t => t.status === "todo").length,
      icon: Circle,
      tone: "rose"
    },
    {
      label: "In Progress",
      value: stats.inProgress ?? stats.in_progress ??
        tasks.filter(t => t.status === "in_progress").length,
      icon: Clock3,
      tone: "green"
    },
    {
      label: "Completed",
      value: stats.completed ??
        tasks.filter(t => t.status === "completed").length,
      icon: CircleCheck,
      tone: "gold"
    }
  ];

  const monthLabel = month.toLocaleDateString("en", {
    month: "long",
    year: "numeric"
  });

  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const calendarCells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1)
  ];

  const eventDate = event =>
    dateInput(event.startDate || event.dueDate || event.date || event.start);

  return (
    <main className="vara-task-page">

      <aside className={`vtask-sidebar ${mobileMenu ? "is-open" : ""}`}>
        <div className="vtask-brand">
          <div className="vtask-brand-name">VARA</div>
          <p>ARCHITECTURE · INTERIORS<br />& SPATIAL DESIGN</p>
        </div>

        <button
          className="vtask-mobile-close"
          onClick={() => setMobileMenu(false)}
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>

        <nav className="vtask-navigation">
          {NAVIGATION.map(item => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setMobileMenu(false)}
                className={`vtask-nav-link ${item.label === "Tasks" ? "active" : ""}`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="vtask-sidebar-bottom">
          <Link to="/admin/settings" className="vtask-nav-link">
            <Settings size={19} /><span>Settings</span>
          </Link>
          <Link to="/admin/help" className="vtask-nav-link">
            <CircleHelp size={19} /><span>Help & Support</span>
          </Link>
        </div>
      </aside>

      <section className="vtask-main">
        <header className="vtask-topbar">
          <button
            className="vtask-menu-button"
            onClick={() => setMobileMenu(true)}
            aria-label="Open navigation"
          >
            <Menu size={22} />
          </button>

          <div className="vtask-global-search">
            <Search size={18} />
            <input placeholder="Search projects, clients, tasks or documents..." />
          </div>

          <div className="vtask-topbar-right">
            <button className="vtask-notification" aria-label="Notifications">
              <Bell size={21} /><i />
            </button>
            <div className="vtask-user">
              <div className="vtask-user-avatar">JN</div>
              <div>
                <strong>Jayant Nayan</strong>
                <span>Super Admin</span>
              </div>
              <ChevronDown size={16} />
            </div>
          </div>
        </header>

        <div className="vtask-content">
          <section className="vtask-hero">
            <div>
              <div className="vtask-breadcrumb">Admin <span>›</span> Tasks</div>
              <span className="vtask-kicker">VARA / WORKSPACE</span>
              <h1>Task Management</h1>
              <p>Coordinate project work, team responsibilities and important dates.</p>
            </div>

            <button className="vtask-add-button" onClick={() => openCreate()}>
              <Plus size={18} /> Add Task
            </button>
          </section>

          {error && (
            <div className="vtask-alert error">
              <AlertCircle size={17} /> {error}
            </div>
          )}
          {notice && (
            <div className="vtask-alert success">
              <CircleCheck size={17} /> {notice}
            </div>
          )}

          <section className="vtask-stats">
            {statsCards.map(item => {
              const Icon = item.icon;
              return (
                <article className="vtask-stat-card" key={item.label}>
                  <div className={`vtask-stat-icon ${item.tone}`}>
                    <Icon size={23} />
                  </div>
                  <div>
                    <span>{item.label}</span>
                    <strong>{loading ? "—" : item.value}</strong>
                  </div>
                </article>
              );
            })}
          </section>

          <nav className="vtask-tabs">
            <button
              className={tab === "tasks" ? "active" : ""}
              onClick={() => setTab("tasks")}
            >
              <LayoutDashboard size={17} /> Task Board
            </button>
            <button
              className={tab === "calendar" ? "active" : ""}
              onClick={() => setTab("calendar")}
            >
              <CalendarDays size={17} /> Calendar
            </button>
          </nav>

          {tab === "tasks" ? (
            <>
              <section className="vtask-filter-bar">
                <div className="vtask-filter-search">
                  <Search size={18} />
                  <input
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Search tasks..."
                  />
                </div>

                <select
                  value={projectFilter}
                  onChange={e => setProjectFilter(e.target.value)}
                >
                  <option value="all">All Projects</option>
                  {projects.map(project => (
                    <option key={idOf(project)} value={idOf(project)}>
                      {project.name || project.title}
                    </option>
                  ))}
                </select>

                <select
                  value={assigneeFilter}
                  onChange={e => setAssigneeFilter(e.target.value)}
                >
                  <option value="all">All Assignees</option>
                  {team.map(member => (
                    <option key={idOf(member)} value={idOf(member)}>
                      {member.name || member.fullName || member.email}
                    </option>
                  ))}
                </select>

                <select
                  value={priorityFilter}
                  onChange={e => setPriorityFilter(e.target.value)}
                >
                  <option value="all">All Priorities</option>
                  {PRIORITIES.map(priority => (
                    <option key={priority} value={priority}>{pretty(priority)}</option>
                  ))}
                </select>

                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  {STATUSES.map(status => (
                    <option key={status} value={status}>{pretty(status)}</option>
                  ))}
                </select>

                <button className="vtask-refresh" onClick={load} title="Refresh tasks">
                  <RefreshCw size={17} />
                </button>
              </section>

              {loading ? (
                <div className="vtask-loading">Loading tasks...</div>
              ) : (
                <section className="vtask-kanban">
                  {COLUMNS.map(column => {
                    const Icon = column.icon;
                    const columnTasks = filtered.filter(task =>
                      column.status === "todo"
                        ? task.status === "todo" || task.status === "blocked"
                        : task.status === column.status
                    );

                    return (
                      <div className={`vtask-column ${column.tone}`} key={column.status}>
                        <div className="vtask-column-heading">
                          <div className="vtask-column-title">
                            <Icon size={18} />
                            <h3>{column.label}</h3>
                            <span>{columnTasks.length}</span>
                          </div>
                          <button
                            onClick={() => openCreate(column.status)}
                            aria-label={`Add task to ${column.label}`}
                          >
                            <Plus size={18} />
                          </button>
                        </div>

                        <div className="vtask-column-content">
                          {columnTasks.map(task => {
                            const names = assigneeNames(task);

                            return (
                              <article className="vtask-task-card" key={idOf(task)}>
                                <div className="vtask-card-top">
                                  <span className={`vtask-priority ${task.priority || "medium"}`}>
                                    {pretty(task.priority || "medium")} Priority
                                  </span>
                                  <button
                                    className="vtask-edit-icon"
                                    onClick={() => openEdit(task)}
                                    title="Edit task"
                                  >
                                    <Pencil size={15} />
                                  </button>
                                </div>

                                <h4>{task.title}</h4>

                                {task.description && (
                                  <p className="vtask-description">{task.description}</p>
                                )}

                                <div className="vtask-project-line">
                                  <FolderKanban size={15} />
                                  <span>{projectName(task)}</span>
                                </div>

                                {task.status === "blocked" && (
                                  <span className="vtask-blocked-label">
                                    <AlertCircle size={13} /> Blocked
                                  </span>
                                )}

                                <div className="vtask-card-divider" />

                                <div className="vtask-card-info">
                                  <div className="vtask-assignee-line">
                                    <UserRoundCheck size={15} />
                                    <span>{names.join(", ") || "Unassigned"}</span>
                                  </div>
                                  <div className="vtask-date-line">
                                    <Calendar size={15} />
                                    <span>{formatDate(task.dueDate)}</span>
                                  </div>
                                </div>

                                <div className="vtask-card-footer">
                                  <button onClick={() => openComments(task)}>
                                    <MessageSquare size={15} /> Comments
                                  </button>

                                  <div className="vtask-card-actions">
                                    <button
                                      onClick={() => openEdit(task)}
                                      title="Edit task"
                                    >
                                      <Pencil size={15} />
                                    </button>
                                    <button
                                      onClick={() => remove(task)}
                                      title="Delete task"
                                    >
                                      <Trash2 size={15} />
                                    </button>
                                  </div>
                                </div>
                              </article>
                            );
                          })}

                          {!columnTasks.length && (
                            <div className="vtask-column-empty">
                              No tasks
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </section>
              )}

              {!loading && !filtered.length && (
                <div className="vtask-no-results">
                  No tasks match the selected filters.
                </div>
              )}

              {!loading && tasks.some(task => task.status === "blocked") && (
                <div className="vtask-blocked-note">
                  <AlertCircle size={16} />
                  Blocked tasks are shown in the To Do column with their original status clearly marked.
                </div>
              )}
            </>
          ) : (
            <section className="vtask-calendar-panel">
              <div className="vtask-calendar-header">
                <div>
                  <span className="vtask-kicker">PROJECT SCHEDULE</span>
                  <h2>{month.toLocaleDateString("en", {
                    month: "long", year: "numeric"
                  })}</h2>
                </div>
                <div className="vtask-calendar-nav">
                  <button onClick={() => setMonth(new Date(
                    month.getFullYear(), month.getMonth() - 1, 1
                  ))}>
                    <ChevronLeft size={19} />
                  </button>
                  <button onClick={() => setMonth(new Date(
                    month.getFullYear(), month.getMonth() + 1, 1
                  ))}>
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>

              <div className="vtask-calendar-grid">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                  <div className="vtask-weekday" key={day}>{day}</div>
                ))}

                {calendarCells.map((day, index) => {
                  const date = day
                    ? `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                    : "";

                  const dayEvents = events.filter(event => {
                    const value = eventDate(event);
                    return value === date;
                  });

                  return (
                    <article className="vtask-calendar-day" key={index}>
                      {day && (
                        <>
                          <strong>{day}</strong>
                          {dayEvents.map((event, eventIndex) => (
                            <span key={idOf(event) || eventIndex}>
                              {event.title || event.name || "Calendar event"}
                            </span>
                          ))}
                        </>
                      )}
                    </article>
                  );
                })}
              </div>

              <p className="vtask-calendar-note">
                Calendar events are loaded from the existing calendar API.
              </p>
            </section>
          )}
        </div>
      </section>

      {modal && (
        <div
          className="vtask-modal-overlay"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setModal(false);
          }}
        >
          <form className="vtask-modal" onSubmit={submit}>
            <div className="vtask-modal-heading">
              <div>
                <span className="vtask-kicker">TASK DETAILS</span>
                <h2>{editing ? "Edit Task" : "Create Task"}</h2>
              </div>
              <button type="button" onClick={() => setModal(false)}>
                <X size={20} />
              </button>
            </div>

            <label>
              Task Title
              <input
                required
                minLength="2"
                maxLength="180"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
              />
            </label>

            <label>
              Description
              <textarea
                maxLength="5000"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />
            </label>

            <label>
              Project
              <select
                required
                value={form.projectId}
                onChange={e => setForm({ ...form, projectId: e.target.value })}
              >
                <option value="">
                  {projects.length ? "Select project" : "No projects available"}
                </option>
                {projects.map(project => (
                  <option key={idOf(project)} value={idOf(project)}>
                    {project.name || project.title || "Untitled project"}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Assign Team Members
              <select
                multiple
                value={form.assignedTo}
                onChange={e => setForm({
                  ...form,
                  assignedTo: [...e.target.selectedOptions].map(option => option.value)
                })}
              >
                {team.map(member => (
                  <option key={idOf(member)} value={idOf(member)}>
                    {member.name || member.fullName || member.email}
                  </option>
                ))}
              </select>
              <small>Use Ctrl or Command to select multiple members.</small>
            </label>

            <div className="vtask-form-row">
              <label>
                Priority
                <select
                  value={form.priority}
                  onChange={e => setForm({ ...form, priority: e.target.value })}
                >
                  {PRIORITIES.map(priority => (
                    <option key={priority} value={priority}>{pretty(priority)}</option>
                  ))}
                </select>
              </label>

              <label>
                Status
                <select
                  value={form.status}
                  onChange={e => setForm({ ...form, status: e.target.value })}
                >
                  {STATUSES.map(status => (
                    <option key={status} value={status}>{pretty(status)}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="vtask-form-row">
              <label>
                Start Date
                <input
                  type="date"
                  value={form.startDate}
                  onChange={e => setForm({ ...form, startDate: e.target.value })}
                />
              </label>

              <label>
                Due Date
                <input
                  type="date"
                  min={form.startDate || undefined}
                  value={form.dueDate}
                  onChange={e => setForm({ ...form, dueDate: e.target.value })}
                />
              </label>
            </div>

            <div className="vtask-modal-actions">
              <button
                type="button"
                className="vtask-cancel"
                onClick={() => setModal(false)}
              >
                Cancel
              </button>
              <button className="vtask-submit" disabled={saving}>
                {saving ? "Saving..." : editing ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </form>
        </div>
      )}

      {commentTask && (
        <div className="vtask-modal-overlay">
          <section className="vtask-modal vtask-comments-modal">
            <div className="vtask-modal-heading">
              <div>
                <span className="vtask-kicker">TASK DISCUSSION</span>
                <h2>Comments</h2>
                <p>{commentTask.title}</p>
              </div>
              <button onClick={() => setCommentTask(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="vtask-comment-list">
              {comments.map((item, index) => (
                <article key={idOf(item) || index}>
                  <strong>
                    {item.user?.name || item.author?.name || "Team member"}
                  </strong>
                  <p>{item.message}</p>
                  {item.createdAt && (
                    <small>{new Date(item.createdAt).toLocaleString()}</small>
                  )}
                </article>
              ))}
              {!comments.length && <p>No comments yet.</p>}
            </div>

            <form onSubmit={sendComment}>
              <label>
                Add a Comment
                <textarea
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  maxLength="3000"
                  required
                />
              </label>
              <div className="vtask-modal-actions">
                <button
                  type="button"
                  className="vtask-cancel"
                  onClick={() => setCommentTask(null)}
                >
                  Close
                </button>
                <button className="vtask-submit">Send Comment</button>
              </div>
            </form>
          </section>
        </div>
      )}

    </main>
  );
}
