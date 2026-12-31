import api from "./axios";

export const getDocuments = (params = {}) => api.get("/documents", { params });
export const getDocument = (documentId) => api.get(`/documents/${documentId}`);
export const uploadDocument = (formData) => api.post("/documents/upload", formData);
export const updateDocument = (documentId, payload) => api.patch(`/documents/${documentId}`, payload);
export const setDocumentSharing = (documentId, isSharedWithClient) =>
  api.patch(`/documents/${documentId}/share`, { isSharedWithClient });
export const uploadDocumentVersion = (documentId, formData) =>
  api.post(`/documents/${documentId}/versions`, formData);
export const getDocumentVersions = (documentId) => api.get(`/documents/${documentId}/versions`);
export const deleteDocument = (documentId) => api.delete(`/documents/${documentId}`);
