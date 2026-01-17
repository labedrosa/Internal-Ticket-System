import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@test.com");
  const [password, setPassword] = useState("123456");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await login(email, password);
      window.location.href = "/";
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 520, margin: "40px auto" }}>
        <h1 className="h1">Welcome back</h1>
        <p className="p">Login to manage internal service tickets</p>
        <div className="hr" />

        <form onSubmit={submit} className="grid">
          <div>
            <div className="label">Email</div>
            <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <div className="label">Password</div>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          {err && <div className="chip danger">{err}</div>}

          <button className="btn primary" type="submit">Login</button>

          <div className="small">
            Accounts (seed): admin@test.com / agent@test.com / employee@test.com — password: 123456
          </div>
        </form>
      </div>
    </div>
  );
}
