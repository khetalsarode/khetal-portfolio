"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight } from "lucide-react";
import { profile } from "@/data/profile";

const HarborCanvas = dynamic(
  () =>
    import("@/components/harbor-canvas").then((mod) => mod.HarborCanvas),
  { ssr: false }
);

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src="/hero-harbor.jpg"
          alt=""
          className="h-full w-full object-cover"
          style={{ animation: "drift 16s ease-in-out infinite" }}
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(115deg,rgba(8,12,18,0.92)_0%,rgba(8,12,18,0.72)_42%,rgba(8,12,18,0.55)_68%,rgba(8,12,18,0.82)_100%)]"
          aria-hidden
        />
        <div className="absolute inset-0 opacity-25 atelier-grid mix-blend-soft-light" aria-hidden />
      </div>

      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        <HarborCanvas
          className="h-full w-full opacity-90 [mask-image:radial-gradient(ellipse_50%_65%_at_82%_45%,black_18%,transparent_70%)]"
          accent="hero"
        />
      </div>

      <div className="section-shell relative z-10 w-full pb-14 pt-28 sm:pb-20 sm:pt-32">
        <div className="reveal flex flex-wrap items-center gap-3">
          <span className="rounded-sm bg-brass px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.18em] text-ink uppercase">
            Available for roles
          </span>
          <span className="eyebrow text-white/70">
            {profile.title} · Mumbai
          </span>
        </div>

        <h1 className="reveal reveal-delay-1 mt-6 max-w-5xl font-display text-[clamp(3.8rem,13vw,8.2rem)] leading-[0.86] font-semibold tracking-[-0.05em] text-white">
          {profile.firstName}
          <span className="block text-ember">{profile.lastName}</span>
        </h1>

        <p className="reveal reveal-delay-2 mt-8 max-w-xl text-lg leading-relaxed text-white/88 sm:text-xl">
          {profile.tagline}
        </p>

        <div className="reveal reveal-delay-2 mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-signal px-5 py-3.5 font-display text-sm font-semibold text-white transition hover:bg-signal-deep"
          >
            See the work
            <ArrowDownRight className="size-4" />
          </a>
          <a
            href="#signal"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/10 px-5 py-3.5 font-display text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/18"
          >
            Play with 3D
          </a>
        </div>

        <div className="reveal reveal-delay-3 mt-12 overflow-hidden border-y border-white/15 py-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div
            className="flex w-max gap-10 whitespace-nowrap font-mono text-xs tracking-[0.22em] text-white/55 uppercase"
            style={{ animation: "marquee 28s linear infinite" }}
          >
            {[
              "Python",
              "Django",
              "Flask",
              "React",
              "MySQL",
              "REST APIs",
              "Pandas",
              "Automation",
              "Python",
              "Django",
              "Flask",
              "React",
              "MySQL",
              "REST APIs",
              "Pandas",
              "Automation",
            ].map((item, index) => (
              <span key={`${item}-${index}`} className="inline-flex items-center gap-10">
                {item}
                <span className="text-brass">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
