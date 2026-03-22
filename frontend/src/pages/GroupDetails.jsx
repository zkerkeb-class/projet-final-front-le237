import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import ContributionButton from "../components/ContributionButton.jsx";
import TransactionList from "../components/TransactionList.jsx";
import {
  ArrowLeft, Users, Play, Copy, CheckCircle, Share2,
  CircleDot, Trophy, AlertCircle, RefreshCw,
} from "lucide-react";

export default function GroupDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [group, setGroup] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [copied, setCopied] = useState(false);
  const [starting, setStarting] = useState(false);
  const [joining, setJoining] = useState(false);

  const fetchGroup = useCallback(async () => {
    try {
      const res = await api.get(`/groups/${id}`);
      setGroup(res.data.group);
      setContributions(res.data.contributions);
      setHistory(res.data.history);
    } catch {
      setError("Failed to load group");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchGroup();
  }, [fetchGroup]);

  async function handleJoin() {
    setError(null);
    setJoining(true);
    try {
      await api.post(`/groups/${id}/join`);
      setSuccess("You joined the group!");
      fetchGroup();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to join");
    } finally {
      setJoining(false);
    }
  }

  async function handleStart() {
    setError(null);
    setStarting(true);
    try {
      await api.post(`/groups/${id}/start`);
      setSuccess("🎉 Cycle started! Members can now contribute.");
      fetchGroup();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to start");
    } finally {
      setStarting(false);
    }
  }

  async function handleContribute(txHash) {
    setError(null);
    setSuccess(null);
    try {
      const res = await api.post("/payments/contribute", { groupId: id, txHash });
      setSuccess("Contribution recorded successfully!");
      if (res.data.payoutResult?.allPaid) {
        setSuccess(`🎉 All paid! Payout sent to ${res.data.payoutResult.payout.recipient}`);
      }
      fetchGroup();
    } catch (err) {
      setError(err.response?.data?.error || "Contribution failed");
      throw err;
    }
  }

  function copyGroupId() {
    navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function shareGroup() {
    const text = `Join my Jangi group! Paste this Group ID in the app:\n${id}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: group?.name || "Jangi Group", text });
      } catch { /* cancelled */ }
    } else {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  if (loading) {
    return (
      <div style={{ padding: "1.5rem 1rem" }}>
        <div className="skeleton" style={{ height: 32, width: 160, marginBottom: "1.5rem" }} />
        <div className="skeleton" style={{ height: 120, marginBottom: "1rem" }} />
        <div className="skeleton" style={{ height: 200 }} />
      </div>
    );
  }

  if (!group) {
    return (
      <div style={{ padding: "2rem 1rem", textAlign: "center" }}>
        <p style={{ color: "var(--text-muted)" }}>Group not found</p>
        <button className="btn btn--secondary" onClick={() => navigate("/")} style={{ marginTop: "1rem", maxWidth: 200, margin: "1rem auto" }}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const isMember = group.members.some((m) => m._id === user._id);
  const isCreator = group.createdBy?._id === user._id;
  const currentRecipient = group.rotationOrder?.[group.currentIndex];
  const hasContributed = contributions.some(
    (c) => c.user?._id === user._id && c.type === "contribution" && c.paid
  );
  const paidCount = contributions.filter((c) => c.type === "contribution" && c.paid).length;
  const totalPayout = group.contributionAmount * group.members.length;

  return (
    <div className="page-enter" style={{ padding: "1.5rem 1rem" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
        <button className="btn btn--ghost" onClick={() => navigate("/")} style={{ width: 40, minHeight: 40, padding: 0 }}>
          <ArrowLeft size={20} />
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: "1.125rem" }}>{group.name}</h1>
        </div>
        <span className={`badge badge--${group.status}`}>{group.status}</span>
      </div>

      {error && <div className="alert alert--error">{error}</div>}
      {success && <div className="alert alert--success">{success}</div>}

      {/* ====== PENDING STATE — Invite & Start ====== */}
      {group.status === "pending" && (
        <>
          {/* Invite Banner */}
          <div
            className="card"
            style={{
              marginBottom: "1rem",
              border: "1px solid rgba(47,111,237,0.25)",
              background: "rgba(47,111,237,0.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.625rem" }}>
              <AlertCircle size={16} color="var(--accent)" />
              <span style={{ fontSize: "0.875rem", fontWeight: 600 }}>Waiting for members</span>
            </div>
            <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Share the Group ID below with your friends so they can join.
              You need <strong>at least 2 members</strong> to start the rotation cycle.
            </p>
            <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
              <button className="btn btn--primary" onClick={shareGroup} style={{ flex: 1, gap: "0.5rem" }}>
                <Share2 size={16} />
                Invite Members
              </button>
            </div>
          </div>

          {/* Group ID — copy to share */}
          <div
            className="card"
            style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem", background: "var(--bg-primary)" }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: "0.6875rem", color: "var(--text-muted)", marginBottom: "0.125rem" }}>
                Group ID — copy & share to invite
              </p>
              <p style={{ fontFamily: "monospace", fontSize: "0.75rem", color: "var(--text-primary)", wordBreak: "break-all", userSelect: "all" }}>
                {id}
              </p>
            </div>
            <button className="btn btn--ghost" onClick={copyGroupId} style={{ width: 40, minHeight: 40, padding: 0 }}>
              {copied ? <CheckCircle size={18} color="var(--positive)" /> : <Copy size={18} />}
            </button>
          </div>

          {/* Start Cycle Button (creator only, >= 2 members) */}
          {isCreator && group.members.length >= 2 && (
            <div
              className="card"
              style={{
                marginBottom: "1rem",
                border: "1px solid rgba(29,185,84,0.25)",
                background: "rgba(29,185,84,0.06)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <Play size={16} color="var(--positive)" />
                <span style={{ fontSize: "0.875rem", fontWeight: 600 }}>Ready to start!</span>
              </div>
              <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", marginBottom: "0.75rem" }}>
                You have <strong>{group.members.length} members</strong>. Start the rotation cycle to begin collecting contributions.
                The first payout will go to <strong>{group.rotationOrder?.[0]?.name || "the first member"}</strong>.
              </p>
              <button
                className="btn btn--primary"
                onClick={handleStart}
                disabled={starting}
                style={{ gap: "0.5rem", background: "var(--positive)" }}
              >
                {starting ? <span className="spinner" /> : <Play size={18} />}
                {starting ? "Starting…" : "Start Rotation Cycle"}
              </button>
            </div>
          )}

          {isCreator && group.members.length < 2 && (
            <div
              className="card"
              style={{ marginBottom: "1rem", background: "var(--bg-primary)" }}
            >
              <p style={{ fontSize: "0.8125rem", color: "var(--text-muted)", textAlign: "center" }}>
                ⏳ Need at least <strong style={{ color: "var(--text-secondary)" }}>1 more member</strong> to start the cycle
              </p>
            </div>
          )}
        </>
      )}

      {/* Stats Card */}
      <div className="card" style={{ marginBottom: "1rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <p style={{ fontSize: "0.6875rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
              Contribution
            </p>
            <p className="tabular-nums" style={{ fontSize: "1.25rem", fontFamily: "var(--font-heading)", fontWeight: 700 }}>
              {group.contributionAmount} <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>SOL</span>
            </p>
          </div>
          <div>
            <p style={{ fontSize: "0.6875rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
              Members
            </p>
            <p style={{ fontSize: "1.25rem", fontFamily: "var(--font-heading)", fontWeight: 700 }}>
              {group.members.length}
            </p>
          </div>
          {group.status === "active" && (
            <>
              <div>
                <p style={{ fontSize: "0.6875rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
                  Cycle
                </p>
                <p className="tabular-nums" style={{ fontSize: "1.25rem", fontFamily: "var(--font-heading)", fontWeight: 700 }}>
                  {group.currentCycle} <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>/ {group.members.length}</span>
                </p>
              </div>
              <div>
                <p style={{ fontSize: "0.6875rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
                  Payout Amount
                </p>
                <p className="tabular-nums" style={{ fontSize: "1.25rem", fontFamily: "var(--font-heading)", fontWeight: 700, color: "var(--positive)" }}>
                  {totalPayout.toFixed(2)} <span style={{ fontSize: "0.75rem" }}>SOL</span>
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ====== ACTIVE STATE — Rotation Progress ====== */}
      {group.status === "active" && (
        <>
          {/* Current cycle recipient */}
          <div
            className="card"
            style={{
              marginBottom: "1rem",
              border: "1px solid rgba(29,185,84,0.2)",
              background: "rgba(29,185,84,0.04)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <Trophy size={16} color="var(--positive)" />
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500 }}>
                This cycle's recipient
              </span>
            </div>
            <p style={{ fontSize: "1.125rem", fontWeight: 700, fontFamily: "var(--font-heading)" }}>
              {currentRecipient?.name || "—"}
            </p>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
              Will receive <strong style={{ color: "var(--positive)" }}>{totalPayout.toFixed(2)} SOL</strong> when all members contribute
            </p>
          </div>

          {/* Contribution progress bar */}
          <div className="card" style={{ marginBottom: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500 }}>
                Contributions
              </span>
              <span className="tabular-nums" style={{ fontSize: "0.8125rem", fontWeight: 600 }}>
                {paidCount} / {group.members.length}
              </span>
            </div>
            {/* Progress bar */}
            <div style={{ width: "100%", height: 8, background: "var(--bg-divider)", borderRadius: 4, overflow: "hidden", marginBottom: "0.75rem" }}>
              <div
                style={{
                  height: "100%",
                  width: `${(paidCount / group.members.length) * 100}%`,
                  background: paidCount === group.members.length ? "var(--positive)" : "var(--accent)",
                  borderRadius: 4,
                  transition: "width 300ms ease",
                }}
              />
            </div>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              {paidCount === group.members.length
                ? "✅ All contributions received — payout triggered!"
                : `${group.members.length - paidCount} member${group.members.length - paidCount > 1 ? "s" : ""} still need to contribute`}
            </p>
          </div>

          {/* Rotation Order */}
          <div className="card" style={{ marginBottom: "1rem" }}>
            <h3 style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500, marginBottom: "0.75rem" }}>
              Rotation Order
            </h3>
            <div style={{ display: "flex", gap: "0.375rem", overflowX: "auto", paddingBottom: "0.25rem" }}>
              {group.rotationOrder?.map((m, idx) => {
                const isCurrent = idx === group.currentIndex;
                const isPast = idx < group.currentIndex;
                return (
                  <div
                    key={m._id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "0.25rem",
                      padding: "0.5rem",
                      borderRadius: "var(--radius-sm)",
                      minWidth: 56,
                      background: isCurrent ? "rgba(29,185,84,0.1)" : isPast ? "rgba(107,114,128,0.1)" : "transparent",
                      border: isCurrent ? "1px solid rgba(29,185,84,0.3)" : "1px solid transparent",
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: isCurrent ? "var(--positive)" : isPast ? "var(--text-muted)" : "var(--bg-divider)",
                        color: isCurrent || isPast ? "#fff" : "var(--text-secondary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.6875rem",
                        fontWeight: 700,
                      }}
                    >
                      {isPast ? "✓" : idx + 1}
                    </div>
                    <span style={{
                      fontSize: "0.625rem",
                      color: isCurrent ? "var(--positive)" : "var(--text-muted)",
                      fontWeight: isCurrent ? 600 : 400,
                      whiteSpace: "nowrap",
                      maxWidth: 56,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}>
                      {m.name?.split(" ")[0]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* ====== COMPLETED STATE ====== */}
      {group.status === "completed" && (
        <div
          className="card"
          style={{
            marginBottom: "1rem",
            textAlign: "center",
            padding: "1.5rem",
            border: "1px solid var(--bg-divider)",
          }}
        >
          <CheckCircle size={32} color="var(--positive)" style={{ marginBottom: "0.5rem" }} />
          <h3 style={{ fontSize: "1rem", marginBottom: "0.25rem" }}>Cycle Complete</h3>
          <p style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
            All members have received their payout. This group's rotation is finished.
          </p>
        </div>
      )}

      {/* Group ID (for active/completed — smaller) */}
      {group.status !== "pending" && (
        <div
          className="card"
          style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem", background: "var(--bg-primary)" }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: "0.6875rem", color: "var(--text-muted)", marginBottom: "0.125rem" }}>Group ID</p>
            <p style={{ fontFamily: "monospace", fontSize: "0.6875rem", color: "var(--text-secondary)", wordBreak: "break-all" }}>{id}</p>
          </div>
          <button className="btn btn--ghost" onClick={copyGroupId} style={{ width: 36, minHeight: 36, padding: 0 }}>
            {copied ? <CheckCircle size={16} color="var(--positive)" /> : <Copy size={16} />}
          </button>
        </div>
      )}

      {/* Members List */}
      <div className="card" style={{ marginBottom: "1rem" }}>
        <h3 style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.375rem" }}>
          <Users size={14} />
          Members ({group.members.length})
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {group.members.map((m, idx) => {
            const contributed = contributions.some((c) => c.user?._id === m._id && c.type === "contribution" && c.paid);
            const isNext = group.status === "active" && group.rotationOrder?.[group.currentIndex]?._id === m._id;
            const isMe = m._id === user._id;
            return (
              <div key={m._id} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem" }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: isNext ? "rgba(29,185,84,0.15)" : "var(--bg-divider)",
                    border: isNext ? "1px solid var(--positive)" : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    flexShrink: 0,
                    color: isNext ? "var(--positive)" : "var(--text-secondary)",
                  }}
                >
                  {idx + 1}
                </div>
                <span style={{ flex: 1 }}>
                  {m.name}
                  {isMe && <span style={{ fontSize: "0.6875rem", color: "var(--accent)", marginLeft: "0.375rem" }}>(you)</span>}
                  {isNext && (
                    <span style={{ fontSize: "0.6875rem", color: "var(--positive)", marginLeft: "0.375rem" }}>
                      ← receives payout
                    </span>
                  )}
                </span>
                {group.status === "active" && (
                  contributed ? (
                    <CheckCircle size={16} color="var(--positive)" />
                  ) : (
                    <CircleDot size={16} color="var(--pending)" />
                  )
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
        {/* Join button for non-members */}
        {!isMember && group.status === "pending" && (
          <button className="btn btn--primary" onClick={handleJoin} disabled={joining} style={{ gap: "0.5rem" }}>
            {joining ? <span className="spinner" /> : <Users size={16} />}
            {joining ? "Joining…" : "Join This Group"}
          </button>
        )}

        {/* Contribution button */}
        {isMember && group.status === "active" && !hasContributed && (
          <ContributionButton group={group} onContribute={handleContribute} disabled={!user.walletAddress} />
        )}

        {isMember && group.status === "active" && hasContributed && (
          <div className="alert alert--success" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <CheckCircle size={16} />
            You have contributed for this cycle
          </div>
        )}

        {/* Refresh */}
        {group.status === "active" && (
          <button className="btn btn--secondary" onClick={() => { setLoading(true); fetchGroup(); }} style={{ gap: "0.5rem" }}>
            <RefreshCw size={16} /> Refresh Status
          </button>
        )}
      </div>

      {/* Transaction History */}
      {history.length > 0 && (
        <section>
          <h3 style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", fontWeight: 500, marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Transaction History
          </h3>
          <TransactionList contributions={history} currentUserId={user._id} />
        </section>
      )}
    </div>
  );
}
