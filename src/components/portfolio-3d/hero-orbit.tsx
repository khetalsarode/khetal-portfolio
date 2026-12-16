"use client";

import { TechMark } from "@/components/portfolio-3d/tech-mark";

const ORBIT_TECH = ["Python", "Flask", "Django", "ReactJS", "MySQL", "REST APIs"];

const FLOATING_SNIPPETS = [
  {
    title: "api.py",
    code: `def health():\n  return {"ok": True}`,
    style: "left-[2%] top-[8%] -rotate-6",
    delay: "0s",
  },
  {
    title: "query.sql",
    code: `SELECT id, name\nFROM users\nWHERE active = 1;`,
    style: "right-[4%] top-[14%] rotate-5",
    delay: "0.8s",
  },
  {
    title: "app.tsx",
    code: `export default function App() {\n  return <Profile />;\n}`,
    style: "left-[6%] bottom-[14%] rotate-3",
    delay: "1.4s",
  },
] as const;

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
        <div className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.28),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.34),transparent_70%)]" />

        {/* Tilted cyan/magenta orbital rings like the reference */}
        <div className="hero-orbit-ring hero-orbit-ring-a pointer-events-none absolute inset-[10%]" />
        <div className="hero-orbit-ring hero-orbit-ring-b pointer-events-none absolute inset-[18%]" />
        <div className="hero-orbit-ring hero-orbit-ring-c pointer-events-none absolute inset-[28%]" />
        <div className="pointer-events-none absolute inset-[36%] rounded-full border border-fuchsia-500/20 dark:border-fuchsia-300/25" />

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

        {FLOATING_SNIPPETS.map((snippet) => (
          <div
            key={snippet.title}
            className={`pointer-events-none absolute z-10 hidden sm:block ${snippet.style}`}
          >
            <div
              className="theme-code hero-float-card w-[7.5rem] rounded-lg border p-1.5 shadow-[var(--pf-panel-shadow)] backdrop-blur-md"
              style={{ animationDelay: snippet.delay }}
            >
              <div className="mb-1 flex items-center gap-1">
                <span className="size-1 rounded-full bg-red-400" />
                <span className="size-1 rounded-full bg-amber-300" />
                <span className="size-1 rounded-full bg-emerald-400" />
                <span className="theme-faint ml-1 font-mono text-[0.48rem]">
                  {snippet.title}
                </span>
              </div>
              <pre className="overflow-hidden font-mono text-[0.48rem] leading-snug text-cyan-800 dark:text-cyan-100/85">
                <code>{snippet.code}</code>
              </pre>
            </div>
          </div>
        ))}

        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="hero-photo-glow relative size-36 overflow-hidden rounded-full border border-fuchsia-400/55 shadow-[0_0_50px_rgba(168,85,247,0.4)] sm:size-44 md:size-52">
            <img
              src="/profile-hero.jpg"
              alt="Khetal Sarode"
              width={720}
              height={720}
              className="size-full object-cover object-[50%_18%]"
              decoding="async"
            />
            <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15" />
          </div>
        </div>
      </div>

      <div className="theme-code relative z-10 mx-auto mt-3 w-[92%] max-w-sm rounded-xl border p-2.5 shadow-[var(--pf-panel-shadow)] backdrop-blur-md sm:mt-4">
        <div className="mb-1.5 flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-red-400" />
          <span className="size-1.5 rounded-full bg-amber-300" />
          <span className="size-1.5 rounded-full bg-emerald-400" />
          <span className="theme-faint ml-1.5 font-mono text-[0.6rem]">
            developer.ts
          </span>
        </div>
        <pre className="overflow-x-auto font-mono text-[0.58rem] leading-relaxed text-cyan-800 dark:text-cyan-100/90 sm:text-[0.65rem]">
          <code>{CODE_SNIPPET}</code>
        </pre>
      </div>
    </div>
  );
}
