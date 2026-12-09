"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight, MapPin } from "lucide-react";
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
          className="h-full w-full scale-105 object-cover"
          style={{ animation: "drift 14s ease-in-out infinite" }}
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,18,26,0.72)_0%,rgba(6,18,26,0.52)_38%,rgba(6,18,26,0.9)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-30 mix-blend-soft-light harbor-grid"
          aria-hidden
        />
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] lg:block"
        aria-hidden
      >
        <HarborCanvas
          className="h-full w-full opacity-90"
          accent="hero"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06121a]/85 via-transparent to-transparent" />
      </div>

      <div className="section-shell relative z-10 w-full pb-16 pt-28 sm:pb-20 sm:pt-32">
        <p className="reveal text-sm font-medium tracking-[0.2em] text-teal-100 uppercase">
          {profile.title} · {profile.location}
        </p>

        <h1 className="reveal reveal-delay-1 mt-5 max-w-4xl font-display text-[clamp(3.6rem,12vw,7rem)] leading-[0.9] tracking-[-0.035em] text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          {profile.name}
        </h1>

        <p className="reveal reveal-delay-2 mt-6 max-w-xl text-base leading-relaxed text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] sm:text-lg">
          {profile.tagline}
        </p>

        <div className="reveal reveal-delay-3 mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-signal px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-[#086057] hover:shadow-[0_12px_30px_-12px_rgba(11,111,102,0.8)]"
          >
            View selected work
            <ArrowDownRight className="size-4" />
          </a>
          <a
            href="#signal"
            className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/18"
          >
            Explore 3D signal
          </a>
        </div>

        <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-5 text-sm text-white/80">
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-4 text-teal-200" />
            Open to opportunities from Mumbai
          </span>
          <span className="hidden h-4 w-px bg-white/25 sm:block" />
          <div className="flex items-center gap-4">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              GitHub
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
