import { Link, NavLink } from "react-router-dom";
import logo from "../assets/rentconnect_ng_logo.png";

export default function Navbar() {
  return (
    <nav className="site-nav">
      <div className="nav-left">
        <Link to="/" className="brand-lockup">
          <img src={logo} alt="RentConnect NG logo" className="logo" />
          <span className="brand-text">RentConnect NG</span>
        </Link>
      </div>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/agents">Agent Onboarding</NavLink>
        <NavLink to="/contact">Contact Us</NavLink>
        <NavLink to="/admin" className="admin-link">Admin</NavLink>
      </div>
    </nav>
  );
}
