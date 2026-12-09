"use client";

import { useEffect, useRef } from "react";
import { profile, stages, totalPages } from "@/components/portfolio-3d/sections-data";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="panel-scroll max-h-[calc(100svh-7.5rem)] overflow-y-auto rounded-xl border border-white/10 bg-[#121a24]/88 p-6 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-8 lg:p-10">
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
      className="flex min-h-svh w-full snap-start items-center px-5 pt-24 pb-20 sm:px-8 sm:pt-28 lg:px-12"
    >
      <div className="mx-auto w-full max-w-3xl lg:mr-auto lg:ml-6 lg:max-w-[42rem] xl:ml-12 xl:max-w-3xl">
        {children}
      </div>
    </section>
  );
}

function Roadmap({
  children,
}: {
  children: React.ReactNode;
}) {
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
}: {
  index: number;
  title: string;
  meta?: string;
  subtitle?: string;
  detail?: string;
  children?: React.ReactNode;
  isLast?: boolean;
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
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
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

type ContentScrollerProps = {
  onProgress: (progress: number, index: number) => void;
  scrollerRef: React.MutableRefObject<HTMLDivElement | null>;
};

export function ContentScroller({ onProgress, scrollerRef }: ContentScrollerProps) {
  const localRef = useRef<HTMLDivElement | null>(null);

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

  return (
    <div
      ref={(node) => {
        localRef.current = node;
        scrollerRef.current = node;
      }}
      className="portfolio-scroll relative z-10 h-svh overflow-y-auto scroll-smooth overscroll-contain text-slate-100"
      style={{ scrollSnapType: "y proximity" }}
    >
      <Stage id="intro">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            {stages[0].eyebrow}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,8vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-white">
            {profile.name}
          </h1>
          <p className="mt-3 text-sm font-medium text-slate-300">
            {profile.title} · {profile.location}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#experience"
              onClick={(event) => {
                event.preventDefault();
                scrollerRef.current?.scrollTo({
                  top:
                    (2 / Math.max(1, totalPages - 1)) *
                    (scrollerRef.current.scrollHeight -
                      scrollerRef.current.clientHeight),
                  behavior: "smooth",
                });
              }}
              className="inline-flex rounded-md bg-teal-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            >
              View roadmap
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact
            </a>
          </div>
          <p className="mt-8 text-xs text-slate-500">
            Scroll through the 3D profile journey
          </p>
        </Panel>
      </Stage>

      <Stage id="about">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            {stages[1].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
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
        </Panel>
      </Stage>

      <Stage id="experience">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            Career roadmap
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Experience timeline
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            A step-by-step path from internship to full-stack Python delivery.
          </p>
          <Roadmap>
            {profile.experience.map((job, index) => (
              <RoadmapItem
                key={`${job.company}-${job.role}`}
                index={index}
                title={job.role}
                meta={job.period}
                subtitle={job.company}
                detail={job.location}
                isLast={index === profile.experience.length - 1}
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
            ))}
          </Roadmap>
        </Panel>
      </Stage>

      <Stage id="projects">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            Project roadmap
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Selected builds
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Milestone projects across analytics, dashboards, and prediction.
          </p>
          <Roadmap>
            {profile.projects.map((project, index) => (
              <RoadmapItem
                key={project.name}
                index={index}
                title={project.name}
                isLast={index === profile.projects.length - 1}
              >
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 px-2 py-1 text-[0.7rem] text-slate-400"
                    >
                      {item}
                    </span>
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
            ))}
          </Roadmap>
        </Panel>
      </Stage>

      <Stage id="skills">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            Skills map
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Technical skills
          </h2>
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
                    <span
                      key={item}
                      className="rounded-md border border-teal-400/20 bg-teal-400/5 px-2.5 py-1 text-sm text-slate-200"
                    >
                      {item}
                    </span>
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
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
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

      <Stage id="contact">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            {stages[6].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Let&apos;s connect
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            Open to Python, full-stack, and data-engineering opportunities.
            Prefer email for first contact.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center rounded-md bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            >
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              {profile.phone}
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              GitHub
            </a>
          </div>
        </Panel>
      </Stage>
    </div>
  );
}
