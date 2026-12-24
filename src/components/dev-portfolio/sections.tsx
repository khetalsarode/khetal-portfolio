"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { TechChip } from "@/components/dev-portfolio/tech-chip";

function SectionHead({
  kicker,
  title,
  file,
}: {
  kicker: string;
  title: string;
  file: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono text-[0.72rem] tracking-[0.18em] text-[var(--ws-gold)] uppercase">
          {kicker}
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--ws-text)] sm:text-4xl">
          {title}
        </h2>
      </div>
      <p className="font-mono text-xs text-[var(--ws-faint)]">{file}</p>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="hero" className="scroll-mt-28 px-4 py-10 sm:px-8 sm:py-14">
      <div className="grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="ws-rise">
          <p className="font-mono text-sm text-[var(--ws-comment)]">
            <span className="text-[var(--ws-keyword)]">class</span>{" "}
            <span className="text-[var(--ws-gold)]">PythonDeveloper</span>:
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.9] font-semibold tracking-[-0.05em]">
            {profile.firstName}
            <span className="block text-[var(--ws-gold)]">{profile.lastName}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--ws-muted)] sm:text-xl">
            {profile.tagline}
          </p>

          <div className="mt-6 rounded-lg border border-[var(--ws-line)] bg-[var(--ws-panel)] p-4 font-mono text-[0.82rem] leading-7">
            <p>
              <span className="text-[var(--ws-gutter)]">01</span>{" "}
              <span className="text-[var(--ws-keyword)]">def</span>{" "}
              <span className="text-[var(--ws-cyan)]">stack</span>():
            </p>
            <p>
              <span className="text-[var(--ws-gutter)]">02</span>{" "}
              <span className="pl-4 text-[var(--ws-keyword)]">return</span>{" "}
              <span className="text-[var(--ws-string)]">
                [&quot;Flask&quot;, &quot;Django&quot;, &quot;React&quot;, &quot;MySQL&quot;]
              </span>
            </p>
            <p>
              <span className="text-[var(--ws-gutter)]">03</span>{" "}
              <span className="text-[var(--ws-comment)]">
                # {profile.location} · {profile.availability.status}
              </span>
              <span className="ws-caret" aria-hidden />
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--ws-gold)] px-4 py-2.5 font-display text-sm font-semibold text-[#1a160c]"
            >
              Open projects
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href={profile.resumeHref}
              download
              className="inline-flex items-center gap-2 rounded-md border border-[var(--ws-line)] bg-[var(--ws-panel)] px-4 py-2.5 font-display text-sm font-semibold"
            >
              <Download className="size-4" />
              resume.pdf
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--ws-line)] px-4 py-2.5 font-mono text-sm text-[var(--ws-cyan)]"
            >
              $ mail khetal
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {profile.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-[var(--ws-line)] bg-[var(--ws-elev)] px-4 py-3"
              >
                <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[var(--ws-faint)] uppercase">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-lg font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="ws-window ws-rise">
          <div className="flex items-center justify-between border-b border-[var(--ws-line)] bg-[var(--ws-chrome)] px-3 py-2 font-mono text-[0.7rem] text-[var(--ws-faint)]">
            <span>profile.jpg</span>
            <span>preview</span>
          </div>
          <div className="relative aspect-[4/5] bg-[var(--ws-panel)]">
            <Image
              src="/profile-hero.jpg"
              alt={`${profile.name}, ${profile.title}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover object-top"
            />
          </div>
          <div className="space-y-2 border-t border-[var(--ws-line)] px-4 py-3 font-mono text-xs text-[var(--ws-muted)]">
            <p>
              role <span className="text-[var(--ws-gold)]">{profile.title}</span>
            </p>
            <p>
              loc <span className="text-[var(--ws-cyan)]">{profile.location}</span>
            </p>
            <p>
              focus {profile.availability.focus.join(" · ")}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28 border-t border-[var(--ws-line)] px-4 py-12 sm:px-8">
      <SectionHead kicker="01 / module" title="About this runtime" file="about.py" />
      <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="ws-window">
          <div className="border-b border-[var(--ws-line)] bg-[var(--ws-chrome)] px-3 py-2 font-mono text-[0.7rem] text-[var(--ws-faint)]">
            about.jpg
          </div>
          <div className="relative aspect-[4/5]">
            <Image
              src="/profile-about.jpg"
              alt={`${profile.name} portrait`}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover object-top"
            />
          </div>
        </div>
        <div className="space-y-5">
          {profile.about.map((paragraph, index) => (
            <p
              key={paragraph}
              className={
                index === 0
                  ? "text-lg leading-relaxed text-[var(--ws-text)]"
                  : "text-base leading-relaxed text-[var(--ws-muted)] sm:text-lg"
              }
            >
              {paragraph}
            </p>
          ))}
          <div className="grid gap-3 sm:grid-cols-2">
            {profile.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-[var(--ws-line)] bg-[var(--ws-panel)] p-4"
              >
                <p className="font-mono text-[0.68rem] tracking-[0.14em] text-[var(--ws-gold)] uppercase">
                  {metric.label}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold">{metric.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ws-muted)]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection({ skill }: { skill: string | null }) {
  return (
    <section
      id="experience"
      className="scroll-mt-28 border-t border-[var(--ws-line)] px-4 py-12 sm:px-8"
    >
      <SectionHead kicker="02 / git log" title="Career commits" file="experience.log" />
      <ol className="space-y-4">
        {profile.experience.map((job, index) => {
          const matched = !skill || job.skills.some((item) => item === skill);
          return (
            <li
              key={`${job.company}-${job.role}`}
              className={`ws-window p-5 transition ${matched ? "opacity-100" : "opacity-35"}`}
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--ws-faint)]">
                <span className="text-[var(--ws-gold)]">
                  commit {String(index + 1).padStart(2, "0")}
                  {index === 0 ? " · HEAD" : ""}
                </span>
                <span>{job.period}</span>
                <span>{job.location}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold">{job.role}</h3>
              <p className="mt-1 text-[var(--ws-cyan)]">{job.company}</p>
              <ul className="mt-4 space-y-2 text-[var(--ws-muted)]">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--ws-gold)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.skills.map((item) => (
                  <TechChip key={item} name={item} active={skill === item} />
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function ProjectsSection({ skill }: { skill: string | null }) {
  const [open, setOpen] = useState<string>(profile.projects[0]?.name ?? "");

  return (
    <section
      id="projects"
      className="scroll-mt-28 border-t border-[var(--ws-line)] px-4 py-12 sm:px-8"
    >
      <SectionHead kicker="03 / repositories" title="Selected builds" file="projects/" />
      <div className="space-y-4">
        {profile.projects.map((project) => {
          const matched = !skill || project.stack.some((item) => item === skill);
          const expanded = open === project.name;
          return (
            <article
              key={project.name}
              className={`ws-window transition ${matched ? "opacity-100" : "opacity-35"}`}
            >
              <button
                type="button"
                className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
                onClick={() => setOpen(expanded ? "" : project.name)}
                aria-expanded={expanded}
              >
                <div>
                  <p className="font-mono text-xs text-[var(--ws-gold)]">
                    repo/{project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold">{project.name}</h3>
                  <p className="mt-2 max-w-3xl text-[var(--ws-muted)]">{project.description}</p>
                </div>
                <span className="font-mono text-xs text-[var(--ws-faint)]">
                  {expanded ? "collapse" : "inspect"}
                </span>
              </button>
              <div className="flex flex-wrap gap-2 px-5 pb-4">
                {project.stack.map((item) => (
                  <TechChip key={item} name={item} active={skill === item} />
                ))}
              </div>
              {expanded ? (
                <div className="space-y-5 border-t border-[var(--ws-line)] px-5 py-5">
                  <div className="grid gap-4 md:grid-cols-3">
                    {(
                      [
                        ["problem", project.caseStudy.problem],
                        ["approach", project.caseStudy.approach],
                        ["result", project.caseStudy.result],
                      ] as const
                    ).map(([label, text]) => (
                      <div key={label} className="rounded-lg bg-[var(--ws-panel)] p-4">
                        <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[var(--ws-gold)] uppercase">
                          {label}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ws-muted)]">
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="font-mono text-xs text-[var(--ws-cyan)]">
                      architecture · {project.architecture.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {project.architecture.nodes.map((node, index) => (
                        <span key={node.id} className="inline-flex items-center gap-2">
                          <span className="rounded-md border border-[var(--ws-line)] bg-[var(--ws-panel)] px-2.5 py-1 font-mono text-xs">
                            {node.label}
                          </span>
                          {index < project.architecture.nodes.length - 1 ? (
                            <span className="text-[var(--ws-gold)]">→</span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-sm text-[var(--ws-muted)]">
                      {project.architecture.before} → {project.architecture.after}
                    </p>
                  </div>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-sm text-[var(--ws-gold)]"
                  >
                    open on GitHub
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function SkillsSection({
  skill,
  onSkill,
}: {
  skill: string | null;
  onSkill: (value: string | null) => void;
}) {
  const allSkills = useMemo(
    () => profile.skillGroups.flatMap((group) => group.items),
    []
  );

  return (
    <section
      id="skills"
      className="scroll-mt-28 border-t border-[var(--ws-line)] px-4 py-12 sm:px-8"
    >
      <SectionHead
        kicker="04 / environment"
        title="Installed packages"
        file="requirements.txt"
      />
      <p className="mb-6 max-w-2xl text-[var(--ws-muted)]">
        Filter the log and repositories by a package. Click again to clear.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        {allSkills.map((item) => (
          <TechChip
            key={item}
            name={item}
            active={skill === item}
            onClick={() => onSkill(skill === item ? null : item)}
          />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {profile.skillGroups.map((group) => (
          <div key={group.title} className="ws-window p-5">
            <p className="font-mono text-xs tracking-[0.16em] text-[var(--ws-gold)] uppercase">
              {group.title}
            </p>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between border-b border-[var(--ws-line)] py-2 font-mono text-sm"
                >
                  <span>{item}</span>
                  <span className="text-[var(--ws-faint)]">== latest</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-28 border-t border-[var(--ws-line)] px-4 py-12 sm:px-8"
    >
      <SectionHead kicker="05 / changelog" title="Learning path" file="education.md" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          {profile.education.map((item) => (
            <div key={item.school} className="ws-window p-5">
              <p className="font-mono text-xs text-[var(--ws-gold)]">{item.period}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{item.credential}</h3>
              <p className="mt-2 text-[var(--ws-muted)]">
                {item.school} · {item.location}
              </p>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          {profile.certifications.map((item) => (
            <div key={item.name} className="rounded-lg border border-[var(--ws-line)] p-4">
              <p className="font-mono text-xs text-[var(--ws-cyan)]">
                {item.issuer} · {item.year}
              </p>
              <p className="mt-2 font-display text-lg font-semibold">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VoiceSection() {
  return (
    <section
      id="voice"
      className="scroll-mt-28 border-t border-[var(--ws-line)] px-4 py-12 sm:px-8"
    >
      <SectionHead kicker="06 / reviews" title="Notes from collaborators" file="reviews.md" />
      <div className="grid gap-4 lg:grid-cols-3">
        {profile.recommendations.map((item) => (
          <blockquote key={item.name} className="ws-window p-5">
            <p className="text-[var(--ws-muted)]">&ldquo;{item.quote}&rdquo;</p>
            <footer className="mt-4">
              <p className="font-display font-semibold">{item.name}</p>
              <p className="font-mono text-xs text-[var(--ws-faint)]">{item.role}</p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-28 min-h-[70svh] border-t border-[var(--ws-line)] px-4 py-12 sm:px-8"
    >
      <SectionHead kicker="07 / ship" title="Start a conversation" file="contact.py" />
      <div className="ws-window grid gap-6 p-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="font-mono text-sm text-[var(--ws-comment)]">
            # {profile.availability.note}
          </p>
          <p className="mt-4 max-w-xl text-lg text-[var(--ws-muted)]">
            {profile.availability.status}. Preference: {profile.availability.preference}.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-block break-all font-display text-2xl font-semibold text-[var(--ws-gold)] sm:text-3xl"
          >
            {profile.email}
          </a>
        </div>
        <div className="space-y-3">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 rounded-md border border-[var(--ws-line)] px-4 py-3"
          >
            <Mail className="size-4 text-[var(--ws-gold)]" />
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-3 rounded-md border border-[var(--ws-line)] px-4 py-3"
          >
            <Phone className="size-4 text-[var(--ws-gold)]" />
            {profile.phone}
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-md border border-[var(--ws-line)] px-4 py-3"
          >
            LinkedIn
            <ArrowUpRight className="size-4" />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-md border border-[var(--ws-line)] px-4 py-3"
          >
            GitHub
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
