"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  profile,
  stageIndex,
  stages,
  totalPages,
} from "@/components/portfolio-3d/sections-data";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";
import { cn } from "cn";

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="panel-scroll h-full max-h-[calc(100svh-9.5rem)] w-full overflow-y-auto rounded-xl border border-white/10 bg-[#121a24]/88 p-4 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:max-h-[calc(100svh-8rem)] sm:p-6 md:p-8 lg:max-h-none lg:p-8 xl:p-10">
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
            className="absolute top-7 bottom-[-8px] w-px bg-gradient-to-b from-teal-400/80 via-teal-400/30 to-white/10"
            aria-hidden
          />
        ) : null}
        <span className="relative z-10 mt-1 flex size-7 items-center justify-center rounded-full border border-teal-300/50 bg-[#0f1a24] text-[0.65rem] font-semibold text-teal-300 shadow-[0_0_0_4px_rgba(45,212,191,0.08)] sm:size-8">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div
        className={cn(
          "rounded-xl border p-4 transition sm:p-5",
          highlighted
            ? "border-teal-400/50 bg-teal-400/10 shadow-[0_0_0_1px_rgba(45,212,191,0.15)]"
            : "border-white/10 bg-white/[0.03]"
        )}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
            {title}
          </h3>
          {meta ? (
            <p className="text-xs font-medium text-slate-400">{meta}</p>
          ) : null}
        </div>
        {subtitle ? (
          <p className="mt-1 text-sm font-medium text-teal-300">{subtitle}</p>
        ) : null}
        {detail ? (
          <p className="mt-1 text-sm text-slate-500">{detail}</p>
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
      className="portfolio-scroll relative z-10 h-full overflow-y-auto scroll-smooth overscroll-contain text-slate-100"
      style={{ scrollSnapType: "y proximity" }}
    >
      <Stage id="intro">
        <Panel>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-teal-400/30 bg-teal-400/10 px-2.5 py-1 text-[0.7rem] font-medium tracking-wide text-teal-300">
              {profile.availability.status}
            </span>
            <span className="text-xs text-slate-500">
              {profile.availability.preference}
            </span>
          </div>
          <p className="mt-4 text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            {stages[0].eyebrow}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.1rem,9vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-white sm:mt-4">
            {profile.name}
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-300 sm:mt-3">
            {profile.title} · {profile.location}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-base md:text-lg">
            {profile.tagline}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.availability.focus.map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-slate-300"
              >
                Focus: {item}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
            <a
              href={profile.resumeHref}
              download
              className="inline-flex items-center justify-center rounded-md bg-teal-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            >
              Download resume
            </a>
            <button
              type="button"
              onClick={() => jumpTo(stageIndex.experience)}
              className="inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View roadmap
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact
            </a>
          </div>
          <p className="mt-5 text-xs text-slate-500 sm:mt-8">
            Scroll through the 3D profile journey
          </p>
        </Panel>
      </Stage>

      <Stage id="about">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            {stages[1].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Full-stack Python delivery with a systems mindset.
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-300">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {profile.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-4"
              >
                <p className="text-[0.7rem] font-medium tracking-[0.14em] text-slate-400 uppercase">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <p className="text-xs font-medium tracking-[0.14em] text-slate-400 uppercase">
              Work highlights
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {profile.metrics.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-teal-400/15 bg-teal-400/[0.04] p-4"
                >
                  <p className="font-display text-2xl font-semibold text-teal-300">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </Stage>

      <Stage id="experience">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            Career roadmap
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Experience timeline
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            {selectedSkill
              ? `Showing roles related to ${selectedSkill}.`
              : "A step-by-step path from internship to full-stack Python delivery."}
          </p>
          {selectedSkill ? (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="mt-3 text-xs font-medium text-teal-300 hover:text-teal-200"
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
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-teal-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </RoadmapItem>
              )
            )}
          </Roadmap>
          {selectedSkill && filteredExperience.length === 0 ? (
            <p className="mt-6 text-sm text-slate-400">
              No experience entries matched this skill. Try another from the
              skills map.
            </p>
          ) : null}
        </Panel>
      </Stage>

      <Stage id="projects">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            Project roadmap
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Selected builds
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            {selectedSkill
              ? `Filtered by ${selectedSkill}. Case studies show problem, approach, and result.`
              : "Milestone projects with problem → approach → result case studies."}
          </p>
          {selectedSkill ? (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="mt-3 text-xs font-medium text-teal-300 hover:text-teal-200"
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
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>
                  {"caseStudy" in project && project.caseStudy ? (
                    <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                      {(
                        [
                          ["Problem", project.caseStudy.problem],
                          ["Approach", project.caseStudy.approach],
                          ["Result", project.caseStudy.result],
                        ] as const
                      ).map(([label, text]) => (
                        <div key={label}>
                          <p className="text-[0.7rem] font-medium tracking-[0.14em] text-teal-300/90 uppercase">
                            {label}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-slate-300">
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
                            ? "border-teal-400/50 bg-teal-400/15 text-teal-200"
                            : "border-white/10 text-slate-400 hover:border-teal-400/30 hover:text-slate-200"
                        )}
                      >
                        {item}
                      </button>
                    ))}
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto text-xs font-medium text-teal-300 hover:text-teal-200"
                    >
                      Open on GitHub
                    </a>
                  </div>
                </RoadmapItem>
              )
            )}
          </Roadmap>
          {selectedSkill && filteredProjects.length === 0 ? (
            <p className="mt-6 text-sm text-slate-400">
              No projects matched this skill. Clear the filter or pick another
              skill.
            </p>
          ) : null}
        </Panel>
      </Stage>

      <Stage id="skills">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            Skills map
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Technical skills
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Click a skill to filter related projects and experience on the
            roadmap.
          </p>
          {selectedSkill ? (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-md border border-teal-400/40 bg-teal-400/10 px-3 py-1.5 text-sm text-teal-200">
                Active: {selectedSkill}
              </span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="text-xs font-medium text-slate-400 hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => jumpTo(stageIndex.projects)}
                className="text-xs font-medium text-teal-300 hover:text-teal-200"
              >
                Jump to projects
              </button>
              <button
                type="button"
                onClick={() => jumpTo(stageIndex.experience)}
                className="text-xs font-medium text-teal-300 hover:text-teal-200"
              >
                Jump to experience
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
                          ? "border-teal-400/50 bg-teal-400/15 text-teal-100"
                          : "border-teal-400/20 bg-teal-400/5 text-slate-200 hover:border-teal-400/40 hover:bg-teal-400/10"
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

      <Stage id="education">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            Learning roadmap
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Education & certifications
          </h2>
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

      <Stage id="voice">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            {stages[6].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            What collaborators notice
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Short notes reflecting delivery style from software and analytics
            collaboration.
          </p>
          <Roadmap>
            {profile.recommendations.map((item, index) => (
              <RoadmapItem
                key={item.name}
                index={index}
                title={item.name}
                subtitle={item.role}
                isLast={index === profile.recommendations.length - 1}
              >
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-300 italic">
                  “{item.quote}”
                </blockquote>
              </RoadmapItem>
            ))}
          </Roadmap>
        </Panel>
      </Stage>

      <Stage id="contact">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            {stages[7].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Let&apos;s connect
          </h2>
          <div className="mt-4 rounded-lg border border-teal-400/20 bg-teal-400/[0.06] p-4">
            <p className="text-sm font-medium text-teal-200">
              {profile.availability.status}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Focus: {profile.availability.focus.join(" · ")} ·{" "}
              {profile.availability.preference}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {profile.availability.note}
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-3 lg:flex lg:flex-wrap">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center rounded-md bg-teal-400 px-4 py-3 text-sm font-semibold break-all text-slate-950 transition hover:bg-teal-300 sm:px-5"
            >
              {profile.email}
            </a>
            <a
              href={profile.resumeHref}
              download
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5 sm:px-5"
            >
              Download resume
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5 sm:px-5"
            >
              {profile.phone}
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5 sm:px-5"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5 sm:col-span-2 sm:px-5 lg:col-span-1"
            >
              GitHub
            </a>
          </div>
        </Panel>
      </Stage>
    </div>
  );
}
