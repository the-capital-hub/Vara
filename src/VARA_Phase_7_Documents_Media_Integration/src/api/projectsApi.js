import api from "./axios";

export const getProjects = (params = {}) => api.get("/projects", { params });
export const getProjectStats = () => api.get("/projects/stats");
export const getProject = (projectId) => api.get(`/projects/${projectId}`);
export const createProject = (payload) => api.post("/projects", payload);
export const updateProject = (projectId, payload) => api.patch(`/projects/${projectId}`, payload);
export const updateProjectStatus = (projectId, status) => api.patch(`/projects/${projectId}/status`, { status });
export const deleteProject = (projectId) => api.delete(`/projects/${projectId}`);
