import { Link } from "react-router-dom";
import logo from "../assets/rentconnect_ng_logo.png";

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">
            <img src={logo} alt="RentConnect NG logo" className="footer-logo" />
            <div>
              <h3>RentConnect NG</h3>
              <p className="footer-tagline">Verified homes across Lagos</p>
            </div>
          </div>
          <p>
            Discover verified apartments, shortlets, serviced apartments and
            Airbnb-style stays across Lagos State.
          </p>
        </div>

        <div>
          <h4>Contact</h4>
          <p>WhatsApp: 08087156505</p>
          <p>Email: yomiannixz@gmail.com</p>
          <p>Lagos State, Nigeria</p>
        </div>

        <div>
          <h4>Explore</h4>
          <p><Link to="/">Home</Link></p>
          <p><Link to="/about">About Us</Link></p>
          <p><Link to="/agents">Agent Onboarding</Link></p>
          <p><Link to="/contact">Contact Us</Link></p>
        </div>

        <div>
          <h4>Legal</h4>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Tenant Agreement</p>
          <p>Agent Agreement</p>
        </div>
      </div>
    </footer>
  );
}
