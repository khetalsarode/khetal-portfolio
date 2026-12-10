"use client";

import { useEffect, useState } from "react";
import { KsLogo } from "@/components/ks-logo";
import { cn } from "cn";

type LogoRevealProps = {
  onComplete: () => void;
};

export function LogoReveal({ onComplete }: LogoRevealProps) {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit">("enter");

  useEffect(() => {
    const enterTimer = window.setTimeout(() => setPhase("hold"), 120);
    const exitTimer = window.setTimeout(() => setPhase("exit"), 1100);
    const doneTimer = window.setTimeout(() => onComplete(), 1680);

    return () => {
      window.clearTimeout(enterTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#0a1017]/72 backdrop-blur-sm transition-opacity duration-500",
        phase === "exit" ? "opacity-0" : "opacity-100"
      )}
      aria-hidden
    >
      <div
        className={cn(
          "logo-reveal-mark relative flex flex-col items-center gap-4",
          phase === "enter" && "logo-reveal-enter",
          phase === "hold" && "logo-reveal-hold",
          phase === "exit" && "logo-reveal-exit"
        )}
      >
        <div className="relative">
          <span className="loader-ring absolute inset-[-18%] rounded-full border border-teal-400/20" />
          <span className="loader-ring-delayed absolute inset-[-8%] rounded-full border border-sky-400/15" />
          <KsLogo className="relative size-28 drop-shadow-[0_28px_80px_rgba(45,212,191,0.35)] sm:size-32" />
        </div>
        <p className="font-display text-sm font-medium tracking-[0.22em] text-teal-200/90 uppercase">
          Khetal Sarode
        </p>
      </div>
    </div>
  );
}
