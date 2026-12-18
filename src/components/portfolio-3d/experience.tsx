"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { CodeKeywords } from "@/components/portfolio-3d/code-keywords";
import { ContentScroller } from "@/components/portfolio-3d/content-scroller";
import { DevTerminal } from "@/components/portfolio-3d/dev-terminal";
import { Hud } from "@/components/portfolio-3d/hud";
import { ProfileLoader } from "@/components/portfolio-3d/profile-loader";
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
  const [terminalOpen, setTerminalOpen] = useState(false);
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
    const ids = [
      "intro",
      "about",
      "experience",
      "projects",
      "skills",
      "education",
      "voice",
      "contact",
    ];
    const stage = el.querySelector<HTMLElement>(
      `[data-stage="${ids[pageIndex] ?? ids[0]}"]`
    );
    if (!stage) return;
    setActiveIndex(pageIndex);
    const to = Math.max(0, stage.offsetTop);
    const from = el.scrollTop;
    el.style.scrollSnapType = "none";
    el.classList.remove("scroll-smooth");
    const duration = 620;
    const start = performance.now();
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      el.scrollTop = from + (to - from) * ease(t);
      if (t < 1) {
        window.requestAnimationFrame(step);
        return;
      }
      el.scrollTop = to;
      el.classList.add("scroll-smooth");
      el.style.scrollSnapType = "y proximity";
    };
    window.requestAnimationFrame(step);
  }, []);

  const onBrandComplete = useCallback(() => {
    setBrandReady(true);
  }, []);

  if (!ready) {
    return <ProfileLoader autoFinish={false} />;
  }

  if (reducedMotion) {
    return (
      <div className="theme-shell min-h-svh overflow-auto px-4 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">
            {profile.name}
          </h1>
          <p className="theme-muted mt-3 text-sm sm:text-base">
            {profile.tagline}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex rounded-full bg-purple-600 px-4 py-3 text-sm font-semibold text-white"
          >
            {profile.email}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="theme-shell relative h-svh w-full overflow-hidden">
      <div className="theme-veil pointer-events-none absolute inset-0 z-0">
        <div className="scene-atmosphere absolute inset-0">
          {mountScene ? <SceneCanvas isDesktop={isDesktop} /> : null}
          {brandReady ? <CodeKeywords /> : null}
        </div>
        {/* Soft reading scrim so copy stays above the motion */}
        <div className="scene-reading-scrim absolute inset-0" aria-hidden />
      </div>

      {!brandReady ? <ProfileLoader onComplete={onBrandComplete} /> : null}

      <Hud
        activeIndex={activeIndex}
        onJump={onJump}
        brandReady={brandReady}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <StageSpine activeIndex={activeIndex} onJump={onJump} />

      <div
        className={`absolute inset-0 z-10 transition-opacity duration-700 ${
          brandReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={
            isDesktop
              ? activeIndex === 0
                ? "mx-auto flex h-full w-full max-w-6xl flex-col px-4 pt-[4.25rem] pb-12 sm:px-6 lg:px-8 xl:px-10"
                : "grid h-full w-full grid-cols-[minmax(0,1.45fr)_minmax(20rem,0.7fr)] gap-4 px-4 pt-[4.25rem] pb-12 sm:gap-5 sm:px-6 lg:px-8 xl:gap-6 xl:px-10 2xl:grid-cols-[minmax(0,1.55fr)_minmax(22rem,0.65fr)] 2xl:px-12"
              : "mx-auto flex h-full w-full max-w-3xl flex-col px-3 pt-[4.25rem] pb-[4.75rem] sm:px-5 sm:pb-16"
          }
        >
          <div className="min-h-0 min-w-0 flex-1 md:pl-8 lg:pl-10">
            <ContentScroller
              onProgress={onProgress}
              scrollerRef={scrollerRef}
              activeIndex={activeIndex}
            />
          </div>
          {isDesktop && activeIndex > 0 ? (
            <div className="stage-panel-shell min-h-0 min-w-0">
              <StageAside activeIndex={activeIndex} />
            </div>
          ) : null}
        </div>
      </div>

      {!isDesktop ? <MobileAnalysisSheet activeIndex={activeIndex} /> : null}
      <DevTerminal
        onJump={onJump}
        brandReady={brandReady}
        open={terminalOpen}
        onOpenChange={setTerminalOpen}
      />
    </div>
  );
}
