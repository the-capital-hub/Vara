# VARA Phase 7 — Documents & Media Management (Frontend Integration)

This ZIP is built on top of the `src.zip` you supplied. Existing public pages, authentication, dashboard pages, API client and project management code are retained. The following files are added or updated:

- `src/api/documentsApi.js` — API functions for the Phase 7 backend routes.
- `src/dashboard/shared/DocumentsPage.jsx` — shared document library for Admin, Team and Client roles.
- `src/dashboard/shared/DocumentsPage.css` — responsive VARA themed styles.
- `src/App.jsx` — adds protected routes for the document library.

## Routes

- Admin and Super Admin: `/admin/documents`
- Team: `/team/documents`
- Client: `/client/documents`

## Features

- List, search and filter documents by category and project.
- Upload a document for Admin and Team roles.
- Open stored files using the secure Cloudinary URL returned by the API.
- View document version history.
- Admin and Super Admin can rename, share or unshare with clients, upload a new version, and delete documents.
- Client role only sees documents the backend authorizes and that have been shared with the client.
- Team role can upload documents to projects allowed by the backend.

## Install / integrate

1. Extract this ZIP.
2. Copy the included `src` folder over your current project's `src` folder, or selectively merge the four listed files.
3. Ensure your backend has Phase 7 document routes mounted at `/api/documents` and Cloudinary environment variables are configured.
4. Ensure `VITE_API_BASE_URL` points to your backend API base, for example `http://localhost:5000/api`.
5. Start the frontend with `npm run dev`.
6. Sign in with the relevant role and open its route above.

The page uses your existing `AuthContext`, `api/axios.js` and `api/projectsApi.js`; no new frontend dependency is required. Upload requests use multipart `FormData` with the field name `file`, matching the supplied backend controller/multer flow.

## Important backend note

The UI relies on backend authorization for project access, document visibility, sharing, version uploads and deletion. Keep the backend middleware and service authorization checks enabled. The calendar/task backend does not need to be changed for this phase.
