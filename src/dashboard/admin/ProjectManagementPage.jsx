import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard, Users, UserRound, FolderKanban, ListTodo,
  CalendarDays, FileText, Settings, CircleHelp, Bell, Search,
  Plus, Folder, PlayCircle, CircleCheck, PauseCircle, MapPin,
  Eye, Pencil, Trash2, ChevronDown, ChevronLeft, ChevronRight,
  House, Armchair, Store, Menu, X, RefreshCw
} from "lucide-react";

import {
  getProjects,
  getProjectStats,
  getProject,
  createProject,
  updateProject,
  updateProjectStatus,
  deleteProject
} from "../../api/projectsApi";

import "./ProjectManagementPage.css";

const PAGE_SIZE = 10;

const STATUS_OPTIONS = [
  ["planning", "Planning"],
  ["not_started", "Not Started"],
  ["in_progress", "In Progress"],
  ["on_hold", "On Hold"],
  ["completed", "Completed"],
  ["cancelled", "Cancelled"]
];

const TYPE_OPTIONS = [
  ["residential", "Residential"],
  ["commercial", "Commercial"],
  ["interior", "Interior"],
  ["architecture", "Architecture"],
  ["renovation", "Renovation"],
  ["other", "Other"]
];

const emptyForm = {
  name: "",
  description: "",
  projectType: "residential",
  location: "",
  address: "",
  startDate: "",
  expectedCompletionDate: "",
  budget: "0",
  coverImage: "",
  status: "planning",
  clientId: null,
  teamMemberIds: []
};

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin" },
  { label: "Clients", icon: Users, path: "/admin/clients" },
  { label: "Team", icon: UserRound, path: "/admin/team" },
  { label: "Projects", icon: FolderKanban, path: "/admin/projects" },
  { label: "Tasks", icon: ListTodo, path: "/admin/tasks" },
  { label: "Calendar", icon: CalendarDays, path: "/admin/calendar" },
  { label: "Documents", icon: FileText, path: "/admin/documents" }
];

const unwrap = (response) =>
  response?.data?.data ?? response?.data ?? {};

const displayStatus = (value = "") =>
  STATUS_OPTIONS.find(([key]) => key === value)?.[1] ?? value;

const displayType = (value = "") =>
  TYPE_OPTIONS.find(([key]) => key === value)?.[1] ?? value;

const dateValue = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      })
    : "Not scheduled";

const dateInput = (value) =>
  value ? new Date(value).toISOString().slice(0, 10) : "";

const initials = (name = "") =>
  name.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "NA";

