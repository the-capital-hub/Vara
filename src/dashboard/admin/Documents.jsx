
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, UserRound, Folder, ClipboardCheck,
  CalendarDays, Files, Settings, CircleHelp, Search, Bell,
  ChevronDown, ChevronRight, Upload, FileText, Image as ImageIcon,
  FileSpreadsheet, Presentation, MoreVertical, Download, Eye,
  Share2, History, Trash2, Grid2X2, List, X, Menu,
  FolderOpen, LoaderCircle, AlertCircle, CheckCircle2
} from "lucide-react";

import {
  getDocuments,
  uploadDocument,
  deleteDocument,
  setDocumentSharing,
  getDocumentVersions,
  uploadDocumentVersion
} from "../../api/documentsApi";

import { getProjects } from "../../api/projectsApi";
import "./Documents.css";

const PAGE_SIZE = 12;

const getId = (item) => item?._id || item?.id || "";

const getResponseList = (response, keys = []) => {
  const data = response?.data ?? response;

  if (Array.isArray(data)) return data;

  for (const key of keys) {
    if (Array.isArray(data?.[key])) return data[key];
    if (Array.isArray(data?.data?.[key])) return data.data[key];
  }

  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.results)) return data.results;

  return [];
};

const getName = (doc) =>
  doc?.name ||
  doc?.fileName ||
  doc?.originalName ||
  doc?.title ||
  "Untitled document";

const getUrl = (doc) =>
  doc?.url || doc?.fileUrl || doc?.secureUrl || doc?.path || "";

const getType = (doc) => {
  const name = getName(doc).toLowerCase();
  const mime = (doc?.mimeType || doc?.type || "").toLowerCase();

  if (mime.includes("pdf") || name.endsWith(".pdf")) return "PDF";
  if (mime.includes("image") || /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(name)) return "IMAGE";
  if (mime.includes("spreadsheet") || /\.(xls|xlsx|csv)$/i.test(name)) return "XLS";
  if (mime.includes("presentation") || /\.(ppt|pptx)$/i.test(name)) return "PPT";
  if (mime.includes("word") || /\.(doc|docx)$/i.test(name)) return "DOC";

  return "FILE";
};

