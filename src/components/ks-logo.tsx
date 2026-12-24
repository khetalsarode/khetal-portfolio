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
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill="#141914"
        stroke="#E8B84A"
        strokeWidth="2"
      />
      <path
        d="M28 16V48"
        stroke="#E8B84A"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M28 31.5L17 18.5M28 31.5L17 45.5"
        stroke="#6EB3C9"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46 22.5C46 19.2 43.2 17 38.8 17C33.8 17 31.2 19.4 31.2 22.8C31.2 26.8 34.4 28.2 39.2 29.6C44.2 31.1 48 33 48 37.4C48 42.2 44.1 46 37.8 46C31.8 46 28 42.8 28 38.2"
        fill="none"
        stroke="#E8B84A"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="31.5" r="2.6" fill="#8FCE9A" />
    </svg>
  );
}
