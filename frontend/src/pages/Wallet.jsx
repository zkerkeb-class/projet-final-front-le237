import { useAuth } from "../context/AuthContext.jsx";
import WalletConnect from "../components/WalletConnect.jsx";
import { LogOut, User, Shield } from "lucide-react";

export default function Wallet() {
  const { user, logout } = useAuth();

  return (
    <div className="page-enter" style={{ padding: "1.5rem 1rem" }}>
      <h1 style={{ fontSize: "1.125rem", marginBottom: "1.5rem" }}>Account & Wallet</h1>

      {/* Profile Card */}
      <div className="card" style={{ marginBottom: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.125rem",
              fontWeight: 700,
              color: "#fff",
              flexShrink: 0,
            }}
          >
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <p style={{ fontWeight: 600, fontSize: "0.9375rem" }}>{user?.name}</p>
            <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Wallet Section */}
      <div style={{ marginBottom: "1rem" }}>
        <h2 style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", fontWeight: 500, marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Wallet
        </h2>
        <WalletConnect />
      </div>

      {/* Wallet Details */}
      {user?.walletAddress && (
        <div className="card" style={{ marginBottom: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
            <Shield size={14} color="var(--accent)" />
            <span style={{ fontSize: "0.8125rem", fontWeight: 500 }}>Wallet Details</span>
          </div>
          <div style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
            <span style={{ color: "var(--text-muted)" }}>Public Address</span>
          </div>
          <div
            style={{
              background: "var(--bg-primary)",
              padding: "0.625rem 0.75rem",
              borderRadius: "var(--radius-sm)",
              fontFamily: "monospace",
              fontSize: "0.6875rem",
              wordBreak: "break-all",
              color: "var(--text-secondary)",
              marginBottom: "0.75rem",
            }}
          >
            {user.walletAddress}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--positive)" }} />
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Solana Devnet</span>
          </div>
        </div>
      )}

      {/* Security Info */}
      <div className="card" style={{ background: "var(--bg-primary)", marginBottom: "1.5rem" }}>
        <h3 style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
          Security
        </h3>
        <ul style={{ fontSize: "0.75rem", color: "var(--text-muted)", paddingLeft: "1rem", lineHeight: 1.8 }}>
          <li>All transactions are verified on Solana blockchain</li>
          <li>Your wallet keys never leave your device</li>
          <li>This app runs on Devnet (test network)</li>
        </ul>
      </div>

      <button className="btn btn--danger" onClick={logout} style={{ gap: "0.5rem" }}>
        <LogOut size={16} />
        Sign Out
      </button>
    </div>
  );
}
