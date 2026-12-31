
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard, Users, UserRound, FolderKanban, ListTodo,
  CalendarDays, FileText, Settings, CircleHelp, Bell, Search,
  Plus, Folder, PlayCircle, CircleCheck, PauseCircle, MapPin,
  Eye, Pencil, MoreVertical, ChevronDown, ChevronLeft,
  ChevronRight, House, Armchair, Store, Menu, X
} from "lucide-react";
import "./ProjectManagementPage.css";

const initialProjects = [
  {
    id: 1,
    name: "Arun Residence",
    location: "Coimbatore",
    client: "Arun Kumar",
    initials: "AK",
    type: "Residential",
    progress: 75,
    team: 5,
    timeline: "Jan 2025 – Apr 2026",
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400"
  },
  {
    id: 2,
    name: "Kavitha Residence",
    location: "Chennai",
    client: "Kavitha R.",
    initials: "KR",
    type: "Interior Design",
    progress: 90,
    team: 3,
    timeline: "Dec 2024 – Feb 2026",
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400"
  },
  {
    id: 3,
    name: "Easwaran Food Court",
    location: "Coimbatore",
    client: "Easwaran R.",
    initials: "ER",
    type: "Commercial",
    progress: 100,
    team: 2,
    timeline: "Aug 2024 – Jan 2025",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400"
  },
  {
    id: 4,
    name: "Sharma Residence",
    location: "Bengaluru",
    client: "Sharma V.",
    initials: "SV",
    type: "Residential",
    progress: 35,
    team: 4,
    timeline: "Mar 2025 – Sep 2026",
    status: "On Hold",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400"
  },
  {
    id: 5,
    name: "Mohanraj Residence",
    location: "Coimbatore",
    client: "Mohanraj S.",
    initials: "MR",
    type: "Interior Design",
    progress: 60,
    team: 4,
    timeline: "Feb 2025 – Aug 2026",
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400"
  }
];

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin" },
  { label: "Clients", icon: Users, path: "/admin/clients" },
  { label: "Team", icon: UserRound, path: "/admin/team" },
  { label: "Projects", icon: FolderKanban, path: "/admin/projects" },
  { label: "Tasks", icon: ListTodo, path: "/admin/tasks" },
  { label: "Calendar", icon: CalendarDays, path: "/admin/calendar" },
  { label: "Documents", icon: FileText, path: "/admin/documents" }
];

