import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE_URL;

export default function AdminDashboardPage() {
  const [applications, setApplications] = useState([]);
  const [agents, setAgents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("rentconnect_admin_token");
    if (!token) {
      navigate("/admin");
      return;
    }

    Promise.all([
      fetch(`${API}/api/applications`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => res.json()),
      fetch(`${API}/api/agent-applications`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => res.json()),
    ])
      .then(([apps, agentApps]) => {
        setApplications(Array.isArray(apps) ? apps : []);
        setAgents(Array.isArray(agentApps) ? agentApps : []);
      })
      .catch(() => {
        setApplications([]);
        setAgents([]);
      });
  }, [navigate]);

  function logout() {
    localStorage.removeItem("rentconnect_admin_token");
    navigate("/admin");
  }

  return (
    <main className="app-shell">
      <section className="feature-card standalone-card">
        <div className="brand-wrap">
          <h1>Admin Dashboard</h1>
          <button className="secondary-btn" type="button" onClick={logout}>Logout</button>
        </div>

        <div className="admin-stats">
          <div className="stat-card">
            <strong>{applications.length}</strong>
            <span>Property applications</span>
          </div>
          <div className="stat-card">
            <strong>{agents.length}</strong>
            <span>Agent onboarding requests</span>
          </div>
        </div>

        <h2>Property applications</h2>
        <div className="admin-list">
          {applications.length === 0 ? <p>No applications yet.</p> : applications.map((app) => (
            <div className="admin-item" key={app.id}>
              <strong>{app.name}</strong>
              <p>{app.email} · {app.phone}</p>
              <p>{app.property_title || app.propertyTitle}</p>
              <p>{app.move_in_date || app.moveInDate}</p>
              <p>{app.message}</p>
            </div>
          ))}
        </div>

        <h2>Agent onboarding requests</h2>
        <div className="admin-list">
          {agents.length === 0 ? <p>No onboarding requests yet.</p> : agents.map((agent) => (
            <div className="admin-item" key={agent.id}>
              <strong>{agent.full_name || agent.fullName}</strong>
              <p>{agent.email} · {agent.phone}</p>
              <p>{agent.company_name || agent.companyName}</p>
              <p>{agent.area_of_operation || agent.areaOfOperation}</p>
              <p>{agent.message}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
