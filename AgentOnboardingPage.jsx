const API = import.meta.env.VITE_API_BASE_URL;

export default function AgentOnboardingPage() {
  async function submitAgent(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      fullName: form.get("fullName"),
      email: form.get("email"),
      phone: form.get("phone"),
      companyName: form.get("companyName"),
      areaOfOperation: form.get("areaOfOperation"),
      message: form.get("message")
    };

    try {
      const res = await fetch(`${API}/api/agent-applications`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      alert("Agent onboarding request submitted.");
      e.currentTarget.reset();
    } catch (err) {
      alert(err.message || "Could not submit onboarding request.");
    }
  }

  return (
    <main className="app-shell">
      <section className="feature-card standalone-card">
        <h1>Agent Onboarding</h1>
        <p>
          Join RentConnect NG to list verified homes and reach more Lagos apartment seekers.
        </p>

        <form className="application-form" onSubmit={submitAgent}>
          <input className="control" name="fullName" placeholder="Full name" required />
          <input className="control" name="email" type="email" placeholder="Email address" required />
          <input className="control" name="phone" placeholder="Phone number" required />
          <input className="control" name="companyName" placeholder="Company / brand name" />
          <input className="control" name="areaOfOperation" placeholder="Area of operation" />
          <textarea className="control textarea" name="message" placeholder="Tell us about your listings"></textarea>
          <button className="primary-btn" type="submit">Submit onboarding request</button>
        </form>
      </section>
    </main>
  );
}
