import React from "react";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-8 w-8" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="9"
        className="fill-[var(--bg-secondary)] stroke-[var(--border-strong)]"
        strokeWidth="1.25"
      />
      <path
        d="M17.2 13.5C17.2 12.12 16.08 11 14.7 11H12.2C10.65 11 9.4 12.25 9.4 13.8C9.4 15.35 10.65 16.6 12.2 16.6H14.7C16.41 16.6 17.8 17.99 17.8 19.7V21.5C17.8 23.21 16.41 24.6 14.7 24.6H11.6C10.22 24.6 9.1 23.48 9.1 22.1"
        className="stroke-[var(--text-primary)]"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M30.4 17.9C30.4 16.52 29.28 15.4 27.9 15.4H25.4C23.85 15.4 22.6 16.65 22.6 18.2C22.6 19.75 23.85 21 25.4 21H27.9C29.61 21 31 22.39 31 24.1V25.9C31 27.61 29.61 29 27.9 29H24.8C23.42 29 22.3 27.88 22.3 26.5"
        className="stroke-[var(--accent)]"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
