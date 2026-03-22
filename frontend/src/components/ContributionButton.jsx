import { useState } from "react";
import { Lock, Loader } from "lucide-react";

export default function ContributionButton({ group, onContribute, disabled }) {
  const [loading, setLoading] = useState(false);
  const [txInput, setTxInput] = useState("");
  const [showInput, setShowInput] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!txInput.trim()) return;
    setLoading(true);
    try {
      await onContribute(txInput.trim());
      setTxInput("");
      setShowInput(false);
    } catch {
      // handled by parent
    } finally {
      setLoading(false);
    }
  }

  if (!showInput) {
    return (
      <button
        className="btn btn--primary"
        onClick={() => setShowInput(true)}
        disabled={disabled}
        style={{ gap: "0.5rem" }}
      >
        <Lock size={16} />
        Contribute {group.contributionAmount} SOL
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: "0.75rem" }}>
        <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
          Send <strong>{group.contributionAmount} SOL</strong> to:
        </p>
        <div
          style={{
            background: "var(--bg-primary)",
            padding: "0.625rem 0.75rem",
            borderRadius: "var(--radius-sm)",
            fontSize: "0.75rem",
            fontFamily: "monospace",
            wordBreak: "break-all",
            color: "var(--text-secondary)",
            marginBottom: "0.5rem",
          }}
        >
          {group.treasuryWallet}
        </div>
      </div>

      <div className="input-group">
        <label>Transaction Signature</label>
        <input
          type="text"
          placeholder="Paste your Solana transaction hash"
          value={txInput}
          onChange={(e) => setTxInput(e.target.value)}
          disabled={loading}
        />
      </div>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => setShowInput(false)}
          disabled={loading}
          style={{ flex: 1 }}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={loading || !txInput.trim()}
          style={{ flex: 2 }}
        >
          {loading ? <Loader size={16} className="spinner" /> : <Lock size={16} />}
          {loading ? "Verifying…" : "Confirm Contribution"}
        </button>
      </div>
    </form>
  );
}
