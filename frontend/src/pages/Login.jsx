import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Lock } from "lucide-react";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell" style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "2rem 1.5rem" }}>
      {/* Brand */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "var(--radius-sm)",
            background: "var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "1.25rem",
          }}
        >
          <Lock size={24} color="#fff" />
        </div>
        <h1 style={{ fontSize: "1.5rem", marginBottom: "0.375rem" }}>Welcome back</h1>
        <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>
          Sign in to your Jangi account
        </p>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />
        </div>

        <button type="submit" className="btn btn--primary" disabled={loading} style={{ marginTop: "0.5rem" }}>
          {loading ? <span className="spinner" /> : "Sign In"}
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
        Don&apos;t have an account?{" "}
        <Link to="/register" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 500 }}>
          Create one
        </Link>
      </p>
    </div>
  );
}