const ProjectManagementPage = () => {
  const [projects, setProjects] = useState(initialProjects);
  const [activeTab, setActiveTab] = useState("All Projects");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [typeFilter, setTypeFilter] = useState("All Project Type");
  const [clientFilter, setClientFilter] = useState("All Clients");
  const [showModal, setShowModal] = useState(false);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState({
    name: "",
    client: "",
    location: "",
    type: "Residential"
  });

  const counts = {
    total: projects.length,
    active: projects.filter(p => p.status === "In Progress").length,
    completed: projects.filter(p => p.status === "Completed").length,
    hold: projects.filter(p => p.status === "On Hold").length
  };

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch =
        `${project.name} ${project.client} ${project.location}`
          .toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All Status" || project.status === statusFilter;

      const matchesType =
        typeFilter === "All Project Type" || project.type === typeFilter;

      const matchesClient =
        clientFilter === "All Clients" || project.client === clientFilter;

      const matchesTab =
        activeTab === "All Projects" ||
        (activeTab === "Active" && project.status === "In Progress") ||
        (activeTab === "Completed" && project.status === "Completed") ||
        (activeTab === "On Hold" && project.status === "On Hold");

      return matchesSearch && matchesStatus &&
        matchesType && matchesClient && matchesTab;
    });
  }, [projects, search, statusFilter, typeFilter, clientFilter, activeTab]);

  const addProject = (e) => {
    e.preventDefault();

    const newProject = {
      id: Date.now(),
      name: form.name,
      client: form.client,
      initials: form.client.slice(0, 2).toUpperCase(),
      location: form.location,
      type: form.type,
      progress: 0,
      team: 1,
      timeline: "Not scheduled",
      status: "In Progress",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400"
    };

    setProjects(prev => [newProject, ...prev]);
    setForm({
      name: "",
      client: "",
      location: "",
      type: "Residential"
    });
    setShowModal(false);
    setActiveTab("All Projects");
  };

  const statusClass = status =>
    status.toLowerCase().replaceAll(" ", "-");

  return (
    <div className="vara-project-page">

      <aside className={`vpm-sidebar ${mobileSidebar ? "vpm-sidebar-open" : ""}`}>
        <div className="vpm-brand">
          <div className="vpm-logo">VARA</div>
          <p>ARCHITECTURE&nbsp; INTERIORS<br />& SPATIAL DESIGN</p>
        </div>

        <button
          className="vpm-mobile-close"
          onClick={() => setMobileSidebar(false)}
          aria-label="Close menu"
        >
          <X />
        </button>

        <nav className="vpm-navigation">
          {navigation.map(item => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setMobileSidebar(false)}
                className={`vpm-nav-link ${item.label === "Projects" ? "active" : ""}`}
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
            <input placeholder="Search projects, clients, tasks or documents..." />
          </div>

          <div className="vpm-topbar-right">
            <button className="vpm-notification" aria-label="Notifications">
              <Bell size={22} />
              <span />
            </button>

            <div className="vpm-user">
              <div className="vpm-user-avatar">JN</div>
              <div>
                <strong>Jayant Nayan</strong>
                <small>Super Admin</small>
              </div>
              <ChevronDown size={17} />
            </div>
          </div>
        </header>

        <div className="vpm-content">

          <section className="vpm-heading">
            <div className="vpm-heading-copy">
              <div className="vpm-breadcrumb">Admin <span>›</span> Projects</div>
              <h1>Project Management</h1>
              <p>Plan, track and manage all VARA projects with clarity and control.</p>
            </div>

            <button
              className="vpm-add-button"
              onClick={() => setShowModal(true)}
            >
              <Plus size={19} />
              Add Project
            </button>
          </section>

          <section className="vpm-stats">

            <div className="vpm-stat-card">
              <div className="vpm-stat-icon gold"><Folder /></div>
              <div>
                <h2>{counts.total}</h2>
                <p>Total Projects</p>
              </div>
              <div className="vpm-stat-image image-one" />
            </div>

            <div className="vpm-stat-card">
              <div className="vpm-stat-icon green"><PlayCircle /></div>
              <div>
                <h2>{counts.active}</h2>
                <p>In Progress</p>
                <span className="vpm-growth">↑ Active projects</span>
              </div>
              <div className="vpm-stat-image image-two" />
            </div>

            <div className="vpm-stat-card">
              <div className="vpm-stat-icon gold"><CircleCheck /></div>
              <div>
                <h2>{counts.completed}</h2>
                <p>Completed</p>
              </div>
              <div className="vpm-stat-image image-three" />
            </div>

            <div className="vpm-stat-card">
              <div className="vpm-stat-icon red"><PauseCircle /></div>
              <div>
                <h2>{counts.hold}</h2>
                <p>On Hold</p>
              </div>
              <div className="vpm-stat-image image-four" />
            </div>

          </section>

          <section className="vpm-project-section">

            <div className="vpm-tabs">
              {[
                ["All Projects", counts.total],
                ["Active", counts.active],
                ["Completed", counts.completed],
                ["On Hold", counts.hold]
              ].map(([label, count]) => (
                <button
                  key={label}
                  className={activeTab === label ? "selected" : ""}
                  onClick={() => setActiveTab(label)}
                >
                  {label === "All Projects" && <FolderKanban size={18} />}
                  {label === "Active" && <PlayCircle size={18} />}
                  {label === "Completed" && <CircleCheck size={18} />}
                  {label === "On Hold" && <PauseCircle size={18} />}
                  {label} ({count})
                </button>
              ))}
            </div>

            <div className="vpm-filters">
              <div className="vpm-project-search">
                <Search size={19} />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search projects by name, client or location..."
                />
              </div>

              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
              >
                <option>All Status</option>
                <option>In Progress</option>
                <option>Completed</option>
                <option>On Hold</option>
              </select>

              <select
                value={clientFilter}
                onChange={e => setClientFilter(e.target.value)}
              >
                <option>All Clients</option>
                {[...new Set(projects.map(p => p.client))].map(client => (
                  <option key={client}>{client}</option>
                ))}
              </select>

              <select
                value={typeFilter}
                onChange={e => setTypeFilter(e.target.value)}
              >
                <option>All Project Type</option>
                <option>Residential</option>
                <option>Interior Design</option>
                <option>Commercial</option>
              </select>
            </div>

            <div className="vpm-table-wrapper">
              <table className="vpm-table">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Client</th>
                    <th>Type</th>
                    <th>Progress</th>
                    <th>Team</th>
                    <th>Timeline</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProjects.map(project => (
                    <tr key={project.id}>
                      <td>
                        <div className="vpm-project-info">
                          <img src={project.image} alt={project.name} />
                          <div>
                            <strong>{project.name}</strong>
                            <small><MapPin size={12} /> {project.location}</small>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="vpm-client-info">
                          <span>{project.initials}</span>
                          {project.client}
                        </div>
                      </td>

                      <td>
                        <span className="vpm-type">
                          {project.type === "Residential" && <House size={15} />}
                          {project.type === "Interior Design" && <Armchair size={15} />}
                          {project.type === "Commercial" && <Store size={15} />}
                          {project.type}
                        </span>
                      </td>

                      <td>
                        <div className="vpm-progress">
                          <strong>{project.progress}%</strong>
                          <div className="vpm-progress-track">
                            <span style={{ width: `${project.progress}%` }} />
                          </div>
                        </div>
                      </td>

                      <td>
                        <div className="vpm-team-avatars">
                          <span>{project.initials}</span>
                          <span>VA</span>
                          {project.team > 2 && <small>+{project.team - 2}</small>}
                        </div>
                      </td>

                      <td>
                        <div className="vpm-timeline">
                          <CalendarDays size={16} />
                          {project.timeline}
                        </div>
                      </td>

                      <td>
                        <span className={`vpm-status ${statusClass(project.status)}`}>
                          <i />
                          {project.status}
                        </span>
                      </td>

                      <td>
                        <div className="vpm-actions">
                          <button
                            title="View project"
                            onClick={() => setSelectedProject(project)}
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            title="Edit project"
                            onClick={() => {
                              setForm({
                                name: project.name,
                                client: project.client,
                                location: project.location,
                                type: project.type
                              });
                              setSelectedProject(project);
                            }}
                          >
                            <Pencil size={17} />
                          </button>
                          <button title="More actions">
                            <MoreVertical size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredProjects.length === 0 && (
                <div className="vpm-empty">
                  <FolderKanban size={30} />
                  <h3>No projects found</h3>
                  <p>Try changing your search or filters.</p>
                </div>
              )}
            </div>

            <div className="vpm-pagination">
              <p>
                Showing {filteredProjects.length ? 1 : 0} to {filteredProjects.length}
                {" "}of {filteredProjects.length} projects
              </p>
              <div>
                <button onClick={() => setPage(1)} aria-label="Previous page">
                  <ChevronLeft size={18} />
                </button>
                <button className="current">{page}</button>
                <button onClick={() => setPage(2)}>2</button>
                <button onClick={() => setPage(3)}>3</button>
                <button onClick={() => setPage(1)} aria-label="Next page">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

          </section>
        </div>
      </main>

      {showModal && (
        <div className="vpm-modal-overlay" onClick={() => setShowModal(false)}>
          <form
            className="vpm-modal"
            onSubmit={addProject}
            onClick={e => e.stopPropagation()}
          >
            <div className="vpm-modal-heading">
              <div>
                <span>PROJECT DETAILS</span>
                <h2>Create New Project</h2>
                <p>Add a new project to the VARA workspace.</p>
              </div>
              <button type="button" onClick={() => setShowModal(false)}>
                <X />
              </button>
            </div>

            <label>
              Project Name
              <input
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Enter project name"
              />
            </label>

            <label>
              Client Name
              <input
                required
                value={form.client}
                onChange={e => setForm({ ...form, client: e.target.value })}
                placeholder="Enter client name"
              />
            </label>

            <label>
              Project Location
              <input
                required
                value={form.location}
                onChange={e => setForm({ ...form, location: e.target.value })}
                placeholder="Enter location"
              />
            </label>

            <label>
              Project Type
              <select
                value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}
              >
                <option>Residential</option>
                <option>Interior Design</option>
                <option>Commercial</option>
              </select>
            </label>

            <div className="vpm-modal-actions">
              <button type="button" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button type="submit">
                <Plus size={17} /> Create Project
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedProject && (
        <div className="vpm-modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="vpm-modal vpm-detail-modal" onClick={e => e.stopPropagation()}>
            <div className="vpm-modal-heading">
              <div>
                <span>PROJECT OVERVIEW</span>
                <h2>{selectedProject.name}</h2>
                <p>{selectedProject.client} · {selectedProject.location}</p>
              </div>
              <button onClick={() => setSelectedProject(null)}>
                <X />
              </button>
            </div>
            <img src={selectedProject.image} alt={selectedProject.name} />
            <div className="vpm-detail-row">
              <span>Project type</span><strong>{selectedProject.type}</strong>
            </div>
            <div className="vpm-detail-row">
              <span>Progress</span><strong>{selectedProject.progress}%</strong>
            </div>
            <div className="vpm-detail-row">
              <span>Team members</span><strong>{selectedProject.team}</strong>
            </div>
            <div className="vpm-detail-row">
              <span>Timeline</span><strong>{selectedProject.timeline}</strong>
            </div>
            <div className="vpm-detail-row">
              <span>Status</span><strong>{selectedProject.status}</strong>
            </div>
            <button className="vpm-detail-close" onClick={() => setSelectedProject(null)}>
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProjectManagementPage;
