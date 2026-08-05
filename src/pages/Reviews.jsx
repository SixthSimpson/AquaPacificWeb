import React from "react";
import Section from "../components/Section.jsx";
import { StarRating } from "../components/PoolSprites.jsx";

export default function Reviews() {
  const reviews = [
    { name: "Customer A", text: "Pool went from green to crystal clear in a week. Super responsive." },
    { name: "Customer B", text: "Reliable weekly service. Chemistry always perfect and the pool looks great." },
    { name: "Customer C", text: "Explained what was wrong with our filter and saved us money." },
  ];

  return (
    <Section title="Reviews" subtitle="Swap these with real Google/Yelp reviews once you have them.">
      <div className="grid">
        {reviews.map((r) => (
          <div className="item" key={r.name}>
            <StarRating />
            <h3 style={{ marginTop: 0 }}>{r.name}</h3>
            <p>“{r.text}”</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
