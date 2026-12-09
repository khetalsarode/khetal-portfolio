"use client";

import { useEffect, useRef, useState } from "react";
import { profile, stages, totalPages } from "@/components/portfolio-3d/sections-data";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-h-[calc(100svh-6.5rem)] overflow-y-auto rounded-sm border border-white/15 bg-[#0d141c]/80 p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-8">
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
      className="flex min-h-svh w-full snap-start items-center px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
}

type ContentScrollerProps = {
  onProgress: (progress: number, index: number) => void;
  scrollerRef: React.MutableRefObject<HTMLDivElement | null>;
};

export function ContentScroller({ onProgress, scrollerRef }: ContentScrollerProps) {
  const localRef = useRef<HTMLDivElement | null>(null);
  const [sketchReady, setSketchReady] = useState(true);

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
      className="relative z-10 h-svh overflow-y-auto scroll-smooth overscroll-contain text-white [scrollbar-width:thin]"
      style={{ scrollSnapType: "y proximity" }}
    >
      <Stage id="intro">
        <Panel>
          <div
            className={
              sketchReady
                ? "grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
                : "grid items-center gap-8"
            }
          >
            {sketchReady ? (
              <figure className="relative mx-auto w-full max-w-[260px] lg:mx-0 lg:max-w-[300px]">
                <div
                  className="absolute -inset-4 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(201,133,45,0.22),transparent_65%)] blur-2xl"
                  aria-hidden
                />
                <div className="relative overflow-hidden rounded-[1.25rem] border border-white/25 bg-[#f4efe6] p-2 shadow-[0_28px_70px_-36px_rgba(0,0,0,0.95)]">
                  <div className="overflow-hidden rounded-[0.9rem] border border-[#d7cbb8] bg-[#f7f2ea]">
                    <img
                      src={profile.sketchImage}
                      alt={`Professional sketch portrait of ${profile.name}`}
                      className="aspect-[4/5] w-full object-cover object-[center_18%]"
                      onError={() => setSketchReady(false)}
                    />
                  </div>
                </div>
                <figcaption className="mt-3 text-center font-mono text-[0.65rem] tracking-[0.18em] text-white/45 uppercase">
                  Portrait sketch
                </figcaption>
              </figure>
            ) : null}
            <div>
              <p className="font-mono text-[0.72rem] tracking-[0.24em] text-[#ffb454] uppercase">
                {stages[0].eyebrow}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.8rem,9vw,6rem)] leading-[0.9] font-semibold tracking-[-0.05em]">
                {profile.firstName}
                <span className="block text-[#ffb454]">{profile.lastName}</span>
              </h1>
              <p className="mt-3 font-mono text-xs tracking-[0.18em] text-white/60 uppercase">
                {profile.title} · {profile.location}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                {profile.tagline}
              </p>
              <p className="mt-8 font-mono text-[0.7rem] tracking-[0.2em] text-[#9fe8db] uppercase">
                Scroll to travel through my details in 3D
              </p>
            </div>
          </div>
        </Panel>
      </Stage>

      <Stage id="about">
        <Panel>
          <p className="font-mono text-[0.72rem] tracking-[0.24em] text-[#ffb454] uppercase">
            {stages[1].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Built for products that need to ship.
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-white/75">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {profile.highlights.map((item) => (
              <div key={item.label} className="border border-white/10 bg-white/5 p-4">
                <p className="font-mono text-[0.65rem] tracking-[0.16em] text-[#c9852d] uppercase">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </Panel>
      </Stage>

      <Stage id="experience">
        <Panel>
          <p className="font-mono text-[0.72rem] tracking-[0.24em] text-[#ffb454] uppercase">
            {stages[2].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Experience
          </h2>
          <div className="mt-6 space-y-6">
            {profile.experience.map((job) => (
              <article key={`${job.company}-${job.role}`} className="border-t border-white/10 pt-5">
                <p className="font-mono text-xs tracking-[0.14em] text-[#9fe8db] uppercase">
                  {job.period}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold sm:text-2xl">
                  {job.role}
                </h3>
                <p className="mt-1 text-[#ffb454]">{job.company}</p>
                <p className="mt-1 text-sm text-white/50">{job.location}</p>
                <ul className="mt-3 space-y-2 text-sm text-white/75 sm:text-base">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-px w-4 shrink-0 bg-[#c9852d]" />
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
          <p className="font-mono text-[0.72rem] tracking-[0.24em] text-[#ffb454] uppercase">
            {stages[3].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Projects
          </h2>
          <div className="mt-6 space-y-5">
            {profile.projects.map((project, index) => (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="block border-t border-white/10 pt-5 transition hover:border-[#c9852d]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-3xl font-semibold text-white/15">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold sm:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm text-white/70 sm:text-base">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="border border-white/15 px-2 py-1 font-mono text-[0.65rem] tracking-[0.12em] text-white/65 uppercase"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs tracking-[0.14em] text-[#ffb454] uppercase">
                    GitHub →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Panel>
      </Stage>

      <Stage id="skills">
        <Panel>
          <p className="font-mono text-[0.72rem] tracking-[0.24em] text-[#ffb454] uppercase">
            {stages[4].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Skills
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {profile.skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-xs tracking-[0.16em] text-[#c9852d] uppercase">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-white/10 py-2 font-display text-base font-medium sm:text-lg"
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
          <p className="font-mono text-[0.72rem] tracking-[0.24em] text-[#ffb454] uppercase">
            {stages[5].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Education & certifications
          </h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              {profile.education.map((item) => (
                <div key={item.school} className="border-t border-white/10 pt-4">
                  <p className="font-mono text-xs tracking-[0.14em] text-[#9fe8db] uppercase">
                    {item.period}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold sm:text-xl">
                    {item.credential}
                  </h3>
                  <p className="mt-1 text-sm text-white/60">
                    {item.school} · {item.location}
                  </p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {profile.certifications.map((cert) => (
                <div key={cert.name} className="border-t border-white/10 pt-4">
                  <h3 className="font-display text-base font-semibold sm:text-lg">
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/60">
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
          <p className="font-mono text-[0.72rem] tracking-[0.24em] text-[#ffb454] uppercase">
            {stages[6].eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s build the next release.
          </h2>
          <p className="mt-4 max-w-xl text-white/70">
            Open to Python, full-stack, and data-engineering conversations.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center rounded-sm bg-[#c9852d] px-5 py-3 font-display text-sm font-semibold text-[#101820] transition hover:bg-[#ffb454]"
            >
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center rounded-sm border border-white/20 px-5 py-3 font-display text-sm font-semibold text-white transition hover:border-[#c9852d]"
            >
              {profile.phone}
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-sm border border-white/20 px-5 py-3 font-display text-sm font-semibold text-white transition hover:border-[#c9852d]"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-sm border border-white/20 px-5 py-3 font-display text-sm font-semibold text-white transition hover:border-[#c9852d]"
            >
              GitHub
            </a>
          </div>
        </Panel>
      </Stage>
    </div>
  );
}
