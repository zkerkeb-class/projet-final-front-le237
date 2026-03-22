import { Outlet, NavLink } from "react-router-dom";
import { LayoutDashboard, UserPlus, Wallet, ArrowLeftRight, Plus } from "lucide-react";

export default function Layout() {
  return (
    <div className="app-shell">
      <div style={{ paddingBottom: "5rem", minHeight: "100vh" }}>
        <Outlet />
      </div>

      <nav className="bottom-nav">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          <LayoutDashboard size={20} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/groups/new" className={({ isActive }) => (isActive ? "active" : "")}>
          <Plus size={20} />
          <span>Create</span>
        </NavLink>
        <NavLink to="/groups/join" className={({ isActive }) => (isActive ? "active" : "")}>
          <UserPlus size={20} />
          <span>Join</span>
        </NavLink>
        <NavLink to="/transactions" className={({ isActive }) => (isActive ? "active" : "")}>
          <ArrowLeftRight size={20} />
          <span>History</span>
        </NavLink>
        <NavLink to="/wallet" className={({ isActive }) => (isActive ? "active" : "")}>
          <Wallet size={20} />
          <span>Wallet</span>
        </NavLink>
      </nav>
    </div>
  );
}
