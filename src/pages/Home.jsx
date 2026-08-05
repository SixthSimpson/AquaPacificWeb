import React from "react";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";
import CloudBanner from "../components/CloudBanner.jsx";
import { BeachBall, Floatie, Starfish, Bubbles, PoolNoodle } from "../components/PoolSprites.jsx";

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="container hero-grid">
          <div className="card">
            <div className="deco deco-ball sprite-bob">
              <div className="sprite-spin"><BeachBall size={86} /></div>
            </div>
            <h1 className="h1">Restore crystal-clear pool water fast.</h1>
            <p className="sub">
              Weekly maintenance, green-to-cleanups, chemistry balancing, and equipment checks.
              Reliable service that keeps your pool swim-ready. <strong style={{ color: "var(--brand)" }}>Free quotes</strong> for all services and repairs.
            </p>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Button variant="primary" to="/contact" arrow>Get Free Quote</Button>
              <Button to="/services">See Services</Button>
            </div>

            <div className="kpi-row">
              <div className="kpi">
                <span className="kpi-icon sprite-bob"><Bubbles size={34} /></span>
                <b>Weekly Service</b>
                <span>Consistent clean + balance</span>
              </div>
              <div className="kpi">
                <span className="kpi-icon sprite-bob" style={{ animationDelay: ".6s" }}><Starfish size={32} /></span>
                <b>Green → Clean</b>
                <span>Rescue & restore water</span>
              </div>
              <div className="kpi">
                <span className="kpi-icon sprite-bob" style={{ animationDelay: "1.2s" }}><PoolNoodle size={34} /></span>
                <b>Equipment Checks</b>
                <span>Filter, pump, leaks</span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="deco deco-floatie sprite-sway">
              <Floatie size={70} />
            </div>
            <b>Service Area</b>
            <p className="sub" style={{ marginTop: 8 }}>
              Proudly serving West Los Angeles — Santa Monica, Venice, Mar Vista,
              Brentwood, Culver City, and nearby neighborhoods.
            </p>

            <div className="item" style={{ marginTop: 10 }}>
              <h3 style={{ marginTop: 0 }}>Free Quote</h3>
              <p>Text a photo of your pool + address. Get a free estimate for service or repairs—no obligation.</p>
              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <Button href="sms:+13105914768">Text</Button>
                <Button href="mailto:brysongalindo@me.com">Email</Button>
              </div>
            </div>
          </div>

          <CloudBanner />
        </div>
      </div>

      <Section
        title="What we do"
        subtitle="Simple, honest pool care. We focus on the things that keep your water clear and your equipment healthy."
      >
        <div className="grid">
          <div className="item">
            <div className="item-icon"><Bubbles size={44} /></div>
            <h3>Water Chemistry</h3>
            <p>Balance chlorine, pH, alkalinity, and stabilizer so the pool stays safe and clear.</p>
          </div>
          <div className="item">
            <div className="item-icon"><Starfish size={42} /></div>
            <h3>Cleaning</h3>
            <p>Skim, brush walls, vacuum as needed, and empty baskets to prevent buildup.</p>
          </div>
          <div className="item">
            <div className="item-icon"><Floatie size={44} color="#59c8f0" /></div>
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
          <Button variant="primary" to="/contact" arrow>Get Free Quote</Button>
          <Button href="tel:+13105914768">Call Now</Button>
        </div>
      </Section>
    </>
  );
}
