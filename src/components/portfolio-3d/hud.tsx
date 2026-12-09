"use client";

import { useEffect, useState } from "react";
import { profile, stages, totalPages } from "@/components/portfolio-3d/sections-data";
import { cn } from "cn";

type HudProps = {
  onJump: (pageIndex: number) => void;
  activeIndex: number;
};

export function Hud({ onJump, activeIndex }: HudProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [activeIndex]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <p className="pointer-events-auto rounded-sm bg-[#070b10]/55 px-2 py-1 font-display text-sm font-semibold tracking-tight text-white backdrop-blur-sm sm:text-base">
            {profile.firstName}
            <span className="text-[#c9852d]"> / </span>
            <span className="text-[#ffb454]">{profile.lastName}</span>
          </p>
          <div className="pointer-events-auto flex items-center gap-3">
            <p className="hidden rounded-sm bg-[#070b10]/45 px-2 py-1 font-mono text-[0.65rem] tracking-[0.18em] text-white/55 uppercase backdrop-blur-sm sm:block">
              3D journey · scroll
            </p>
            <button
              type="button"
              className="rounded-sm border border-white/20 bg-[#070b10]/70 px-3 py-2 font-mono text-[0.65rem] tracking-[0.16em] text-white uppercase backdrop-blur-md lg:hidden"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Close" : "Sections"}
            </button>
          </div>
        </div>
      </header>

      <nav
        className="pointer-events-none fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
        aria-label="Section progress"
      >
        {stages.map((stage, index) => (
          <button
            key={stage.id}
            type="button"
            className="pointer-events-auto group flex items-center justify-end gap-3"
            onClick={() => onJump(index)}
            aria-label={`Go to ${stage.label}`}
          >
            <span
              className={cn(
                "rounded-sm bg-[#070b10]/50 px-1.5 py-0.5 font-mono text-[0.62rem] tracking-[0.16em] uppercase backdrop-blur-sm transition",
                activeIndex === index
                  ? "text-[#ffb454]"
                  : "text-white/0 group-hover:text-white/70"
              )}
            >
              {stage.label}
            </span>
            <span
              className={cn(
                "h-2.5 w-2.5 rounded-full border transition",
                activeIndex === index
                  ? "border-[#ffb454] bg-[#ffb454]"
                  : "border-white/40 bg-transparent group-hover:border-white"
              )}
            />
          </button>
        ))}
      </nav>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40">
        <div className="mx-auto flex w-full max-w-6xl items-end justify-between px-5 pb-5 sm:px-8">
          <p className="rounded-sm bg-[#070b10]/45 px-2 py-1 font-mono text-[0.65rem] tracking-[0.18em] text-white/50 uppercase backdrop-blur-sm">
            Stage {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(totalPages).padStart(2, "0")}
          </p>
          <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10 sm:w-56">
            <div
              className="h-full bg-gradient-to-r from-[#0f766e] to-[#c9852d] transition-[width] duration-300"
              style={{ width: `${((activeIndex + 1) / totalPages) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 bg-[#070b10]/94 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex h-16 max-w-md items-center justify-between px-5">
            <p className="font-mono text-xs tracking-[0.18em] text-white/60 uppercase">
              Sections
            </p>
            <button
              type="button"
              className="rounded-sm border border-white/20 px-3 py-2 font-mono text-[0.65rem] tracking-[0.16em] text-white uppercase"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
          <div className="mx-auto flex max-w-md flex-col gap-2 px-5 pb-8">
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                type="button"
                className={cn(
                  "rounded-sm border px-4 py-3 text-left font-display text-lg font-semibold",
                  activeIndex === index
                    ? "border-[#c9852d] bg-[#c9852d]/15 text-[#ffb454]"
                    : "border-white/15 text-white"
                )}
                onClick={() => {
                  onJump(index);
                  setOpen(false);
                }}
              >
                {stage.eyebrow}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
