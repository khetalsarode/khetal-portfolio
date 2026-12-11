"use client";

import { useEffect, useState } from "react";
import { KsLogo } from "@/components/ks-logo";

const LOGS = [
  "> initializing web universe...",
  "> loading dimensions...",
  "> compiling portfolio modules...",
  "> hydrating developer profile...",
  "> ready.",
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
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#05010d] px-5 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.16),transparent_55%)]" />
      <div className="relative w-full max-w-md text-left">
        <div className="mb-6 flex items-center gap-3">
          <KsLogo className="size-12 sm:size-14" title="Khetal Sarode logo" />
          <div>
            <p className="font-mono text-xs text-purple-200/80 sm:text-sm">
              {"< khetal_dev >"}
            </p>
            <p className="mt-0.5 font-mono text-[0.65rem] text-purple-200/45">
              // boot sequence
            </p>
          </div>
        </div>

        <div className="mb-6 space-y-1.5 font-mono text-[0.7rem] text-white/55 sm:text-xs">
          {LOGS.slice(0, logCount).map((line) => (
            <p key={line}>
              <span className="text-purple-300/80">task </span>
              {line}
            </p>
          ))}
        </div>

        <p className="font-display text-6xl font-semibold tracking-tight text-white tabular-nums sm:text-7xl">
          {String(progress).padStart(3, "0")}
        </p>
        <div className="mt-5 h-px overflow-hidden bg-white/15">
          <div
            className="h-full bg-white transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
