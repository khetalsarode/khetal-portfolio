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
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-[calc(0.75rem+env(safe-area-inset-top))]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-center px-3 sm:px-6">
          <div
            className={cn(
              "pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full border border-purple-300/20 bg-[#12081f]/75 px-3 py-2 shadow-[0_10px_50px_rgba(88,28,135,0.35)] backdrop-blur-xl transition duration-500 sm:px-4",
              brandReady ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
            )}
          >
            <div className="flex min-w-0 items-center gap-2">
              <KsLogo className="size-7" />
              <p className="truncate font-mono text-xs text-purple-100/90 sm:text-sm">
                {`< ${profile.firstName.toLowerCase()}_dev >`}
              </p>
            </div>

            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Primary"
            >
              {stages.map((stage, index) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => onJump(index)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition",
                    activeIndex === index
                      ? "bg-purple-500/25 text-fuchsia-200"
                      : "text-purple-100/60 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {stage.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={profile.resumeHref}
                download
                className="hidden rounded-full border border-purple-300/25 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-purple-500/20 sm:inline-flex"
              >
                ↓ Resume
              </a>
              <button
                type="button"
                className="rounded-full border border-purple-300/25 bg-white/5 px-3 py-1.5 text-xs font-medium text-white lg:hidden"
                onClick={() => setOpen((value) => !value)}
              >
                {open ? "Close" : "Menu"}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 pb-3 sm:px-6 sm:pb-4">
          <p className="shrink-0 font-mono text-[0.7rem] text-purple-200/70 sm:text-xs">
            {stages[activeIndex]?.label} · {activeIndex + 1}/{totalPages}
          </p>
          <div className="h-0.5 min-w-0 flex-1 max-w-[10rem] overflow-hidden rounded-full bg-white/10 sm:max-w-xs">
            <div
              className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-300 transition-[width] duration-300"
              style={{ width: `${((activeIndex + 1) / totalPages) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 bg-[#05010d]/96 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex h-14 max-w-md items-center justify-between px-4 pt-[env(safe-area-inset-top)]">
            <p className="font-mono text-sm text-purple-200/70">Navigate</p>
            <button
              type="button"
              className="rounded-full border border-purple-300/25 px-3 py-1.5 text-xs text-white"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
          <div className="mx-auto flex max-h-[calc(100svh-4rem)] max-w-md flex-col gap-1 overflow-y-auto px-4 pb-8">
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                type="button"
                className={cn(
                  "rounded-xl px-4 py-3 text-left font-display text-base font-semibold",
                  activeIndex === index
                    ? "bg-purple-500/20 text-fuchsia-200"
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
