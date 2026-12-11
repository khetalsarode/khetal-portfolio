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

const BLUR_WINDOWS = [
  {
    className: "left-[-8%] top-[8%] w-[42%] rotate-[-12deg] opacity-35 blur-[1.5px]",
    code: "import flask\nfrom sql import Session",
  },
  {
    className: "right-[-6%] top-[12%] w-[38%] rotate-[10deg] opacity-30 blur-[2px]",
    code: "SELECT id, role\nFROM experience;",
  },
  {
    className: "left-[4%] bottom-[18%] w-[36%] rotate-[8deg] opacity-25 blur-[2.5px]",
    code: "async def deploy():\n  await ship()",
  },
] as const;

export function HeroOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] lg:max-w-none">
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.22),transparent_62%)]" />

      <div className="absolute inset-[6%] rounded-full border border-purple-400/30 shadow-[0_0_40px_rgba(168,85,247,0.15)]" />
      <div className="absolute inset-[16%] rounded-full border border-fuchsia-400/25" />
      <div className="absolute inset-[28%] rounded-full border border-cyan-300/20" />

      {BLUR_WINDOWS.map((window) => (
        <div
          key={window.code}
          className={`absolute rounded-lg border border-purple-300/20 bg-[#0b0614]/70 p-2 font-mono text-[0.55rem] leading-relaxed text-purple-100/70 ${window.className}`}
        >
          <pre>
            <code>{window.code}</code>
          </pre>
        </div>
      ))}

      <div className="tech-orbit absolute inset-0">
        {ORBIT_TECH.map((tech, index) => {
          const angle = (360 / ORBIT_TECH.length) * index;
          return (
            <div
              key={tech}
              className="tech-orbit-slot absolute top-1/2 left-1/2"
              style={{ ["--orbit-angle" as string]: `${angle}deg` }}
            >
              <div className="tech-orbit-counter scale-90">
                <TechMark name={tech} size="sm" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="relative flex size-28 items-center justify-center rounded-full border border-purple-300/50 bg-[#12081f] shadow-[0_0_50px_rgba(168,85,247,0.55)] sm:size-32">
          <KsLogo className="size-20 sm:size-24" title="Khetal Sarode logo" />
        </div>
      </div>

      <div className="absolute right-[-4%] bottom-[-2%] z-10 w-[70%] rotate-[-5deg] rounded-xl border border-purple-300/30 bg-[#0b0614]/95 p-2.5 shadow-[0_20px_60px_rgba(88,28,135,0.5)] backdrop-blur-md sm:bottom-0 sm:w-[64%]">
        <div className="mb-1.5 flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-red-400" />
          <span className="size-1.5 rounded-full bg-amber-300" />
          <span className="size-1.5 rounded-full bg-emerald-400" />
          <span className="ml-1.5 font-mono text-[0.6rem] text-purple-200/60">
            developer.ts
          </span>
        </div>
        <pre className="overflow-hidden font-mono text-[0.58rem] leading-relaxed text-cyan-100/90 sm:text-[0.65rem]">
          <code>{CODE_SNIPPET}</code>
        </pre>
      </div>
    </div>
  );
}
