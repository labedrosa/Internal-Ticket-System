import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="container grid">
      <div className="card">
        <h1 className="h1">Dashboard</h1>
        <p className="p">Quick actions and overview</p>
        <div className="hr" />
        <div className="row">
          <div className="kpi">
            <span className="chip ok">Authenticated</span>
            <b>{user?.fullName}</b>
            <span className="badge">{user?.role}</span>
          </div>
        </div>
        <div className="hr" />
        <div className="row">
          <Link className="btn" to="/tickets">View Tickets</Link>
          <Link className="btn primary" to="/tickets/new">Create Ticket</Link>
        </div>
      </div>

      <div className="grid two">
        <div className="card">
          <h3 style={{ margin: 0 }}>Referenced Relations</h3>
          <p className="p">Ticket → Department / Users via ObjectId + populate()</p>
        </div>
        <div className="card">
          <h3 style={{ margin: 0 }}>Embedded Relation</h3>
          <p className="p">Ticket.timeline[] stored inside ticket document</p>
        </div>
      </div>
    </div>
  );
}
