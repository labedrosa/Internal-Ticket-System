import { useEffect, useState } from "react";
import { myTicketsApi } from "../api/tickets";
import { Link } from "react-router-dom";

function statusChip(status) {
  if (status === "RESOLVED" || status === "CLOSED") return "chip ok";
  if (status === "IN_PROGRESS") return "chip warn";
  return "chip";
}

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const res = await myTicketsApi();
    setTickets(res.data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="container grid">
      <div className="card">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <h1 className="h1">My Tickets</h1>
            <p className="p">All tickets you created</p>
          </div>
          <Link className="btn primary" to="/tickets/new">+ New Ticket</Link>
        </div>
      </div>

      <div className="card">
        {loading && <div className="small">Loading...</div>}
        {!loading && tickets.length === 0 && <div className="small">No tickets yet.</div>}

        <div className="list">
          {tickets.map((t) => (
            <Link key={t._id} to={`/tickets/${t._id}`} className="ticket">
              <div>
                <h3>{t.title}</h3>
                <div className="meta">
                  Dept: {t.department?.name} • Priority: {t.priority} • Created: {new Date(t.createdAt).toLocaleString()}
                </div>
              </div>
              <div className="right">
                <span className={statusChip(t.status)}>{t.status}</span>
                <span className="chip">{t.priority}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
