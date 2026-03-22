import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import GroupCard from "../components/GroupCard.jsx";
import WalletConnect from "../components/WalletConnect.jsx";
import { Plus, RefreshCw, UserPlus } from "lucide-react";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchGroups() {
    setLoading(true);
    try {
      const res = await api.get("/groups");
      setGroups(res.data.groups);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchGroups();
  }, []);

  const activeGroups = groups.filter((g) => g.status === "active");
  const pendingGroups = groups.filter((g) => g.status === "pending");

  return (
    <div className="page-enter" style={{ padding: "1.5rem 1rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
        <div>
          <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", marginBottom: "0.25rem" }}>
            Welcome back,
          </p>
          <h1 style={{ fontSize: "1.25rem" }}>{user?.name}</h1>
        </div>
        <button className="btn btn--ghost" onClick={logout} style={{ minHeight: "auto", padding: "0.375rem 0.75rem", width: "auto", fontSize: "0.8125rem" }}>
          Sign out
        </button>
      </div>

      {/* Wallet */}
      <div style={{ marginBottom: "1.5rem" }}>
        <WalletConnect />
      </div>

      {/* Quick Actions */}
      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem" }}>
        <button
          className="btn btn--primary"
          onClick={() => navigate("/groups/new")}
          style={{ flex: 1 }}
        >
          <Plus size={18} />
          Create
        </button>
        <button
          className="btn btn--secondary"
          onClick={() => navigate("/groups/join")}
          style={{ flex: 1 }}
        >
          <UserPlus size={18} />
          Join Group
        </button>
        <button
          className="btn btn--secondary"
          onClick={fetchGroups}
          style={{ width: 48, padding: 0 }}
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {/* Active Groups */}
      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton" style={{ height: 72 }} />
          ))}
        </div>
      ) : (
        <>
          {activeGroups.length > 0 && (
            <section style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", fontWeight: 500, marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Active Groups
              </h2>
              {activeGroups.map((g) => (
                <GroupCard key={g._id} group={g} />
              ))}
            </section>
          )}

          {pendingGroups.length > 0 && (
            <section style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", fontWeight: 500, marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Pending Groups
              </h2>
              {pendingGroups.map((g) => (
                <GroupCard key={g._id} group={g} />
              ))}
            </section>
          )}

          {groups.length === 0 && (
            <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
              <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", marginBottom: "1rem" }}>
                You're not in any group yet.
              </p>
              <button className="btn btn--primary" onClick={() => navigate("/groups/new")} style={{ maxWidth: 240, margin: "0 auto" }}>
                <Plus size={18} />
                Create Your First Group
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