const formatSize = (size) => {
  if (size === undefined || size === null || size === "") return "Size unavailable";

  const bytes = Number(size);
  if (!Number.isFinite(bytes)) return "Size unavailable";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

const formatDate = (value) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

const getProjectId = (doc) => {
  const project = doc?.projectId || doc?.project;
  return typeof project === "object" ? getId(project) : project || "";
};

const getProjectName = (doc, projects) => {
  const project = doc?.projectId || doc?.project;

  if (typeof project === "object" && project) {
    return project.name || project.title || "Project not specified";
  }

  const matched = projects.find((item) => getId(item) === project);
  return matched?.name || matched?.title || "Project not specified";
};

const getUploader = (doc) => {
  const user = doc?.uploadedBy || doc?.createdBy || doc?.user;

  if (typeof user === "object" && user) {
    return user.name || user.fullName || user.email || "Unknown uploader";
  }

  return "Unknown uploader";
};

const getError = (error) =>
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  error?.message ||
  "Something went wrong. Please try again.";

function FileIcon({ type }) {
  if (type === "IMAGE") return <ImageIcon />;
  if (type === "XLS") return <FileSpreadsheet />;
  if (type === "PPT") return <Presentation />;
  if (type === "DOC") return <FileText />;
  return <FileText />;
}

export default function Documents() {
  const location = useLocation();
  const fileInput = useRef(null);

  const [documents, setDocuments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [search, setSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [uploaderFilter, setUploaderFilter] = useState("all");
  const [tab, setTab] = useState("all");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuId, setMenuId] = useState("");

  const [uploadOpen, setUploadOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedProject, setSelectedProject] = useState("");
  const [description, setDescription] = useState("");
  const [shareOnUpload, setShareOnUpload] = useState(false);

  const [preview, setPreview] = useState(null);
  const [versionTarget, setVersionTarget] = useState(null);
  const [versions, setVersions] = useState([]);
  const [versionsLoading, setVersionsLoading] = useState(false);
  const [versionFile, setVersionFile] = useState(null);
  const [versionUploading, setVersionUploading] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [docsResponse, projectsResponse] = await Promise.all([
        getDocuments(),
        getProjects()
      ]);

      setDocuments(getResponseList(docsResponse, ["documents"]));
      setProjects(getResponseList(projectsResponse, ["projects"]));
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    setPage(1);
  }, [search, projectFilter, typeFilter, uploaderFilter, tab]);

  const uploaders = useMemo(
    () => [...new Set(documents.map(getUploader).filter((name) => name !== "Unknown uploader"))],
    [documents]
  );

  const filtered = useMemo(() => {
    return documents.filter((doc) => {
      const name = getName(doc).toLowerCase();
      const projectName = getProjectName(doc, projects).toLowerCase();
      const uploader = getUploader(doc);
      const type = getType(doc);
      const shared = Boolean(doc?.isSharedWithClient || doc?.sharedWithClient);

      const matchesSearch =
        !search.trim() ||
        name.includes(search.toLowerCase()) ||
        projectName.includes(search.toLowerCase());

      const matchesProject =
        projectFilter === "all" || String(getProjectId(doc)) === projectFilter;

      const matchesType = typeFilter === "all" || type === typeFilter;
      const matchesUploader = uploaderFilter === "all" || uploader === uploaderFilter;

      const created = new Date(doc?.createdAt || doc?.uploadedAt || 0).getTime();
      const isRecent = created > 0 && Date.now() - created <= 7 * 86400000;

      const matchesTab =
        tab === "all" ||
        (tab === "recent" && isRecent) ||
        (tab === "shared" && shared);

      return matchesSearch && matchesProject && matchesType && matchesUploader && matchesTab;
    });
  }, [documents, projects, search, projectFilter, typeFilter, uploaderFilter, tab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visibleDocuments = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = useMemo(() => ({
    total: documents.length,
    projects: new Set(documents.map(getProjectId).filter(Boolean)).size,
    images: documents.filter((doc) => getType(doc) === "IMAGE").length,
    pdfs: documents.filter((doc) => getType(doc) === "PDF").length
  }), [documents]);

  const closeUpload = () => {
    setUploadOpen(false);
    setSelectedFile(null);
    setSelectedProject("");
    setDescription("");
    setShareOnUpload(false);
  };

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setError("Please select a file to upload.");
      return;
    }

    try {
      setUploading(true);
      setError("");

      const formData = new FormData();
      formData.append("file", selectedFile);
      if (selectedProject) formData.append("projectId", selectedProject);
      if (description.trim()) formData.append("description", description.trim());
      formData.append("isSharedWithClient", String(shareOnUpload));

      await uploadDocument(formData);

      closeUpload();
      setMessage("Document uploaded successfully.");
      await loadData();
    } catch (err) {
      setError(getError(err));
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (doc) => {
    const id = getId(doc);
    if (!id) return;

    if (!window.confirm(`Delete "${getName(doc)}"?`)) return;

    try {
      setBusyId(id);
      await deleteDocument(id);
      setDocuments((current) => current.filter((item) => getId(item) !== id));
      setMenuId("");
      setMessage("Document deleted successfully.");
    } catch (err) {
      setError(getError(err));
    } finally {
      setBusyId("");
    }
  };

  const handleShare = async (doc) => {
    const id = getId(doc);
    if (!id) return;

    const current = Boolean(doc?.isSharedWithClient || doc?.sharedWithClient);

    try {
      setBusyId(id);
      await setDocumentSharing(id, !current);

      setDocuments((items) =>
        items.map((item) =>
          getId(item) === id ? { ...item, isSharedWithClient: !current } : item
        )
      );

      setMenuId("");
      setMessage(current ? "Client sharing disabled." : "Document shared with client.");
    } catch (err) {
      setError(getError(err));
    } finally {
      setBusyId("");
    }
  };

  const openVersions = async (doc) => {
    setVersionTarget(doc);
    setVersions([]);
    setVersionsLoading(true);
    setMenuId("");

    try {
      const response = await getDocumentVersions(getId(doc));
      setVersions(getResponseList(response, ["versions"]));
    } catch (err) {
      setError(getError(err));
    } finally {
      setVersionsLoading(false);
    }
  };

  const handleVersionUpload = async (event) => {
    event.preventDefault();
    if (!versionTarget || !versionFile) return;

    try {
      setVersionUploading(true);
      const formData = new FormData();
      formData.append("file", versionFile);

      await uploadDocumentVersion(getId(versionTarget), formData);

      const response = await getDocumentVersions(getId(versionTarget));
      setVersions(getResponseList(response, ["versions"]));
      setVersionFile(null);
      setMessage("New version uploaded.");
    } catch (err) {
      setError(getError(err));
    } finally {
      setVersionUploading(false);
    }
  };

  const handleDownload = (doc) => {
    const url = getUrl(doc);
    if (!url) {
      setError("Download URL is not available for this document.");
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
    setMenuId("");
  };

  const navItems = [
    { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { label: "Clients", path: "/admin/clients", icon: Users },
    { label: "Team", path: "/admin/team", icon: UserRound },
    { label: "Projects", path: "/admin/projects", icon: Folder },
    { label: "Tasks", path: "/admin/tasks", icon: ClipboardCheck },
    { label: "Calendar", path: "/admin/calendar", icon: CalendarDays },
    { label: "Documents", path: "/admin/documents", icon: Files }
  ];

  const renderCard = (doc) => {
    const id = getId(doc);
    const type = getType(doc);
    const url = getUrl(doc);
    const shared = Boolean(doc?.isSharedWithClient || doc?.sharedWithClient);

    return (
      <article className="vara-doc-card" key={id || getName(doc)}>
        <div className="vara-doc-card-top">
          <span className={`vara-doc-type vara-type-${type.toLowerCase()}`}>
            {type}
          </span>

          <div className="vara-doc-menu-wrap">
            <button
              className="vara-doc-menu-button"
              type="button"
              aria-label="Document options"
              onClick={() => setMenuId(menuId === id ? "" : id)}
            >
              <MoreVertical size={19} />
            </button>

            {menuId === id && (
              <div className="vara-doc-dropdown">
                <button type="button" onClick={() => { setPreview(doc); setMenuId(""); }}>
                  <Eye size={15} /> Preview
                </button>
                <button type="button" onClick={() => handleDownload(doc)}>
                  <Download size={15} /> Download
                </button>
                <button type="button" onClick={() => handleShare(doc)}>
                  <Share2 size={15} /> {shared ? "Stop sharing" : "Share with client"}
                </button>
                <button type="button" onClick={() => openVersions(doc)}>
                  <History size={15} /> Version history
                </button>
                <button className="danger" type="button" onClick={() => handleDelete(doc)}>
                  <Trash2 size={15} /> Delete
                </button>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          className={`vara-doc-file-preview ${type === "IMAGE" ? "image-preview" : ""}`}
          onClick={() => setPreview(doc)}
        >
          {type === "IMAGE" && url ? (
            <img src={url} alt={getName(doc)} />
          ) : (
            <span className={`vara-doc-file-symbol vara-type-${type.toLowerCase()}`}>
              <FileIcon type={type} />
            </span>
          )}
          <span className="vara-doc-preview-overlay"><Eye size={15} /></span>
        </button>

        <div className="vara-doc-card-info">
          <h3 title={getName(doc)}>{getName(doc)}</h3>
          <p className="vara-doc-project-name">
            <Folder size={14} />
            <span>{getProjectName(doc, projects)}</span>
          </p>
          <div className="vara-doc-card-meta">
            <span>{formatDate(doc?.createdAt || doc?.uploadedAt)}</span>
            <span>•</span>
            <span>{formatSize(doc?.size || doc?.fileSize)}</span>
          </div>
          {shared && <span className="vara-doc-shared"><Share2 size={12} /> Shared with client</span>}
        </div>

        {busyId === id && (
          <div className="vara-doc-card-busy">
            <LoaderCircle className="vara-doc-spin" size={23} />
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="vara-documents-shell">
      <aside className={`vara-doc-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <Link to="/admin" className="vara-doc-brand">
          <span className="vara-doc-brand-name">VARA</span>
          <span>ARCHITECTURE&nbsp; INTERIORS</span>
          <span>&amp; SPATIAL DESIGN</span>
        </Link>

        <nav className="vara-doc-sidebar-nav">
          {navItems.map(({ label, path, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setSidebarOpen(false)}
              className={`vara-doc-nav-link ${location.pathname === path ? "active" : ""}`}
            >
              <Icon size={20} strokeWidth={1.7} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="vara-doc-sidebar-bottom">
          <Link to="/admin/settings" className="vara-doc-nav-link">
            <Settings size={20} />
            <span>Settings</span>
          </Link>
          <Link to="/admin/help" className="vara-doc-nav-link">
            <CircleHelp size={20} />
            <span>Help &amp; Support</span>
          </Link>
        </div>

        <div className="vara-doc-sidebar-image" />
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          className="vara-doc-sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="vara-doc-main">
        <header className="vara-doc-topbar">
          <button
            type="button"
            className="vara-doc-mobile-menu"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={23} />
          </button>

          <label className="vara-doc-global-search">
            <Search size={19} />
            <input placeholder="Search documents, projects or keywords..." />
          </label>

          <div className="vara-doc-topbar-right">
            <button type="button" className="vara-doc-notification" aria-label="Notifications">
              <Bell size={21} />
              <i />
            </button>

            <div className="vara-doc-profile">
              <span className="vara-doc-avatar">JN</span>
              <span className="vara-doc-profile-text">
                <strong>Super Admin</strong>
                <small>VARA Workspace</small>
              </span>
              <ChevronDown size={17} />
            </div>
          </div>
        </header>

        <main className="vara-doc-content">
          <section className="vara-doc-hero">
            <div className="vara-doc-breadcrumb">
              <span>Admin</span>
              <ChevronRight size={14} />
              <strong>Documents</strong>
            </div>

            <div className="vara-doc-heading-row">
              <div>
                <h1>Documents &amp; Media</h1>
                <p>Manage project files, drawings, references and media in one place.</p>
              </div>

              <button
                type="button"
                className="vara-doc-upload-main"
                onClick={() => setUploadOpen(true)}
              >
                <Upload size={19} /> Upload Files
              </button>
            </div>
          </section>

          {error && (
            <div className="vara-doc-feedback error">
              <AlertCircle size={17} />
              <span>{error}</span>
              <button type="button" onClick={() => setError("")}><X size={16} /></button>
            </div>
          )}

          {message && (
            <div className="vara-doc-feedback success">
              <CheckCircle2 size={17} />
              <span>{message}</span>
              <button type="button" onClick={() => setMessage("")}><X size={16} /></button>
            </div>
          )}

          <section className="vara-doc-stats">
            {[
              { title: "Total Files", value: stats.total, icon: FileText, style: "files" },
              { title: "Projects", value: stats.projects, icon: Folder, style: "projects" },
              { title: "Images", value: stats.images, icon: ImageIcon, style: "images" },
              { title: "PDF Files", value: stats.pdfs, icon: FileText, style: "pdfs" }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article className="vara-doc-stat-card" key={item.title}>
                  <span className={`vara-doc-stat-icon ${item.style}`}><Icon /></span>
                  <div>
                    <p>{item.title}</p>
                    <strong>{loading ? "—" : item.value}</strong>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="vara-doc-storage">
            <div className="vara-doc-storage-title">
              <span><FolderOpen size={25} /></span>
              <strong>Storage Usage</strong>
            </div>
            <p>Storage capacity information is not available from the current API.</p>
          </section>

          <nav className="vara-doc-tabs">
            <button className={tab === "all" ? "active" : ""} onClick={() => setTab("all")} type="button">
              <FolderOpen size={20} /> All Documents
            </button>
            <button className={tab === "recent" ? "active" : ""} onClick={() => setTab("recent")} type="button">
              <History size={20} /> Recent Uploads
            </button>
            <button className={tab === "shared" ? "active" : ""} onClick={() => setTab("shared")} type="button">
              <Users size={20} /> Shared with Me
            </button>
          </nav>

          <section className="vara-doc-toolbar">
            <label className="vara-doc-search">
              <Search size={19} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search documents by name..."
              />
            </label>

            <select value={projectFilter} onChange={(event) => setProjectFilter(event.target.value)}>
              <option value="all">All Projects</option>
              {projects.map((project) => (
                <option key={getId(project)} value={getId(project)}>
                  {project.name || project.title || "Untitled project"}
                </option>
              ))}
            </select>

            <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">All File Types</option>
              <option value="PDF">PDF Files</option>
              <option value="IMAGE">Images</option>
              <option value="XLS">Spreadsheets</option>
              <option value="DOC">Documents</option>
              <option value="PPT">Presentations</option>
              <option value="FILE">Other Files</option>
            </select>

            <select value={uploaderFilter} onChange={(event) => setUploaderFilter(event.target.value)}>
              <option value="all">All Uploaders</option>
              {uploaders.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>

            <div className="vara-doc-view-switch">
              <button type="button" className={view === "grid" ? "active" : ""} onClick={() => setView("grid")} aria-label="Grid view">
                <Grid2X2 size={18} />
              </button>
              <button type="button" className={view === "list" ? "active" : ""} onClick={() => setView("list")} aria-label="List view">
                <List size={19} />
              </button>
            </div>
          </section>

          <section className={`vara-doc-grid ${view === "list" ? "list-view" : ""}`}>
            {loading ? (
              <div className="vara-doc-empty">
                <LoaderCircle className="vara-doc-spin" size={27} />
                <p>Loading documents...</p>
              </div>
            ) : visibleDocuments.length ? (
              visibleDocuments.map(renderCard)
            ) : (
              <div className="vara-doc-empty">
                <FolderOpen size={35} />
                <h3>No documents found</h3>
                <p>Your uploaded documents will appear here.</p>
                <button type="button" onClick={() => setUploadOpen(true)}>
                  <Upload size={16} /> Upload Files
                </button>
              </div>
            )}
          </section>

          {!loading && filtered.length > 0 && (
            <footer className="vara-doc-pagination">
              <span>
                Showing {(page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} files
              </span>

              <div>
                <button type="button" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
                  <ChevronRight className="previous" size={18} />
                </button>
                <strong>{page}</strong>
                <span>of {totalPages}</span>
                <button type="button" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                  <ChevronRight size={18} />
                </button>
              </div>
            </footer>
          )}
        </main>
      </div>

      {uploadOpen && (
        <div className="vara-doc-modal-backdrop" onMouseDown={closeUpload}>
          <section className="vara-doc-modal" onMouseDown={(event) => event.stopPropagation()}>
            <div className="vara-doc-modal-heading">
              <div>
                <span>DOCUMENT LIBRARY</span>
                <h2>Upload Files</h2>
                <p>Add a document to your project library.</p>
              </div>
              <button type="button" onClick={closeUpload}><X size={20} /></button>
            </div>

            <form onSubmit={handleUpload}>
              <label className="vara-doc-file-picker">
                <input
                  ref={fileInput}
                  type="file"
                  onChange={(event) => setSelectedFile(event.target.files?.[0] || null)}
                />
                <Upload size={25} />
                <strong>{selectedFile ? selectedFile.name : "Choose a file to upload"}</strong>
                <small>{selectedFile ? formatSize(selectedFile.size) : "Select a file from your device"}</small>
              </label>

              <label className="vara-doc-form-field">
                <span>Project</span>
                <select value={selectedProject} onChange={(event) => setSelectedProject(event.target.value)}>
                  <option value="">Select project</option>
                  {projects.map((project) => (
                    <option key={getId(project)} value={getId(project)}>
                      {project.name || project.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="vara-doc-form-field">
                <span>Description</span>
                <textarea rows="3" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Optional description" />
              </label>

              <label className="vara-doc-check">
                <input type="checkbox" checked={shareOnUpload} onChange={(event) => setShareOnUpload(event.target.checked)} />
                Share this document with the client
              </label>

              <div className="vara-doc-modal-actions">
                <button type="button" className="cancel" onClick={closeUpload} disabled={uploading}>Cancel</button>
                <button type="submit" className="submit" disabled={!selectedFile || uploading}>
                  {uploading ? <><LoaderCircle className="vara-doc-spin" size={16} /> Uploading</> : <><Upload size={16} /> Upload File</>}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {preview && (
        <div className="vara-doc-modal-backdrop" onMouseDown={() => setPreview(null)}>
          <section className="vara-doc-modal vara-doc-preview-modal" onMouseDown={(event) => event.stopPropagation()}>
            <div className="vara-doc-modal-heading">
              <div>
                <span>DOCUMENT PREVIEW</span>
                <h2>{getName(preview)}</h2>
              </div>
              <button type="button" onClick={() => setPreview(null)}><X size={20} /></button>
            </div>

            {getType(preview) === "IMAGE" && getUrl(preview) ? (
              <img className="vara-doc-preview-image" src={getUrl(preview)} alt={getName(preview)} />
            ) : getType(preview) === "PDF" && getUrl(preview) ? (
              <iframe className="vara-doc-preview-frame" src={getUrl(preview)} title={getName(preview)} />
            ) : (
              <div className="vara-doc-preview-empty">
                <FileText size={34} />
                <p>Preview is not available for this file type.</p>
                <button type="button" onClick={() => handleDownload(preview)}><Download size={16} /> Download file</button>
              </div>
            )}
          </section>
        </div>
      )}

      {versionTarget && (
        <div className="vara-doc-modal-backdrop" onMouseDown={() => setVersionTarget(null)}>
          <section className="vara-doc-modal" onMouseDown={(event) => event.stopPropagation()}>
            <div className="vara-doc-modal-heading">
              <div>
                <span>DOCUMENT HISTORY</span>
                <h2>Version History</h2>
                <p>{getName(versionTarget)}</p>
              </div>
              <button type="button" onClick={() => setVersionTarget(null)}><X size={20} /></button>
            </div>

            <form className="vara-doc-version-form" onSubmit={handleVersionUpload}>
              <input type="file" onChange={(event) => setVersionFile(event.target.files?.[0] || null)} />
              <button type="submit" disabled={!versionFile || versionUploading}>
                {versionUploading ? "Uploading..." : "Upload Version"}
              </button>
            </form>

            <div className="vara-doc-version-list">
              {versionsLoading ? (
                <p>Loading versions...</p>
              ) : versions.length ? (
                versions.map((version, index) => (
                  <div className="vara-doc-version-item" key={getId(version) || index}>
                    <History size={17} />
                    <div>
                      <strong>{version.fileName || version.name || `Version ${versions.length - index}`}</strong>
                      <small>{formatDate(version.createdAt || version.uploadedAt)}</small>
                    </div>
                    {(version.url || version.fileUrl) && (
                      <a href={version.url || version.fileUrl} target="_blank" rel="noreferrer">
                        <Download size={16} />
                      </a>
                    )}
                  </div>
                ))
              ) : (
                <p>No version history available.</p>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
