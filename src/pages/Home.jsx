import React from "react";
import { Link } from "react-router-dom";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="container hero-grid">
          <div className="card">
            <h1 className="h1">Restore crystal-clear pool water fast.</h1>
            <p className="sub">
              Weekly maintenance, green-to-cleanups, chemistry balancing, and equipment checks.
              Reliable service that keeps your pool swim-ready. <strong style={{ color: "var(--brand)" }}>Free quotes</strong> for all services and repairs.
            </p>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link to="/contact" className="btn btn-primary">Get Free Quote</Link>
              <Link to="/services" className="btn">See Services</Link>
            </div>

            <div className="kpi-row">
              <div className="kpi">
                <b>Weekly Service</b>
                <span>Consistent clean + balance</span>
              </div>
              <div className="kpi">
                <b>Green → Clean</b>
                <span>Rescue & restore water</span>
              </div>
              <div className="kpi">
                <b>Equipment Checks</b>
                <span>Filter, pump, leaks</span>
              </div>
            </div>
          </div>

          <div className="card">
            <b>Service Area</b>
            <p className="sub" style={{ marginTop: 8 }}>
              Add your cities/neighborhoods here (e.g., “SFV, Santa Clarita, Burbank…”).
            </p>

            <div className="item" style={{ marginTop: 10 }}>
              <h3 style={{ marginTop: 0 }}>Free Quote</h3>
              <p>Text a photo of your pool + address. Get a free estimate for service or repairs—no obligation.</p>
              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <a className="btn" href="sms:+13105914768">Text</a>
                <a className="btn" href="mailto:brysongalindo@me.com">Email</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Section
        title="What we do"
        subtitle="Simple, honest pool care. We focus on the things that keep your water clear and your equipment healthy."
      >
        <div className="grid">
          <div className="item">
            <h3>Water Chemistry</h3>
            <p>Balance chlorine, pH, alkalinity, and stabilizer so the pool stays safe and clear.</p>
          </div>
          <div className="item">
            <h3>Cleaning</h3>
            <p>Skim, brush walls, vacuum as needed, and empty baskets to prevent buildup.</p>
          </div>
          <div className="item">
            <h3>Equipment</h3>
            <p>Visual checks on pump/filter/heater and flag issues before they become expensive.</p>
          </div>
        </div>
      </Section>

      <Section
        title="Ready to get started?"
        subtitle="Send your address + pool size (and a photo if it's green). We'll get you a free quote fast—no obligation."
      >
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link to="/contact" className="btn btn-primary">Get Free Quote</Link>
          <a className="btn" href="tel:+13105914768">Call Now</a>
        </div>
      </Section>
    </>
  );
}
