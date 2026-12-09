"use client";

import { useEffect, useMemo, useState } from "react";
import { profile, stages } from "@/components/portfolio-3d/sections-data";
import { TechMark } from "@/components/portfolio-3d/tech-mark";
import { cn } from "cn";

type StageAsideProps = {
  activeIndex: number;
  className?: string;
};

function AsideShell({
  eyebrow,
  title,
  children,
  stageKey,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  stageKey: string;
}) {
  return (
    <div
      key={stageKey}
      className="stage-aside-panel pointer-events-auto flex h-full flex-col justify-start sm:justify-center"
    >
      <p className="text-[0.65rem] font-medium tracking-[0.18em] text-teal-300/90 uppercase sm:text-[0.7rem]">
        {eyebrow}
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl xl:text-3xl">
        {title}
      </h3>
      <div className="mt-4 sm:mt-6">{children}</div>
    </div>
  );
}

function MetricBars({
  items,
}: {
  items: { label: string; value: number }[];
}) {
  return (
    <div className="space-y-3 sm:space-y-4">
      {items.map((item, index) => (
        <div
          key={item.label}
          className="stage-aside-item"
          style={{ animationDelay: `${index * 90}ms` }}
        >
          <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
            <span className="text-slate-300">{item.label}</span>
            <span className="font-medium text-teal-300">{item.value}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="metric-bar h-full rounded-full bg-gradient-to-r from-teal-500 to-sky-400"
              style={{ ["--bar-width" as string]: `${item.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function OrbitTechs({ names }: { names: string[] }) {
  return (
    <div className="tech-orbit-frame relative mx-auto aspect-square w-full max-w-[14rem] sm:max-w-[18rem] xl:max-w-[22rem]">
      <div className="absolute inset-[18%] rounded-full border border-teal-400/20" />
      <div className="absolute inset-[32%] rounded-full border border-sky-400/15" />
      <div className="tech-orbit absolute inset-0">
        {names.map((name, index) => {
          const angle = (360 / names.length) * index;
          return (
            <div
              key={name}
              className="tech-orbit-slot absolute top-1/2 left-1/2"
              style={{
                ["--orbit-angle" as string]: `${angle}deg`,
              }}
            >
              <div className="tech-orbit-counter">
                <TechMark name={name} size="sm" />
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="rounded-2xl border border-white/10 bg-[#121a24]/80 px-3 py-2 text-center backdrop-blur-md sm:px-4 sm:py-3">
          <p className="font-display text-xs font-semibold text-white sm:text-sm">
            Stack focus
          </p>
          <p className="mt-1 text-[0.65rem] text-slate-400 sm:text-xs">
            Live project signals
          </p>
        </div>
      </div>
    </div>
  );
}

function IntroAside() {
  const coreStack = ["Python", "Flask", "Django", "ReactJS", "MySQL", "REST APIs"];
  return (
    <AsideShell
      stageKey="intro"
      eyebrow="Profile signal"
      title="What you will scroll through"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          {profile.metrics.slice(0, 4).map((item, index) => (
            <div
              key={item.label}
              className="stage-aside-item rounded-xl border border-white/10 bg-white/[0.03] p-3"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <p className="font-display text-base font-semibold text-teal-300 sm:text-lg">
                {item.value}
              </p>
              <p className="mt-1 text-[0.65rem] text-slate-400 sm:text-[0.7rem]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
        <div className="stage-aside-item rounded-2xl border border-white/10 bg-white/[0.04] p-3 sm:p-4">
          <p className="text-[0.65rem] tracking-[0.14em] text-slate-400 uppercase sm:text-[0.7rem]">
            Core stack preview
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
            {coreStack.map((tech, index) => (
              <div
                key={tech}
                className="stage-aside-item"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <TechMark name={tech} size="sm" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AsideShell>
  );
}

function AboutAside() {
  return (
    <AsideShell stageKey="about" eyebrow="Profile analysis" title="Work highlights">
      <MetricBars
        items={[
          { label: "Full-stack ownership", value: 92 },
          { label: "API & schema design", value: 88 },
          { label: "Data fluency", value: 84 },
          { label: "React delivery", value: 78 },
        ]}
      />
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3">
        {profile.metrics.slice(0, 4).map((item, index) => (
          <div
            key={item.label}
            className="stage-aside-item rounded-xl border border-white/10 bg-white/[0.03] p-3"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <p className="font-display text-base font-semibold text-white sm:text-lg">
              {item.value}
            </p>
            <p className="mt-1 text-[0.65rem] text-slate-400 sm:text-[0.7rem]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </AsideShell>
  );
}

function ExperienceAside() {
  return (
    <AsideShell
      stageKey="experience"
      eyebrow="Career pulse"
      title="Role progression"
    >
      <div className="relative space-y-3 pl-1 sm:pl-2">
        <span className="absolute top-2 bottom-2 left-[1.05rem] w-px bg-gradient-to-b from-teal-400 via-teal-400/40 to-transparent sm:left-[1.15rem]" />
        {profile.experience.map((job, index) => (
          <div
            key={`${job.company}-${job.role}`}
            className="stage-aside-item relative grid grid-cols-[24px_1fr] gap-2.5 sm:grid-cols-[28px_1fr] sm:gap-3"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <span className="mt-2 size-2.5 justify-self-center rounded-full border border-teal-300 bg-[#0a1017] shadow-[0_0_0_4px_rgba(45,212,191,0.12)] sm:size-3" />
            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
              <p className="text-sm font-medium text-white">{job.role}</p>
              <p className="text-xs text-teal-300/90">{job.company}</p>
              <p className="mt-1 text-[0.7rem] text-slate-500">{job.period}</p>
            </div>
          </div>
        ))}
      </div>
    </AsideShell>
  );
}

function ProjectsAside({ cycle }: { cycle: number }) {
  const project = profile.projects[cycle % profile.projects.length];
  const allTech = useMemo(() => {
    const set = new Set<string>();
    profile.projects.forEach((item) => item.stack.forEach((tech) => set.add(tech)));
    return Array.from(set);
  }, []);

  return (
    <AsideShell
      stageKey={`projects-${project.name}`}
      eyebrow="Project stack"
      title={project.name}
    >
      <p className="mb-4 text-sm leading-relaxed text-slate-400 sm:mb-5">
        Technologies in focus for this build, with a rotating analysis view across
        selected projects.
      </p>
      <div className="mb-5 grid grid-cols-3 gap-2 sm:mb-6 sm:grid-cols-4 sm:gap-3">
        {project.stack.map((tech, index) => (
          <div
            key={tech}
            className="stage-aside-item"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <TechMark name={tech} size="sm" />
          </div>
        ))}
      </div>
      <OrbitTechs names={allTech.slice(0, 8)} />
      <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:mt-6 sm:p-4">
        <p className="text-[0.65rem] tracking-[0.14em] text-slate-400 uppercase sm:text-[0.7rem]">
          Stack mix across selected builds
        </p>
        <div className="mt-3">
          <MetricBars
            items={[
              { label: "Python / ML", value: 86 },
              { label: "SQL / data prep", value: 80 },
              { label: "Dashboards", value: 72 },
            ]}
          />
        </div>
      </div>
    </AsideShell>
  );
}

function SkillsAside() {
  const skills = profile.skillGroups.flatMap((group) => group.items).slice(0, 12);
  return (
    <AsideShell stageKey="skills" eyebrow="Capability map" title="Tech constellation">
      <div className="grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-4 sm:gap-y-5">
        {skills.map((skill, index) => (
          <div
            key={skill}
            className="stage-aside-item"
            style={{ animationDelay: `${index * 45}ms` }}
          >
            <TechMark name={skill} size="sm" />
          </div>
        ))}
      </div>
    </AsideShell>
  );
}

function EducationAside() {
  return (
    <AsideShell
      stageKey="education"
      eyebrow="Learning path"
      title="Credentials in motion"
    >
      <div className="space-y-3">
        {profile.education.map((item, index) => (
          <div
            key={item.credential}
            className="stage-aside-item rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:p-4"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <p className="text-sm font-medium text-white">{item.credential}</p>
            <p className="mt-1 text-xs text-teal-300">{item.school}</p>
            <p className="mt-1 text-[0.7rem] text-slate-500">{item.period}</p>
          </div>
        ))}
      </div>
    </AsideShell>
  );
}

function VoiceAside() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % profile.recommendations.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);
  const item = profile.recommendations[index];

  return (
    <AsideShell
      stageKey={`voice-${index}`}
      eyebrow="Collaborator signal"
      title="In their words"
    >
      <blockquote className="rounded-2xl border border-teal-400/20 bg-teal-400/[0.06] p-4 text-sm leading-relaxed text-slate-200 italic sm:p-5 sm:text-base">
        “{item.quote}”
      </blockquote>
      <p className="mt-4 text-sm font-medium text-white">{item.name}</p>
      <p className="text-xs text-slate-400">{item.role}</p>
      <div className="mt-5 flex gap-2">
        {profile.recommendations.map((_, dot) => (
          <span
            key={dot}
            className={cn(
              "h-1.5 w-6 rounded-full transition",
              dot === index ? "bg-teal-400" : "bg-white/15"
            )}
          />
        ))}
      </div>
    </AsideShell>
  );
}

function ContactAside() {
  return (
    <AsideShell stageKey="contact" eyebrow="Next step" title="Ready to connect">
      <div className="space-y-4">
        <div className="stage-aside-item rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
          <p className="text-sm text-slate-300">{profile.availability.note}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.availability.focus.map((item) => (
              <span
                key={item}
                className="rounded-md border border-teal-400/25 bg-teal-400/10 px-2.5 py-1 text-xs text-teal-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div
          className="stage-aside-item grid grid-cols-1 gap-3 sm:grid-cols-2"
          style={{ animationDelay: "100ms" }}
        >
          <div className="rounded-xl border border-white/10 bg-[#121a24]/70 p-4">
            <p className="text-[0.7rem] text-slate-400 uppercase">Email</p>
            <p className="mt-2 break-all text-sm text-white">{profile.email}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#121a24]/70 p-4">
            <p className="text-[0.7rem] text-slate-400 uppercase">Resume</p>
            <p className="mt-2 text-sm text-teal-300">PDF ready</p>
          </div>
        </div>
      </div>
    </AsideShell>
  );
}

function useStageBody(activeIndex: number) {
  const [projectCycle, setProjectCycle] = useState(0);
  const stage = stages[activeIndex] ?? stages[0];

  useEffect(() => {
    if (stage.id !== "projects") return;
    const id = window.setInterval(() => {
      setProjectCycle((value) => value + 1);
    }, 3800);
    return () => window.clearInterval(id);
  }, [stage.id]);

  switch (stage.id) {
    case "about":
      return <AboutAside />;
    case "experience":
      return <ExperienceAside />;
    case "projects":
      return <ProjectsAside cycle={projectCycle} />;
    case "skills":
      return <SkillsAside />;
    case "education":
      return <EducationAside />;
    case "voice":
      return <VoiceAside />;
    case "contact":
      return <ContactAside />;
    default:
      return <IntroAside />;
  }
}

export function StageAside({ activeIndex, className }: StageAsideProps) {
  const body = useStageBody(activeIndex);

  return (
    <aside
      aria-live="polite"
      className={cn("flex h-full min-h-0 flex-col", className)}
    >
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1520]/78 p-4 shadow-[0_30px_100px_-50px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-5 xl:p-6">
        <div className="pointer-events-none absolute -top-16 -right-10 size-44 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 size-48 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="relative min-h-0 flex-1 overflow-y-auto panel-scroll">
          {body}
        </div>
      </div>
    </aside>
  );
}

export function MobileAnalysisSheet({ activeIndex }: { activeIndex: number }) {
  const [open, setOpen] = useState(false);
  const body = useStageBody(activeIndex);
  const stage = stages[activeIndex] ?? stages[0];

  useEffect(() => {
    setOpen(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 lg:hidden">
      <div className="pointer-events-auto mx-auto flex w-full max-w-6xl justify-end px-4 pb-[calc(3.75rem+env(safe-area-inset-bottom))] sm:px-6">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-md border border-teal-400/30 bg-[#0d1520]/90 px-3 py-2 text-xs font-semibold text-teal-200 shadow-lg backdrop-blur-md"
        >
          Stage analysis · {stage.label}
        </button>
      </div>

      {open ? (
        <div className="pointer-events-auto fixed inset-0 z-50 flex flex-col justify-end bg-[#0a1017]/70 backdrop-blur-sm">
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label="Close analysis"
            onClick={() => setOpen(false)}
          />
          <div className="relative max-h-[78svh] overflow-hidden rounded-t-2xl border border-white/10 bg-[#0d1520] shadow-[0_-24px_80px_-40px_rgba(0,0,0,0.85)]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <p className="text-[0.65rem] tracking-[0.16em] text-teal-300/90 uppercase">
                  Stage analysis
                </p>
                <p className="font-display text-sm font-semibold text-white">
                  {stage.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white"
              >
                Close
              </button>
            </div>
            <div className="max-h-[calc(78svh-3.5rem)] overflow-y-auto panel-scroll p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              {body}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
