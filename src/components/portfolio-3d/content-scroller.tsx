"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArchitectureTour } from "@/components/portfolio-3d/architecture-tour";
import { HeroOrbit } from "@/components/portfolio-3d/hero-orbit";
import {
  profile,
  stageIndex,
  totalPages,
} from "@/components/portfolio-3d/sections-data";
import {
  portfolioScroll,
  pulseWarp,
} from "@/components/portfolio-3d/scroll-store";
import {
  isStageScrollAnimating,
  nearestStageIndex,
  scrollToStage,
  stageScrollTargetIndex,
} from "@/components/portfolio-3d/scroll-to-stage";
import {
  StageTypingProvider,
  TypeLines,
  TypeText,
  typeDelay,
} from "@/components/portfolio-3d/type-text";
import { cn } from "cn";

const ROLES = ["Python Developer", "Full-stack Developer", "Data Engineer"] as const;

function Panel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "theme-panel panel-scroll h-full max-h-[calc(100svh-9.5rem)] w-full overflow-y-auto overscroll-contain rounded-2xl border p-4 pb-24 backdrop-blur-xl sm:max-h-[calc(100svh-8rem)] sm:p-6 sm:pb-20 md:p-8 lg:max-h-[calc(100svh-7.5rem)] lg:p-8 lg:pb-8",
        className
      )}
    >
      {children}
    </div>
  );
}

function Stage({
  id,
  children,
  active = false,
}: {
  id: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const activeRef = useRef(active);
  activeRef.current = active;
  const [visible, setVisible] = useState(active);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Active stage stays lit during programmatic jumps (ratio is low mid-flight)
        if (activeRef.current) {
          setVisible(true);
          return;
        }
        if (entry.isIntersecting && entry.intersectionRatio >= 0.42) {
          setVisible(true);
        } else if (entry.intersectionRatio < 0.12) {
          setVisible(false);
        }
      },
      { threshold: [0.12, 0.42, 0.6] }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    setVisible(true);
  }, [active]);

  return (
    <section
      ref={ref}
      id={id}
      data-stage={id}
      className="flex min-h-full w-full snap-start snap-always items-stretch py-2 sm:py-3 lg:items-center lg:py-4"
    >
      <StageTypingProvider active={visible}>
        <div
          className={cn("stage-reveal w-full", visible ? "is-visible" : "")}
        >
          {children}
        </div>
      </StageTypingProvider>
    </section>
  );
}

function Roadmap({ children }: { children: React.ReactNode }) {
  return <div className="relative mt-8 ml-2 sm:ml-3">{children}</div>;
}

function RoadmapItem({
  index,
  title,
  meta,
  subtitle,
  detail,
  children,
  isLast = false,
  highlighted = false,
}: {
  index: number;
  title: string;
  meta?: string;
  subtitle?: string;
  detail?: string;
  children?: React.ReactNode;
  isLast?: boolean;
  highlighted?: boolean;
}) {
  return (
    <div className="relative grid grid-cols-[28px_1fr] gap-4 pb-8 last:pb-0 sm:grid-cols-[36px_1fr] sm:gap-5">
      <div className="relative flex justify-center">
        {!isLast ? (
          <span
            className="absolute top-7 bottom-[-8px] w-px bg-gradient-to-b from-fuchsia-400/80 via-purple-400/30 to-white/10"
            aria-hidden
          />
        ) : null}
        <span className="theme-surface-solid relative z-10 mt-1 flex size-7 items-center justify-center rounded-full border border-fuchsia-400/50 text-[0.65rem] font-semibold text-fuchsia-700 shadow-[0_0_0_4px_rgba(168,85,247,0.12)] dark:text-fuchsia-200 sm:size-8">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div
        className={cn(
          "rounded-xl border p-4 transition sm:p-5",
          highlighted
            ? "border-fuchsia-400/50 bg-fuchsia-500/10"
            : "border-purple-300/15 bg-white/[0.03]"
        )}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <TypeText
            as="h3"
            text={title}
            delay={typeDelay(index, 260, 160)}
            cps={46}
            className="theme-text font-display text-lg font-semibold sm:text-xl"
          />
          {meta ? (
            <TypeText
              as="p"
              text={meta}
              delay={typeDelay(index, 360, 160)}
              cps={40}
              caret={false}
            className="theme-soft text-xs font-medium"
            />
          ) : null}
        </div>
        {subtitle ? (
          <TypeText
            as="p"
            text={subtitle}
            delay={typeDelay(index, 420, 160)}
            cps={42}
            caret={false}
            className="mt-1 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300"
          />
        ) : null}
        {detail ? (
          <TypeText
            as="p"
            text={detail}
            delay={typeDelay(index, 480, 160)}
            cps={40}
            caret={false}
            className="theme-faint mt-1 text-sm"
          />
        ) : null}
        {children}
      </div>
    </div>
  );
}

