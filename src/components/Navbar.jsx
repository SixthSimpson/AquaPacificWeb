import React, { useState } from "react";
import logo from "../assets/Bryson_logo_transparent.png"
import { NavLink, Link } from "react-router-dom";
import Button from "./Button.jsx";
import { CONTACT_PHONE } from "../siteConfig.js";

const links = [
  ["/services", "Services"],
  // TEMPORARILY DISABLED
  // ["/pricing", "Pricing"],
  // ["/gallery", "Gallery"],
  // ["/reviews", "Reviews"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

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
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} style={linkStyle}>{label}</NavLink>
            ))}
          </nav>

          <div className="nav-cta">
            <Button href={`tel:${CONTACT_PHONE}`}>Call</Button>
            <Button variant="primary" to="/contact">Free Quote</Button>
          </div>

          <button
            type="button"
            className={`nav-toggle${open ? " is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className={`nav-mobile${open ? " is-open" : ""}`}>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} className="nav-mobile-link" onClick={closeMenu}>{label}</NavLink>
        ))}
        <div className="nav-mobile-cta">
          <Button href={`tel:${CONTACT_PHONE}`} onClick={closeMenu}>Call</Button>
          <Button variant="primary" to="/contact" onClick={closeMenu}>Free Quote</Button>
        </div>
      </nav>
    </header>
  );
}
