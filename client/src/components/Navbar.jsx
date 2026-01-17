import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const loc = useLocation();

  return (
    <div className="nav">
      <div className="brand">
        <span>🎫</span>
        <span>Internal Ticket System</span>
        <span className="badge">MERN</span>
      </div>

      <div className="row">
        {user && (
          <>
            <Link className="btn" to="/">Dashboard</Link>
            <Link className="btn" to="/tickets">Tickets</Link>
            <Link className="btn primary" to="/tickets/new">+ New</Link>
            <span className="badge">{user.fullName} • {user.role}</span>
            <button className="btn danger" onClick={logout}>Logout</button>
          </>
        )}
        {!user && loc.pathname !== "/login" && (
          <Link className="btn primary" to="/login">Login</Link>
        )}
      </div>
    </div>
  );
}
