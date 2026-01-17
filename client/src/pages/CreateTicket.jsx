import { useEffect, useState } from "react";
import { createTicketApi, listDepartmentsApi } from "../api/tickets";

export default function CreateTicket() {
  const [deps, setDeps] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [err, setErr] = useState("");

  useEffect(() => {
    listDepartmentsApi().then((r) => setDeps(r.data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await createTicketApi({ title, description, department, priority });
      window.location.href = `/tickets/${res.data._id}`;
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Failed to create ticket");
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 800, margin: "0 auto" }}>
        <h1 className="h1">Create Ticket</h1>
        <p className="p">Describe your issue and submit to the right department</p>
        <div className="hr" />

        <form onSubmit={submit} className="grid">
          <div>
            <div className="label">Title</div>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., VPN not connecting" />
          </div>

          <div>
            <div className="label">Department</div>
            <select className="select" value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">Select department...</option>
              {deps.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
            </select>
          </div>

          <div>
            <div className="label">Priority</div>
            <select className="select" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
          </div>

          <div>
            <div className="label">Description</div>
            <textarea className="textarea" rows={6} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Explain the issue..." />
          </div>

          {err && <div className="chip danger">{err}</div>}

          <button className="btn primary">Submit Ticket</button>
        </form>
      </div>
    </div>
  );
}
