import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { roleHome } from "../../routes/ProtectedRoute";
import "./Login.css";

export default function Login() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!loading && user) return <Navigate to={roleHome(user.role)} replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const loggedInUser = await login(email.trim().toLowerCase(), password);
      const destination = location.state?.from?.pathname || roleHome(loggedInUser.role);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="vara-login-page">
      <section className="vara-login-panel">
        <a className="vara-login-brand" href="/" aria-label="VARA home">VARA<span>ARCHITECTURE · INTERIORS · SPATIAL DESIGN</span></a>
        <div className="vara-login-copy">
          <p className="vara-login-eyebrow">PRIVATE WORKSPACE</p>
          <h1>Welcome<br />back.</h1>
          <p className="vara-login-description">Sign in to access your VARA workspace.</p>
        </div>
        <form className="vara-login-form" onSubmit={handleSubmit}>
          <label htmlFor="vara-email">Email address</label>
          <input id="vara-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" required />
          <label htmlFor="vara-password">Password</label>
          <div className="vara-password-wrap">
            <input id="vara-password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required />
            <button type="button" onClick={() => setShowPassword((value) => !value)}>{showPassword ? "Hide" : "Show"}</button>
          </div>
          {error && <p className="vara-login-error" role="alert">{error}</p>}
          <button className="vara-login-submit" type="submit" disabled={submitting}>{submitting ? "Signing in…" : "Sign in"}<span aria-hidden="true">↗</span></button>
        </form>
        <a className="vara-login-back" href="/">Return to public website</a>
      </section>
      <aside className="vara-login-visual" aria-label="Architectural workspace image">
        <div className="vara-login-visual-overlay"><span>DESIGNING SPACES</span><p>Thoughtful spaces.<br />Enduring experiences.</p></div>
      </aside>
    </main>
  );
}
