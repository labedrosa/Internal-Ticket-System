import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebarTop">
        <div className="sidebarBrand">
          <div className="logo">🎫</div>
          <div>
            <div style={{ lineHeight: 1.1 }}>Ticket System</div>
            <div className="small">Internal Services</div>
          </div>
        </div>
        <span className="badge">MERN</span>
      </div>

      <div className="card" style={{ padding: 12 }}>
        <div style={{ fontWeight: 700 }}>{user?.fullName || "User"}</div>
        <div className="small">{user?.email}</div>
        <div style={{ marginTop: 8 }} className="badge">{user?.role}</div>
      </div>

      <div className="navGroup">
        <NavLink to="/" className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
          <span>🏠 Dashboard</span>
          <span className="small">Home</span>
        </NavLink>

        <NavLink to="/tickets" className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
          <span>📋 Tickets</span>
          <span className="small">List</span>
        </NavLink>

        <NavLink to="/tickets/new" className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
          <span>➕ New Ticket</span>
          <span className="small">Create</span>
        </NavLink>
      </div>

      <div className="sidebarFooter">
        <button className="btn danger" onClick={logout}>Logout</button>
      </div>
    </aside>
  );
}