function skillMatches(selected: string | null, skills: readonly string[]) {
  if (!selected) return true;
  const needle = selected.toLowerCase();
  return skills.some((skill) => {
    const value = skill.toLowerCase();
    return (
      value === needle ||
      value.includes(needle) ||
      needle.includes(value) ||
      (needle === "reactjs" && value.includes("react")) ||
      (needle === "ml" && value.includes("logistic")) ||
      (needle === "logistic regression" && value === "ml") ||
      (needle === "analytics" &&
        (value.includes("pandas") ||
          value.includes("tableau") ||
          value.includes("power bi"))) ||
      (needle === "data automation" &&
        (value.includes("python") || value.includes("sql"))) ||
      (needle === "api design" && value.includes("rest"))
    );
  });
}

type ContentScrollerProps = {
  onProgress: (progress: number, index: number) => void;
  scrollerRef: React.MutableRefObject<HTMLDivElement | null>;
  activeIndex?: number;
  onProjectChange?: (projectName: string) => void;
};

export function ContentScroller({
  onProgress,
  scrollerRef,
  activeIndex = 0,
  onProjectChange,
}: ContentScrollerProps) {
  const localRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef(activeIndex);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string>(
    profile.projects[0]?.name ?? ""
  );
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const filteredProjects = useMemo(
    () =>
      profile.projects.filter((project) =>
        skillMatches(selectedSkill, project.stack)
      ),
    [selectedSkill]
  );

  const activeProject =
    filteredProjects.find((project) => project.name === selectedProject) ??
    filteredProjects[0] ??
    profile.projects[0];

  const filteredExperience = useMemo(
    () =>
      profile.experience.filter((job) =>
        skillMatches(selectedSkill, job.skills)
      ),
    [selectedSkill]
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((value) => (value + 1) % ROLES.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const jumpTo = (pageIndex: number, settleMs = 50) => {
    const el = scrollerRef.current ?? localRef.current;
    if (!el) return;
    scrollToStage(el, pageIndex, { settleMs });
  };
  const jumpToRef = useRef(jumpTo);
  jumpToRef.current = jumpTo;

  useEffect(() => {
    const el = localRef.current;
    if (!el) return;

    const handle = () => {
      const max = Math.max(1, el.scrollHeight - el.clientHeight);
      const progress = Math.min(1, Math.max(0, el.scrollTop / max));
      // Don't let mid-animation proximity reset the active stage
      const index = isStageScrollAnimating()
        ? stageScrollTargetIndex()
        : nearestStageIndex(el);
      const delta = Math.abs(progress - portfolioScroll.lastProgress);
      portfolioScroll.lastProgress = progress;
      portfolioScroll.progress = progress;
      portfolioScroll.activeIndex = index;
      if (delta > 0.025 && !isStageScrollAnimating()) {
        pulseWarp(1300, 260);
      }
      onProgress(progress, index);
    };

    handle();
    el.addEventListener("scroll", handle, { passive: true });
    return () => el.removeEventListener("scroll", handle);
  }, [onProgress]);

  // One gesture → one section; panels keep their own scroll until edges
  useEffect(() => {
    const el = localRef.current;
    if (!el) return;

    let locked = false;
    let unlockTimer = 0;
    let wheelBudget = 0;
    let wheelResetTimer = 0;
    let touchStartY = 0;
    let touchStartX = 0;

    const canLeavePanel = (panel: HTMLElement, deltaY: number) => {
      const overflow = panel.scrollHeight - panel.clientHeight > 4;
      if (!overflow) return true;
      const atTop = panel.scrollTop <= 1;
      const atBottom =
        panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2;
      if (deltaY > 0) return atBottom;
      return atTop;
    };

    const go = (dir: 1 | -1) => {
      if (locked) return false;
      const from = activeIndexRef.current;
      const next = Math.min(totalPages - 1, Math.max(0, from + dir));
      if (next === from) return false;

      // Intro toggles the aside grid — give layout time before measuring
      const settleMs = from === 0 || next === 0 ? 120 : 70;

      locked = true;
      pulseWarp(1200, 240);
      activeIndexRef.current = next;
      portfolioScroll.activeIndex = next;
      onProgress(next / Math.max(1, totalPages - 1), next);
      jumpToRef.current(next, settleMs);
      window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(() => {
        locked = false;
        wheelBudget = 0;
      }, 1050);
      return true;
    };

    const onWheel = (event: WheelEvent) => {
      const target = event.target as HTMLElement | null;
      const panel = target?.closest(".panel-scroll") as HTMLElement | null;
      const deltaY = event.deltaY;

      if (panel && !canLeavePanel(panel, deltaY)) {
        // Let the panel scroll its own content
        return;
      }

      // Always take over outer scroll so trackpads don't land mid-section
      event.preventDefault();
      if (locked) return;

      wheelBudget += deltaY;
      window.clearTimeout(wheelResetTimer);
      wheelResetTimer = window.setTimeout(() => {
        wheelBudget = 0;
      }, 180);

      // Require a clear gesture before advancing (trackpad + mouse)
      if (Math.abs(wheelBudget) < 40) return;
      const dir = wheelBudget > 0 ? 1 : -1;
      wheelBudget = 0;
      go(dir);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      touchStartY = event.touches[0].clientY;
      touchStartX = event.touches[0].clientX;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (locked) return;
      const touch = event.changedTouches[0];
      if (!touch) return;
      const dy = touchStartY - touch.clientY;
      const dx = touchStartX - touch.clientX;
      if (Math.abs(dy) < 56 || Math.abs(dy) < Math.abs(dx) * 1.2) return;

      const target = event.target as HTMLElement | null;
      const panel = target?.closest(".panel-scroll") as HTMLElement | null;
      if (panel && !canLeavePanel(panel, dy)) return;

      go(dy > 0 ? 1 : -1);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      let dir: 1 | -1 | 0 = 0;
      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        event.key === " "
      ) {
        dir = 1;
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        dir = -1;
      } else if (event.key === "Home") {
        event.preventDefault();
        if (locked) return;
        locked = true;
        activeIndexRef.current = 0;
        onProgress(0, 0);
        jumpToRef.current(0, 120);
        window.clearTimeout(unlockTimer);
        unlockTimer = window.setTimeout(() => {
          locked = false;
          wheelBudget = 0;
        }, 1050);
        return;
      } else if (event.key === "End") {
        event.preventDefault();
        if (locked) return;
        locked = true;
        const last = totalPages - 1;
        activeIndexRef.current = last;
        onProgress(1, last);
        jumpToRef.current(last, 120);
        window.clearTimeout(unlockTimer);
        unlockTimer = window.setTimeout(() => {
          locked = false;
          wheelBudget = 0;
        }, 1050);
        return;
      }
      if (!dir) return;
      event.preventDefault();
      go(dir);
    };

    el.tabIndex = 0;
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("keydown", onKeyDown);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(unlockTimer);
      window.clearTimeout(wheelResetTimer);
    };
  }, [onProgress]);

  const onSkillSelect = (skill: string) => {
    const next = selectedSkill === skill ? null : skill;
    setSelectedSkill(next);
    if (next) {
      const match = profile.projects.find((project) =>
        skillMatches(next, project.stack)
      );
      if (match) {
        setSelectedProject(match.name);
        onProjectChange?.(match.name);
      }
      jumpTo(stageIndex.projects);
    }
  };

  return (
    <div
      ref={(node) => {
        localRef.current = node;
        scrollerRef.current = node;
      }}
      className="portfolio-scroll theme-text relative z-10 h-full overflow-y-auto scroll-smooth overscroll-contain"
      style={{ scrollSnapType: "y proximity" }}
    >
      <Stage id="intro" active={activeIndex === 0}>
        <div className="grid h-full items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.95fr)] lg:gap-10 xl:gap-14">
          <div className="relative z-20 max-w-2xl rounded-2xl bg-[color-mix(in_oklab,var(--pf-bg)_82%,transparent)] p-3 sm:bg-[color-mix(in_oklab,var(--pf-bg)_55%,transparent)] sm:p-4 sm:backdrop-blur-md">
            <TypeText
              as="p"
              text={`< ${profile.firstName.toLowerCase()}_dev >`}
              delay={80}
              cps={36}
              caret={false}
            className="theme-soft font-mono text-xs"
            />
            <h1 className="theme-text mt-4 font-display text-[clamp(2.6rem,9vw,5.2rem)] leading-[0.95] font-semibold tracking-[-0.045em]">
              <TypeText text="HELLO, " delay={220} cps={32} className="text-chromatic" />
              <TypeText
                text="WORLD!"
                delay={520}
                cps={32}
                className="bg-gradient-to-r from-fuchsia-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
              />
            </h1>
            <TypeText
              as="p"
              text={`I'm ${profile.name}.`}
              delay={780}
              cps={40}
              caret={false}
            className="theme-text mt-4 font-display text-xl font-semibold sm:text-2xl"
            />
            <TypeText
              as="p"
              text={profile.tagline}
              delay={1100}
              cps={54}
              caret={false}
            className="theme-muted mt-3 max-w-xl text-sm leading-relaxed sm:text-base"
            />

            <div className="theme-chip mt-5 inline-flex items-center gap-2 rounded-full border px-3 py-2">
              <span className="size-2 rounded-full bg-fuchsia-500 shadow-[0_0_12px_rgba(232,121,249,0.8)]" />
              <span
                key={ROLES[roleIndex]}
                className="theme-accent-label role-cycle-item font-mono text-xs sm:text-sm"
              >
                {`< ${ROLES[roleIndex]} >`}
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => jumpTo(stageIndex.experience)}
                className="neon-purple inline-flex items-center justify-center rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
              >
                Explore my Universe
              </button>
              <a
                href={profile.resumeHref}
                download
                className="theme-muted inline-flex items-center justify-center gap-2 rounded-full border border-[var(--pf-border)] px-4 py-3 text-sm font-medium transition hover:bg-purple-500/10 hover:text-[var(--pf-text)]"
              >
                ↓ Download Resume
              </a>
            </div>
            <TypeText
              as="p"
              text="// scroll · or open _ terminal (` / help)"
              delay={1600}
              cps={38}
              caret={false}
              className="theme-faint mt-6 font-mono text-[0.7rem]"
            />
          </div>

          <div className="relative z-20 mx-auto mt-4 w-full max-w-sm sm:max-w-md lg:mt-0 xl:max-w-lg">
            <HeroOrbit />
          </div>
        </div>
      </Stage>

      <Stage id="about" active={activeIndex === 1}>
        <Panel>
          <TypeText
            as="p"
            text="// ABOUT — THE HUMAN BEHIND THE CODE"
            delay={40}
            cps={40}
            caret={false}
            className="theme-soft font-mono text-xs"
          />
          <h2 className="mt-3 font-display text-2xl font-semibold theme-text tracking-tight sm:text-3xl md:text-4xl">
            <TypeText text="The Human " delay={180} cps={36} caret={false} />
            <TypeText
              text="Behind The Code"
              delay={520}
              cps={36}
              className="bg-gradient-to-r from-fuchsia-700 to-cyan-700 bg-clip-text text-transparent dark:from-fuchsia-300 dark:to-cyan-300"
            />
          </h2>

          <div className="mt-6 grid items-start gap-6 md:grid-cols-[minmax(11rem,0.85fr)_minmax(0,1.35fr)] md:gap-8">
            <div className="about-photo-card relative mx-auto w-full max-w-[15rem] overflow-hidden rounded-2xl border border-purple-400/30 shadow-[var(--pf-panel-shadow)] md:mx-0 md:max-w-none">
              <img
                src="/profile-about.jpg"
                alt="Khetal Sarode"
                width={720}
                height={900}
                className="aspect-[4/5] w-full object-cover object-[50%_12%]"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--pf-bg)_75%,transparent)] via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="font-mono text-[0.65rem] text-fuchsia-200">
                  {profile.name}
                </p>
                <p className="theme-soft text-[0.7rem]">{profile.title}</p>
              </div>
            </div>

            <div className="space-y-4 theme-muted text-sm leading-relaxed sm:text-base">
              <TypeLines lines={profile.about} delay={900} gap={480} cps={48} />
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {profile.highlights.map((item, index) => (
              <div
                key={item.label}
                className="rounded-xl border border-purple-300/20 bg-purple-500/5 p-4"
              >
                <TypeText
                  as="p"
                  text={item.value}
                  delay={typeDelay(index, 1600, 180)}
                  cps={28}
                  caret={false}
                  className="font-display text-2xl theme-text font-semibold"
                />
                <TypeText
                  as="p"
                  text={item.label}
                  delay={typeDelay(index, 1750, 180)}
                  cps={36}
                  caret={false}
                  className="mt-1 theme-soft text-xs"
                />
              </div>
            ))}
          </div>
        </Panel>
      </Stage>

      <Stage id="experience" active={activeIndex === 2}>
        <Panel>
          <TypeText
            as="p"
            text="// EXPERIENCE — CAREER ROADMAP"
            delay={40}
            cps={40}
            caret={false}
            className="theme-soft font-mono text-xs"
          />
          <TypeText
            as="h2"
            text="Experience timeline"
            delay={180}
            cps={36}
            className="mt-3 font-display text-2xl font-semibold theme-text tracking-tight sm:text-3xl md:text-4xl"
          />
          <TypeText
            as="p"
            text={
              selectedSkill
                ? `Showing roles related to ${selectedSkill}.`
                : "A step-by-step path from internship to full-stack Python delivery."
            }
            delay={520}
            cps={48}
            caret={false}
            className="mt-3 theme-soft text-sm"
          />
          {selectedSkill ? (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="mt-3 text-xs font-medium text-fuchsia-700 hover:text-fuchsia-600 dark:text-fuchsia-300 dark:hover:text-fuchsia-200"
            >
              Clear skill filter
            </button>
          ) : null}
          <Roadmap>
            {(selectedSkill ? filteredExperience : profile.experience).map(
              (job, index, list) => (
                <RoadmapItem
                  key={`${job.company}-${job.role}`}
                  index={index}
                  title={job.role}
                  meta={job.period}
                  subtitle={job.company}
                  detail={job.location}
                  isLast={index === list.length - 1}
                  highlighted={Boolean(selectedSkill)}
                >
                  <ul className="mt-3 space-y-2 theme-muted text-sm leading-relaxed">
                    {job.bullets.map((bullet, bulletIndex) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-fuchsia-400" />
                        <TypeText
                          text={bullet}
                          delay={typeDelay(index, 640, 180) + bulletIndex * 220}
                          cps={56}
                        caret={false} />
                      </li>
                    ))}
                  </ul>
                </RoadmapItem>
              )
            )}
          </Roadmap>
        </Panel>
      </Stage>

      <Stage id="projects" active={activeIndex === 3}>
        <Panel>
          <TypeText
            as="p"
            text="// PROJECTS — ARCHITECTURE TOUR"
            delay={40}
            cps={40}
            caret={false}
            className="theme-soft font-mono text-xs"
          />
          <TypeText
            as="h2"
            text="How the builds move"
            delay={180}
            cps={36}
            className="mt-3 font-display text-2xl font-semibold theme-text tracking-tight sm:text-3xl md:text-4xl"
          />
          <TypeText
            as="p"
            text={
              selectedSkill
                ? `Filtered by ${selectedSkill}.`
                : "Pick a project, pan the diagram, and inspect each step from source to output."
            }
            delay={480}
            cps={48}
            caret={false}
            className="mt-3 theme-soft text-sm"
          />
          {selectedSkill ? (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="mt-3 text-xs font-medium text-fuchsia-700 hover:text-fuchsia-600 dark:text-fuchsia-300 dark:hover:text-fuchsia-200"
            >
              Show all projects
            </button>
          ) : null}

          {filteredProjects.length === 0 ? (
            <p className="theme-muted mt-6 text-sm">
              No selected builds use {selectedSkill}. Clear the filter to see the
              architecture tours.
            </p>
          ) : (
            <>
              <div className="mt-5 flex flex-wrap gap-2">
                {filteredProjects.map((project) => (
                  <button
                    key={project.name}
                    type="button"
                    onClick={() => {
                      setSelectedProject(project.name);
                      onProjectChange?.(project.name);
                    }}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-medium transition",
                      activeProject?.name === project.name
                        ? "border-fuchsia-400/50 bg-fuchsia-500/15 theme-accent-label"
                        : "border-purple-300/20 theme-soft hover:border-fuchsia-400/40"
                    )}
                  >
                    {project.name}
                  </button>
                ))}
              </div>

              {activeProject ? (
                <div className="mt-5">
                  <TypeText
                    as="h3"
                    text={activeProject.name}
                    delay={200}
                    cps={40}
                    className="font-display text-xl font-semibold theme-text sm:text-2xl"
                  />
                  <TypeText
                    as="p"
                    text={activeProject.description}
                    delay={360}
                    cps={52}
                    caret={false}
                    className="mt-2 theme-muted text-sm leading-relaxed"
                  />
                  {"architecture" in activeProject &&
                  activeProject.architecture ? (
                    <ArchitectureTour
                      key={activeProject.name}
                      architecture={activeProject.architecture}
                    />
                  ) : null}
                  {"caseStudy" in activeProject && activeProject.caseStudy ? (
                    <div className="mt-4 space-y-3 border-t border-purple-300/15 pt-4">
                      {(
                        [
                          ["Problem", activeProject.caseStudy.problem],
                          ["Approach", activeProject.caseStudy.approach],
                          ["Result", activeProject.caseStudy.result],
                        ] as const
                      ).map(([label, text]) => (
                        <div key={label}>
                          <p className="font-mono text-[0.65rem] tracking-[0.12em] text-fuchsia-700/90 uppercase dark:text-fuchsia-300/90">
                            {label}
                          </p>
                          <p className="mt-1 theme-muted text-sm leading-relaxed">
                            {text}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {activeProject.stack.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => onSkillSelect(item)}
                        className={cn(
                          "rounded-md border px-2 py-1 text-[0.7rem] transition",
                          selectedSkill === item
                            ? "border-fuchsia-400/50 bg-fuchsia-500/15 theme-accent-label"
                            : "border-purple-300/20 theme-soft hover:border-fuchsia-400/40"
                        )}
                      >
                        {item}
                      </button>
                    ))}
                    <a
                      href={activeProject.href}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto text-xs font-medium text-fuchsia-700 hover:text-fuchsia-600 dark:text-fuchsia-300 dark:hover:text-fuchsia-200"
                    >
                      Open on GitHub
                    </a>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </Panel>
      </Stage>

      <Stage id="skills" active={activeIndex === 4}>
        <Panel>
          <TypeText
            as="p"
            text="// SKILLS — CAPABILITY MAP"
            delay={40}
            cps={40}
            caret={false}
            className="theme-soft font-mono text-xs"
          />
          <TypeText
            as="h2"
            text="Technical skills"
            delay={180}
            cps={36}
            className="mt-3 font-display text-2xl font-semibold theme-text tracking-tight sm:text-3xl md:text-4xl"
          />
          <TypeText
            as="p"
            text="Click a skill to filter related projects and experience."
            delay={480}
            cps={48}
            caret={false}
            className="mt-3 theme-soft text-sm"
          />
          {selectedSkill ? (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-3 py-1.5 text-sm theme-accent-label">
                Active: {selectedSkill}
              </span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="theme-soft text-xs font-medium hover:text-[var(--pf-text)]"
              >
                Clear
              </button>
            </div>
          ) : null}
          <Roadmap>
            {profile.skillGroups.map((group, index) => (
              <RoadmapItem
                key={group.title}
                index={index}
                title={group.title}
                isLast={index === profile.skillGroups.length - 1}
              >
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onSkillSelect(item)}
                      className={cn(
                        "rounded-md border px-2.5 py-1 text-sm transition",
                        selectedSkill === item
                          ? "border-fuchsia-400/50 bg-fuchsia-500/15 theme-accent-label"
                          : "border-purple-400/25 bg-purple-500/5 theme-text hover:border-fuchsia-400/40"
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </RoadmapItem>
            ))}
          </Roadmap>
        </Panel>
      </Stage>

      <Stage id="education" active={activeIndex === 5}>
        <Panel>
          <TypeText
            as="p"
            text="// EDUCATION — LEARNING ROADMAP"
            delay={40}
            cps={40}
            caret={false}
            className="theme-soft font-mono text-xs"
          />
          <TypeText
            as="h2"
            text="Education & certifications"
            delay={180}
            cps={36}
            className="mt-3 font-display text-2xl font-semibold theme-text tracking-tight sm:text-3xl md:text-4xl"
          />
          <Roadmap>
            {[
              ...profile.education.map((item) => ({
                title: item.credential,
                meta: item.period,
                subtitle: item.school,
                detail: item.location,
              })),
              ...profile.certifications.map((cert) => ({
                title: cert.name,
                meta: cert.year,
                subtitle: cert.issuer,
                detail: "Certification",
              })),
            ].map((item, index, list) => (
              <RoadmapItem
                key={`${item.title}-${item.meta}`}
                index={index}
                title={item.title}
                meta={item.meta}
                subtitle={item.subtitle}
                detail={item.detail}
                isLast={index === list.length - 1}
              />
            ))}
          </Roadmap>
        </Panel>
      </Stage>

      <Stage id="voice" active={activeIndex === 6}>
        <Panel>
          <TypeText
            as="p"
            text="// VOICE — RECOMMENDATIONS"
            delay={40}
            cps={40}
            caret={false}
            className="theme-soft font-mono text-xs"
          />
          <TypeText
            as="h2"
            text="What collaborators notice"
            delay={180}
            cps={36}
            className="mt-3 font-display text-2xl font-semibold theme-text tracking-tight sm:text-3xl md:text-4xl"
          />
          <Roadmap>
            {profile.recommendations.map((item, index) => (
              <RoadmapItem
                key={item.name}
                index={index}
                title={item.name}
                subtitle={item.role}
                isLast={index === profile.recommendations.length - 1}
              >
                <TypeText
                  as="blockquote"
                  text={`“${item.quote}”`}
                  delay={typeDelay(index, 620, 220)}
                  cps={54}
                  caret={false}
            className="mt-3 theme-muted text-sm leading-relaxed italic"
                />
              </RoadmapItem>
            ))}
          </Roadmap>
        </Panel>
      </Stage>

      <Stage id="contact" active={activeIndex === 7}>
        <Panel>
          <TypeText
            as="p"
            text="// CONTACT — NEXT STEP"
            delay={40}
            cps={40}
            caret={false}
            className="theme-soft font-mono text-xs"
          />
          <TypeText
            as="h2"
            text="Let's connect"
            delay={180}
            cps={36}
            className="mt-3 font-display text-2xl font-semibold theme-text tracking-tight sm:text-3xl md:text-4xl"
          />
          <div className="mt-4 rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/10 p-4">
            <TypeText
              as="p"
              text={profile.availability.status}
              delay={480}
              cps={40}
              caret={false}
            className="text-sm font-medium theme-accent-label"
            />
            <TypeText
              as="p"
              text={`Focus: ${profile.availability.focus.join(" · ")} · ${profile.availability.preference}`}
              delay={720}
              cps={48}
              caret={false}
            className="mt-1 theme-muted text-sm"
            />
            <TypeText
              as="p"
              text={profile.availability.note}
              delay={980}
              cps={52}
              caret={false}
            className="mt-2 theme-soft text-sm leading-relaxed"
            />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-3 lg:flex lg:flex-wrap">
            <a
              href={`mailto:${profile.email}`}
              className="neon-purple inline-flex items-center justify-center rounded-full bg-purple-600 px-4 py-3 text-sm font-semibold break-all text-white transition hover:bg-purple-500 sm:px-5"
            >
              {profile.email}
            </a>
            <a
              href={profile.resumeHref}
              download
              className="inline-flex items-center justify-center rounded-full border border-[var(--pf-border)] px-4 py-3 text-sm font-semibold theme-text transition hover:bg-purple-500/10 sm:px-5"
            >
              Download resume
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center rounded-full border border-[var(--pf-border)] px-4 py-3 text-sm font-semibold theme-text transition hover:bg-purple-500/10 sm:px-5"
            >
              {profile.phone}
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[var(--pf-border)] px-4 py-3 text-sm font-semibold theme-text transition hover:bg-purple-500/10 sm:px-5"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[var(--pf-border)] px-4 py-3 text-sm font-semibold theme-text transition hover:bg-purple-500/10 sm:col-span-2 sm:px-5 lg:col-span-1"
            >
              GitHub
            </a>
          </div>
        </Panel>
      </Stage>
    </div>
  );
}
