import React from "react";
import logo from "../assets/Bryson_logo_transparent.png";
import Button from "./Button.jsx";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path
            d="M0 34 C 120 52 240 14 360 30 C 480 46 600 50 720 32 C 840 14 960 12 1080 30 C 1200 48 1320 50 1440 32 L 1440 60 L 0 60 Z"
            fill="rgba(255,236,205,.92)"
          />
        </svg>
      </div>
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
            <Button to="/services">Services</Button>
            <Button to="/pricing">Pricing</Button>
            <Button to="/contact">Contact</Button>
          </div>
          <small style={{ display: "block", marginTop: 10 }}>
            Licensed/insured: add your info here.
          </small>
        </div>
      </div>
    </footer>
  );
}
