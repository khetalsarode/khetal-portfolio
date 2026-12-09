"use client";

import dynamic from "next/dynamic";

const HarborCanvas = dynamic(
  () =>
    import("@/components/harbor-canvas").then((mod) => mod.HarborCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="h-full min-h-[320px] w-full bg-[#0b1016]" aria-hidden />
    ),
  }
);

export function SignalStudio() {
  return (
    <section
      id="signal"
      className="relative scroll-mt-16 overflow-hidden bg-[#0b1016] pt-28 pb-20 sm:pt-32 sm:pb-28"
      aria-label="Interactive 3D signal form"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 55% at 75% 45%, rgba(201,133,45,0.22), transparent 65%), radial-gradient(ellipse 45% 45% at 20% 20%, rgba(15,118,110,0.28), transparent 60%)",
        }}
        aria-hidden
      />

      <div className="absolute inset-y-0 right-0 z-0 hidden w-[60%] lg:block">
        <HarborCanvas
          className="h-full w-full opacity-95 [mask-image:radial-gradient(ellipse_70%_75%_at_55%_50%,black_35%,transparent_78%)]"
          interactive
          accent="studio"
        />
      </div>

      <div className="section-shell relative z-10 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="max-w-xl">
          <p className="eyebrow text-brass">02 — Signal form</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Systems you can feel in 3D.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/72">
            Drag the sculpture. Glass planes, orbiting nodes, and a living core —
            a visual shorthand for APIs, automation, and interfaces that stay
            coherent under pressure.
          </p>
          <p className="mt-6 font-mono text-xs tracking-[0.18em] text-ember/80 uppercase">
            Drag to rotate · Auto-orbit when idle
          </p>
        </div>

        <div className="relative h-[340px] sm:h-[420px] lg:h-[520px]">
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
