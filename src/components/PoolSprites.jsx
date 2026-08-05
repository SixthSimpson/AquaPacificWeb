import React, { useId } from "react";

/**
 * Hand-drawn SVG pool sprites. All are decorative (aria-hidden) and take
 * `size` + `className`; pair them with the .sprite-* motion classes in
 * styles.css (sprite-bob, sprite-spin, sprite-sway, sprite-wiggle).
 */

export function BeachBall({ size = 64, className = "" }) {
  const clip = useId();
  return (
    <svg className={`sprite ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <circle cx="50" cy="50" r="46" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="46" fill="#ffffff" />
      <g clipPath={`url(#${clip})`}>
        <ellipse cx="50" cy="50" rx="15" ry="48" fill="#ff6b6b" />
        <ellipse cx="50" cy="50" rx="15" ry="48" fill="#ffd166" transform="rotate(60 50 50)" />
        <ellipse cx="50" cy="50" rx="15" ry="48" fill="#00b4e6" transform="rotate(120 50 50)" />
      </g>
      <circle cx="50" cy="50" r="7" fill="#ffffff" stroke="rgba(12,47,74,.15)" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(12,47,74,.18)" strokeWidth="2.5" />
      <ellipse cx="33" cy="27" rx="11" ry="5" fill="rgba(255,255,255,.65)" transform="rotate(-32 33 27)" />
    </svg>
  );
}

export function Floatie({ size = 64, className = "", color = "#ff8fab" }) {
  return (
    <svg className={`sprite ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      {/* tube */}
      <circle cx="50" cy="50" r="34" fill="none" stroke={color} strokeWidth="22" />
      {/* four white stripes: circumference 2*PI*34 ~ 213.6 */}
      <circle
        cx="50" cy="50" r="34" fill="none" stroke="#ffffff" strokeWidth="22"
        strokeDasharray="16 37.4" transform="rotate(12 50 50)"
      />
      {/* seam lines + shine */}
      <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(12,47,74,.15)" strokeWidth="2" />
      <circle cx="50" cy="50" r="23" fill="none" stroke="rgba(12,47,74,.15)" strokeWidth="2" />
      <path d="M22.1 30.5 A34 34 0 0 1 50 16" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function Starfish({ size = 56, className = "", color = "#ff8a5c" }) {
  return (
    <svg className={`sprite ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 10 L60.6 35.4 L88 37.6 L67.1 55.6 L73.5 82.4 L50 68 L26.5 82.4 L32.9 55.6 L12 37.6 L39.4 35.4 Z"
        fill={color} stroke={color} strokeWidth="14" strokeLinejoin="round"
      />
      <g fill="rgba(255,255,255,.55)">
        <circle cx="50" cy="30" r="3.4" />
        <circle cx="50" cy="44" r="3" />
        <circle cx="63" cy="46" r="3" />
        <circle cx="37" cy="46" r="3" />
        <circle cx="57" cy="60" r="3" />
        <circle cx="43" cy="60" r="3" />
        <circle cx="50" cy="52" r="2.4" />
      </g>
    </svg>
  );
}

export function PoolNoodle({ size = 64, className = "", color = "#9b7bff" }) {
  return (
    <svg className={`sprite ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M18 84 C 22 48, 44 24, 84 22" fill="none" stroke={color} strokeWidth="16" strokeLinecap="round" />
      <path d="M16 80 C 21 46, 42 23, 80 20" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="5" strokeLinecap="round" />
      {/* noodle hole at the near end */}
      <ellipse cx="18" cy="84" rx="5" ry="6.5" fill="rgba(12,47,74,.35)" transform="rotate(18 18 84)" />
    </svg>
  );
}

export function Bubbles({ size = 56, className = "" }) {
  return (
    <svg className={`sprite ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="rgba(158,225,255,.5)" stroke="#59c8f0" strokeWidth="2.5">
        <circle cx="38" cy="62" r="20" />
        <circle cx="68" cy="40" r="13" />
        <circle cx="66" cy="72" r="8" />
        <circle cx="46" cy="26" r="6" />
      </g>
      <g fill="rgba(255,255,255,.85)">
        <ellipse cx="31" cy="55" rx="5" ry="3.4" transform="rotate(-30 31 55)" />
        <ellipse cx="64" cy="35" rx="3.4" ry="2.2" transform="rotate(-30 64 35)" />
      </g>
    </svg>
  );
}

/* Five little starfish standing in for a five-star review */
export function StarRating({ count = 5, size = 20 }) {
  return (
    <span className="star-rating" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }, (_, i) => (
        <Starfish key={i} size={size} color={i % 2 ? "#ffb35c" : "#ff8a5c"} />
      ))}
    </span>
  );
}
