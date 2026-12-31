import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BriefcaseBusiness,
  CalendarDays, CheckSquare, ChevronDown, CircleHelp, FileText,
  FolderKanban, LayoutDashboard, LogOut, Menu, RefreshCw, Search,
  Settings, ShieldCheck, Users, UserRound, X
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  getDashboardAnalytics, getDashboardOverview, getRecentActivity, getRecentUsers
} from "../../api/dashboardApi";
import { getProjects, getProjectStats } from "../../api/projectsApi";
import "./AdminDashboard.css";

const number = (value) => new Intl.NumberFormat("en-IN").format(Number(value) || 0);
const dateLabel = (value) => {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};
const roleLabel = (role) => ({
  super_admin: "Super Admin", admin: "Admin", team: "Team", client: "Client"
}[role] || role || "Unknown");
const statusLabel = (status = "") => status.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
const unwrap = (response) => response?.data?.data ?? response?.data ?? {};

const navItems = [
  { label: "Dashboard", to: "/admin", icon: LayoutDashboard, end: true },
  { label: "Clients", to: "/admin/clients", icon: Users },
  { label: "Team", to: "/admin/team", icon: UserRound },
  { label: "Projects", to: "/admin/projects", icon: FolderKanban },
  { label: "Tasks", to: "/admin/tasks", icon: CheckSquare },
  { label: "Calendar", to: "/admin/calendar", icon: CalendarDays },
  { label: "Documents", to: "/admin/documents", icon: FileText }
];

function StatCard({ label, value, note, icon: Icon, tone = "paper" }) {
  return (
    <article className={`vara-dash-stat ${tone}`}>
      <div className="vara-dash-stat-head">
        <span>{label}</span>
        <span className="vara-dash-stat-icon"><Icon size={19} strokeWidth={1.7} /></span>
      </div>
      <strong>{number(value)}</strong>
      <small>{note}</small>
    </article>
  );
}

