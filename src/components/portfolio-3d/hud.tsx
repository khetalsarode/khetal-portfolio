"use client";

import { useEffect, useState } from "react";
import { KsLogo } from "@/components/ks-logo";
import { profile, stages, totalPages } from "@/components/portfolio-3d/sections-data";
import { cn } from "cn";

type HudProps = {
  onJump: (pageIndex: number) => void;
  activeIndex: number;
  brandReady?: boolean;
};

export function Hud({ onJump, activeIndex, brandReady = true }: HudProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [activeIndex]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-[#0a1017]/55 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="flex h-14 w-full items-center justify-between gap-3 px-3 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div
            className={cn(
              "pointer-events-auto flex min-w-0 items-center gap-2.5 transition duration-500",
              brandReady ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
            )}
          >
            <KsLogo className="size-8" />
            <p className="truncate font-display text-sm font-semibold tracking-tight text-white">
              {profile.name}
            </p>
          </div>
          <nav
            className="pointer-events-auto hidden items-center gap-3 xl:flex xl:gap-4"
            aria-label="Primary"
          >
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => onJump(index)}
                className={cn(
                  "whitespace-nowrap text-xs font-medium transition",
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
            className="pointer-events-auto rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white xl:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)]">
        <div className="flex w-full items-center justify-between gap-3 px-3 pb-3 sm:gap-4 sm:px-6 sm:pb-4 lg:px-8 xl:px-10 2xl:px-12">
          <p className="shrink-0 text-[0.7rem] text-slate-400 sm:text-xs">
            {stages[activeIndex]?.label} · {activeIndex + 1}/{totalPages}
          </p>
          <div className="h-0.5 min-w-0 flex-1 max-w-[10rem] overflow-hidden rounded-full bg-white/10 sm:max-w-xs">
            <div
              className="h-full bg-teal-400 transition-[width] duration-300"
              style={{ width: `${((activeIndex + 1) / totalPages) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 bg-[#0a1017]/96 backdrop-blur-md xl:hidden">
          <div className="mx-auto flex h-14 max-w-md items-center justify-between px-4 pt-[env(safe-area-inset-top)] sm:px-5">
            <p className="text-sm text-slate-400">Navigate</p>
            <button
              type="button"
              className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
          <div className="mx-auto flex max-h-[calc(100svh-4rem)] max-w-md flex-col gap-1 overflow-y-auto px-4 pb-8 sm:px-5">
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
