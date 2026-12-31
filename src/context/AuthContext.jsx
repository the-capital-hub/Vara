import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { loginRequest, logoutRequest, meRequest, refreshRequest } from "../api/authApi";
import { setAccessToken } from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadSession = useCallback(async () => {
    try {
      const refreshed = await refreshRequest();
      setAccessToken(refreshed?.data?.accessToken);
      const response = await meRequest();
      setUser(response?.data?.user || null);
    } catch {
      setAccessToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadSession(); }, [loadSession]);

  const login = async (email, password) => {
    const response = await loginRequest({ email, password });
    const nextUser = response?.data?.user;
    const token = response?.data?.accessToken;
    if (!nextUser || !token) throw new Error("Login response did not contain the expected user and access token.");
    setAccessToken(token);
    setUser(nextUser);
    return nextUser;
  };

  const logout = async () => {
    try { await logoutRequest(); }
    finally { setAccessToken(null); setUser(null); }
  };

  const value = useMemo(() => ({ user, loading, login, logout, refreshSession: loadSession }), [user, loading, loadSession]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
