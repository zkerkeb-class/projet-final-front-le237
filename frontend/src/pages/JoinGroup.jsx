import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import GroupCard from "../components/GroupCard.jsx";
import { ArrowLeft, Search, UserPlus, Globe } from "lucide-react";

export default function JoinGroup() {
  const navigate = useNavigate();
  const [groupId, setGroupId] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const [exploreGroups, setExploreGroups] = useState([]);
  const [exploreLoading, setExploreLoading] = useState(true);

  // Fetch all available groups to browse
  useEffect(() => {
    async function fetchAll() {
      try {
        const res = await api.get("/groups/all");
        setExploreGroups(res.data.groups);
      } catch {
        // silently fail
      } finally {
        setExploreLoading(false);
      }
    }
    fetchAll();
  }, []);

  async function handleJoinById(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const id = groupId.trim();
    if (!id) {
      setError("Please enter a group ID");
      return;
    }

    setLoading(true);
    try {
      await api.post(`/groups/${id}/join`);
      setSuccess("Successfully joined the group!");
      setTimeout(() => navigate(`/groups/${id}`), 800);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to join group. Check the ID and try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleQuickJoin(id) {
    setError(null);
    setSuccess(null);
    try {
      await api.post(`/groups/${id}/join`);
      setSuccess("Joined!");
      setTimeout(() => navigate(`/groups/${id}`), 600);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to join");
    }
  }

  // Groups user can join (pending, not already a member)
  const joinableGroups = exploreGroups.filter((g) => g.status === "pending");

  return (
    <div className="page-enter" style={{ padding: "1.5rem 1rem" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
        <button
          className="btn btn--ghost"
          onClick={() => navigate(-1)}
          style={{ width: 40, minHeight: 40, padding: 0 }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ fontSize: "1.125rem" }}>Join a Group</h1>
      </div>

      {error && <div className="alert alert--error">{error}</div>}
      {success && <div className="alert alert--success">{success}</div>}

      {/* Join by ID */}
      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
          <Search size={16} color="var(--accent)" />
          <h2 style={{ fontSize: "0.875rem", fontWeight: 600 }}>Join by Group ID</h2>
        </div>
        <p style={{ fontSize: "0.8125rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
          Paste the group ID shared by the group creator to join directly.
        </p>
        <form onSubmit={handleJoinById}>
          <div className="input-group">
            <label htmlFor="groupId">Group ID</label>
            <input
              id="groupId"
              type="text"
              value={groupId}
              onChange={(e) => setGroupId(e.target.value)}
              placeholder="Paste group ID here"
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            className="btn btn--primary"
            disabled={loading || !groupId.trim()}
            style={{ gap: "0.5rem" }}
          >
            {loading ? <span className="spinner" /> : <UserPlus size={16} />}
            {loading ? "Joining…" : "Join Group"}
          </button>
        </form>
      </div>

      {/* Browse Available Groups */}
      <div style={{ marginBottom: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
          <Globe size={16} color="var(--accent)" />
          <h2 style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Browse Open Groups
          </h2>
        </div>

        {exploreLoading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton" style={{ height: 72 }} />
            ))}
          </div>
        ) : joinableGroups.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {joinableGroups.map((g) => (
              <div key={g._id} style={{ position: "relative" }}>
                <GroupCard group={g} />
                <button
                  className="btn btn--primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleQuickJoin(g._id);
                  }}
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: "0.75rem",
                    transform: "translateY(-50%)",
                    width: "auto",
                    minHeight: 36,
                    padding: "0.375rem 0.875rem",
                    fontSize: "0.75rem",
                    gap: "0.375rem",
                    zIndex: 2,
                  }}
                >
                  <UserPlus size={14} /> Join
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="card" style={{ textAlign: "center", padding: "2rem 1rem", background: "var(--bg-primary)" }}>
            <p style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
              No open groups available right now.
            </p>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.375rem" }}>
              Ask a friend to share their Group ID, or create your own.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
