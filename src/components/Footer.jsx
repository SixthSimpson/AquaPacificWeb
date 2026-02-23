import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Bryson_logo_transparent.png";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container split">
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <img
              src={logo}
              alt="Aqua Pacific Pool & Spa"
              style={{ height: 40, width: "auto", opacity: 0.9, borderRadius: 6 }}
            />
            <b style={{ fontSize: 16 }}>Aqua Pacific Pool & Spa</b>
          </div>
          <p style={{ marginTop: 8, fontSize: 14 }}>
            Weekly service • Green-to-cleanups • Equipment checks • Chemistry balancing
          </p>
          <small>© {year} Aqua Pacific Pool & Spa. All rights reserved.</small>
        </div>

        <div className="card">
          <b>Quick Links</b>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
            <Link className="btn" to="/services">Services</Link>
            <Link className="btn" to="/pricing">Pricing</Link>
            <Link className="btn" to="/contact">Contact</Link>
          </div>
          <small style={{ display: "block", marginTop: 10 }}>
            Licensed/insured: add your info here.
          </small>
        </div>
      </div>
    </footer>
  );
}
