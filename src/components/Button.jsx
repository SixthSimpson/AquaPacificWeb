import React from "react";

export default function Button({ variant = "default", children, ...props }) {
  const className = variant === "primary" ? "btn btn-primary" : "btn";
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}
