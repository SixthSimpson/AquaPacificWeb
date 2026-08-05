import React, { useCallback } from "react";
import { Link } from "react-router-dom";

/**
 * Animated button used across the site.
 *
 * Renders a <Link> when given `to`, an <a> when given `href`,
 * otherwise a native <button>. All variants get a water-ripple
 * that expands from the click point; secondary buttons get a
 * rising "liquid fill" on hover, primary buttons get a gradient
 * shift + sheen sweep.
 *
 * Props:
 *  - variant: "default" | "primary"
 *  - arrow:   show a nudging arrow after the label
 */
export default function Button({
  variant = "default",
  arrow = false,
  to,
  href,
  className = "",
  children,
  onPointerDown,
  ...props
}) {
  const handlePointerDown = useCallback(
    (e) => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 2.2;
        const ripple = document.createElement("span");
        ripple.className = "btn-ripple";
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        el.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove());
      }
      onPointerDown?.(e);
    },
    [onPointerDown]
  );

  const cls = ["btn", variant === "primary" && "btn-primary", className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className="btn-label">{children}</span>
      {arrow && (
        <span className="btn-arrow" aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} onPointerDown={handlePointerDown} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} onPointerDown={handlePointerDown} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button className={cls} onPointerDown={handlePointerDown} {...props}>
      {content}
    </button>
  );
}
