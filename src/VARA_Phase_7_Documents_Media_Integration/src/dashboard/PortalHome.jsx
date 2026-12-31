import { useAuth } from "../context/AuthContext";

export default function PortalHome({ title }) {
  const { user, logout } = useAuth();
  const handleLogout = async () => { await logout(); window.location.assign("/login"); };
  return <main style={{ minHeight: "100vh", padding: "48px 6%", background: "#EFE8DA", color: "#241E19", fontFamily: "var(--font-body)" }}>
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <p style={{ color: "#A47D49", letterSpacing: 2, fontSize: 12, fontWeight: 700 }}>VARA PRIVATE WORKSPACE</p>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(42px,6vw,68px)", margin: "16px 0" }}>{title}</h1>
      <p style={{ fontSize: 14 }}>Signed in as <strong>{user?.name}</strong> ({user?.role}).</p>
      <p style={{ marginTop: 12, fontSize: 14, color: "#756C62" }}>Authentication is connected. Dashboard modules will be added in the next integration step.</p>
      <button onClick={handleLogout} style={{ marginTop: 30, padding: "14px 22px", background: "#241E19", color: "#fff", fontSize: 13 }}>Sign out</button>
    </div>
  </main>;
}
