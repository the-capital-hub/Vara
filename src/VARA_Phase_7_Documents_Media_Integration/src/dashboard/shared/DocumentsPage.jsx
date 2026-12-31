import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FileText, FileImage, File, FilePlus2, Search, RefreshCw, Download, Eye, Share2, History, Pencil, Trash2, X, UploadCloud, FolderOpen } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getProjects } from "../../api/projectsApi";
import { getDocuments, uploadDocument, updateDocument, setDocumentSharing, uploadDocumentVersion, getDocumentVersions, deleteDocument } from "../../api/documentsApi";
import "./DocumentsPage.css";

const unwrap = (response) => response?.data?.data ?? response?.data ?? {};
const listFrom = (value, keys) => { for (const key of keys) if (Array.isArray(value?.[key])) return value[key]; return Array.isArray(value) ? value : []; };
const idOf = (value) => value?._id || value?.id || "";
const pretty = (value = "") => String(value).replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
const formatSize = (bytes = 0) => bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
const formatDate = (value) => value ? new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "—";
const categories = ["architecture", "interior", "client", "site_photo", "drawing", "contract", "invoice", "other"];
const emptyForm = { projectId: "", name: "", description: "", category: "other", file: null };

export default function DocumentsPage() {
  const { user } = useAuth();
  const role = user?.role || "client";
  const isAdmin = role === "admin" || role === "super_admin";
  const canUpload = isAdmin || role === "team";
  const [documents, setDocuments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 1 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [projectId, setProjectId] = useState("all");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [versionsFor, setVersionsFor] = useState(null);
  const [versions, setVersions] = useState([]);
  const [versionFile, setVersionFile] = useState(null);
  const [changeNote, setChangeNote] = useState("");
  const [renameFor, setRenameFor] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const fileRef = useRef(null);
  const versionRef = useRef(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const params = { page, limit: 20 };
      if (search.trim()) params.search = search.trim();
      if (category !== "all") params.category = category;
      if (projectId !== "all") params.projectId = projectId;
      const response = await getDocuments(params);
      const data = unwrap(response);
      setDocuments(listFrom(data, ["documents", "items", "results"]));
      setPagination(data.pagination || { page, total: 0, totalPages: 1 });
    } catch (err) {
      setError(err?.response?.data?.message || "Unable to load documents. Please check your access and API connection.");
    } finally { setLoading(false); }
  }, [page, search, category, projectId]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    if (!canUpload) return;
    getProjects({ page: 1, limit: 100 }).then((response) => {
      const data = unwrap(response);
      setProjects(listFrom(data, ["projects", "items", "results"]));
    }).catch((err) => setError(err?.response?.data?.message || "Unable to load projects for document upload."));
  }, [canUpload]);

  const upload = async (event) => {
    event.preventDefault();
    if (!form.file || !form.projectId) { setError("Select a project and a file before uploading."); return; }
    const payload = new FormData();
    payload.append("file", form.file);
    payload.append("projectId", form.projectId);
    payload.append("name", form.name.trim() || form.file.name);
    payload.append("description", form.description);
    payload.append("category", form.category);
    setBusy(true); setError(""); setNotice("");
    try {
      await uploadDocument(payload);
      setUploadOpen(false); setForm(emptyForm); if (fileRef.current) fileRef.current.value = "";
      setPage(1); setNotice("Document uploaded successfully.");
      if (page === 1) await load();
    } catch (err) { setError(err?.response?.data?.message || "Document upload failed."); }
    finally { setBusy(false); }
  };

  const toggleShare = async (doc) => {
    try { await setDocumentSharing(idOf(doc), !doc.isSharedWithClient); setNotice(doc.isSharedWithClient ? "Client access removed." : "Document shared with client."); await load(); }
    catch (err) { setError(err?.response?.data?.message || "Sharing setting could not be updated."); }
  };
  const saveRename = async (event) => {
    event.preventDefault(); if (!renameValue.trim()) return;
    try { await updateDocument(idOf(renameFor), { name: renameValue.trim() }); setRenameFor(null); setNotice("Document name updated."); await load(); }
    catch (err) { setError(err?.response?.data?.message || "Document could not be renamed."); }
  };
  const remove = async (doc) => {
    if (!window.confirm(`Delete “${doc.name}” and its stored versions? This cannot be undone.`)) return;
    try { await deleteDocument(idOf(doc)); setNotice("Document deleted."); await load(); }
    catch (err) { setError(err?.response?.data?.message || "Document could not be deleted."); }
  };
  const openVersions = async (doc) => {
    setVersionsFor(doc); setVersions([]);
    try { const response = await getDocumentVersions(idOf(doc)); setVersions(listFrom(unwrap(response), ["versions", "items"])); }
    catch (err) { setError(err?.response?.data?.message || "Unable to load document versions."); setVersionsFor(null); }
  };
  const addVersion = async (event) => {
    event.preventDefault(); if (!versionFile || !versionsFor) return;
    const payload = new FormData(); payload.append("file", versionFile); payload.append("changeNote", changeNote);
    try { await uploadDocumentVersion(idOf(versionsFor), payload); setVersionFile(null); setChangeNote(""); if (versionRef.current) versionRef.current.value = ""; setNotice("New document version uploaded."); await openVersions(versionsFor); await load(); }
    catch (err) { setError(err?.response?.data?.message || "Version upload failed."); }
  };

  const visibleCount = useMemo(() => pagination.total ?? documents.length, [pagination.total, documents.length]);
  const iconFor = (doc) => (doc.mimeType || "").startsWith("image/") ? FileImage : (doc.mimeType || "").includes("pdf") ? FileText : File;

  return <main className="vara-documents">
    <header className="vara-documents-head">
      <div><span className="vara-documents-kicker">VARA / WORKSPACE</span><h1>Documents & Media</h1><p>Project drawings, agreements, images and shared files in one secure library.</p></div>
      <div className="vara-documents-head-actions"><button className="vara-doc-btn secondary" onClick={load}><RefreshCw size={16}/> Refresh</button>{canUpload && <button className="vara-doc-btn primary" onClick={() => setUploadOpen(true)}><FilePlus2 size={17}/> Upload document</button>}</div>
    </header>
    {error && <div className="vara-doc-alert error">{error}<button onClick={() => setError("")} aria-label="Dismiss"><X size={16}/></button></div>}
    {notice && <div className="vara-doc-alert success">{notice}<button onClick={() => setNotice("")} aria-label="Dismiss"><X size={16}/></button></div>}
    <section className="vara-doc-summary"><div className="vara-doc-summary-icon"><FolderOpen size={22}/></div><div><span>Documents in view</span><strong>{visibleCount}</strong></div><small>{role === "client" ? "Files shared with your account" : "Based on the selected filters"}</small></section>
    <section className="vara-doc-filters">
      <label className="vara-doc-search"><Search size={17}/><input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search documents by name..."/></label>
      <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} aria-label="Filter by category"><option value="all">All categories</option>{categories.map((item) => <option key={item} value={item}>{pretty(item)}</option>)}</select>
      {role !== "client" && <select value={projectId} onChange={(e) => { setProjectId(e.target.value); setPage(1); }} aria-label="Filter by project"><option value="all">All projects</option>{projects.map((project) => <option key={idOf(project)} value={idOf(project)}>{project.name || project.title || "Untitled project"}</option>)}</select>}
    </section>
    {loading ? <div className="vara-doc-empty">Loading your document library…</div> : documents.length ? <section className="vara-doc-grid">
      {documents.map((doc) => { const Icon = iconFor(doc); return <article className="vara-doc-card" key={idOf(doc)}>
        <div className="vara-doc-card-top"><div className="vara-doc-file-icon"><Icon size={23}/></div><span className="vara-doc-category">{pretty(doc.category || "other")}</span></div>
        <h2 title={doc.name}>{doc.name}</h2><p className="vara-doc-description">{doc.description || "No description added."}</p>
        <div className="vara-doc-meta"><span>{doc.project?.name || "Project file"}</span><span>{formatSize(doc.size || 0)}</span></div>
        <div className="vara-doc-meta"><span>Version {doc.currentVersion || 1}</span><span>{formatDate(doc.updatedAt || doc.createdAt)}</span></div>
        <div className="vara-doc-card-foot"><span className={`vara-doc-share ${doc.isSharedWithClient ? "shared" : "private"}`}>{doc.isSharedWithClient ? "Shared with client" : "Internal"}</span><a href={doc.secureUrl} target="_blank" rel="noreferrer" className="vara-doc-open"><Eye size={15}/> Open</a></div>
        <div className="vara-doc-actions">
          <button onClick={() => openVersions(doc)}><History size={15}/> Versions</button>
          {isAdmin && <><button onClick={() => { setRenameFor(doc); setRenameValue(doc.name || ""); }}><Pencil size={15}/> Rename</button><button onClick={() => toggleShare(doc)}><Share2 size={15}/>{doc.isSharedWithClient ? "Unshare" : "Share"}</button><button className="danger" onClick={() => remove(doc)}><Trash2 size={15}/> Delete</button></>}
        </div>
      </article>; })}
    </section> : <div className="vara-doc-empty"><FileText size={28}/><strong>No documents found</strong><span>{search || category !== "all" || projectId !== "all" ? "Try changing your filters." : "Uploaded project documents will appear here."}</span>{canUpload && <button className="vara-doc-btn primary" onClick={() => setUploadOpen(true)}>Upload first document</button>}</div>}
    {pagination.totalPages > 1 && <nav className="vara-doc-pagination"><button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button><span>Page {page} of {pagination.totalPages}</span><button disabled={page >= pagination.totalPages} onClick={() => setPage((p) => p + 1)}>Next</button></nav>}

    {uploadOpen && <div className="vara-doc-modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setUploadOpen(false); }}><form className="vara-doc-modal" onSubmit={upload}><div className="vara-doc-modal-head"><div><span className="vara-documents-kicker">DOCUMENT LIBRARY</span><h2>Upload a document</h2></div><button type="button" onClick={() => setUploadOpen(false)} aria-label="Close"><X/></button></div>
      <label>Project<select required value={form.projectId} onChange={(e) => setForm({ ...form, projectId: e.target.value })}><option value="">Select project</option>{projects.map((project) => <option key={idOf(project)} value={idOf(project)}>{project.name || project.title || "Untitled project"}</option>)}</select></label>
      <label>Document name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Optional. Uses file name by default." maxLength={180}/></label>
      <label>Category<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.map((item) => <option key={item} value={item}>{pretty(item)}</option>)}</select></label>
      <label>Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} maxLength={2000} placeholder="Add a short description"/></label>
      <label className="vara-doc-file-picker"><UploadCloud size={23}/><strong>{form.file?.name || "Choose a file to upload"}</strong><span>{form.file ? formatSize(form.file.size) : "PDF, images, drawings and project files"}</span><input ref={fileRef} type="file" required onChange={(e) => setForm({ ...form, file: e.target.files?.[0] || null })}/></label>
      <div className="vara-doc-modal-actions"><button type="button" className="vara-doc-btn secondary" onClick={() => setUploadOpen(false)}>Cancel</button><button className="vara-doc-btn primary" disabled={busy}>{busy ? "Uploading…" : "Upload document"}</button></div>
    </form></div>}

    {renameFor && <div className="vara-doc-modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setRenameFor(null); }}><form className="vara-doc-modal compact" onSubmit={saveRename}><div className="vara-doc-modal-head"><h2>Rename document</h2><button type="button" onClick={() => setRenameFor(null)}><X/></button></div><label>Document name<input required autoFocus value={renameValue} onChange={(e) => setRenameValue(e.target.value)} maxLength={180}/></label><div className="vara-doc-modal-actions"><button type="button" className="vara-doc-btn secondary" onClick={() => setRenameFor(null)}>Cancel</button><button className="vara-doc-btn primary">Save name</button></div></form></div>}

    {versionsFor && <div className="vara-doc-modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setVersionsFor(null); }}><section className="vara-doc-modal"><div className="vara-doc-modal-head"><div><span className="vara-documents-kicker">VERSION HISTORY</span><h2>{versionsFor.name}</h2></div><button onClick={() => setVersionsFor(null)} aria-label="Close"><X/></button></div><div className="vara-doc-version-list">{versions.map((version) => <article key={idOf(version) || version.version}><div><strong>Version {version.version}</strong><span>{formatDate(version.createdAt)} · {formatSize(version.size || 0)}</span>{version.changeNote && <p>{version.changeNote}</p>}</div><a href={version.secureUrl} target="_blank" rel="noreferrer"><Download size={15}/> Open file</a></article>)}{!versions.length && <p>No version history found.</p>}</div>
      {isAdmin && <form className="vara-doc-version-form" onSubmit={addVersion}><h3>Upload new version</h3><label>Change note<input value={changeNote} onChange={(e) => setChangeNote(e.target.value)} maxLength={1000} placeholder="Describe what changed"/></label><label className="vara-doc-file-picker small"><UploadCloud size={20}/><strong>{versionFile?.name || "Choose replacement file"}</strong><input ref={versionRef} type="file" required onChange={(e) => setVersionFile(e.target.files?.[0] || null)}/></label><button className="vara-doc-btn primary">Upload version</button></form>}
    </section></div>}
  </main>;
}
