import { useEffect, useMemo, useState } from "react";

const API = import.meta.env.VITE_API_BASE_URL;

const lagosAreas = [
  "All", "Lekki", "Yaba", "Ikeja", "Surulere", "Ogba", "Ikorodu",
  "Shomolu", "Gbagada", "Ikoyi", "Apapa", "Ajah", "Maryland",
  "Magodo", "Festac", "Amuwo Odofin", "Ojodu", "Sangotedo",
  "Victoria Island", "Chevron", "Oshodi", "Mushin", "Bariga"
];

const propertyTypes = [
  "All", "Apartment", "Mini Flat", "Self Contain", "Duplex",
  "Shortlet", "Serviced Apartment", "Airbnb-style"
];

function formatNGN(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(Number(amount || 0));
}

export default function HomePage() {
  const [listings, setListings] = useState([]);
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("All");
  const [type, setType] = useState("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [maxBudget, setMaxBudget] = useState(10000000);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/api/properties`)
      .then((res) => res.json())
      .then((data) => setListings(Array.isArray(data) ? data : []))
      .catch(() => {
        setListings([]);
        setError("Unable to load listings right now.");
      });
  }, []);

  const filtered = useMemo(() => {
    return listings.filter((item) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.area?.toLowerCase().includes(q) ||
        item.address?.toLowerCase().includes(q) ||
        item.type?.toLowerCase().includes(q);

      const matchesArea = area === "All" || item.area === area;
      const matchesType = type === "All" || item.type === type;
      const matchesVerified = !verifiedOnly || item.verified;
      const matchesBudget = Number(item.annualRent || 0) <= maxBudget;
      return matchesQuery && matchesArea && matchesType && matchesVerified && matchesBudget;
    });
  }, [listings, query, area, type, verifiedOnly, maxBudget]);

  function openWhatsApp(property) {
    const text = `Hello, I am interested in "${property.title}" at ${property.address} in ${property.area}.`;
    window.open(`https://wa.me/2348087156505?text=${encodeURIComponent(text)}`, "_blank");
  }

  async function submitApplication(e) {
    e.preventDefault();
    if (!selected) return;
    const form = new FormData(e.currentTarget);
    const payload = {
      propertyId: selected.id,
      propertyTitle: selected.title,
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      moveInDate: form.get("moveInDate"),
      message: form.get("message")
    };

    try {
      const res = await fetch(`${API}/api/applications`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to apply");
      alert("Application submitted.");
      setSelected(null);
      e.currentTarget.reset();
    } catch (err) {
      alert(err.message || "Could not submit application");
    }
  }

  return (
    <main className="app-shell">
      <section className="hero hero-banner" id="home">
        <div className="hero-main">
          <h1 className="hero-title">Lagos apartment rental hub</h1>
          <p className="hero-subtitle">
            Verified apartments, shortlets, serviced apartments, and Airbnb-style stays
            across major areas of Lagos State.
          </p>
          <div className="hero-actions">
            <button className="hero-btn primary" type="button">Browse listings</button>
            <button className="hero-btn secondary" type="button" onClick={() => openWhatsApp({title:"General inquiry",address:"Lagos",area:"Lagos"})}>
              WhatsApp us
            </button>
          </div>
        </div>

        <aside className="filter-panel">
          <h3>Quick filter</h3>
          <input className="control" placeholder="Search by title, area, address" value={query} onChange={(e) => setQuery(e.target.value)} />
          <div className="filter-grid">
            <select className="control" value={area} onChange={(e) => setArea(e.target.value)}>
              {lagosAreas.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select className="control" value={type} onChange={(e) => setType(e.target.value)}>
              {propertyTypes.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <label className="checkbox-wrap">
            <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} />
            <span>Verified listings only</span>
          </label>
          <div className="budget-wrap">
            <label>Budget up to: <strong>{formatNGN(maxBudget)}</strong></label>
            <input type="range" min="500000" max="10000000" step="250000" value={maxBudget} onChange={(e) => setMaxBudget(Number(e.target.value))} />
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <strong>{listings.length}</strong>
              <span>Total listings</span>
            </div>
            <div className="stat-card">
              <strong>{filtered.length}</strong>
              <span>Matching now</span>
            </div>
          </div>
        </aside>
      </section>

      <section className="feature-row" id="about">
        <div className="feature-card">
          <h3>Verified listings</h3>
          <p>We focus on safer apartment discovery across Lagos.</p>
        </div>
        <div className="feature-card">
          <h3>Shortlets & serviced stays</h3>
          <p>Find annual rentals, shortlets, serviced apartments and Airbnb-style stays.</p>
        </div>
        <div className="feature-card">
          <h3>Fast contact</h3>
          <p>Reach out on WhatsApp and submit applications directly.</p>
        </div>
      </section>

      <section className="agent-section" id="agents">
        <div className="agent-card">
          <h2>Agent onboarding</h2>
          <p>Agents can onboard to list verified properties and reach more apartment seekers.</p>
          <button className="hero-btn primary" type="button" onClick={() => window.open("https://wa.me/2348087156505?text=Hello%2C%20I%20want%20to%20join%20RentConnect%20NG%20as%20an%20agent.", "_blank")}>
            Join as agent
          </button>
        </div>
      </section>

      {error ? <div className="feedback error">{error}</div> : null}

      <section className="listings-grid" id="listings">
        {filtered.map((item) => (
          <article className="listing-card" key={item.id}>
            <img className="listing-image" src={item.image} alt={item.title} />
            <div className="listing-body">
              <div className="tag-row">
                <span className="tag area">{item.area}</span>
                {item.verified ? <span className="tag verified">Verified</span> : null}
                <span className="tag type">{item.type}</span>
              </div>
              <h2 className="listing-title">{item.title}</h2>
              <p className="listing-address">{item.address}</p>
              <p className="listing-price">
                {formatNGN(item.annualRent)}
                <span>{["Shortlet","Serviced Apartment","Airbnb-style"].includes(item.type) ? " / stay" : " / year"}</span>
              </p>
              <p className="listing-meta">{item.beds} bed · {item.baths} bath</p>
              <div className="card-actions">
                <button className="primary-btn" type="button" onClick={() => setSelected(item)}>Apply now</button>
                <button className="secondary-btn" type="button" onClick={() => openWhatsApp(item)}>WhatsApp</button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {selected ? (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelected(null)} type="button">×</button>
            <h2>Apply for {selected.title}</h2>
            <p>{selected.address}</p>
            <form className="application-form" onSubmit={submitApplication}>
              <input name="name" className="control" placeholder="Full name" required />
              <input name="email" className="control" placeholder="Email address" type="email" required />
              <input name="phone" className="control" placeholder="Phone number" required />
              <input name="moveInDate" className="control" type="date" required />
              <textarea name="message" className="control textarea" placeholder="Tell us what you need" />
              <button className="primary-btn" type="submit">Submit application</button>
            </form>
          </div>
        </div>
      ) : null}
    </main>
  );
}
