"use client";

import { useEffect, useState } from "react";
import { KsLogo } from "@/components/ks-logo";

const LOGS = [
  "> opening developer story...",
  "> loading prologue...",
  "> binding career chapters...",
  "> hydrating profile scenes...",
  "> ready to begin.",
] as const;

type ProfileLoaderProps = {
  onComplete?: () => void;
  autoFinish?: boolean;
};

export function ProfileLoader({
  onComplete,
  autoFinish = true,
}: ProfileLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [logCount, setLogCount] = useState(1);

  useEffect(() => {
    const progressTimer = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 100) return 100;
        return Math.min(value + 5 + Math.floor(Math.random() * 7), 100);
      });
    }, 55);

    const logTimer = window.setInterval(() => {
      setLogCount((value) => Math.min(value + 1, LOGS.length));
    }, 240);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(logTimer);
    };
  }, []);

  useEffect(() => {
    if (!autoFinish || progress < 100 || !onComplete) return;
    const id = window.setTimeout(() => onComplete(), 280);
    return () => window.clearTimeout(id);
  }, [autoFinish, onComplete, progress]);

  return (
    <div className="theme-shell fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-5">
      <div className="theme-veil pointer-events-none absolute inset-0" />
      <div className="relative w-full max-w-md text-left">
        <div className="mb-6 flex items-center gap-3">
          <KsLogo className="size-12 sm:size-14" title="Khetal Sarode logo" />
          <div>
            <p className="theme-muted font-mono text-xs sm:text-sm">
              {"< khetal_dev >"}
            </p>
            <p className="theme-faint mt-0.5 font-mono text-[0.65rem]">
              // story boot sequence
            </p>
          </div>
        </div>

        <div className="theme-soft mb-6 space-y-1.5 font-mono text-[0.7rem] sm:text-xs">
          {LOGS.slice(0, logCount).map((line) => (
            <p key={line}>
              <span className="text-purple-700 dark:text-purple-300/80">task </span>
              {line}
            </p>
          ))}
        </div>

        <p className="theme-text font-display text-6xl font-semibold tracking-tight tabular-nums sm:text-7xl">
          {String(progress).padStart(3, "0")}
        </p>
        <div className="mt-5 h-px overflow-hidden bg-purple-500/20">
          <div
            className="h-full bg-[var(--pf-text)] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
