import Sidebar from "./Sidebar";
import { useAuth } from "../context/AuthContext";

export default function AppLayout({ title, subtitle, children }) {
  const { user } = useAuth();

  return (
    <div className="appShell">
      <Sidebar />

      <main className="mainArea">
        <div className="topBar">
          <div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{title}</div>
            {subtitle && <div className="small">{subtitle}</div>}
          </div>

          <div className="row">
            <span className="badge">{user?.role}</span>
            <span className="badge">{user?.fullName}</span>
          </div>
        </div>

        {children}
      </main>
    </div>
  );
}
