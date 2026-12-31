import api from "./axios";

// Backend dashboard endpoints return { success, message, data }.
const unwrap = (response) => response?.data?.data ?? response?.data ?? {};

export async function getDashboardOverview() {
  return unwrap(await api.get("/dashboard/overview"));
}

export async function getDashboardAnalytics() {
  return unwrap(await api.get("/dashboard/analytics"));
}

export async function getRecentUsers(limit = 6) {
  const result = unwrap(await api.get("/dashboard/recent-users", { params: { limit } }));
  return result.users ?? [];
}

export async function getRecentActivity(limit = 6) {
  const result = unwrap(await api.get("/dashboard/recent-activity", { params: { limit } }));
  return result.activities ?? [];
}
