"use client";

import { useEffect, useRef } from "react";
import { profile, stages, totalPages } from "@/components/portfolio-3d/sections-data";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="panel-scroll max-h-[calc(100svh-7.5rem)] overflow-y-auto rounded-xl border border-white/10 bg-[#121a24]/92 p-6 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-8 lg:p-10">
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
      <div className="mx-auto w-full max-w-3xl lg:mr-auto lg:ml-8 lg:max-w-2xl xl:ml-16 xl:max-w-3xl">
        {children}
      </div>
    </section>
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
                    ((2 / Math.max(1, totalPages - 1)) *
                      (scrollerRef.current.scrollHeight -
                        scrollerRef.current.clientHeight)),
                  behavior: "smooth",
                });
              }}
              className="inline-flex rounded-md bg-teal-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            >
              View experience
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact
            </a>
          </div>
          <p className="mt-8 text-xs text-slate-500">
            Scroll to explore the full profile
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
            {stages[2].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Professional experience
          </h2>
          <div className="mt-6 space-y-6">
            {profile.experience.map((job) => (
              <article
                key={`${job.company}-${job.role}`}
                className="border-t border-white/10 pt-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {job.role}
                  </h3>
                  <p className="text-xs font-medium text-slate-400">{job.period}</p>
                </div>
                <p className="mt-1 text-sm font-medium text-teal-300">
                  {job.company}
                </p>
                <p className="mt-1 text-sm text-slate-500">{job.location}</p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-teal-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Panel>
      </Stage>

      <Stage id="projects">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            {stages[3].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Selected projects
          </h2>
          <div className="mt-6 space-y-5">
            {profile.projects.map((project) => (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg border border-white/10 bg-white/[0.02] p-5 transition hover:border-teal-400/40 hover:bg-white/[0.04]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-white/10 px-2 py-1 text-[0.7rem] text-slate-400"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-teal-300">
                    GitHub
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Panel>
      </Stage>

      <Stage id="skills">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            {stages[4].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Technical skills
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {profile.skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-medium tracking-[0.14em] text-slate-400 uppercase">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-white/10 py-2 text-sm font-medium text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Panel>
      </Stage>

      <Stage id="education">
        <Panel>
          <p className="text-xs font-medium tracking-[0.16em] text-teal-300/90 uppercase">
            {stages[5].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Education & certifications
          </h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              {profile.education.map((item) => (
                <div key={item.school} className="border-t border-white/10 pt-4">
                  <p className="text-xs font-medium text-slate-400">{item.period}</p>
                  <h3 className="mt-2 font-display text-base font-semibold text-white sm:text-lg">
                    {item.credential}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {item.school} · {item.location}
                  </p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {profile.certifications.map((cert) => (
                <div key={cert.name} className="border-t border-white/10 pt-4">
                  <h3 className="font-display text-base font-semibold text-white">
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              ))}
            </div>
          </div>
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
