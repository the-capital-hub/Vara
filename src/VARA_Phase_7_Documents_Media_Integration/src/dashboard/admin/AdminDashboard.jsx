import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, BriefcaseBusiness, CalendarDays, CircleUserRound, Clock3, LogOut, RefreshCw, ShieldCheck, Users, UserRoundCheck, UserRoundX } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import { getDashboardAnalytics, getDashboardOverview, getRecentActivity, getRecentUsers } from "../../api/dashboardApi";
import "./AdminDashboard.css";

const number = (value) => new Intl.NumberFormat("en-IN").format(Number(value) || 0);
const dateLabel = (value) => {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Not available" : date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};
const monthLabel = (year, month) => new Date(Number(year), Number(month) - 1, 1).toLocaleDateString("en-IN", { month: "short" });
const roleLabel = (role) => ({ super_admin: "Super Admin", admin: "Admin", team: "Team", client: "Client" }[role] || role || "Unknown");

function StatCard({ label, value, note, icon: Icon, tone = "sand" }) {
  return (
    <article className={`vara-stat-card vara-stat-${tone}`}>
      <div className="vara-stat-top"><span>{label}</span><span className="vara-stat-icon"><Icon size={19} strokeWidth={1.7} /></span></div>
      <strong>{number(value)}</strong>
      <small>{note}</small>
    </article>
  );
}

function LoadingBlock() {
  return <div className="vara-dashboard-loading"><span /> Loading dashboard information…</div>;
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [overview, setOverview] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [activityUnavailable, setActivityUnavailable] = useState(false);

  const loadDashboard = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true); else setLoading(true);
    setError("");
    try {
      const [overviewResult, analyticsResult, usersResult, activityResult] = await Promise.allSettled([
        getDashboardOverview(), getDashboardAnalytics(), getRecentUsers(6), getRecentActivity(6),
      ]);
      if (overviewResult.status === "fulfilled") setOverview(overviewResult.value);
      else throw overviewResult.reason;
      if (analyticsResult.status === "fulfilled") setAnalytics(analyticsResult.value);
      else setAnalytics(null);
      if (usersResult.status === "fulfilled") setRecentUsers(usersResult.value);
      else setRecentUsers(overviewResult.value?.recentUsers ?? []);
      if (activityResult.status === "fulfilled") {
        setActivities(activityResult.value);
        setActivityUnavailable(false);
      } else {
        setActivities([]);
        setActivityUnavailable(true);
      }
    } catch (requestError) {
      setError(requestError?.response?.data?.message || requestError?.message || "Unable to load dashboard data.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { loadDashboard(); }, [loadDashboard]);

  const users = overview?.users ?? {};
  const roles = overview?.roleDistribution ?? {};
  const monthly = analytics?.monthlyRegistrations ?? [];
  const maxMonthly = useMemo(() => Math.max(1, ...monthly.map((item) => Number(item.count) || 0)), [monthly]);
  const roleRows = [
    { key: "super_admin", label: "Super Admin", value: roles.super_admin ?? 0 },
    { key: "admin", label: "Admin", value: roles.admin ?? 0 },
    { key: "team", label: "Team", value: roles.team ?? 0 },
    { key: "client", label: "Client", value: roles.client ?? 0 },
  ];
  const maxRole = Math.max(1, ...roleRows.map((item) => Number(item.value) || 0));

  const handleLogout = async () => {
    try { await logout(); } finally { window.location.assign("/login"); }
  };

  return (
    <main className="vara-admin-shell">
      <header className="vara-admin-header">
        <a href="/" className="vara-admin-brand" aria-label="VARA public website">VARA<span>PRIVATE WORKSPACE</span></a>
        <nav className="vara-admin-nav"><Link to="/admin/clients">Clients</Link><Link to="/admin/team">Team</Link></nav>
        <div className="vara-admin-header-actions">
          <span className="vara-admin-identity"><CircleUserRound size={17} /> {user?.name || "Administrator"}</span>
          <button className="vara-admin-logout" onClick={handleLogout}><LogOut size={16} /> Sign out</button>
        </div>
      </header>

      <section className="vara-admin-content">
        <div className="vara-admin-heading-row">
          <div>
            <p className="vara-admin-eyebrow">OVERVIEW / ADMINISTRATION</p>
            <h1>Good to see you, {user?.name?.split(" ")[0] || "Admin"}.</h1>
            <p className="vara-admin-subtitle">A clear view of your people and workspace activity.</p>
          </div>
          <button className="vara-admin-refresh" onClick={() => loadDashboard(true)} disabled={refreshing || loading}>
            <RefreshCw size={16} className={refreshing ? "vara-spin" : ""} /> {refreshing ? "Refreshing" : "Refresh data"}
          </button>
        </div>

        {error && <div className="vara-admin-error" role="alert">{error} <button onClick={() => loadDashboard()}>Try again</button></div>}
        {loading ? <LoadingBlock /> : (
          <>
            <div className="vara-admin-stat-grid">
              <StatCard label="Total users" value={users.total} note="All registered accounts" icon={Users} tone="dark" />
              <StatCard label="Active users" value={users.active} note="Accounts currently active" icon={UserRoundCheck} tone="brass" />
              <StatCard label="Inactive users" value={users.inactive} note="Accounts currently inactive" icon={UserRoundX} tone="light" />
              <StatCard label="Team members" value={roles.team} note="Internal team accounts" icon={BriefcaseBusiness} tone="light" />
            </div>

            <div className="vara-admin-main-grid">
              <section className="vara-admin-panel vara-admin-growth-panel">
                <div className="vara-panel-heading"><div><p className="vara-admin-eyebrow">USER ACTIVITY</p><h2>Registration overview</h2></div><span className="vara-panel-symbol"><Activity size={18} /></span></div>
                {monthly.length ? <div className="vara-month-chart" role="img" aria-label="Monthly user registrations">
                  {monthly.map((item, index) => <div className="vara-month-column" key={`${item.year}-${item.month}-${index}`}><div className="vara-month-track"><span style={{ height: `${Math.max(5, (Number(item.count) / maxMonthly) * 100)}%` }} title={`${item.count} registrations`} /></div><strong>{number(item.count)}</strong><small>{monthLabel(item.year, item.month)}</small></div>)}
                </div> : <div className="vara-empty-state"><CalendarDays size={20} /><span>No monthly registration data available yet.</span></div>}
              </section>

              <section className="vara-admin-panel vara-admin-roles-panel">
                <div className="vara-panel-heading"><div><p className="vara-admin-eyebrow">ACCESS STRUCTURE</p><h2>Users by role</h2></div><span className="vara-panel-symbol"><ShieldCheck size={18} /></span></div>
                <div className="vara-role-list">{roleRows.map((item) => <div className="vara-role-row" key={item.key}><div className="vara-role-label"><span>{item.label}</span><strong>{number(item.value)}</strong></div><div className="vara-role-track"><span style={{ width: `${(Number(item.value) / maxRole) * 100}%` }} /></div></div>)}</div>
              </section>
            </div>

            <div className="vara-admin-bottom-grid">
              <section className="vara-admin-panel">
                <div className="vara-panel-heading"><div><p className="vara-admin-eyebrow">LATEST ACCOUNTS</p><h2>Recently added users</h2></div><span className="vara-panel-symbol"><Users size={18} /></span></div>
                {recentUsers.length ? <div className="vara-table-wrap"><table className="vara-users-table"><thead><tr><th>USER</th><th>ROLE</th><th>STATUS</th><th>JOINED</th></tr></thead><tbody>{recentUsers.map((item) => <tr key={item._id || item.id || item.email}><td><strong>{item.name || "Unnamed user"}</strong><small>{item.email}</small></td><td>{roleLabel(item.role)}</td><td><span className={`vara-status ${item.isActive ? "is-active" : "is-inactive"}`}>{item.isActive ? "Active" : "Inactive"}</span></td><td>{dateLabel(item.createdAt)}</td></tr>)}</tbody></table></div> : <div className="vara-empty-state"><Users size={20} /><span>No user records found.</span></div>}
              </section>

              <section className="vara-admin-panel vara-activity-panel">
                <div className="vara-panel-heading"><div><p className="vara-admin-eyebrow">WORKSPACE LOG</p><h2>Recent activity</h2></div><span className="vara-panel-symbol"><Clock3 size={18} /></span></div>
                {activities.length ? <div className="vara-activity-list">{activities.map((item) => <article className="vara-activity-item" key={item._id || `${item.action}-${item.createdAt}`}><span className="vara-activity-dot" /><div><strong>{item.description || `${item.actorName || "A user"} performed ${item.action || "an action"}`}</strong><small>{item.actorName || "VARA user"} · {dateLabel(item.createdAt)}</small></div></article>)}</div> : <div className="vara-empty-state"><Clock3 size={20} /><span>{activityUnavailable ? "Activity endpoint is not available in the current backend." : "No recent activity has been recorded yet."}</span></div>}
              </section>
            </div>
          </>
        )}
        <footer className="vara-admin-footer"><span>VARA Architecture · Interiors · Spatial Design</span><span>Administration workspace</span></footer>
      </section>
    </main>
  );
}
