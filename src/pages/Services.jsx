import React from "react";
import Section from "../components/Section.jsx";
import { Floatie, Starfish, BeachBall, PoolNoodle, Bubbles } from "../components/PoolSprites.jsx";

export default function Services() {
  const services = [
    { title: "Weekly Pool Service", icon: <Floatie size={44} />, desc: "Skim, brush, baskets, test & balance, quick equipment check." },
    { title: "Green-to-Clean Cleanup", icon: <Starfish size={42} />, desc: "Restore cloudy/green pools with targeted chemistry and filtration guidance." },
    { title: "One-Time Deep Clean", icon: <Bubbles size={44} />, desc: "For events, move-ins, or when the pool needs a reset." },
    { title: "Filter Cleaning", icon: <PoolNoodle size={44} />, desc: "Cartridge/DE/sand guidance and cleaning scheduling." },
    { title: "Equipment Check", icon: <BeachBall size={44} />, desc: "Pump/filter leaks, pressure issues, unusual noise, basic troubleshooting." },
    { title: "Chemical-Only Service", icon: <Floatie size={44} color="#59c8f0" />, desc: "For owners who clean but want pro chemistry control." },
  ];

  return (
    <Section title="Services" subtitle="Pick what you need — weekly maintenance or a one-time rescue.">
      <div className="grid">
        {services.map((s) => (
          <div className="item" key={s.title}>
            <div className="item-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
