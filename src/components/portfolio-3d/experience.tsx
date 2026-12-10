"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ContentScroller } from "@/components/portfolio-3d/content-scroller";
import { Hud } from "@/components/portfolio-3d/hud";
import { LogoReveal } from "@/components/portfolio-3d/logo-reveal";
import {
  MobileAnalysisSheet,
  StageAside,
} from "@/components/portfolio-3d/stage-aside";
import { StageSpine } from "@/components/portfolio-3d/stage-spine";
import { profile, totalPages } from "@/components/portfolio-3d/sections-data";

const SceneCanvas = dynamic(
  () =>
    import("@/components/portfolio-3d/scene-canvas").then(
      (mod) => mod.SceneCanvas
    ),
  { ssr: false, loading: () => null }
);

export function Portfolio3DExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [ready, setReady] = useState(false);
  const [mountScene, setMountScene] = useState(false);
  const [brandReady, setBrandReady] = useState(false);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const updateMotion = () => setReducedMotion(motion.matches);
    const updateDesktop = () => setIsDesktop(desktop.matches);
    updateMotion();
    updateDesktop();
    motion.addEventListener("change", updateMotion);
    desktop.addEventListener("change", updateDesktop);
    setReady(true);
    return () => {
      motion.removeEventListener("change", updateMotion);
      desktop.removeEventListener("change", updateDesktop);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (reducedMotion) {
      setBrandReady(true);
      return;
    }

    let cancelled = false;
    const timeoutId = window.setTimeout(() => {
      if (!cancelled) setMountScene(true);
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [ready, reducedMotion]);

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

  const onBrandComplete = useCallback(() => {
    setBrandReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-[#0a1017]">
        <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-teal-400/80" />
        </div>
      </div>
    );
  }

  if (reducedMotion) {
    return (
      <div className="min-h-svh overflow-auto bg-[#0a1017] px-4 py-14 text-white sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            {profile.tagline}
          </p>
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
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(45,212,191,0.12),transparent_55%),radial-gradient(ellipse_at_30%_70%,rgba(56,189,248,0.08),transparent_50%),#0a1017]">
        {mountScene ? <SceneCanvas isDesktop={isDesktop} /> : null}
      </div>

      {!brandReady ? <LogoReveal onComplete={onBrandComplete} /> : null}

      <Hud
        activeIndex={activeIndex}
        onJump={onJump}
        brandReady={brandReady}
      />
      <StageSpine activeIndex={activeIndex} onJump={onJump} />

      <div className="absolute inset-0 z-10">
        <div
          className={
            isDesktop
              ? "grid h-full w-full grid-cols-[minmax(0,1.45fr)_minmax(20rem,0.7fr)] gap-4 px-4 pt-[4.25rem] pb-12 sm:gap-5 sm:px-6 lg:px-8 xl:gap-6 xl:px-10 2xl:grid-cols-[minmax(0,1.55fr)_minmax(22rem,0.65fr)] 2xl:px-12"
              : "mx-auto flex h-full w-full max-w-3xl flex-col px-3 pt-[4.25rem] pb-[4.75rem] sm:px-5 sm:pb-16"
          }
        >
          <div className="min-h-0 min-w-0 flex-1 md:pl-8 lg:pl-10">
            <ContentScroller
              onProgress={onProgress}
              scrollerRef={scrollerRef}
            />
          </div>
          {isDesktop ? (
            <div className="stage-panel-shell min-h-0 min-w-0">
              <StageAside activeIndex={activeIndex} />
            </div>
          ) : null}
        </div>
      </div>

      {!isDesktop ? <MobileAnalysisSheet activeIndex={activeIndex} /> : null}
    </div>
  );
}
