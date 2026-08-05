import React from "react";
import Section from "../components/Section.jsx";
import { BeachBall, Floatie, Starfish } from "../components/PoolSprites.jsx";

const sprites = [Floatie, BeachBall, Starfish];

/* Deterministic pseudo-random bubble layout per window */
function bubblesFor(n) {
  return Array.from({ length: 3 }, (_, i) => {
    const seed = n * 7 + i * 13;
    return {
      left: `${12 + ((seed * 17) % 70)}%`,
      size: 8 + ((seed * 11) % 12),
      delay: `${((seed * 5) % 40) / 10}s`,
    };
  });
}

export default function Gallery() {
  // Replace these with real before/after photos later
  const placeholders = Array.from({ length: 9 }, (_, i) => i + 1);

  return (
    <Section
      title="Before & After"
      subtitle="Real transformation photos are coming soon — until then, enjoy the pool."
    >
      <div className="grid">
        {placeholders.map((n) => {
          const Sprite = sprites[(n - 1) % sprites.length];
          return (
            <div className="pool-window" key={n}>
              {bubblesFor(n).map((b, i) => (
                <span
                  key={i}
                  className="pw-bubble"
                  style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay }}
                />
              ))}
              <div className="pool-window-sprite sprite-bob" style={{ animationDelay: `${(n % 5) * 0.45}s` }}>
                <Sprite size={72} />
              </div>
              <div className="pool-window-label">Photo {n} — before & after coming soon</div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
