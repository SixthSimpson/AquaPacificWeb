import React, { useState } from "react";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";
import { Floatie, Starfish } from "../components/PoolSprites.jsx";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from "../siteConfig.js";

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
    const subject = `Pool quote request — ${form.name}${form.city ? ` (${form.city})` : ""}`;
    const body = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "—"}`,
      `City / Area: ${form.city || "—"}`,
      "",
      "What they need:",
      form.message,
    ].join("\n");
    // Hands the filled-in request to the visitor's own mail app, addressed to us.
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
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
            <Button variant="primary" href={`sms:${CONTACT_PHONE}`}>Text a Photo</Button>
            <Button href={`tel:${CONTACT_PHONE}`}>Call</Button>
            <Button href={`mailto:${CONTACT_EMAIL}`}>Email</Button>
          </div>
          <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.8 }}>
            <div>
              <span style={{ color: "var(--muted)" }}>Call or text: </span>
              <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE_DISPLAY}</a>
            </div>
            <div>
              <span style={{ color: "var(--muted)" }}>Email: </span>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </div>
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

          <div style={{ marginTop: 12 }}>
            <Button variant="primary" type="submit" arrow>Send</Button>
          </div>
        </form>
      </div>
    </Section>
  );
}
