import { useNavigate } from "react-router-dom";
import { useState } from "react";

const API = import.meta.env.VITE_API_BASE_URL;

export default function AdminLoginPage() {
  const [email, setEmail] = useState("yomiannixz@gmail.com");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");
      localStorage.setItem("rentconnect_admin_token", data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      alert(err.message || "Wrong admin credentials");
    }
  }

  return (
    <main className="app-shell">
      <section className="feature-card standalone-card">
        <h1>Admin Login</h1>
        <form className="application-form" onSubmit={handleLogin}>
          <input className="control" type="email" placeholder="Admin email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="control" type="password" placeholder="Admin password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="primary-btn" type="submit">Login</button>
        </form>
      </section>
    </main>
  );
}
