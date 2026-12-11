"use client";

import { KsLogo } from "@/components/ks-logo";
import { TechMark } from "@/components/portfolio-3d/tech-mark";

const ORBIT_TECH = ["Python", "Flask", "Django", "ReactJS", "MySQL", "REST APIs"];

const CODE_SNIPPET = `const developer = {
  name: "Khetal Sarode",
  stack: ["Python", "Flask", "React"],
  focus: "APIs + data workflows",
  status: "open_to_work",
};`;

export function HeroOrbit() {
  return (
    <div className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
      <div className="hero-orbit-stage relative mx-auto aspect-square w-full">
        <div className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.28),transparent_68%)]" />

        {/* Perfect circular guides matching orbit radius */}
        <div className="pointer-events-none absolute inset-[10%] rounded-full border border-purple-400/35" />
        <div className="pointer-events-none absolute inset-[22%] rounded-full border border-fuchsia-400/25" />
        <div className="pointer-events-none absolute inset-[34%] rounded-full border border-cyan-300/20" />

        <div className="tech-orbit absolute inset-0">
          {ORBIT_TECH.map((tech, index) => {
            const angle = (360 / ORBIT_TECH.length) * index;
            return (
              <div
                key={tech}
                className="tech-orbit-slot"
                style={{ ["--orbit-angle" as string]: `${angle}deg` }}
              >
                <div className="tech-orbit-counter">
                  <TechMark name={tech} size="sm" showLabel={false} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="relative flex size-24 items-center justify-center rounded-full border border-purple-300/55 bg-[#12081f] shadow-[0_0_50px_rgba(168,85,247,0.55)] sm:size-28">
            <KsLogo className="size-16 sm:size-20" title="Khetal Sarode logo" />
          </div>
        </div>
      </div>

      {/* Code window sits below the orbit so it never covers icons or logo */}
      <div className="relative z-10 mx-auto mt-3 w-[92%] max-w-sm rounded-xl border border-purple-300/30 bg-[#0b0614]/95 p-2.5 shadow-[0_20px_60px_rgba(88,28,135,0.5)] backdrop-blur-md sm:mt-4">
        <div className="mb-1.5 flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-red-400" />
          <span className="size-1.5 rounded-full bg-amber-300" />
          <span className="size-1.5 rounded-full bg-emerald-400" />
          <span className="ml-1.5 font-mono text-[0.6rem] text-purple-200/60">
            developer.ts
          </span>
        </div>
        <pre className="overflow-x-auto font-mono text-[0.58rem] leading-relaxed text-cyan-100/90 sm:text-[0.65rem]">
          <code>{CODE_SNIPPET}</code>
        </pre>
      </div>
    </div>
  );
}
