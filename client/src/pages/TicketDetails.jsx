import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { addCommentApi, assignTicketApi, ticketDetailsApi, updateStatusApi } from "../api/tickets";
import { useAuth } from "../context/AuthContext";

function chipClass(status){
  if (status === "RESOLVED" || status === "CLOSED") return "chip ok";
  if (status === "IN_PROGRESS") return "chip warn";
  return "chip";
}

export default function TicketDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [comment, setComment] = useState("");
  const [err, setErr] = useState("");

  const canManage = user?.role === "AGENT" || user?.role === "ADMIN";

  const load = async () => {
    const res = await ticketDetailsApi(id);
    setData(res.data);
  };

  useEffect(() => { load(); }, [id]);

  const sendComment = async () => {
    setErr("");
    if (!comment.trim()) return;
    try {
      await addCommentApi(id, comment);
      setComment("");
      load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Failed to add comment");
    }
  };

  const changeStatus = async (status) => {
    setErr("");
    try {
      await updateStatusApi(id, status);
      load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Failed to update status");
    }
  };

  const assignToMe = async () => {
    setErr("");
    try {
      await assignTicketApi(id, user.id);
      load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Failed to assign");
    }
  };

  if (!data) return <div className="container"><div className="card">Loading...</div></div>;

  const { ticket, comments } = data;

  return (
    <div className="container grid">
      <div className="card">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <h1 className="h1">{ticket.title}</h1>
            <p className="p">
              Dept: <b>{ticket.department?.name}</b> • Created by: <b>{ticket.createdBy?.fullName}</b>
            </p>
          </div>
          <div className="row">
            <span className={chipClass(ticket.status)}>{ticket.status}</span>
            <span className="chip">{ticket.priority}</span>
          </div>
        </div>

        <div className="hr" />
        <p style={{ margin: 0 }}>{ticket.description}</p>

        {canManage && (
          <>
            <div className="hr" />
            <div className="row">
              <button className="btn" onClick={() => changeStatus("OPEN")}>OPEN</button>
              <button className="btn" onClick={() => changeStatus("IN_PROGRESS")}>IN_PROGRESS</button>
              <button className="btn" onClick={() => changeStatus("RESOLVED")}>RESOLVED</button>
              <button className="btn" onClick={() => changeStatus("CLOSED")}>CLOSED</button>
              <button className="btn primary" onClick={assignToMe}>
                Assign to me
              </button>
              <span className="badge">
                Assigned: {ticket.assignedTo ? ticket.assignedTo.fullName : "None"}
              </span>
            </div>
          </>
        )}

        {err && <div style={{ marginTop: 10 }} className="chip danger">{err}</div>}
      </div>

      <div className="grid two">
        <div className="card">
          <h3 style={{ margin: 0 }}>Timeline (Embedded)</h3>
          <p className="p">Stored inside the Ticket document</p>
          <div className="hr" />
          <div className="list">
            {ticket.timeline?.slice().reverse().map((t, idx) => (
              <div key={idx} className="ticket">
                <div>
                  <b>{t.action}</b>
                  <div className="meta">{t.message}</div>
                  <div className="meta">{new Date(t.at).toLocaleString()} • {t.by?.fullName || "System"}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ margin: 0 }}>Comments (Referenced)</h3>
          <p className="p">Stored in a separate collection linked by ticketId</p>
          <div className="hr" />

          <div className="list">
            {comments.map((c) => (
              <div key={c._id} className="ticket">
                <div>
                  <b>{c.author?.fullName}</b>
                  <div className="meta">{c.author?.role}</div>
                  <div style={{ marginTop: 6 }}>{c.body}</div>
                  <div className="meta">{new Date(c.createdAt).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="hr" />
          <div className="label">Add comment</div>
          <textarea className="textarea" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} />
          <div style={{ marginTop: 10 }} className="row">
            <button className="btn primary" onClick={sendComment}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
