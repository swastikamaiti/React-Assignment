import React from "react";
import { useState } from "react";

function readRememberedUser() {
  try { return localStorage.getItem("demoRememberedUser") || ""; }
  catch { return ""; }
}
function passwordStrength(value) {
  if (!value) return "Not entered";
  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value)) score++;
  if (/[a-z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  return score >= 4 ? "Strong" : score >= 2 ? "Medium" : "Weak";
}
export default function App() {
  const [username, setUsername] = useState(readRememberedUser);
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(Boolean(readRememberedUser()));
  const [user, setUser] = useState("");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");

  function handleLogin(event) {
    event.preventDefault();
    setError("");
    if (!username.trim()) return setError("Username is required.");
    if (!password) return setError("Password is required.");
    // Demonstration only: this is not a secure server-issued JWT.
    setToken(`demo.${btoa(`${username}:${Date.now()}`)}.token`);
    setUser(username.trim());
    try {
      if (remember) localStorage.setItem("demoRememberedUser", username.trim());
      else localStorage.removeItem("demoRememberedUser");
    } catch {}
    setPassword("");
  }
  function handleLogout() { setUser(""); setToken(""); setPassword(""); }

  const strength = passwordStrength(password);
  return (
    <main className="app">
      <section className="panel" style={{ maxWidth: 620, margin: "32px auto" }}>
        {user ? <>
          <span className="pill">Protected route · Signed in</span>
          <h1>Welcome, {user}</h1>
          <p className="muted">You are viewing the protected dashboard.</p>
          <div className="card">
            <b>Authentication status</b>
            <p className="success">Authenticated (demo)</p>
            <b>Simulated token</b>
            <p style={{ overflowWrap: "anywhere" }}>{token}</p>
          </div>
          <button className="danger" onClick={handleLogout}>Logout</button>
        </> : <form onSubmit={handleLogin}>
          <span className="pill">React Authentication System</span>
          <h1>Login</h1>
          <p className="muted">Sign in to access the protected dashboard.</p>
          <label>Username
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter username" autoComplete="username" />
          </label>
          <label>Password
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" autoComplete="current-password" />
          </label>
          <p>Password strength: <b className={strength === "Strong" ? "success" : strength === "Weak" ? "error" : ""}>{strength}</b></p>
          <label style={{ display: "flex", alignItems: "center", gridTemplateColumns: "auto 1fr" }}>
            <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
            Remember username
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit">Login</button>
          <small className="muted">Assignment demo only. Authentication and token are simulated in the browser. Do not enter a real password.</small>
        </form>}
      </section>
    </main>
  );
}
