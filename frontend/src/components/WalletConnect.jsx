import { useState } from "react";
import { Wallet, CheckCircle, Loader, Shield } from "lucide-react";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function WalletConnect() {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function connectWallet() {
    setError(null);
    setLoading(true);

    try {
      // Check if Phantom is installed
      const { solana } = window;
      if (!solana?.isPhantom) {
        setError("Phantom wallet not found. Please install it from phantom.app");
        setLoading(false);
        return;
      }

      // Request connection
      const response = await solana.connect();
      const walletAddress = response.publicKey.toString();

      // Save to backend
      const res = await api.put("/auth/wallet", { walletAddress });
      updateUser(res.data.user);
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Failed to connect wallet");
    } finally {
      setLoading(false);
    }
  }

  // Already connected
  if (user?.walletAddress) {
    const short = `${user.walletAddress.slice(0, 6)}…${user.walletAddress.slice(-4)}`;
    return (
      <div className="card" style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "rgba(29,185,84,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <CheckCircle size={18} color="var(--positive)" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "0.8125rem", color: "var(--text-secondary)" }}>Wallet Connected</div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "0.8125rem",
              color: "var(--text-primary)",
              marginTop: "0.125rem",
            }}
          >
            {short}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
          <Shield size={12} color="var(--positive)" />
          <span style={{ fontSize: "0.6875rem", color: "var(--positive)", fontWeight: 500 }}>Devnet</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      {error && <div className="alert alert--error">{error}</div>}
      <button className="btn btn--primary" onClick={connectWallet} disabled={loading}>
        {loading ? (
          <>
            <Loader size={16} className="spinner" />
            Connecting…
          </>
        ) : (
          <>
            <Wallet size={18} />
            Connect Phantom Wallet
          </>
        )}
      </button>
    </div>
  );
}
