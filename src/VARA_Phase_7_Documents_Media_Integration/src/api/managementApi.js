import api from "./axios";

export const getClients = (params = {}) => api.get("/management/clients", { params });
export const getTeamMembers = (params = {}) => api.get("/management/team", { params });
export const createManagedUser = (payload) => api.post("/management/users", payload);
export const getManagedUser = (userId) => api.get(`/management/users/${userId}`);
export const updateManagedUser = (userId, payload) => api.patch(`/management/users/${userId}`, payload);
export const updateManagedUserStatus = (userId, isActive) => api.patch(`/management/users/${userId}/status`, { isActive });
export const deleteManagedUser = (userId) => api.delete(`/management/users/${userId}`);
