import React from "react";
import Section from "../components/Section.jsx";
import { PoolNoodle, Floatie, BeachBall } from "../components/PoolSprites.jsx";

export default function Pricing() {
  const tiers = [
    {
      name: "Basic Weekly",
      price: "From $___/mo",
      icon: <PoolNoodle size={46} />,
      bullets: ["Chemistry balance", "Skim & baskets", "Brush walls"],
    },
    {
      name: "Standard Weekly",
      price: "From $___/mo",
      icon: <Floatie size={46} />,
      featured: true,
      bullets: ["Everything in Basic", "Vacuum as needed", "Equipment check"],
    },
    {
      name: "Premium Weekly",
      price: "From $___/mo",
      icon: <BeachBall size={46} />,
      bullets: ["Everything in Standard", "Filter schedule support", "Priority scheduling"],
    },
  ];

  return (
    <Section
      title="Pricing"
      subtitle="Pricing depends on pool size, condition, and location. Use these as starting points."
    >
      <div className="grid">
        {tiers.map((t) => (
          <div className={`item${t.featured ? " tier-featured" : ""}`} key={t.name}>
            {t.featured && <span className="tier-badge">Most Popular</span>}
            <div className="item-icon sprite-bob">{t.icon}</div>
            <h3 style={{ marginBottom: 6 }}>{t.name}</h3>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>{t.price}</div>
            <ul style={{ margin: 0, paddingLeft: 18, color: "var(--muted)" }}>
              {t.bullets.map((b) => (
                <li key={b} style={{ marginBottom: 6 }}>{b}</li>
              ))}
            </ul>
            <div style={{ marginTop: 12, color: "var(--muted)", fontSize: 13 }}>
              * Chemicals may be billed separately depending on plan.
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
