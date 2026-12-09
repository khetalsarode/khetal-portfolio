import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-ink py-24 text-foam sm:py-32">
      <div className="section-shell">
        <p className="eyebrow text-brass">04 — Projects</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
          Selected builds across analytics and prediction.
        </h2>

        <div className="mt-16 space-y-0">
          {profile.projects.map((project, index) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-6 border-t border-white/15 py-10 transition hover:border-brass sm:grid-cols-[100px_1fr_auto] sm:items-start"
            >
              <span className="font-display text-5xl font-semibold text-white/15 transition group-hover:text-brass">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-3xl font-semibold tracking-tight text-white transition group-hover:text-ember sm:text-4xl">
                  {project.name}
                </h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-sm border border-white/15 px-2.5 py-1 font-mono text-[0.68rem] tracking-[0.12em] text-white/70 uppercase"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-brass transition group-hover:translate-x-1 group-hover:-translate-y-1">
                Open repo
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
