"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { HeroOrbit } from "@/components/portfolio-3d/hero-orbit";
import {
  profile,
  stageIndex,
  storyChapters,
  totalPages,
} from "@/components/portfolio-3d/sections-data";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";
import { cn } from "cn";

const ROLES = ["Python Developer", "Full-stack Developer", "Data Engineer"] as const;

function StoryHeader({
  index,
  fallbackTitle,
}: {
  index: number;
  fallbackTitle?: string;
}) {
  const chapter = storyChapters[index];
  if (!chapter) return null;
  return (
    <div className="story-chapter-in mb-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="theme-chip inline-flex rounded-full border px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.14em] uppercase">
          {chapter.chapter}
        </span>
        <span className="theme-faint font-mono text-[0.65rem]">
          {String(index + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
        </span>
      </div>
      <h2 className="theme-text mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
        {fallbackTitle ?? chapter.title}
      </h2>
      <p className="theme-muted mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
        {chapter.narration}
      </p>
    </div>
  );
}

function ContinueStory({
  index,
  onContinue,
}: {
  index: number;
  onContinue: (pageIndex: number) => void;
}) {
  const chapter = storyChapters[index];
  if (!chapter?.nextLabel) return null;
  return (
    <div className="mt-8 flex justify-end border-t border-[var(--pf-border)] pt-5">
      <button
        type="button"
        onClick={() => onContinue(index + 1)}
        className="neon-purple inline-flex items-center gap-2 rounded-full bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500"
      >
        {chapter.nextLabel}
        <span aria-hidden>→</span>
      </button>
    </div>
  );
}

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
        "theme-panel panel-scroll h-full max-h-[calc(100svh-11.5rem)] w-full overflow-y-auto rounded-2xl border p-4 pb-8 backdrop-blur-xl sm:max-h-[calc(100svh-10rem)] sm:p-6 sm:pb-10 md:p-8 lg:max-h-[calc(100svh-9.5rem)] lg:p-8",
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
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="flex min-h-full w-full snap-start items-stretch py-2 sm:py-3 lg:items-center lg:py-4"
    >
      <div className="w-full">{children}</div>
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
          <h3 className="theme-text font-display text-lg font-semibold sm:text-xl">
            {title}
          </h3>
          {meta ? (
            <p className="theme-soft text-xs font-medium">{meta}</p>
          ) : null}
        </div>
        {subtitle ? (
          <p className="mt-1 text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300">
            {subtitle}
          </p>
        ) : null}
        {detail ? (
          <p className="theme-faint mt-1 text-sm">{detail}</p>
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
};

export function ContentScroller({ onProgress, scrollerRef }: ContentScrollerProps) {
  const localRef = useRef<HTMLDivElement | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  const filteredProjects = useMemo(
    () =>
      profile.projects.filter((project) =>
        skillMatches(selectedSkill, project.stack)
      ),
    [selectedSkill]
  );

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

  useEffect(() => {
    const el = localRef.current;
    if (!el) return;

    const handle = () => {
      const max = Math.max(1, el.scrollHeight - el.clientHeight);
      const progress = Math.min(1, Math.max(0, el.scrollTop / max));
      const index = Math.min(
        totalPages - 1,
        Math.max(0, Math.round(progress * (totalPages - 1)))
      );
      portfolioScroll.progress = progress;
      portfolioScroll.activeIndex = index;
      onProgress(progress, index);
    };

    handle();
    el.addEventListener("scroll", handle, { passive: true });
    return () => el.removeEventListener("scroll", handle);
  }, [onProgress]);

  const jumpTo = (pageIndex: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    const top = (pageIndex / Math.max(1, totalPages - 1)) * max;
    el.scrollTo({ top, behavior: "smooth" });
  };

  const onSkillSelect = (skill: string) => {
    const next = selectedSkill === skill ? null : skill;
    setSelectedSkill(next);
    if (next) jumpTo(stageIndex.projects);
  };

  return (
    <div
      ref={(node) => {
        localRef.current = node;
        scrollerRef.current = node;
      }}
      className="portfolio-scroll theme-text relative z-10 h-full overflow-y-auto scroll-smooth overscroll-contain"
      style={{ scrollSnapType: "y mandatory" }}
    >
      <Stage id="intro">
        <div className="grid h-full items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.95fr)] lg:gap-10 xl:gap-14">
          <div className="relative z-20 max-w-2xl rounded-2xl bg-[color-mix(in_oklab,var(--pf-bg)_72%,transparent)] p-1 sm:p-0 sm:bg-transparent">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="theme-chip inline-flex rounded-full border px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.14em] uppercase">
                Prologue
              </span>
              <span className="theme-faint font-mono text-[0.65rem]">
                a developer story
              </span>
            </div>
            <p className="theme-soft font-mono text-xs">
              {`< ${profile.firstName.toLowerCase()}_dev >`}
            </p>
            <h1 className="text-chromatic theme-text mt-4 font-display text-[clamp(2.6rem,9vw,5.2rem)] leading-[0.95] font-semibold tracking-[-0.045em]">
              HELLO, WORLD!
            </h1>
            <p className="theme-text mt-4 font-display text-xl font-semibold sm:text-2xl">
              I&apos;m {profile.name}.
            </p>
            <p className="theme-muted mt-3 max-w-xl text-sm leading-relaxed sm:text-base">
              {storyChapters[0].narration}
            </p>
            <p className="theme-soft mt-3 max-w-xl text-sm leading-relaxed sm:text-base">
              {profile.tagline}
            </p>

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
                onClick={() => jumpTo(stageIndex.about)}
                className="neon-purple inline-flex items-center justify-center gap-2 rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
              >
                Begin the story
                <span aria-hidden>→</span>
              </button>
              <a
                href={profile.resumeHref}
                download
                className="theme-muted inline-flex items-center justify-center gap-2 rounded-full border border-[var(--pf-border)] px-4 py-3 text-sm font-medium transition hover:bg-purple-500/10 hover:text-[var(--pf-text)]"
              >
                ↓ Download Resume
              </a>
            </div>
            <p className="theme-faint mt-6 font-mono text-[0.7rem]">
              // scroll — or tap Begin — to turn the next page
            </p>
          </div>

          <div className="relative z-20 mx-auto mt-4 w-full max-w-sm sm:max-w-md lg:mt-0 xl:max-w-lg">
            <HeroOrbit />
          </div>
        </div>
      </Stage>

      <Stage id="about">
        <Panel>
          <StoryHeader
            index={1}
            fallbackTitle="The Human Behind The Code"
          />
          <div className="mt-5 space-y-4 theme-muted text-sm leading-relaxed sm:text-base">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {profile.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-purple-300/20 bg-purple-500/5 p-4"
              >
                <p className="font-display text-2xl theme-text font-semibold">
                  {item.value}
                </p>
                <p className="mt-1 theme-soft text-xs">{item.label}</p>
              </div>
            ))}
          </div>
          <ContinueStory index={1} onContinue={jumpTo} />
        </Panel>
      </Stage>

      <Stage id="experience">
        <Panel>
          <StoryHeader index={2} fallbackTitle="Experience timeline" />
          <p className="theme-soft text-sm">
            {selectedSkill
              ? `Showing roles related to ${selectedSkill}.`
              : "A step-by-step path from internship to full-stack Python delivery."}
          </p>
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
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-fuchsia-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </RoadmapItem>
              )
            )}
          </Roadmap>
          <ContinueStory index={2} onContinue={jumpTo} />
        </Panel>
      </Stage>

      <Stage id="projects">
        <Panel>
          <StoryHeader index={3} fallbackTitle="Selected builds" />
          <p className="theme-soft text-sm">
            {selectedSkill
              ? `Filtered by ${selectedSkill}.`
              : "Milestone projects with problem → approach → result case studies."}
          </p>
          {selectedSkill ? (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="mt-3 text-xs font-medium text-fuchsia-700 hover:text-fuchsia-600 dark:text-fuchsia-300 dark:hover:text-fuchsia-200"
            >
              Show all projects
            </button>
          ) : null}
          <Roadmap>
            {(selectedSkill ? filteredProjects : profile.projects).map(
              (project, index, list) => (
                <RoadmapItem
                  key={project.name}
                  index={index}
                  title={project.name}
                  isLast={index === list.length - 1}
                  highlighted={Boolean(selectedSkill)}
                >
                  <p className="mt-2 theme-muted text-sm leading-relaxed">
                    {project.description}
                  </p>
                  {"caseStudy" in project && project.caseStudy ? (
                    <div className="mt-4 space-y-3 border-t border-purple-300/15 pt-4">
                      {(
                        [
                          ["Problem", project.caseStudy.problem],
                          ["Approach", project.caseStudy.approach],
                          ["Result", project.caseStudy.result],
                        ] as const
                      ).map(([label, text]) => (
                        <div key={label}>
                          <p className="font-mono text-[0.65rem] tracking-[0.12em] text-fuchsia-700/90 dark:text-fuchsia-300/90 uppercase">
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
                    {project.stack.map((item) => (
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
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto text-xs font-medium text-fuchsia-700 hover:text-fuchsia-600 dark:text-fuchsia-300 dark:hover:text-fuchsia-200"
                    >
                      Open on GitHub
                    </a>
                  </div>
                </RoadmapItem>
              )
            )}
          </Roadmap>
          <ContinueStory index={3} onContinue={jumpTo} />
        </Panel>
      </Stage>

      <Stage id="skills">
        <Panel>
          <StoryHeader index={4} fallbackTitle="Technical skills" />
          <p className="theme-soft text-sm">
            Click a skill to filter related projects and experience.
          </p>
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
          <ContinueStory index={4} onContinue={jumpTo} />
        </Panel>
      </Stage>

      <Stage id="education">
        <Panel>
          <StoryHeader index={5} fallbackTitle="Education & certifications" />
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
          <ContinueStory index={5} onContinue={jumpTo} />
        </Panel>
      </Stage>

      <Stage id="voice">
        <Panel>
          <StoryHeader index={6} fallbackTitle="What collaborators notice" />
          <Roadmap>
            {profile.recommendations.map((item, index) => (
              <RoadmapItem
                key={item.name}
                index={index}
                title={item.name}
                subtitle={item.role}
                isLast={index === profile.recommendations.length - 1}
              >
                <blockquote className="mt-3 theme-muted text-sm leading-relaxed italic">
                  “{item.quote}”
                </blockquote>
              </RoadmapItem>
            ))}
          </Roadmap>
          <ContinueStory index={6} onContinue={jumpTo} />
        </Panel>
      </Stage>

      <Stage id="contact">
        <Panel>
          <StoryHeader index={7} fallbackTitle="Let’s connect" />
          <div className="mt-4 rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/10 p-4">
            <p className="text-sm font-medium theme-accent-label">
              {profile.availability.status}
            </p>
            <p className="mt-1 theme-muted text-sm">
              Focus: {profile.availability.focus.join(" · ")} ·{" "}
              {profile.availability.preference}
            </p>
            <p className="mt-2 theme-soft text-sm leading-relaxed">
              {profile.availability.note}
            </p>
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
