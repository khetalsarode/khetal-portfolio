"use client";

import { cn } from "cn";

type ProjectVisualProps = {
  name: string;
  className?: string;
};

function CustomerAnalyticsVisual() {
  return (
    <svg viewBox="0 0 280 180" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="ca-line" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#2DD4BF" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <rect width="280" height="180" rx="16" fill="#0F1A24" opacity="0.55" />
      {[
        [48, 96],
        [96, 52],
        [148, 78],
        [188, 40],
        [232, 88],
        [118, 126],
        [176, 120],
      ].map(([x, y], index) => (
        <g key={`${x}-${y}`}>
          <circle
            cx={x}
            cy={y}
            r={index === 3 ? 9 : 6}
            fill={index % 2 ? "#38BDF8" : "#2DD4BF"}
            opacity="0.9"
          >
            <animate
              attributeName="r"
              values={index === 3 ? "8;11;8" : "5;7;5"}
              dur={`${2.4 + index * 0.15}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}
      <path
        d="M48 96C78 70 110 58 148 78C170 90 198 58 232 88"
        fill="none"
        stroke="url(#ca-line)"
        strokeWidth="2"
        strokeDasharray="4 6"
      >
        <animate
          attributeName="stroke-dashoffset"
          values="0;40"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>
      <text x="20" y="28" fill="#94A3B8" fontSize="11" fontFamily="ui-sans-serif">
        Segment clusters
      </text>
    </svg>
  );
}

function TradeDashboardVisual() {
  return (
    <svg viewBox="0 0 280 180" className="h-full w-full" aria-hidden>
      <rect width="280" height="180" rx="16" fill="#0F1A24" opacity="0.55" />
      <path
        d="M40 120C70 90 100 70 140 86C180 102 210 60 250 48"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M40 140C85 130 120 110 160 118C200 126 230 100 250 92"
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />
      {[70, 110, 150, 190, 230].map((x, index) => (
        <rect
          key={x}
          x={x}
          y={150 - (index + 2) * 10}
          width="14"
          height={(index + 2) * 10}
          rx="3"
          fill={index % 2 ? "#2DD4BF" : "#38BDF8"}
          opacity="0.75"
        >
          <animate
            attributeName="height"
            values={`${(index + 2) * 10};${(index + 3) * 10};${(index + 2) * 10}`}
            dur={`${2 + index * 0.2}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="y"
            values={`${150 - (index + 2) * 10};${150 - (index + 3) * 10};${150 - (index + 2) * 10}`}
            dur={`${2 + index * 0.2}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))}
      <circle cx="250" cy="48" r="5" fill="#7DD3FC" />
      <text x="20" y="28" fill="#94A3B8" fontSize="11" fontFamily="ui-sans-serif">
        Trade flow board
      </text>
    </svg>
  );
}

function ChurnRiskVisual() {
  return (
    <svg viewBox="0 0 280 180" className="h-full w-full" aria-hidden>
      <rect width="280" height="180" rx="16" fill="#0F1A24" opacity="0.55" />
      <path
        d="M40 50H240L200 90H80L40 50Z"
        fill="#134E4A"
        stroke="#2DD4BF"
        strokeWidth="1.5"
        opacity="0.85"
      />
      <path
        d="M80 100H200L170 132H110L80 100Z"
        fill="#0E7490"
        stroke="#38BDF8"
        strokeWidth="1.5"
        opacity="0.9"
      />
      <path
        d="M110 142H170L150 164H130L110 142Z"
        fill="#2DD4BF"
        opacity="0.95"
      >
        <animate
          attributeName="opacity"
          values="0.7;1;0.7"
          dur="2.2s"
          repeatCount="indefinite"
        />
      </path>
      <circle cx="220" cy="56" r="18" fill="none" stroke="#5EEAD4" strokeWidth="3" />
      <path
        d="M220 56L232 48"
        stroke="#99F6E4"
        strokeWidth="3"
        strokeLinecap="round"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="-20 220 56;25 220 56;-20 220 56"
          dur="2.8s"
          repeatCount="indefinite"
        />
      </path>
      <text x="20" y="28" fill="#94A3B8" fontSize="11" fontFamily="ui-sans-serif">
        Loyalty / churn signal
      </text>
    </svg>
  );
}

export function ProjectVisual({ name, className }: ProjectVisualProps) {
  let visual = <CustomerAnalyticsVisual />;
  if (name.includes("Trade") || name.includes("Tableau")) {
    visual = <TradeDashboardVisual />;
  } else if (name.includes("Churn") || name.includes("Telecom")) {
    visual = <ChurnRiskVisual />;
  }

  return (
    <div
      className={cn(
        "project-visual overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-2",
        className
      )}
    >
      {visual}
    </div>
  );
}
