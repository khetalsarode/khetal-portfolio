"use client";

import { useEffect, useMemo, useState } from "react";
import { profile, stages } from "@/components/portfolio-3d/sections-data";
import { TechMark } from "@/components/portfolio-3d/tech-mark";
import { cn } from "cn";

type StageAsideProps = {
  activeIndex: number;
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
      className="stage-aside-panel pointer-events-auto flex h-full flex-col justify-center"
    >
      <p className="text-[0.7rem] font-medium tracking-[0.18em] text-teal-300/90 uppercase">
        {eyebrow}
      </p>
      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white xl:text-3xl">
        {title}
      </h3>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function MetricBars({
  items,
}: {
  items: { label: string; value: number }[];
}) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.label} className="stage-aside-item" style={{ animationDelay: `${index * 90}ms` }}>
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
    <div className="relative mx-auto aspect-square w-full max-w-[22rem]">
      <div className="absolute inset-[18%] rounded-full border border-teal-400/20" />
      <div className="absolute inset-[32%] rounded-full border border-sky-400/15" />
      <div className="tech-orbit absolute inset-0">
        {names.map((name, index) => {
          const angle = (360 / names.length) * index;
          return (
            <div
              key={name}
              className="absolute top-1/2 left-1/2"
              style={{
                transform: `rotate(${angle}deg) translateY(-8.5rem) rotate(-${angle}deg)`,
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
        <div className="rounded-2xl border border-white/10 bg-[#121a24]/80 px-4 py-3 text-center backdrop-blur-md">
          <p className="font-display text-sm font-semibold text-white">Stack focus</p>
          <p className="mt-1 text-xs text-slate-400">Live project signals</p>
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
        <div className="grid grid-cols-2 gap-3">
          {profile.metrics.slice(0, 4).map((item, index) => (
            <div
              key={item.label}
              className="stage-aside-item rounded-xl border border-white/10 bg-white/[0.03] p-3"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <p className="font-display text-lg font-semibold text-teal-300">
                {item.value}
              </p>
              <p className="mt-1 text-[0.7rem] text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="stage-aside-item rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-[0.7rem] tracking-[0.14em] text-slate-400 uppercase">
            Core stack preview
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3">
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
        <p className="text-sm leading-relaxed text-slate-400">
          Left side carries the story. This panel tracks stage analysis as you
          move through the roadmap.
        </p>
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
      <div className="mt-6 grid grid-cols-2 gap-3">
        {profile.metrics.slice(0, 4).map((item, index) => (
          <div
            key={item.label}
            className="stage-aside-item rounded-xl border border-white/10 bg-white/[0.03] p-3"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <p className="font-display text-lg font-semibold text-white">
              {item.value}
            </p>
            <p className="mt-1 text-[0.7rem] text-slate-400">{item.label}</p>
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
      <div className="relative space-y-3 pl-2">
        <span className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-gradient-to-b from-teal-400 via-teal-400/40 to-transparent" />
        {profile.experience.map((job, index) => (
          <div
            key={`${job.company}-${job.role}`}
            className="stage-aside-item relative grid grid-cols-[28px_1fr] gap-3"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <span className="mt-2 size-3 justify-self-center rounded-full border border-teal-300 bg-[#0a1017] shadow-[0_0_0_4px_rgba(45,212,191,0.12)]" />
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
      <p className="mb-5 text-sm leading-relaxed text-slate-400">
        Technologies in focus for this build, with a rotating analysis view across
        selected projects.
      </p>
      <div className="mb-6 grid grid-cols-4 gap-3">
        {project.stack.map((tech, index) => (
          <div
            key={tech}
            className="stage-aside-item"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <TechMark name={tech} size="md" />
          </div>
        ))}
      </div>
      <OrbitTechs names={allTech.slice(0, 8)} />
      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <p className="text-[0.7rem] tracking-[0.14em] text-slate-400 uppercase">
          Stack mix across selected builds
        </p>
        <MetricBars
          items={[
            { label: "Python / ML", value: 86 },
            { label: "SQL / data prep", value: 80 },
            { label: "Dashboards", value: 72 },
          ]}
        />
      </div>
    </AsideShell>
  );
}

function SkillsAside() {
  const skills = profile.skillGroups.flatMap((group) => group.items).slice(0, 12);
  return (
    <AsideShell stageKey="skills" eyebrow="Capability map" title="Tech constellation">
      <div className="grid grid-cols-4 gap-x-2 gap-y-5">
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
            className="stage-aside-item rounded-xl border border-white/10 bg-white/[0.03] p-4"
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
    <AsideShell stageKey={`voice-${index}`} eyebrow="Collaborator signal" title="In their words">
      <blockquote className="rounded-2xl border border-teal-400/20 bg-teal-400/[0.06] p-5 text-base leading-relaxed text-slate-200 italic">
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
        <div className="stage-aside-item rounded-2xl border border-white/10 bg-white/[0.04] p-5">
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
        <div className="stage-aside-item grid grid-cols-2 gap-3" style={{ animationDelay: "100ms" }}>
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

export function StageAside({ activeIndex }: StageAsideProps) {
  const [projectCycle, setProjectCycle] = useState(0);
  const stage = stages[activeIndex] ?? stages[0];

  useEffect(() => {
    if (stage.id !== "projects") return;
    const id = window.setInterval(() => {
      setProjectCycle((value) => value + 1);
    }, 3800);
    return () => window.clearInterval(id);
  }, [stage.id]);

  let body: React.ReactNode = <IntroAside />;
  switch (stage.id) {
    case "about":
      body = <AboutAside />;
      break;
    case "experience":
      body = <ExperienceAside />;
      break;
    case "projects":
      body = <ProjectsAside cycle={projectCycle} />;
      break;
    case "skills":
      body = <SkillsAside />;
      break;
    case "education":
      body = <EducationAside />;
      break;
    case "voice":
      body = <VoiceAside />;
      break;
    case "contact":
      body = <ContactAside />;
      break;
    default:
      body = <IntroAside />;
  }

  return (
    <aside aria-live="polite" className="flex h-full min-h-0 flex-col">
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1520]/78 p-5 shadow-[0_30px_100px_-50px_rgba(0,0,0,0.9)] backdrop-blur-xl xl:p-6">
        <div className="pointer-events-none absolute -top-16 -right-10 size-44 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 size-48 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="relative min-h-0 flex-1 overflow-y-auto panel-scroll">
          {body}
        </div>
      </div>
    </aside>
  );
}
