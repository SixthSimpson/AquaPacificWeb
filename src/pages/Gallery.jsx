import React from "react";
import Section from "../components/Section.jsx";

export default function Gallery() {
  // Replace these with your real before/after photos later
  const placeholders = Array.from({ length: 9 }, (_, i) => i + 1);

  return (
    <Section
      title="Before & After"
      subtitle="Drop your before/after photos here. This section sells the service."
    >
      <div className="grid">
        {placeholders.map((n) => (
          <div className="item" key={n} style={{ minHeight: 140 }}>
            <h3 style={{ marginTop: 0 }}>Photo {n}</h3>
            <p>Replace with an image component later.</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
