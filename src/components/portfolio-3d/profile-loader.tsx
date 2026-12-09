"use client";

import { useEffect, useState } from "react";

const STATUS_STEPS = [
  "Booting interface",
  "Preparing stages",
  "Almost ready",
] as const;

export function ProfileLoader() {
  const [progress, setProgress] = useState(18);
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    const progressTimer = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 94) return value;
        return Math.min(value + 10 + Math.random() * 8, 94);
      });
    }, 140);

    const statusTimer = window.setInterval(() => {
      setStatusIndex((value) => (value + 1) % STATUS_STEPS.length);
    }, 420);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(statusTimer);
    };
  }, []);

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#0a1017] px-6 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 size-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/5 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        <div className="mx-auto flex size-16 items-center justify-center sm:size-20">
          <span className="loader-ring absolute size-16 rounded-full border border-teal-400/25 sm:size-20" />
          <span className="loader-ring-delayed absolute size-14 rounded-full border border-sky-400/20 sm:size-[4.75rem]" />
          <span className="relative flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-[#121a24]/90 font-display text-base font-semibold tracking-tight text-teal-300 sm:size-14 sm:text-lg">
            KS
          </span>
        </div>

        <p className="mt-7 text-center font-display text-lg font-semibold tracking-tight text-white sm:mt-8 sm:text-xl">
          Loading profile
        </p>
        <p className="mt-2 text-center text-sm text-slate-400">
          {STATUS_STEPS[statusIndex]}
        </p>

        <div className="mt-7 sm:mt-8">
          <div className="mb-2 flex items-center justify-between text-[0.7rem] tracking-wide text-slate-400">
            <span>Progress</span>
            <span className="font-medium text-teal-300">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 via-teal-300 to-sky-400 transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
