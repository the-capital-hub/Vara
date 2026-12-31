import api from './axios';

export const getTasks = (params = {}) => api.get('/tasks', { params });
export const getTaskStats = () => api.get('/tasks/stats');
export const getTask = (id) => api.get(`/tasks/${id}`);
export const createTask = (payload) => api.post('/tasks', payload);
export const updateTask = (id, payload) => api.patch(`/tasks/${id}`, payload);
export const updateTaskStatus = (id, status) => api.patch(`/tasks/${id}/status`, { status });
export const assignTask = (id, assignedTo) => api.patch(`/tasks/${id}/assign`, { assignedTo });
export const deleteTask = (id) => api.delete(`/tasks/${id}`);
export const getTaskComments = (id) => api.get(`/tasks/${id}/comments`);
export const addTaskComment = (id, message) => api.post(`/tasks/${id}/comments`, { message });
export const getCalendarEvents = (params = {}) => api.get('/calendar', { params });
