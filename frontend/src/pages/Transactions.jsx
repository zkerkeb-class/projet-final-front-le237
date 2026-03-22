import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import TransactionList from "../components/TransactionList.jsx";
import { RefreshCw } from "lucide-react";

export default function Transactions() {
  const { user } = useAuth();
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchContributions() {
    setLoading(true);
    try {
      const res = await api.get("/payments/mine");
      setContributions(res.data.contributions);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchContributions();
  }, []);

  return (
    <div className="page-enter" style={{ padding: "1.5rem 1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h1 style={{ fontSize: "1.125rem" }}>Transaction History</h1>
        <button
          className="btn btn--ghost"
          onClick={fetchContributions}
          style={{ width: 40, minHeight: 40, padding: 0 }}
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="skeleton" style={{ height: 56 }} />
          ))}
        </div>
      ) : (
        <TransactionList contributions={contributions} currentUserId={user?._id} />
      )}
    </div>
  );
}
