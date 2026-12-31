
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell, CalendarDays, CheckSquare, ChevronDown,
  ChevronLeft, ChevronRight, Ellipsis, FileText,
  Folder, FolderKanban, LayoutDashboard, LogOut,
  Mail, Menu, Pencil, Plus, RefreshCw, Search,
  Settings, UserRound, UserRoundX, Users, X
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import {
  createManagedUser,
  deleteManagedUser,
  getClients,
  getTeamMembers,
  updateManagedUser,
  updateManagedUserStatus
} from "../../api/managementApi";

import "./ManagementPage.css";

const emptyForm = {
  name: "",
  email: "",
  password: ""
};

const getMessage = (error) =>
  error?.response?.data?.message ||
  error?.message ||
  "Something went wrong. Please try again.";

const dateText = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
};

export default function ManagementPage({ type = "clients" }) {
  const isClients = type === "clients";
  const title = isClients ? "Client Management" : "Team Management";

  const { user, logout } = useAuth();

  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1
  });

  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [menu, setMenu] = useState("");

  const canDelete = user?.role === "super_admin";

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const load = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true);
    else setLoading(true);

    setError("");

    try {
      const params = {
        page,
        limit: 10,
        search
      };

      if (status !== "all") {
        params.isActive = status === "active" ? "true" : "false";
      }

      const response = isClients
        ? await getClients(params)
        : await getTeamMembers(params);

      const data = response?.data?.data || {};

      setItems(data.users || []);

      setPagination(
        data.pagination || {
          page,
          limit: 10,
          total: 0,
          totalPages: 1
        }
      );
    } catch (err) {
      setError(getMessage(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isClients, page, search, status]);

  useEffect(() => {
    load();
  }, [load]);

  const activeCount = useMemo(
    () => items.filter((item) => item.isActive).length,
    [items]
  );

  const inactiveCount = items.length - activeCount;

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setError("");
    setModal(true);
  };

  const openEdit = (item) => {
    setEditing(item);

    setForm({
      name: item.name || "",
      email: item.email || "",
      password: ""
    });

    setError("");
    setMenu("");
    setModal(true);
  };

  const closeModal = () => {
    setModal(false);
    setEditing(null);
    setForm(emptyForm);
  };

  const submit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setNotice("");

    try {
      if (editing) {
        await updateManagedUser(
          editing._id || editing.id,
          {
            name: form.name.trim(),
            email: form.email.trim()
          }
        );
      } else {
        await createManagedUser({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          role: isClients ? "client" : "team"
        });
      }

      closeModal();

      setNotice(
        editing
          ? "Account details updated."
          : "Account created successfully."
      );

      await load();
    } catch (err) {
      setError(getMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (item) => {
    const id = item._id || item.id;

    setMenu("");
    setError("");
    setNotice("");

    try {
      await updateManagedUserStatus(id, !item.isActive);

      setNotice(
        `Account ${item.isActive ? "deactivated" : "activated"} successfully.`
      );

      await load();
    } catch (err) {
      setError(getMessage(err));
    }
  };

  const removeUser = async (item) => {
    if (!canDelete) return;

    const confirmed = window.confirm(
      `Delete ${item.name}'s account? This cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await deleteManagedUser(item._id || item.id);

      setNotice("Account deleted successfully.");

      if (items.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        await load();
      }
    } catch (err) {
      setError(getMessage(err));
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      window.location.assign("/login");
    }
  };

  const firstItem =
    pagination.total && items.length
      ? (page - 1) * pagination.limit + 1
      : 0;

  const lastItem =
    (page - 1) * pagination.limit + items.length;

  const navigation = [
    { label: "Dashboard", to: "/admin", Icon: LayoutDashboard },
    { label: "Clients", to: "/admin/clients", Icon: Users },
    { label: "Team", to: "/admin/team", Icon: UserRound },
    { label: "Projects", to: "/admin/projects", Icon: FolderKanban },
    { label: "Tasks", to: "/admin/tasks", Icon: CheckSquare },
    { label: "Calendar", to: "/admin/calendar", Icon: CalendarDays },
    { label: "Documents", to: "/admin/documents", Icon: FileText }
  ];

  return (
    <main className="vara-client-page">

      {/* SIDEBAR */}

      <aside className="vcm-sidebar">

        <Link to="/admin" className="vcm-brand">
          VARA
          <span>
            ARCHITECTURE · INTERIORS
            <br />
            & SPATIAL DESIGN
          </span>
        </Link>

        <p className="vcm-nav-caption">WORKSPACE</p>

        <nav>
          {navigation.map(({ label, to, Icon }) => (
            <Link
              key={to}
              to={to}
              className={
                label === (isClients ? "Clients" : "Team")
                  ? "active"
                  : ""
              }
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="vcm-side-bottom">
          <Link to="/admin">
            <Settings size={18} />
            Settings
          </Link>

          <button onClick={handleLogout}>
            <LogOut size={18} />
            Sign out
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <section className="vcm-main">

        {/* TOPBAR */}

        <header className="vcm-topbar">

          <button
            className="vcm-mobile-menu"
            aria-label="Menu"
          >
            <Menu size={20} />
          </button>

          <div className="vcm-global-search">
            <Search size={17} />
            <span>
              Search projects, clients, tasks or documents…
            </span>
          </div>

          <div className="vcm-user-tools">

            <button
              className="vcm-notification"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <i />
            </button>

            <span className="vcm-avatar">
              {(user?.name || "Admin")
                .split(" ")
                .map((part) => part[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </span>

            <div>
              <strong>{user?.name || "Administrator"}</strong>
              <small>
                {user?.role === "super_admin"
                  ? "Super Admin"
                  : "Admin"}
              </small>
            </div>

            <ChevronDown size={16} />

          </div>

        </header>

        <div className="vcm-content">

          {/* HERO */}

          <div className="vcm-hero">

            <div className="vcm-hero-copy">

              <div className="vcm-breadcrumb">
                Admin <span>›</span>
                {isClients ? "Clients" : "Team"}
              </div>

              <p className="vcm-eyebrow">
                PEOPLE & RELATIONSHIPS
              </p>

              <h1>{title}</h1>

              <p>
                Manage your {isClients
                  ? "clients, track their projects and relationships with VARA."
                  : "studio team and workspace access with clarity."}
              </p>

            </div>

            <div className="vcm-hero-visual">
              <div className="vcm-arch vcm-arch-one" />
              <div className="vcm-arch vcm-arch-two" />
              <div className="vcm-plant">✳</div>
            </div>

            <button
              className="vcm-add"
              onClick={openCreate}
            >
              <Plus size={17} />
              Add {isClients ? "Client" : "Team Member"}
            </button>

          </div>

          {/* STATISTICS */}

          <div className="vcm-stats">

            <article className="vcm-stat vcm-stat-total">

              <div className="vcm-stat-icon">
                <Users size={22} />
              </div>

              <div>
                <strong>{pagination.total}</strong>
                <span>
                  Total {isClients ? "Clients" : "Team Members"}
                </span>
                <small>Registered accounts</small>
              </div>

              <div className="vcm-stat-art art-a" />

            </article>

            <article className="vcm-stat">

              <div className="vcm-stat-icon green">
                <UserRound size={22} />
              </div>

              <div>
                <strong>{activeCount}</strong>
                <span>
                  Active {isClients ? "Clients" : "Members"}
                </span>
                <small>On this page</small>
              </div>

              <div className="vcm-stat-art art-b" />

            </article>

            <article className="vcm-stat">

              <div className="vcm-stat-icon red">
                <UserRoundX size={22} />
              </div>

              <div>
                <strong>{inactiveCount}</strong>
                <span>
                  Inactive {isClients ? "Clients" : "Members"}
                </span>
                <small>On this page</small>
              </div>

              <div className="vcm-stat-art art-c" />

            </article>

          </div>

          {/* DIRECTORY */}

          <section className="vcm-directory">

            <div className="vcm-directory-heading">

              <div>
                <p className="vcm-eyebrow">
                  VARA STUDIO DIRECTORY
                </p>

                <h2>
                  {isClients ? "All Clients" : "All Team Members"}
                </h2>

                <span>
                  Search, review and manage account access.
                </span>
              </div>

              <button
                className="vcm-refresh"
                onClick={() => load(true)}
                disabled={loading || refreshing}
              >
                <RefreshCw size={15} />
                Refresh
              </button>

            </div>

            {/* FILTERS */}

            <div className="vcm-filters">

              <label className="vcm-search">
                <Search size={18} />

                <input
                  value={searchInput}
                  onChange={(event) =>
                    setSearchInput(event.target.value)
                  }
                  placeholder={`Search ${isClients ? "clients" : "team"} by name or email…`}
                />

                {searchInput && (
                  <button
                    onClick={() => setSearchInput("")}
                    aria-label="Clear search"
                    type="button"
                  >
                    <X size={15} />
                  </button>
                )}
              </label>

              <label className="vcm-select">

                <select
                  value={status}
                  onChange={(event) => {
                    setStatus(event.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>

                <ChevronDown size={16} />

              </label>

              <div className="vcm-view-switch">
                <span className="selected">▦</span>
                <span>☰</span>
              </div>

            </div>

            {error && (
              <div className="vcm-alert error">
                {error}
              </div>
            )}

            {notice && (
              <div className="vcm-alert success">
                {notice}
              </div>
            )}

            {/* CLIENT TABLE */}

            <div className="vcm-table-scroll">

              <table className="vcm-table">

                <thead>
                  <tr>
                    <th>{isClients ? "CLIENT" : "TEAM MEMBER"}</th>
                    <th>EMAIL</th>
                    <th>PHONE</th>
                    <th>PROJECTS</th>
                    <th>DATE ADDED</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>

                  {loading ? (

                    <tr>
                      <td colSpan="7" className="vcm-empty">
                        Loading accounts…
                      </td>
                    </tr>

                  ) : items.length === 0 ? (

                    <tr>
                      <td colSpan="7" className="vcm-empty">
                        <Users size={26} />
                        <strong>No accounts found</strong>
                        <span>
                          Try another search or add a new account.
                        </span>
                      </td>
                    </tr>

                  ) : (

                    items.map((item) => {

                      const id = item._id || item.id;

                      const initials = (item.name || "U")
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")
                        .toUpperCase();

                      return (
                        <tr key={id}>

                          <td>
                            <div className="vcm-person">

                              <span className="vcm-person-avatar">
                                {initials}
                              </span>

                              <div>
                                <strong>{item.name || "Unnamed user"}</strong>
                                <small>
                                  {isClients ? "VARA Client" : "Studio Team"}
                                </small>
                              </div>

                            </div>
                          </td>

                          <td>
                            <span className="vcm-email">
                              <Mail size={14} />
                              {item.email || "—"}
                            </span>
                          </td>

                          <td>{item.phone || "—"}</td>

                          <td>
                            <span className="vcm-project-count">
                              <Folder size={15} />
                              {item.projectCount ?? "—"}
                            </span>
                          </td>

                          <td>{dateText(item.createdAt)}</td>

                          <td>
                            <span
                              className={`vcm-status ${
                                item.isActive ? "active" : "inactive"
                              }`}
                            >
                              <i />
                              {item.isActive ? "Active" : "Inactive"}
                            </span>
                          </td>

                          <td>

                            <div className="vcm-actions">

                              <button
                                title="Edit account"
                                onClick={() => openEdit(item)}
                              >
                                <Pencil size={15} />
                              </button>

                              <button
                                title={
                                  item.isActive
                                    ? "Deactivate"
                                    : "Activate"
                                }
                                onClick={() => toggleStatus(item)}
                              >
                                <UserRoundX size={15} />
                              </button>

                              <div className="vcm-more">

                                <button
                                  title="More actions"
                                  onClick={() =>
                                    setMenu(menu === id ? "" : id)
                                  }
                                >
                                  <Ellipsis size={17} />
                                </button>

                                {menu === id && (
                                  <div className="vcm-menu">

                                    <button onClick={() => openEdit(item)}>
                                      <Pencil size={14} />
                                      Edit details
                                    </button>

                                    <button onClick={() => toggleStatus(item)}>
                                      {item.isActive
                                        ? "Deactivate"
                                        : "Activate"}
                                    </button>

                                    {canDelete && (
                                      <button
                                        className="danger"
                                        onClick={() => removeUser(item)}
                                      >
                                        Delete account
                                      </button>
                                    )}

                                  </div>
                                )}

                              </div>

                            </div>

                          </td>

                        </tr>
                      );
                    })

                  )}

                </tbody>

              </table>

            </div>

            {/* PAGINATION */}

            <footer className="vcm-pagination">

              <span>
                Showing <b>{firstItem} to {lastItem}</b> of{" "}
                <b>{pagination.total}</b>{" "}
                {isClients ? "clients" : "team members"}
              </span>

              <div>

                <button
                  disabled={page <= 1 || loading}
                  onClick={() => setPage(1)}
                >
                  «
                </button>

                <button
                  disabled={page <= 1 || loading}
                  onClick={() => setPage((value) => value - 1)}
                >
                  <ChevronLeft size={16} />
                </button>

                <span>
                  {page} / {Math.max(1, pagination.totalPages || 1)}
                </span>

                <button
                  disabled={
                    page >= (pagination.totalPages || 1) || loading
                  }
                  onClick={() => setPage((value) => value + 1)}
                >
                  <ChevronRight size={16} />
                </button>

                <button
                  disabled={
                    page >= (pagination.totalPages || 1) || loading
                  }
                  onClick={() => setPage(pagination.totalPages || 1)}
                >
                  »
                </button>

              </div>

            </footer>

          </section>

          <footer className="vcm-footer">
            <span>
              VARA ARCHITECTURE · INTERIORS · SPATIAL DESIGN
            </span>
            <span>Private studio workspace</span>
          </footer>

        </div>

      </section>

      {/* ADD / EDIT MODAL */}

      {modal && (

        <div
          className="vcm-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >

          <section
            className="vcm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vcm-modal-title"
          >

            <div className="vcm-modal-head">

              <div>
                <span>ACCOUNT DETAILS</span>

                <h2 id="vcm-modal-title">
                  {editing
                    ? "Edit account"
                    : `Add ${isClients ? "client" : "team member"}`}
                </h2>
              </div>

              <button onClick={closeModal} aria-label="Close">
                <X size={18} />
              </button>

            </div>

            <form onSubmit={submit}>

              <label>
                Full name

                <input
                  required
                  minLength="2"
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Enter full name"
                />
              </label>

              <label>
                Email address

                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  placeholder="name@example.com"
                />
              </label>

              {!editing && (
                <label>
                  Temporary password

                  <input
                    required
                    type="password"
                    minLength="12"
                    value={form.password}
                    onChange={(event) =>
                      setForm({ ...form, password: event.target.value })
                    }
                    placeholder="At least 12 characters"
                  />
                </label>
              )}

              {error && (
                <div className="vcm-alert error">{error}</div>
              )}

              <div className="vcm-modal-actions">

                <button type="button" onClick={closeModal}>
                  Cancel
                </button>

                <button type="submit" disabled={saving}>
                  {saving
                    ? "Saving…"
                    : editing
                      ? "Save changes"
                      : "Create account"}
                </button>

              </div>

            </form>

          </section>

        </div>

      )}

    </main>
  );
}
