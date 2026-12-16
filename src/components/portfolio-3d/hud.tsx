"use client";

import { Moon, Sun, TerminalSquare } from "lucide-react";
import { useEffect, useState } from "react";
import { KsLogo } from "@/components/ks-logo";
import { profile, stages, totalPages } from "@/components/portfolio-3d/sections-data";
import { useTheme } from "@/components/theme-provider";
import { cn } from "cn";

type HudProps = {
  onJump: (pageIndex: number) => void;
  activeIndex: number;
  brandReady?: boolean;
  onOpenTerminal?: () => void;
};

export function Hud({
  onJump,
  activeIndex,
  brandReady = true,
  onOpenTerminal,
}: HudProps) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setOpen(false);
  }, [activeIndex]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-[calc(0.75rem+env(safe-area-inset-top))]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-center px-3 sm:px-6">
          <div
            className={cn(
              "theme-hud pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full border px-3 py-2 backdrop-blur-xl transition duration-500 sm:px-4",
              brandReady ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
            )}
          >
            <div className="flex min-w-0 items-center gap-2">
              <KsLogo className="size-7" />
              <p className="theme-muted truncate font-mono text-xs sm:text-sm">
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
                      ? "bg-purple-500/25 text-fuchsia-700 dark:text-fuchsia-200"
                      : "theme-soft hover:bg-purple-500/10 hover:text-[var(--pf-text)]"
                  )}
                >
                  {stage.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {onOpenTerminal ? (
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex size-8 items-center justify-center rounded-full border border-[var(--pf-border)] bg-purple-500/5 text-[var(--pf-text)] transition hover:bg-purple-500/15"
                  aria-label="Open developer terminal"
                  title="Terminal (`)"
                >
                  <TerminalSquare className="size-3.5" aria-hidden />
                </button>
              ) : null}
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex size-8 items-center justify-center rounded-full border border-[var(--pf-border)] bg-purple-500/5 text-[var(--pf-text)] transition hover:bg-purple-500/15"
                aria-label={
                  theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
                }
                title={theme === "dark" ? "Light theme" : "Dark theme"}
              >
                {theme === "dark" ? (
                  <Sun className="size-3.5" aria-hidden />
                ) : (
                  <Moon className="size-3.5" aria-hidden />
                )}
              </button>
              <a
                href={profile.resumeHref}
                download
                className="theme-text hidden rounded-full border border-[var(--pf-border)] bg-purple-500/5 px-3 py-1.5 text-xs font-medium transition hover:bg-purple-500/15 sm:inline-flex"
              >
                ↓ Resume
              </a>
              <button
                type="button"
                className="theme-text rounded-full border border-[var(--pf-border)] bg-purple-500/5 px-3 py-1.5 text-xs font-medium lg:hidden"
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
          <p className="theme-soft shrink-0 font-mono text-[0.7rem] sm:text-xs">
            {stages[activeIndex]?.label} · {activeIndex + 1}/{totalPages}
          </p>
          <div className="h-0.5 min-w-0 flex-1 max-w-[10rem] overflow-hidden rounded-full bg-purple-500/15 sm:max-w-xs">
            <div
              className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 transition-[width] duration-300"
              style={{ width: `${((activeIndex + 1) / totalPages) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {open ? (
        <div className="theme-shell fixed inset-0 z-50 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex h-14 max-w-md items-center justify-between px-4 pt-[env(safe-area-inset-top)]">
            <p className="theme-soft font-mono text-sm">Navigate</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex size-8 items-center justify-center rounded-full border border-[var(--pf-border)] text-[var(--pf-text)]"
                aria-label={
                  theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
                }
              >
                {theme === "dark" ? (
                  <Sun className="size-3.5" aria-hidden />
                ) : (
                  <Moon className="size-3.5" aria-hidden />
                )}
              </button>
              <button
                type="button"
                className="theme-text rounded-full border border-[var(--pf-border)] px-3 py-1.5 text-xs"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
          <div className="mx-auto flex max-h-[calc(100svh-4rem)] max-w-md flex-col gap-1 overflow-y-auto px-4 pb-8">
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                type="button"
                className={cn(
                  "rounded-xl px-4 py-3 text-left font-display text-base font-semibold",
                  activeIndex === index
                    ? "bg-purple-500/20 text-fuchsia-700 dark:text-fuchsia-200"
                    : "theme-text hover:bg-purple-500/10"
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
