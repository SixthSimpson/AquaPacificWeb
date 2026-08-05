import React from "react";
import logo from "../assets/Bryson_logo_transparent.png"
import { NavLink, Link } from "react-router-dom";
import Button from "./Button.jsx";

export default function Navbar() {
  const linkStyle = ({ isActive }) => ({
    opacity: isActive ? 1 : 0.9,
    border: isActive ? "1px solid rgba(54,194,255,.35)" : "1px solid transparent",
    background: isActive ? "rgba(54,194,255,.08)" : "transparent",
  });

  return (
    <header className="nav">
      <div className="container">
        <div className="nav-inner">
        <Link to="/" className="brand">
            <img
                src={logo}
                alt="Aqua Pacific Pool & Spa"
                className="brand-logo"
            />
            <span className="brand-text">
                <div className="brand-name">Aqua Pacific Pool & Spa</div>
                <div className="brand-tagline">Crystal-clear water, fast</div>
            </span>
        </Link>

          <nav className="nav-links">
            <NavLink to="/services" style={linkStyle}>Services</NavLink>
            <NavLink to="/pricing" style={linkStyle}>Pricing</NavLink>
            <NavLink to="/gallery" style={linkStyle}>Gallery</NavLink>
            <NavLink to="/reviews" style={linkStyle}>Reviews</NavLink>
            <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
          </nav>

          <div className="nav-cta">
            <Button href="tel:+13105914768">Call</Button>
            <Button variant="primary" to="/contact">Free Quote</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
