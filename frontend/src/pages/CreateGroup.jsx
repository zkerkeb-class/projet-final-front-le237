import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import { ArrowLeft } from "lucide-react";

export default function CreateGroup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    const contributionAmount = parseFloat(amount);
    if (!name.trim() || isNaN(contributionAmount) || contributionAmount <= 0) {
      setError("Provide a valid group name and contribution amount");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/groups", { name: name.trim(), contributionAmount });
      navigate(`/groups/${res.data.group._id}`);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create group");
    } finally {
      setLoading(false);
    }
  }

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
        <h1 style={{ fontSize: "1.125rem" }}>Create Group</h1>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="groupName">Group Name</label>
          <input
            id="groupName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Family Jangi"
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="amount">Contribution Amount (SOL)</label>
          <input
            id="amount"
            type="number"
            step="0.01"
            min="0.001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.50"
            required
          />
        </div>

        <div className="card" style={{ marginBottom: "1.5rem", background: "var(--bg-primary)" }}>
          <h3 style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
            How it works
          </h3>
          <ul style={{ fontSize: "0.8125rem", color: "var(--text-muted)", paddingLeft: "1.125rem", lineHeight: 1.8 }}>
            <li>Invite members to join your group</li>
            <li>Start the cycle when everyone is ready</li>
            <li>Each member contributes the set amount</li>
            <li>Payout rotates to one member each cycle</li>
            <li>All transactions recorded on Solana</li>
          </ul>
        </div>

        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? <span className="spinner" /> : "Create Group"}
        </button>
      </form>
    </div>
  );
}
