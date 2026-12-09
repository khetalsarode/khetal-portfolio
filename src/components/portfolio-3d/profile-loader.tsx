"use client";

import { useEffect, useState } from "react";

const STATUS_STEPS = [
  "Initializing workspace",
  "Loading 3D scene",
  "Preparing roadmap stages",
  "Almost ready",
] as const;

export function ProfileLoader() {
  const [progress, setProgress] = useState(8);
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    const progressTimer = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 92) return value;
        const next = value + Math.random() * 7 + 2;
        return Math.min(next, 92);
      });
    }, 280);

    const statusTimer = window.setInterval(() => {
      setStatusIndex((value) => (value + 1) % STATUS_STEPS.length);
    }, 900);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(statusTimer);
    };
  }, []);

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#0a1017] px-6 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/5 blur-3xl" />
        <div className="absolute top-[42%] left-[46%] size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/10 blur-2xl" />
      </div>

      <div className="relative w-full max-w-sm">
        <div className="mx-auto flex size-20 items-center justify-center">
          <span className="loader-ring absolute size-20 rounded-full border border-teal-400/25" />
          <span className="loader-ring-delayed absolute size-[4.75rem] rounded-full border border-sky-400/20" />
          <span className="relative flex size-14 items-center justify-center rounded-2xl border border-white/10 bg-[#121a24]/90 font-display text-lg font-semibold tracking-tight text-teal-300 shadow-[0_20px_60px_-30px_rgba(45,212,191,0.55)]">
            KS
          </span>
        </div>

        <p className="mt-8 text-center font-display text-xl font-semibold tracking-tight text-white">
          Loading profile
        </p>
        <p className="mt-2 text-center text-sm text-slate-400">
          {STATUS_STEPS[statusIndex]}
        </p>

        <div className="mt-8">
          <div className="mb-2 flex items-center justify-between text-[0.7rem] tracking-wide text-slate-400">
            <span>Progress</span>
            <span className="font-medium text-teal-300">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 via-teal-300 to-sky-400 transition-[width] duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {STATUS_STEPS.map((step, index) => (
            <span
              key={step}
              className={`h-1.5 w-6 rounded-full transition ${
                index <= statusIndex ? "bg-teal-400" : "bg-white/15"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
