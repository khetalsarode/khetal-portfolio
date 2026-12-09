"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ContentScroller } from "@/components/portfolio-3d/content-scroller";
import { Hud } from "@/components/portfolio-3d/hud";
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
    return <div className="min-h-svh bg-[#070b10]" />;
  }

  if (reducedMotion) {
    return (
      <div className="min-h-svh overflow-auto bg-[#070b10] px-5 py-16 text-white">
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-xs tracking-[0.2em] text-[#ffb454] uppercase">
            Reduced motion
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold">
            {profile.name}
          </h1>
          <p className="mt-4 text-white/75">{profile.tagline}</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex rounded-sm bg-[#c9852d] px-4 py-3 font-display text-sm font-semibold text-[#101820]"
          >
            {profile.email}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-svh w-full overflow-hidden bg-[#070b10]">
      <div className="pointer-events-none absolute inset-0 z-0">
        <Canvas
          className="h-full w-full"
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.2, 5.5], fov: 45, near: 0.1, far: 60 }}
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
      <ContentScroller onProgress={onProgress} scrollerRef={scrollerRef} />
    </div>
  );
}
