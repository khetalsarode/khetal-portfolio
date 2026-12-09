import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <p className="text-sm font-medium tracking-[0.18em] text-tide uppercase">
          Projects
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
          Selected work across analytics and prediction.
        </h2>

        <div className="mt-14 divide-y divide-border/80 border-y border-border/80">
          {profile.projects.map((project, index) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-5 py-10 transition duration-300 hover:bg-foam/60 hover:[transform:perspective(900px)_rotateX(1.5deg)_translateY(-2px)] sm:grid-cols-[88px_1fr_auto] sm:items-start sm:gap-8"
            >
              <span className="font-display text-3xl text-tide/50 transition group-hover:text-signal">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-3 max-w-2xl text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-signal transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                GitHub
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
