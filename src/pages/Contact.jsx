import React, { useState } from "react";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";
import { Floatie, Starfish } from "../components/PoolSprites.jsx";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    message: "",
  });

  function onChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    // For now: just show payload. Later: send to EmailJS, Formspree, Netlify Forms, or your Node API.
    alert("Submitted! (wire this to email/backend next)\n\n" + JSON.stringify(form, null, 2));
  }

  return (
    <Section
      title="Get Your Free Quote"
      subtitle="Tell us your location + what your pool needs. Free estimates for all services and repairs—no obligation."
    >
      <div className="split">
        <div className="card">
          <div className="deco deco-starfish sprite-wiggle">
            <Starfish size={56} />
          </div>
          <b>Quick options</b>
          <p className="sub" style={{ marginTop: 8 }}>
            Fastest response is usually text.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Button variant="primary" href="sms:+13105914768">Text a Photo</Button>
            <Button href="tel:+13105914768">Call</Button>
            <Button href="mailto:brysongalindo@me.com">Email</Button>
          </div>
          <div className="item" style={{ marginTop: 14 }}>
            <h3 style={{ marginTop: 0 }}>What to include</h3>
            <p>
              Address (or cross-streets), pool size, current condition (clear/cloudy/green), and any equipment issues.
            </p>
          </div>
        </div>

        <form className="card" onSubmit={onSubmit}>
          <div className="deco deco-floatie sprite-sway">
            <Floatie size={64} color="#59c8f0" />
          </div>
          <div className="row">
            <input className="input" name="name" placeholder="Name" value={form.name} onChange={onChange} required />
            <input className="input" name="phone" placeholder="Phone" value={form.phone} onChange={onChange} required />
          </div>

          <div className="row" style={{ marginTop: 10 }}>
            <input className="input" name="email" placeholder="Email (optional)" value={form.email} onChange={onChange} />
            <input className="input" name="city" placeholder="City / Area" value={form.city} onChange={onChange} />
          </div>

          <div style={{ marginTop: 10 }}>
            <textarea
              className="textarea"
              name="message"
              placeholder="Tell us what you need (weekly service, green-to-clean, one-time clean, etc.)"
              value={form.message}
              onChange={onChange}
              required
            />
          </div>

          <div style={{ marginTop: 12, display: "flex", gap: 10, alignItems: "center" }}>
            <Button variant="primary" type="submit" arrow>Send</Button>
            <span style={{ color: "var(--muted)", fontSize: 13 }}>
              (We’ll wire this to email next)
            </span>
          </div>
        </form>
      </div>
    </Section>
  );
}
