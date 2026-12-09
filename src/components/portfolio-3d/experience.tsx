"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ContentScroller } from "@/components/portfolio-3d/content-scroller";
import { Hud } from "@/components/portfolio-3d/hud";
import { StageAside } from "@/components/portfolio-3d/stage-aside";
import { World } from "@/components/portfolio-3d/world";
import { profile, totalPages } from "@/components/portfolio-3d/sections-data";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";

export function Portfolio3DExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    setReady(true);
    return () => media.removeEventListener("change", update);
  }, []);

  const onProgress = useCallback((_progress: number, index: number) => {
    setActiveIndex(index);
  }, []);

  const onJump = useCallback((pageIndex: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    const top = (pageIndex / Math.max(1, totalPages - 1)) * max;
    el.scrollTo({ top, behavior: "smooth" });
  }, []);

  if (!ready) {
    return <div className="min-h-svh bg-[#0a1017]" />;
  }

  if (reducedMotion) {
    return (
      <div className="min-h-svh overflow-auto bg-[#0a1017] px-5 py-16 text-white">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-semibold">{profile.name}</h1>
          <p className="mt-3 text-slate-300">{profile.tagline}</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex rounded-md bg-teal-400 px-4 py-3 text-sm font-semibold text-slate-950"
          >
            {profile.email}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-svh w-full overflow-hidden bg-[#0a1017]">
      <div className="pointer-events-none absolute inset-0 z-0">
        <Canvas
          className="h-full w-full"
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.15, 5.4], fov: 42, near: 0.1, far: 60 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
          onCreated={() => {
            portfolioScroll.progress = 0;
          }}
        >
          <Suspense fallback={null}>
            <World />
          </Suspense>
        </Canvas>
      </div>

      <Hud activeIndex={activeIndex} onJump={onJump} />

      <div className="absolute inset-0 z-10">
        <div className="mx-auto grid h-full max-w-6xl grid-cols-1 gap-4 px-4 pt-[4.5rem] pb-12 sm:gap-5 sm:px-6 lg:max-w-7xl lg:grid-cols-[minmax(0,1.2fr)_minmax(17.5rem,0.88fr)] lg:gap-5 xl:gap-6 xl:px-8">
          <div className="min-h-0">
            <ContentScroller onProgress={onProgress} scrollerRef={scrollerRef} />
          </div>
          <div className="hidden min-h-0 lg:block">
            <StageAside activeIndex={activeIndex} />
          </div>
        </div>
      </div>
    </div>
  );
}
