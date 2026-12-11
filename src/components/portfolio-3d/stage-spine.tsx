"use client";

import { stages } from "@/components/portfolio-3d/sections-data";
import { cn } from "cn";

type StageSpineProps = {
  activeIndex: number;
  onJump: (pageIndex: number) => void;
};

export function StageSpine({ activeIndex, onJump }: StageSpineProps) {
  return (
    <nav
      aria-label="Stage roadmap"
      className="pointer-events-none fixed top-1/2 left-2 z-30 hidden -translate-y-1/2 md:left-3 md:flex lg:left-4"
    >
      <div className="pointer-events-auto relative flex flex-col items-center gap-0 py-2">
        <span
          className="absolute top-3 bottom-3 w-px bg-gradient-to-b from-fuchsia-400/70 via-white/15 to-white/5"
          aria-hidden
        />
        <span
          className="absolute top-3 w-px bg-fuchsia-300/90 transition-[height] duration-500 ease-out"
          style={{
            height: `calc(${(activeIndex / Math.max(stages.length - 1, 1)) * 100}% - 0.5rem)`,
          }}
          aria-hidden
        />

        {stages.map((stage, index) => {
          const reached = index <= activeIndex;
          const current = index === activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onJump(index)}
              className="group relative z-10 flex h-9 w-9 items-center justify-center"
              title={stage.label}
              aria-current={current ? "true" : undefined}
            >
              <span
                className={cn(
                  "size-2.5 rounded-full border transition duration-300",
                  current
                    ? "scale-125 border-fuchsia-200 bg-fuchsia-300 shadow-[0_0_0_4px_rgba(168,85,247,0.22)]"
                    : reached
                      ? "border-fuchsia-400/70 bg-fuchsia-400/80"
                      : "border-white/25 bg-[#05010d] group-hover:border-fuchsia-300/60"
                )}
              />
              <span
                className={cn(
                  "pointer-events-none absolute left-10 whitespace-nowrap rounded-md border px-2 py-1 text-[0.65rem] font-medium opacity-0 transition group-hover:opacity-100",
                  current
                    ? "border-fuchsia-400/30 bg-[#12081f]/95 text-fuchsia-200"
                    : "border-white/10 bg-[#12081f]/95 text-purple-200/70"
                )}
              >
                {stage.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
