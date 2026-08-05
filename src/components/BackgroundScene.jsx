import React from "react";

/* Builds one repeatable wave path: gentle bumps across `width*2` px so the
   CSS drift animation can slide it left by one full screen seamlessly. */
function wavePath(amp, wavelength, y, width = 2880) {
  let d = `M0 ${y}`;
  for (let x = 0; x < width; x += wavelength) {
    d += ` q ${wavelength / 4} ${-amp} ${wavelength / 2} 0 q ${wavelength / 4} ${amp} ${wavelength / 2} 0`;
  }
  d += ` V 900 H 0 Z`;
  return d;
}

function Palm({ className = "" }) {
  return (
    <g className={className}>
      <path d="M0 0 C -8 -45, 6 -85, -2 -125" fill="none" stroke="#12556b" strokeWidth="10" strokeLinecap="round" />
      <g transform="translate(-2 -125)" fill="none" stroke="#12556b" strokeLinecap="round">
        <path d="M0 0 Q -35 -18 -62 -6" strokeWidth="7" />
        <path d="M0 0 Q -30 -30 -55 -32" strokeWidth="7" />
        <path d="M0 0 Q -5 -38 -25 -50" strokeWidth="7" />
        <path d="M0 0 Q 15 -35 38 -44" strokeWidth="7" />
        <path d="M0 0 Q 32 -22 58 -20" strokeWidth="7" />
        <path d="M0 0 Q 35 -5 60 8" strokeWidth="7" />
        <path d="M0 0 Q 20 8 40 22" strokeWidth="6" />
        <path d="M0 0 Q -20 10 -38 24" strokeWidth="6" />
      </g>
      <circle cx="-8" cy="-120" r="5" fill="#12556b" />
      <circle cx="4" cy="-123" r="5" fill="#12556b" />
    </g>
  );
}

function FerrisWheel() {
  const spokes = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g transform="translate(235 545)" opacity="0.55" stroke="#1a6f8e" fill="none">
      {/* support legs */}
      <path d="M-22 68 L0 0 L22 68" strokeWidth="5" />
      {/* rotating rim, spokes and cabins */}
      <g className="scene-wheel-spokes">
        <circle r="52" strokeWidth="4" />
        {spokes.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <line y2="-52" strokeWidth="2.5" />
            <circle cy="-52" r="6" fill="#1a6f8e" stroke="none" />
          </g>
        ))}
      </g>
      <circle r="6" fill="#1a6f8e" stroke="none" />
    </g>
  );
}

function Gull({ className = "", x = 0, y = 120, scale = 1 }) {
  /* position on the outer group, CSS drift animation on the inner one —
     a CSS transform would override the outer group's transform attribute */
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className={className}>
        <path d="M0 0 Q 7 -8 14 0 M14 0 Q 21 -8 28 0" fill="none" stroke="#3a7ca0" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </g>
  );
}

export default function BackgroundScene() {
  return (
    <div className="bg-scene" aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fd0f7" />
            <stop offset="0.5" stopColor="#c3eafc" />
            <stop offset="0.72" stopColor="#ffe9c4" />
          </linearGradient>
          <linearGradient id="scene-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#49c4ea" />
            <stop offset="1" stopColor="#0f8fc4" />
          </linearGradient>
          <linearGradient id="scene-sand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffedca" />
            <stop offset="1" stopColor="#ffdda4" />
          </linearGradient>
          <radialGradient id="scene-sun-glow">
            <stop offset="0" stopColor="rgba(255,244,200,.95)" />
            <stop offset="0.5" stopColor="rgba(255,238,180,.4)" />
            <stop offset="1" stopColor="rgba(255,238,180,0)" />
          </radialGradient>
        </defs>

        {/* sky */}
        <rect width="1440" height="900" fill="url(#scene-sky)" />

        {/* sun (outer group repositions on narrow screens) */}
        <g className="scene-sun-pos">
          <g className="scene-sun">
            <circle cx="1120" cy="200" r="170" fill="url(#scene-sun-glow)" />
            <circle cx="1120" cy="200" r="56" fill="#ffe27a" />
          </g>
        </g>

        {/* gulls drifting across the sky */}
        <Gull className="scene-gull" x={-40} y={150} scale={1.1} />
        <Gull className="scene-gull scene-gull-2" x={-40} y={230} scale={0.8} />

        {/* hazy Palisades bluffs on the horizon */}
        <path
          d="M0 600 Q 180 566 380 594 T 760 590 Q 980 570 1160 596 T 1440 592 L 1440 640 L 0 640 Z"
          fill="#a9d8e8" opacity="0.75"
        />

        {/* the Pacific */}
        <rect x="0" y="610" width="1440" height="220" fill="url(#scene-sea)" />
        <path className="scene-wave-1" d={wavePath(9, 180, 618)} fill="rgba(255,255,255,.35)" />
        <path className="scene-wave-2" d={wavePath(7, 240, 648)} fill="rgba(255,255,255,.22)" />

        {/* Santa Monica pier ferris wheel */}
        <g className="scene-wheel-pos">
          <FerrisWheel />
        </g>

        {/* the beach */}
        <path d="M0 812 Q 360 778 720 800 T 1440 792 L 1440 900 L 0 900 Z" fill="url(#scene-sand)" />

        {/* palms framing the shot */}
        <g className="scene-palm-pos-l">
          <g transform="translate(95 895) scale(1.45)">
            <Palm className="scene-palm" />
          </g>
        </g>
        <g className="scene-palm-pos-r">
          <g transform="translate(1350 900) scale(-1.75 1.75)">
            <Palm className="scene-palm scene-palm-r" />
          </g>
        </g>
      </svg>
    </div>
  );
}
