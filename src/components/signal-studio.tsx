"use client";

import dynamic from "next/dynamic";

const HarborCanvas = dynamic(
  () =>
    import("@/components/harbor-canvas").then((mod) => mod.HarborCanvas),
  { ssr: false, loading: () => <div className="h-full min-h-[360px] w-full bg-[#0a171f]" /> }
);

export function SignalStudio() {
  return (
    <section
      id="signal"
      className="relative scroll-mt-24 overflow-hidden bg-[#07131a] py-20 sm:py-28"
      aria-label="Interactive 3D signal form"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(11,111,102,0.28), transparent 70%), radial-gradient(ellipse 40% 40% at 20% 20%, rgba(47,111,143,0.22), transparent 60%)",
        }}
        aria-hidden
      />

      <div className="section-shell relative grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
        <div className="max-w-xl">
          <p className="text-sm font-medium tracking-[0.18em] text-teal-200/80 uppercase">
            Signal form
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-tight text-white sm:text-5xl">
            A living model of clean systems.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/72 sm:text-lg">
            Drag the sculpture to explore glass structure, orbiting nodes, and a
            steady core. It is a visual shorthand for how I shape APIs, data
            flows, and interfaces — connected, readable, and calm under motion.
          </p>
          <p className="mt-6 text-sm text-teal-100/75">
            Drag to rotate · Auto-orbit when idle
          </p>
        </div>

        <div className="relative h-[380px] sm:h-[460px] lg:h-[520px]">
          <HarborCanvas
            className="absolute inset-0 h-full w-full"
            interactive
            accent="studio"
          />
        </div>
      </div>
    </section>
  );
}
