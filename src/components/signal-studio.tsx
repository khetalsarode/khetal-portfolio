"use client";

import dynamic from "next/dynamic";

const HarborCanvas = dynamic(
  () =>
    import("@/components/harbor-canvas").then((mod) => mod.HarborCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="h-full min-h-[320px] w-full bg-[#07131a]" aria-hidden />
    ),
  }
);

export function SignalStudio() {
  return (
    <section
      id="signal"
      className="relative scroll-mt-16 overflow-hidden bg-[#07131a] pt-28 pb-20 sm:pt-32 sm:pb-28"
      aria-label="Interactive 3D signal form"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 55% at 72% 48%, rgba(11,111,102,0.3), transparent 68%), radial-gradient(ellipse 40% 40% at 18% 18%, rgba(47,111,143,0.22), transparent 62%)",
        }}
        aria-hidden
      />

      <div className="absolute inset-y-0 right-0 z-0 hidden w-[58%] lg:block">
        <HarborCanvas
          className="h-full w-full opacity-95 [mask-image:radial-gradient(ellipse_70%_75%_at_55%_50%,black_35%,transparent_78%)]"
          interactive
          accent="studio"
        />
      </div>

      <div className="section-shell relative z-10 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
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

        <div className="relative h-[340px] sm:h-[420px] lg:h-[500px]">
          <div className="absolute inset-0 lg:hidden">
            <HarborCanvas
              className="h-full w-full [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black_40%,transparent_80%)]"
              interactive
              accent="studio"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
