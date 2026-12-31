import api from "./axios";

export const loginRequest = async (credentials) => (await api.post("/auth/login", credentials)).data;
export const refreshRequest = async () => (await api.post("/auth/refresh")).data;
export const meRequest = async () => (await api.get("/auth/me")).data;
export const logoutRequest = async () => (await api.post("/auth/logout")).data;
