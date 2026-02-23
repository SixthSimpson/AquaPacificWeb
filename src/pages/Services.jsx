import React from "react";
import Section from "../components/Section.jsx";

export default function Services() {
  const services = [
    { title: "Weekly Pool Service", desc: "Skim, brush, baskets, test & balance, quick equipment check." },
    { title: "Green-to-Clean Cleanup", desc: "Restore cloudy/green pools with targeted chemistry and filtration guidance." },
    { title: "One-Time Deep Clean", desc: "For events, move-ins, or when the pool needs a reset." },
    { title: "Filter Cleaning", desc: "Cartridge/DE/sand guidance and cleaning scheduling." },
    { title: "Equipment Check", desc: "Pump/filter leaks, pressure issues, unusual noise, basic troubleshooting." },
    { title: "Chemical-Only Service", desc: "For owners who clean but want pro chemistry control." },
  ];

  return (
    <Section title="Services" subtitle="Pick what you need — weekly maintenance or a one-time rescue.">
      <div className="grid">
        {services.map((s) => (
          <div className="item" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