export default function ProjectManagementPage() {
  const [projects, setProjects] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    planning: 0,
    not_started: 0,
    in_progress: 0,
    on_hold: 0,
    completed: 0,
    cancelled: 0
  });

  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 1
  });

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const [form, setForm] = useState(emptyForm);

  const effectiveStatus =
    activeTab === "all" ? statusFilter : activeTab;

  // Fetch projects and statistics
  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [projectResponse, statsResponse] = await Promise.all([
        getProjects({
          page,
          limit: PAGE_SIZE,
          search: search.trim(),
          status: effectiveStatus || undefined,
          projectType: typeFilter || undefined
        }),
        getProjectStats()
      ]);

      const projectData = unwrap(projectResponse);
      const statsData = unwrap(statsResponse);

      setProjects(
        Array.isArray(projectData.projects)
          ? projectData.projects
          : []
      );

      setPagination(
        projectData.pagination || {
          page,
          limit: PAGE_SIZE,
          total: 0,
          totalPages: 1
        }
      );

      setStats(statsData || {});
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err.message ||
        "Unable to load projects."
      );
    } finally {
      setLoading(false);
    }
  }, [page, search, effectiveStatus, typeFilter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(() => setNotice(""), 3500);

    return () => clearTimeout(timer);
  }, [notice]);

  const tabs = useMemo(
    () => [
      ["all", "All Projects", stats.total || 0],
      ["in_progress", "Active", stats.in_progress || 0],
      ["completed", "Completed", stats.completed || 0],
      ["on_hold", "On Hold", stats.on_hold || 0]
    ],
    [stats]
  );

  // Open create modal
  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  // Open edit modal with real project data
  const openEdit = async (project) => {
    setSaving(true);

    try {
      const response = await getProject(project._id);

      const full = unwrap(response).project || project;

      setEditingId(full._id);

      setForm({
        name: full.name || "",
        description: full.description || "",
        projectType: full.projectType || "other",
        location: full.location || "",
        address: full.address || "",
        startDate: dateInput(full.startDate),
        expectedCompletionDate: dateInput(
          full.expectedCompletionDate
        ),
        budget: String(full.budget ?? 0),
        coverImage: full.coverImage || "",
        status: full.status || "planning",
        clientId: full.client?._id || null,
        teamMemberIds: Array.isArray(full.teamMembers)
          ? full.teamMembers.map(
              (member) => member._id || member
            )
          : []
      });

      setShowModal(true);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Unable to load project details."
      );
    } finally {
      setSaving(false);
    }
  };

  // Create and update project
  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      projectType: form.projectType,
      location: form.location.trim(),
      address: form.address.trim(),
      startDate: form.startDate || null,
      expectedCompletionDate:
        form.expectedCompletionDate || null,
      budget: Number(form.budget || 0),
      coverImage: form.coverImage.trim(),
      status: form.status,
      clientId: form.clientId || null,
      teamMemberIds: form.teamMemberIds || []
    };

    try {
      if (editingId) {
        await updateProject(editingId, payload);
      } else {
        await createProject(payload);
      }

      setShowModal(false);

      setNotice(
        editingId
          ? "Project updated successfully."
          : "Project created successfully."
      );

      await loadData();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err.message ||
        "Unable to save project."
      );
    } finally {
      setSaving(false);
    }
  };

  // Update project status
  const handleStatus = async (project, status) => {
    try {
      await updateProjectStatus(project._id, status);

      setNotice("Project status updated.");

      await loadData();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Unable to update status."
      );
    }
  };

  // Delete project
  const handleDelete = async (project) => {
    if (
      !window.confirm(
        `Delete "${project.name}"? This action cannot be undone.`
      )
    ) {
      return;
    }

    try {
      await deleteProject(project._id);

      setNotice("Project deleted successfully.");

      if (projects.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        await loadData();
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Unable to delete project."
      );
    }
  };

  const updateForm = (key, value) => {
    setForm((current) => ({
      ...current,
      [key]: value
    }));
  };

  const statusClass = (status = "") =>
    status.replaceAll("_", "-");

  const pageCount = Math.max(
    1,
    pagination.totalPages || 1
  );

  const start = pagination.total
    ? (page - 1) * PAGE_SIZE + 1
    : 0;

  const end = Math.min(
    page * PAGE_SIZE,
    pagination.total || 0
  );

  return (
    <div className="vara-project-page">

      {/* Sidebar */}
      <aside
        className={`vpm-sidebar ${
          mobileSidebar ? "vpm-sidebar-open" : ""
        }`}
      >
        <div className="vpm-brand">
          <div className="vpm-logo">VARA</div>
          <p>
            ARCHITECTURE&nbsp; INTERIORS
            <br />
            & SPATIAL DESIGN
          </p>
        </div>

        <button
          className="vpm-mobile-close"
          onClick={() => setMobileSidebar(false)}
          aria-label="Close menu"
        >
          <X />
        </button>

        <nav className="vpm-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setMobileSidebar(false)}
                className={`vpm-nav-link ${
                  item.label === "Projects" ? "active" : ""
                }`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="vpm-sidebar-bottom">
          <Link to="/admin/settings" className="vpm-nav-link">
            <Settings size={19} />
            <span>Settings</span>
          </Link>

          <Link to="/admin/help" className="vpm-nav-link">
            <CircleHelp size={19} />
            <span>Help & Support</span>
          </Link>
        </div>

        <div className="vpm-sidebar-decoration" />
      </aside>

      {/* Main */}
      <main className="vpm-main">

        <header className="vpm-topbar">
          <button
            className="vpm-menu-button"
            onClick={() => setMobileSidebar(true)}
            aria-label="Open navigation"
          >
            <Menu size={23} />
          </button>

          <div className="vpm-global-search">
            <Search size={19} />

            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search projects or locations..."
            />
          </div>

          <div className="vpm-topbar-right">
            <button
              className="vpm-notification"
              aria-label="Notifications"
            >
              <Bell size={22} />
            </button>

            <div className="vpm-user">
              <div className="vpm-user-avatar">VA</div>

              <div>
                <strong>VARA Admin</strong>
                <small>Project Workspace</small>
              </div>

              <ChevronDown size={17} />
            </div>
          </div>
        </header>

        <div className="vpm-content">

          {/* Heading */}
          <section className="vpm-heading">
            <div className="vpm-heading-copy">
              <div className="vpm-breadcrumb">
                Admin <span>›</span> Projects
              </div>

              <h1>Project Management</h1>

              <p>
                Plan, track and manage all VARA projects
                with clarity and control.
              </p>
            </div>

            <button
              className="vpm-add-button"
              onClick={openCreate}
            >
              <Plus size={19} />
              Add Project
            </button>
          </section>

          {notice && (
            <div className="vpm-alert success">
              {notice}
            </div>
          )}

          {error && (
            <div className="vpm-alert error">
              {error}

              <button
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* Statistics */}
          <section className="vpm-stats">

            <div className="vpm-stat-card">
              <div className="vpm-stat-icon gold">
                <Folder />
              </div>

              <div>
                <h2>{stats.total || 0}</h2>
                <p>Total Projects</p>
              </div>

              <div className="vpm-stat-image image-one" />
            </div>

            <div className="vpm-stat-card">
              <div className="vpm-stat-icon green">
                <PlayCircle />
              </div>

              <div>
                <h2>{stats.in_progress || 0}</h2>
                <p>In Progress</p>
                <span className="vpm-growth">
                  Active projects
                </span>
              </div>

              <div className="vpm-stat-image image-two" />
            </div>

            <div className="vpm-stat-card">
              <div className="vpm-stat-icon gold">
                <CircleCheck />
              </div>

              <div>
                <h2>{stats.completed || 0}</h2>
                <p>Completed</p>
              </div>

              <div className="vpm-stat-image image-three" />
            </div>

            <div className="vpm-stat-card">
              <div className="vpm-stat-icon red">
                <PauseCircle />
              </div>

              <div>
                <h2>{stats.on_hold || 0}</h2>
                <p>On Hold</p>
              </div>

              <div className="vpm-stat-image image-four" />
            </div>

          </section>

          {/* Project list */}
          <section className="vpm-project-section">

            <div className="vpm-tabs">
              {tabs.map(([key, label, count]) => (
                <button
                  key={key}
                  className={
                    activeTab === key ? "selected" : ""
                  }
                  onClick={() => {
                    setActiveTab(key);
                    setStatusFilter("");
                    setPage(1);
                  }}
                >
                  {key === "all" && (
                    <FolderKanban size={18} />
                  )}

                  {key === "in_progress" && (
                    <PlayCircle size={18} />
                  )}

                  {key === "completed" && (
                    <CircleCheck size={18} />
                  )}

                  {key === "on_hold" && (
                    <PauseCircle size={18} />
                  )}

                  {label} ({count})
                </button>
              ))}
            </div>

            {/* Filters */}
            <div className="vpm-filters">

              <div className="vpm-project-search">
                <Search size={19} />

                <input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Search projects by name or location..."
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => {
                  setStatusFilter(event.target.value);
                  setActiveTab("all");
                  setPage(1);
                }}
              >
                <option value="">All Status</option>

                {STATUS_OPTIONS.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>

              <select
                value={typeFilter}
                onChange={(event) => {
                  setTypeFilter(event.target.value);
                  setPage(1);
                }}
              >
                <option value="">All Project Type</option>

                {TYPE_OPTIONS.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>

              <button
                className="vpm-refresh"
                onClick={loadData}
                disabled={loading}
                title="Refresh projects"
              >
                <RefreshCw size={17} />
              </button>

            </div>

            {/* Table */}
            <div className="vpm-table-wrapper">

              <table className="vpm-table">

                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Client</th>
                    <th>Type</th>
                    <th>Team</th>
                    <th>Timeline</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {!loading &&
                    projects.map((project) => {
                      const clientName =
                        project.client?.name || "Unassigned";

                      const team = Array.isArray(
                        project.teamMembers
                      )
                        ? project.teamMembers
                        : [];

                      return (
                        <tr key={project._id}>

                          <td>
                            <div className="vpm-project-info">

                              {project.coverImage ? (
                                <img
                                  src={project.coverImage}
                                  alt={project.name}
                                />
                              ) : (
                                <div className="vpm-project-placeholder">
                                  <House size={20} />
                                </div>
                              )}

                              <div>
                                <strong>{project.name}</strong>

                                <small>
                                  <MapPin size={12} />
                                  {project.location ||
                                    "Location not added"}
                                </small>
                              </div>

                            </div>
                          </td>

                          <td>
                            <div className="vpm-client-info">
                              <span>{initials(clientName)}</span>
                              {clientName}
                            </div>
                          </td>

                          <td>
                            <span className="vpm-type">
                              {project.projectType ===
                                "residential" && (
                                <House size={15} />
                              )}

                              {project.projectType ===
                                "interior" && (
                                <Armchair size={15} />
                              )}

                              {project.projectType ===
                                "commercial" && (
                                <Store size={15} />
                              )}

                              {displayType(project.projectType)}
                            </span>
                          </td>

                          <td>
                            <div className="vpm-team-avatars">
                              {team.length ? (
                                team.slice(0, 3).map((member) => (
                                  <span
                                    key={member._id || member}
                                  >
                                    {initials(
                                      member.name || "TM"
                                    )}
                                  </span>
                                ))
                              ) : (
                                <small>None</small>
                              )}

                              {team.length > 3 && (
                                <small>
                                  +{team.length - 3}
                                </small>
                              )}
                            </div>
                          </td>

                          <td>
                            <div className="vpm-timeline">
                              <CalendarDays size={16} />

                              {dateValue(project.startDate)}

                              <span>to</span>

                              {dateValue(
                                project.expectedCompletionDate
                              )}
                            </div>
                          </td>

                          <td>
                            <select
                              className={`vpm-status-select ${
                                statusClass(project.status)
                              }`}
                              value={project.status}
                              onChange={(event) =>
                                handleStatus(
                                  project,
                                  event.target.value
                                )
                              }
                              aria-label={`Status for ${project.name}`}
                            >
                              {STATUS_OPTIONS.map(
                                ([value, label]) => (
                                  <option
                                    key={value}
                                    value={value}
                                  >
                                    {label}
                                  </option>
                                )
                              )}
                            </select>
                          </td>

                          <td>
                            <div className="vpm-actions">

                              <button
                                title="View project"
                                onClick={async () => {
                                  try {
                                    const response =
                                      await getProject(project._id);

                                    setSelectedProject(
                                      unwrap(response).project ||
                                      project
                                    );
                                  } catch (err) {
                                    setError(
                                      err?.response?.data?.message ||
                                      "Unable to load project."
                                    );
                                  }
                                }}
                              >
                                <Eye size={18} />
                              </button>

                              <button
                                title="Edit project"
                                onClick={() => openEdit(project)}
                              >
                                <Pencil size={17} />
                              </button>

                              <button
                                title="Delete project"
                                onClick={() => handleDelete(project)}
                              >
                                <Trash2 size={17} />
                              </button>

                            </div>
                          </td>

                        </tr>
                      );
                    })}
                </tbody>

              </table>

              {loading && (
                <div className="vpm-empty">
                  Loading projects...
                </div>
              )}

              {!loading && projects.length === 0 && (
                <div className="vpm-empty">
                  <FolderKanban size={30} />
                  <h3>No projects found</h3>
                  <p>
                    Try changing your search or filters,
                    or create a project.
                  </p>
                </div>
              )}

            </div>

            {/* Pagination */}
            <div className="vpm-pagination">

              <p>
                Showing {start} to {end} of{" "}
                {pagination.total || 0} projects
              </p>

              <div>
                <button
                  disabled={page <= 1 || loading}
                  onClick={() =>
                    setPage((current) =>
                      Math.max(1, current - 1)
                    )
                  }
                  aria-label="Previous page"
                >
                  <ChevronLeft size={18} />
                </button>

                <button className="current">
                  {page} / {pageCount}
                </button>

                <button
                  disabled={page >= pageCount || loading}
                  onClick={() =>
                    setPage((current) =>
                      Math.min(pageCount, current + 1)
                    )
                  }
                  aria-label="Next page"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

            </div>

          </section>
        </div>
      </main>

      {/* Create and Edit Modal */}
      {showModal && (
        <div
          className="vpm-modal-overlay"
          onClick={() => !saving && setShowModal(false)}
        >
          <form
            className="vpm-modal vpm-project-form"
            onSubmit={handleSubmit}
            onClick={(event) => event.stopPropagation()}
          >

            <div className="vpm-modal-heading">
              <div>
                <span>PROJECT DETAILS</span>

                <h2>
                  {editingId
                    ? "Edit Project"
                    : "Create New Project"}
                </h2>

                <p>Enter the project information below.</p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                disabled={saving}
              >
                <X />
              </button>
            </div>

            <div className="vpm-form-grid">

              <label className="wide">
                Project Name *

                <input
                  required
                  minLength={2}
                  maxLength={160}
                  value={form.name}
                  onChange={(event) =>
                    updateForm("name", event.target.value)
                  }
                  placeholder="Enter project name"
                />
              </label>

              <label>
                Project Type

                <select
                  value={form.projectType}
                  onChange={(event) =>
                    updateForm(
                      "projectType",
                      event.target.value
                    )
                  }
                >
                  {TYPE_OPTIONS.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Status

                <select
                  value={form.status}
                  onChange={(event) =>
                    updateForm("status", event.target.value)
                  }
                >
                  {STATUS_OPTIONS.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Location

                <input
                  maxLength={250}
                  value={form.location}
                  onChange={(event) =>
                    updateForm("location", event.target.value)
                  }
                  placeholder="City or area"
                />
              </label>

              <label>
                Budget

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.budget}
                  onChange={(event) =>
                    updateForm("budget", event.target.value)
                  }
                />
              </label>

              <label>
                Start Date

                <input
                  type="date"
                  value={form.startDate}
                  onChange={(event) =>
                    updateForm("startDate", event.target.value)
                  }
                />
              </label>

              <label>
                Expected Completion

                <input
                  type="date"
                  min={form.startDate || undefined}
                  value={form.expectedCompletionDate}
                  onChange={(event) =>
                    updateForm(
                      "expectedCompletionDate",
                      event.target.value
                    )
                  }
                />
              </label>

              <label className="wide">
                Full Address

                <input
                  maxLength={500}
                  value={form.address}
                  onChange={(event) =>
                    updateForm("address", event.target.value)
                  }
                  placeholder="Project address"
                />
              </label>

              <label className="wide">
                Cover Image URL

                <input
                  type="url"
                  value={form.coverImage}
                  onChange={(event) =>
                    updateForm("coverImage", event.target.value)
                  }
                  placeholder="https://..."
                />
              </label>

              <label className="wide">
                Description

                <textarea
                  maxLength={5000}
                  rows={4}
                  value={form.description}
                  onChange={(event) =>
                    updateForm(
                      "description",
                      event.target.value
                    )
                  }
                  placeholder="Project description"
                />
              </label>

            </div>

            <p className="vpm-form-note">
              Client and team assignment can be added after
              creating the project. No client or team is
              assigned by default.
            </p>

            <div className="vpm-modal-actions">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                disabled={saving}
              >
                Cancel
              </button>

              <button type="submit" disabled={saving}>
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : <><Plus size={17} />Create Project</>}
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="vpm-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="vpm-modal vpm-detail-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="vpm-modal-heading">
              <div>
                <span>PROJECT OVERVIEW</span>

                <h2>{selectedProject.name}</h2>

                <p>
                  {selectedProject.client?.name ||
                    "Unassigned"}{" "}
                  · {selectedProject.location ||
                    "Location not added"}
                </p>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
              >
                <X />
              </button>
            </div>

            {selectedProject.coverImage && (
              <img
                src={selectedProject.coverImage}
                alt={selectedProject.name}
              />
            )}

            <div className="vpm-detail-row">
              <span>Project type</span>
              <strong>
                {displayType(selectedProject.projectType)}
              </strong>
            </div>

            <div className="vpm-detail-row">
              <span>Description</span>
              <strong>
                {selectedProject.description || "Not provided"}
              </strong>
            </div>

            <div className="vpm-detail-row">
              <span>Address</span>
              <strong>
                {selectedProject.address || "Not provided"}
              </strong>
            </div>

            <div className="vpm-detail-row">
              <span>Budget</span>
              <strong>
                ₹{Number(
                  selectedProject.budget || 0
                ).toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="vpm-detail-row">
              <span>Start date</span>
              <strong>
                {dateValue(selectedProject.startDate)}
              </strong>
            </div>

            <div className="vpm-detail-row">
              <span>Expected completion</span>
              <strong>
                {dateValue(
                  selectedProject.expectedCompletionDate
                )}
              </strong>
            </div>

            <div className="vpm-detail-row">
              <span>Team members</span>
              <strong>
                {selectedProject.teamMembers?.length || 0}
              </strong>
            </div>

            <div className="vpm-detail-row">
              <span>Status</span>
              <strong>
                {displayStatus(selectedProject.status)}
              </strong>
            </div>

            <button
              className="vpm-detail-close"
              onClick={() => setSelectedProject(null)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}