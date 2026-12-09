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
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-[#0a1017]/55 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <p className="pointer-events-auto font-display text-sm font-semibold tracking-tight text-white">
            {profile.name}
          </p>
          <nav className="pointer-events-auto hidden items-center gap-5 lg:flex" aria-label="Primary">
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => onJump(index)}
                className={cn(
                  "text-xs font-medium transition",
                  activeIndex === index
                    ? "text-teal-300"
                    : "text-slate-400 hover:text-white"
                )}
              >
                {stage.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            className="pointer-events-auto rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white lg:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 pb-4 sm:px-8">
          <p className="text-xs text-slate-400">
            {stages[activeIndex]?.label} · {activeIndex + 1}/{totalPages}
          </p>
          <div className="h-0.5 flex-1 max-w-xs overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-teal-400 transition-[width] duration-300"
              style={{ width: `${((activeIndex + 1) / totalPages) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 bg-[#0a1017]/96 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex h-14 max-w-md items-center justify-between px-5">
            <p className="text-sm text-slate-400">Navigate</p>
            <button
              type="button"
              className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
          <div className="mx-auto flex max-w-md flex-col gap-1 px-5 pb-8">
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                type="button"
                className={cn(
                  "rounded-md px-4 py-3 text-left font-display text-base font-semibold",
                  activeIndex === index
                    ? "bg-teal-400/10 text-teal-300"
                    : "text-white hover:bg-white/5"
                )}
                onClick={() => {
                  onJump(index);
                  setOpen(false);
                }}
              >
                {stage.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
