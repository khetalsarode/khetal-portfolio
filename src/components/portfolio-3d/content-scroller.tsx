"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { HeroOrbit } from "@/components/portfolio-3d/hero-orbit";
import {
  profile,
  stageIndex,
  totalPages,
} from "@/components/portfolio-3d/sections-data";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";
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
        "panel-scroll h-full max-h-[calc(100svh-9.5rem)] w-full overflow-y-auto rounded-2xl border border-purple-300/20 bg-[#12081f]/80 p-4 shadow-[0_24px_80px_-30px_rgba(88,28,135,0.85)] backdrop-blur-xl sm:max-h-[calc(100svh-8rem)] sm:p-6 md:p-8 lg:max-h-none lg:p-8",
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
        <span className="relative z-10 mt-1 flex size-7 items-center justify-center rounded-full border border-fuchsia-300/50 bg-[#12081f] text-[0.65rem] font-semibold text-fuchsia-200 shadow-[0_0_0_4px_rgba(168,85,247,0.12)] sm:size-8">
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
          <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
            {title}
          </h3>
          {meta ? (
            <p className="text-xs font-medium text-purple-200/60">{meta}</p>
          ) : null}
        </div>
        {subtitle ? (
          <p className="mt-1 text-sm font-medium text-fuchsia-300">{subtitle}</p>
        ) : null}
        {detail ? (
          <p className="mt-1 text-sm text-purple-200/45">{detail}</p>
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
      className="portfolio-scroll relative z-10 h-full overflow-y-auto scroll-smooth overscroll-contain text-slate-100"
      style={{ scrollSnapType: "y proximity" }}
    >
      <Stage id="intro">
        <div className="grid h-full items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.95fr)] lg:gap-10 xl:gap-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-purple-200/70">
              {`< ${profile.firstName.toLowerCase()}_dev >`}
            </p>
            <h1 className="text-chromatic mt-4 font-display text-[clamp(2.6rem,9vw,5.2rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-white">
              HELLO, WORLD!
            </h1>
            <p className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
              I&apos;m {profile.name}.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-purple-100/75 sm:text-base">
              {profile.tagline}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-purple-300/25 bg-[#1a0f2e]/80 px-3 py-2">
              <span className="size-2 rounded-full bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,0.8)]" />
              <span
                key={ROLES[roleIndex]}
                className="role-cycle-item font-mono text-xs text-fuchsia-100 sm:text-sm"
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
                className="inline-flex items-center justify-center gap-2 rounded-full border border-purple-300/25 px-4 py-3 text-sm font-medium text-purple-100/90 transition hover:bg-white/5 hover:text-white"
              >
                ↓ Download Resume
              </a>
            </div>
            <p className="mt-6 font-mono text-[0.7rem] text-purple-200/45">
              // scroll to enter the profile journey
            </p>
          </div>

          <div className="mx-auto mt-4 min-h-[18rem] w-full max-w-sm sm:min-h-[20rem] sm:max-w-md lg:mt-0 lg:min-h-[24rem] xl:max-w-lg">
            <HeroOrbit />
          </div>
        </div>
      </Stage>

      <Stage id="about">
        <Panel>
          <p className="font-mono text-xs text-purple-200/70">
            // ABOUT — THE HUMAN BEHIND THE CODE
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            The Human{" "}
            <span className="bg-gradient-to-r from-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              Behind The Code
            </span>
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-purple-100/80 sm:text-base">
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
                <p className="font-display text-2xl font-semibold text-white">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-purple-200/60">{item.label}</p>
              </div>
            ))}
          </div>
        </Panel>
      </Stage>

      <Stage id="experience">
        <Panel>
          <p className="font-mono text-xs text-purple-200/70">
            // EXPERIENCE — CAREER ROADMAP
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Experience timeline
          </h2>
          <p className="mt-3 text-sm text-purple-200/60">
            {selectedSkill
              ? `Showing roles related to ${selectedSkill}.`
              : "A step-by-step path from internship to full-stack Python delivery."}
          </p>
          {selectedSkill ? (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="mt-3 text-xs font-medium text-fuchsia-300 hover:text-fuchsia-200"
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
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-purple-100/80">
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
        </Panel>
      </Stage>

      <Stage id="projects">
        <Panel>
          <p className="font-mono text-xs text-purple-200/70">
            // PROJECTS — SELECTED BUILDS
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Selected builds
          </h2>
          <p className="mt-3 text-sm text-purple-200/60">
            {selectedSkill
              ? `Filtered by ${selectedSkill}.`
              : "Milestone projects with problem → approach → result case studies."}
          </p>
          {selectedSkill ? (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="mt-3 text-xs font-medium text-fuchsia-300 hover:text-fuchsia-200"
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
                  <p className="mt-2 text-sm leading-relaxed text-purple-100/80">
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
                          <p className="font-mono text-[0.65rem] tracking-[0.12em] text-fuchsia-300/90 uppercase">
                            {label}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-purple-100/75">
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
                            ? "border-fuchsia-400/50 bg-fuchsia-500/15 text-fuchsia-100"
                            : "border-purple-300/20 text-purple-200/70 hover:border-fuchsia-400/40"
                        )}
                      >
                        {item}
                      </button>
                    ))}
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto text-xs font-medium text-fuchsia-300 hover:text-fuchsia-200"
                    >
                      Open on GitHub
                    </a>
                  </div>
                </RoadmapItem>
              )
            )}
          </Roadmap>
        </Panel>
      </Stage>

      <Stage id="skills">
        <Panel>
          <p className="font-mono text-xs text-purple-200/70">
            // SKILLS — CAPABILITY MAP
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Technical skills
          </h2>
          <p className="mt-3 text-sm text-purple-200/60">
            Click a skill to filter related projects and experience.
          </p>
          {selectedSkill ? (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-3 py-1.5 text-sm text-fuchsia-100">
                Active: {selectedSkill}
              </span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="text-xs font-medium text-purple-200/70 hover:text-white"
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
                          ? "border-fuchsia-400/50 bg-fuchsia-500/15 text-fuchsia-100"
                          : "border-purple-400/25 bg-purple-500/5 text-purple-50 hover:border-fuchsia-400/40"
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
          <p className="font-mono text-xs text-purple-200/70">
            // EDUCATION — LEARNING ROADMAP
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
          <p className="font-mono text-xs text-purple-200/70">
            // VOICE — RECOMMENDATIONS
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            What collaborators notice
          </h2>
          <Roadmap>
            {profile.recommendations.map((item, index) => (
              <RoadmapItem
                key={item.name}
                index={index}
                title={item.name}
                subtitle={item.role}
                isLast={index === profile.recommendations.length - 1}
              >
                <blockquote className="mt-3 text-sm leading-relaxed text-purple-100/80 italic">
                  “{item.quote}”
                </blockquote>
              </RoadmapItem>
            ))}
          </Roadmap>
        </Panel>
      </Stage>

      <Stage id="contact">
        <Panel>
          <p className="font-mono text-xs text-purple-200/70">
            // CONTACT — NEXT STEP
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            Let&apos;s connect
          </h2>
          <div className="mt-4 rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/10 p-4">
            <p className="text-sm font-medium text-fuchsia-100">
              {profile.availability.status}
            </p>
            <p className="mt-1 text-sm text-purple-100/80">
              Focus: {profile.availability.focus.join(" · ")} ·{" "}
              {profile.availability.preference}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-purple-200/60">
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
              className="inline-flex items-center justify-center rounded-full border border-purple-300/25 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5 sm:px-5"
            >
              Download resume
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center rounded-full border border-purple-300/25 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5 sm:px-5"
            >
              {profile.phone}
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-purple-300/25 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5 sm:px-5"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-purple-300/25 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/5 sm:col-span-2 sm:px-5 lg:col-span-1"
            >
              GitHub
            </a>
          </div>
        </Panel>
      </Stage>
    </div>
  );
}
