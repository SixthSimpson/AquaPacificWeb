import React from "react";
import { Starfish } from "./PoolSprites.jsx";

/**
 * Cloud-shaped badge that floats in the sky at the top-left of the hero.
 * The puff is SVG (so it blends into the background gradient); the copy
 * is real HTML so it stays selectable and screen-reader friendly.
 */
export default function CloudBanner() {
  return (
    <div className="cloud-banner">
      <div className="cloud-banner-inner">
        <svg className="cloud-banner-shape" viewBox="0 0 260 130" aria-hidden="true">
          <defs>
            <linearGradient id="cloud-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.62" stopColor="#fbfeff" />
              <stop offset="1" stopColor="#e4f4fe" />
            </linearGradient>
          </defs>
          <g fill="url(#cloud-fill)">
            <ellipse cx="70" cy="74" rx="40" ry="33" />
            <ellipse cx="130" cy="52" rx="50" ry="42" />
            <ellipse cx="190" cy="74" rx="40" ry="33" />
            <rect x="34" y="74" width="192" height="36" rx="18" />
          </g>
          {/* soft sunlit highlight along the upper edge */}
          <path
            d="M92 30 A 50 42 0 0 1 168 30"
            fill="none"
            stroke="rgba(255,255,255,.9)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>

        <p className="cloud-banner-text">
          <span className="cloud-banner-eyebrow">
            <Starfish size={13} />
            Proudly
          </span>
          <strong>Family Owned</strong>
          <strong>&amp; Operated</strong>
        </p>
      </div>
    </div>
  );
}