function EmptyState({ children }) {
  return <div className="vara-dash-empty">{children}</div>;
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [overview, setOverview] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [projectStats, setProjectStats] = useState({});
  const [projects, setProjects] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [activityUnavailable, setActivityUnavailable] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const loadDashboard = useCallback(async (refresh = false) => {
    refresh ? setRefreshing(true) : setLoading(true);
    setError("");
    const results = await Promise.allSettled([
      getDashboardOverview(),
      getDashboardAnalytics(),
      getRecentUsers(5),
      getRecentActivity(5),
      getProjectStats(),
      getProjects({ page: 1, limit: 4 })
    ]);
    const [overviewRes, analyticsRes, usersRes, activityRes, projectStatsRes, projectsRes] = results;

    if (overviewRes.status === "fulfilled") setOverview(overviewRes.value);
    else setError(overviewRes.reason?.response?.data?.message || "Dashboard overview could not be loaded.");

    setAnalytics(analyticsRes.status === "fulfilled" ? analyticsRes.value : null);
    setRecentUsers(usersRes.status === "fulfilled"
      ? usersRes.value
      : (overviewRes.status === "fulfilled" ? overviewRes.value?.recentUsers || [] : []));
    if (activityRes.status === "fulfilled") {
      setActivities(activityRes.value);
      setActivityUnavailable(false);
    } else {
      setActivities([]);
      setActivityUnavailable(true);
    }
    setProjectStats(projectStatsRes.status === "fulfilled" ? unwrap(projectStatsRes.value) : {});
    setProjects(projectsRes.status === "fulfilled"
      ? (unwrap(projectsRes.value).projects || [])
      : []);
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => { loadDashboard(); }, [loadDashboard]);

  const users = overview?.users || {};
  const roles = overview?.roleDistribution || {};
  const monthly = analytics?.monthlyRegistrations || [];
  const maxMonthly = useMemo(
    () => Math.max(1, ...monthly.map((item) => Number(item.count) || 0)),
    [monthly]
  );
  const totalProjects = Number(projectStats.total ?? projectStats.totalProjects ?? projects.length) || 0;
  const projectSegments = [
    { label: "In progress", value: Number(projectStats.in_progress ?? 0), color: "#765033" },
    { label: "Planning", value: Number(projectStats.planning ?? 0), color: "#c49a6c" },
    { label: "On hold", value: Number(projectStats.on_hold ?? 0), color: "#dfcbb2" },
    { label: "Completed", value: Number(projectStats.completed ?? 0), color: "#eee4d8" }
  ];
  const projectTotal = projectSegments.reduce((sum, item) => sum + item.value, 0);
  let running = 0;
  const donut = projectTotal
    ? `conic-gradient(${projectSegments.map((item) => {
        const start = running;
        running += (item.value / projectTotal) * 100;
        return `${item.color} ${start}% ${running}%`;
      }).join(", ")})`
    : "conic-gradient(#e9e0d5 0% 100%)";

  const handleLogout = async () => {
    try { await logout(); } finally { window.location.assign("/login"); }
  };

  return (
    <main className="vara-dash-shell">
      <aside className={`vara-dash-sidebar ${sidebarOpen ? "is-open" : ""}`}>
        <div className="vara-dash-brand">
          <Link to="/admin" onClick={() => setSidebarOpen(false)}>VARA</Link>
          <span>ARCHITECTURE · INTERIORS<br />& SPATIAL DESIGN</span>
        </div>
        <div className="vara-dash-side-label">WORKSPACE</div>
        <nav className="vara-dash-nav" aria-label="Admin navigation">
          {navItems.map(({ label, to, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `vara-dash-nav-link ${isActive ? "active" : ""}`}>
              <Icon size={18} strokeWidth={1.7} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="vara-dash-side-bottom">
          <div className="vara-dash-side-label">PREFERENCES</div>
          <button type="button" className="vara-dash-nav-link"><Settings size={18} /><span>Settings</span></button>
          <button type="button" className="vara-dash-nav-link"><CircleHelp size={18} /><span>Help & Support</span></button>
          <div className="vara-dash-sidebar-note">
            <span>VARA STUDIO</span>
            <p>Thoughtful spaces.<br />Considered living.</p>
          </div>
        </div>
      </aside>

      {sidebarOpen && <button className="vara-dash-scrim" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}

      <section className="vara-dash-main">
        <header className="vara-dash-topbar">
          <button className="vara-dash-menu" onClick={() => setSidebarOpen((v) => !v)} aria-label="Toggle navigation">
            {sidebarOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <div className="vara-dash-search">
            <Search size={17} />
            <span>Search projects, clients, tasks or documents</span>
            <kbd>⌘ K</kbd>
          </div>
          <div className="vara-dash-top-actions">
            <button className="vara-dash-bell" aria-label="Notifications"><Bell size={19} /><i /></button>
            <div className="vara-dash-profile">
              <span className="vara-dash-avatar">{(user?.name || "Admin").split(" ").map((x) => x[0]).slice(0, 2).join("").toUpperCase()}</span>
              <span className="vara-dash-profile-copy"><strong>{user?.name || "Administrator"}</strong><small>{roleLabel(user?.role)}</small></span>
              <ChevronDown size={16} />
            </div>
            <button className="vara-dash-logout" onClick={handleLogout} title="Sign out"><LogOut size={17} /></button>
          </div>
        </header>

        <div className="vara-dash-content">
          <div className="vara-dash-welcome">
            <div>
              <p className="vara-dash-eyebrow">STUDIO OVERVIEW / ADMINISTRATION</p>
              <h1>Good to see you, {user?.name?.split(" ")[0] || "Admin"}.</h1>
              <p>Here is what is happening across your workspace.</p>
            </div>
            <div className="vara-dash-date"><CalendarDays size={16} />{new Date().toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short", year: "numeric" })}</div>
          </div>

          {error && <div className="vara-dash-error" role="alert">{error}<button onClick={() => loadDashboard()}>Try again</button></div>}

          {loading ? <div className="vara-dash-loading"><span /> Preparing your studio overview…</div> : <>
            <div className="vara-dash-stats">
              <StatCard label="Total projects" value={totalProjects} note="Projects in your studio" icon={FolderKanban} tone="dark" />
              <StatCard label="Total clients" value={roles.client} note="Registered client accounts" icon={Users} tone="sand" />
              <StatCard label="Team members" value={roles.team} note="Internal team accounts" icon={BriefcaseBusiness} />
              <StatCard label="Open tasks" value="—" note="Task summary not connected yet" icon={CheckSquare} />
            </div>

            <div className="vara-dash-middle">
              <section className="vara-dash-panel vara-dash-project-panel">
                <div className="vara-dash-panel-heading">
                  <div><p className="vara-dash-eyebrow">PROJECT PORTFOLIO</p><h2>Project overview</h2><span>Current project distribution</span></div>
                  <Link to="/admin/projects">View projects <span>↗</span></Link>
                </div>
                <div className="vara-dash-project-overview">
                  <div className="vara-dash-donut" style={{ background: donut }}>
                    <div><strong>{number(totalProjects)}</strong><span>Projects</span></div>
                  </div>
                  <div className="vara-dash-legend">
                    {projectSegments.map((item) => <div className="vara-dash-legend-row" key={item.label}>
                      <i style={{ background: item.color }} /><span>{item.label}</span><strong>{number(item.value)}</strong>
                      <small>{projectTotal ? `${Math.round(item.value / projectTotal * 100)}%` : "—"}</small>
                    </div>)}
                    {!projectTotal && <p className="vara-dash-data-note">Project status data will appear here when projects are available.</p>}
                  </div>
                </div>
              </section>

              <section className="vara-dash-panel">
                <div className="vara-dash-panel-heading">
                  <div><p className="vara-dash-eyebrow">ACCOUNT ACTIVITY</p><h2>Registration overview</h2><span>New accounts by month</span></div>
                  <span className="vara-dash-panel-icon"><Activity size={18} /></span>
                </div>
                {monthly.length ? <div className="vara-dash-chart">
                  {monthly.map((item, index) => <div className="vara-dash-chart-col" key={`${item.year}-${item.month}-${index}`}>
                    <strong>{number(item.count)}</strong>
                    <div className="vara-dash-chart-track"><i style={{ height: `${Math.max(5, Number(item.count) / maxMonthly * 100)}%` }} /></div>
                    <span>{new Date(Number(item.year), Number(item.month) - 1, 1).toLocaleDateString("en-IN", { month: "short" })}</span>
                  </div>)}
                </div> : <EmptyState>No monthly registration data available yet.</EmptyState>}
              </section>
            </div>

            <div className="vara-dash-lower">
              <section className="vara-dash-panel">
                <div className="vara-dash-panel-heading">
                  <div><p className="vara-dash-eyebrow">PROJECT DELIVERY</p><h2>Project timeline</h2><span>Recently updated projects</span></div>
                  <Link to="/admin/projects">All projects <span>↗</span></Link>
                </div>
                {projects.length ? <div className="vara-dash-project-list">
                  {projects.slice(0, 4).map((project) => <article className="vara-dash-project-row" key={project._id || project.id}>
                    <div className="vara-dash-project-thumb">{project.coverImage ? <img src={project.coverImage} alt="" /> : <FolderKanban size={20} />}</div>
                    <div className="vara-dash-project-info"><strong>{project.name || "Untitled project"}</strong><span>{project.location || statusLabel(project.projectType || "Studio project")}</span></div>
                    <span className={`vara-dash-project-status ${project.status || "planning"}`}>{statusLabel(project.status || "planning")}</span>
                    <span className="vara-dash-project-date">{dateLabel(project.expectedCompletionDate || project.updatedAt)}</span>
                  </article>)}
                </div> : <EmptyState>No projects have been added yet.</EmptyState>}
              </section>

              <section className="vara-dash-panel">
                <div className="vara-dash-panel-heading">
                  <div><p className="vara-dash-eyebrow">WORKSPACE LOG</p><h2>Recent activity</h2><span>Latest account and workspace updates</span></div>
                  <span className="vara-dash-panel-icon"><Activity size={18} /></span>
                </div>
                {activities.length ? <div className="vara-dash-activity">
                  {activities.map((item, index) => <article key={item._id || `${item.action}-${item.createdAt}-${index}`}>
                    <span className="vara-dash-activity-icon"><Activity size={16} /></span>
                    <div><strong>{item.description || `${item.actorName || "A user"} performed ${item.action || "an action"}`}</strong><small>{item.actorName || "VARA user"} · {dateLabel(item.createdAt)}</small></div>
                  </article>)}
                </div> : <EmptyState>{activityUnavailable ? "Activity feed is not available from the current backend." : "No recent activity has been recorded yet."}</EmptyState>}
              </section>
            </div>

            <section className="vara-dash-panel vara-dash-users-panel">
              <div className="vara-dash-panel-heading">
                <div><p className="vara-dash-eyebrow">PEOPLE DIRECTORY</p><h2>Recently added users</h2><span>Latest accounts registered in VARA workspace</span></div>
                <Link to="/admin/clients">Manage people <span>↗</span></Link>
              </div>
              {recentUsers.length ? <div className="vara-dash-table-wrap"><table className="vara-dash-table">
                <thead><tr><th>PERSON</th><th>ROLE</th><th>ACCOUNT STATUS</th><th>JOINED</th></tr></thead>
                <tbody>{recentUsers.map((item) => <tr key={item._id || item.id || item.email}>
                  <td><strong>{item.name || "Unnamed user"}</strong><small>{item.email}</small></td>
                  <td>{roleLabel(item.role)}</td>
                  <td><span className={`vara-dash-account-status ${item.isActive ? "active" : "inactive"}`}>{item.isActive ? "Active" : "Inactive"}</span></td>
                  <td>{dateLabel(item.createdAt)}</td>
                </tr>)}</tbody>
              </table></div> : <EmptyState>No user records found.</EmptyState>}
            </section>
          </>}

          <footer className="vara-dash-footer"><span>VARA Architecture · Interiors · Spatial Design</span><span>Private studio workspace</span><button onClick={() => loadDashboard(true)} disabled={refreshing}><RefreshCw size={14} className={refreshing ? "vara-dash-spin" : ""} /> Refresh data</button></footer>
        </div>
      </section>
    </main>
  );
}
