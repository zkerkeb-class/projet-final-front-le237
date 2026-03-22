import { ArrowDownLeft, ArrowUpRight, Clock, ExternalLink } from "lucide-react";

export default function TransactionList({ contributions, currentUserId }) {
  if (!contributions || contributions.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "2rem 1rem", color: "var(--text-muted)" }}>
        <p style={{ fontSize: "0.875rem" }}>No transactions yet</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
      {contributions.map((c) => {
        const isIncoming = c.type === "payout" && c.user?._id === currentUserId;
        const isPending = !c.paid;

        const Icon = isPending ? Clock : isIncoming ? ArrowDownLeft : ArrowUpRight;
        const iconColor = isPending
          ? "var(--pending)"
          : isIncoming
            ? "var(--positive)"
            : "var(--negative)";
        const amountClass = isPending
          ? "amount--pending"
          : isIncoming
            ? "amount--positive"
            : "amount--negative";

        const label =
          c.type === "payout"
            ? `Payout — Cycle ${c.cycleNumber}`
            : `Contribution — Cycle ${c.cycleNumber}`;

        const shortHash = c.txHash
          ? `${c.txHash.slice(0, 6)}…${c.txHash.slice(-4)}`
          : "—";

        return (
          <div
            key={c._id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.75rem 0",
              borderBottom: "1px solid var(--bg-divider)",
            }}
          >
            {/* Icon */}
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: `${iconColor}15`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Icon size={16} color={iconColor} />
            </div>

            {/* Details */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: "0.875rem", fontWeight: 500, marginBottom: "0.125rem" }}>
                {label}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
                <span
                  style={{
                    fontSize: "0.6875rem",
                    color: "var(--text-muted)",
                    fontFamily: "monospace",
                  }}
                >
                  {shortHash}
                </span>
                {c.txHash && !c.txHash.startsWith("SIMULATED") && (
                  <a
                    href={`https://explorer.solana.com/tx/${c.txHash}?cluster=devnet`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--accent)", display: "flex" }}
                  >
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>

            {/* Amount */}
            <div className={`amount ${amountClass}`} style={{ fontSize: "0.9375rem", fontWeight: 600 }}>
              {isIncoming ? "+" : "−"}{c.amount} SOL
            </div>
          </div>
        );
      })}
    </div>
  );
}
