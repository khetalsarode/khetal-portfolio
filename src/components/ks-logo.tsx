"use client";

import { cn } from "cn";

type KsLogoProps = {
  className?: string;
  title?: string;
};

export function KsLogo({
  className,
  title = "Khetal Sarode logo",
}: KsLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      className={cn("shrink-0", className)}
    >
      <title>{title}</title>
      <defs>
        <linearGradient id="ks-mark" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5EEAD4" />
          <stop offset="0.55" stopColor="#2DD4BF" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="ks-glow" x1="18" y1="14" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#99F6E4" stopOpacity="0.95" />
          <stop offset="1" stopColor="#2DD4BF" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill="#0F1A24"
        stroke="url(#ks-mark)"
        strokeWidth="2"
      />
      <rect
        x="8"
        y="8"
        width="48"
        height="48"
        rx="12"
        fill="#121A24"
        opacity="0.9"
      />

      {/* Shared spine */}
      <path
        d="M28 16V48"
        stroke="url(#ks-mark)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* K arms */}
      <path
        d="M28 31.5L17 18.5M28 31.5L17 45.5"
        stroke="url(#ks-glow)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* S curve */}
      <path
        d="M46 22.5C46 19.2 43.2 17 38.8 17C33.8 17 31.2 19.4 31.2 22.8C31.2 26.8 34.4 28.2 39.2 29.6C44.2 31.1 48 33 48 37.4C48 42.2 44.1 46 37.8 46C31.8 46 28 42.8 28 38.2"
        fill="none"
        stroke="url(#ks-mark)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Accent node */}
      <circle cx="28" cy="31.5" r="2.6" fill="#99F6E4" />
    </svg>
  );
}
