import { useNavigate } from "react-router-dom";
import { Users, ChevronRight } from "lucide-react";

export default function GroupCard({ group }) {
  const navigate = useNavigate();

  const statusClass =
    group.status === "active"
      ? "badge--active"
      : group.status === "completed"
        ? "badge--completed"
        : "badge--pending";

  return (
    <button
      className="card"
      onClick={() => navigate(`/groups/${group._id}`)}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        cursor: "pointer",
        textAlign: "left",
        border: "none",
        marginBottom: "0.75rem",
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 42,
          height: 42,
          borderRadius: "var(--radius-sm)",
          background: "rgba(47,111,237,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Users size={20} color="var(--accent)" />
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            fontSize: "0.9375rem",
            marginBottom: "0.25rem",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {group.name}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span className={`badge ${statusClass}`}>{group.status}</span>
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
            {group.members?.length || 0} members
          </span>
        </div>
      </div>

      {/* Amount + Arrow */}
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <div className="amount" style={{ fontSize: "0.9375rem", fontWeight: 600 }}>
          {group.contributionAmount} SOL
        </div>
        <ChevronRight size={16} color="var(--text-muted)" style={{ marginTop: "0.25rem" }} />
      </div>
    </button>
  );
}
