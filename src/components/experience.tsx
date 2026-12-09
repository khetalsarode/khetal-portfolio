import { profile } from "@/data/profile";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-tide">03 — Experience</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink sm:text-5xl lg:text-6xl">
              Delivery under real product pressure.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground lg:text-right">
            From trainee to Python developer — Flask, Django, React, MySQL, and
            end-to-end workflows.
          </p>
        </div>

        <ol className="mt-16">
          {profile.experience.map((job, index) => (
            <li
              key={`${job.company}-${job.role}`}
              className="group grid gap-6 border-t border-ink/15 py-10 md:grid-cols-[180px_1fr] lg:grid-cols-[220px_1fr_140px]"
            >
              <div>
                <p className="font-display text-4xl font-semibold tracking-tight text-ink/15 transition group-hover:text-brass sm:text-5xl">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 font-mono text-xs tracking-[0.14em] text-tide uppercase">
                  {job.period}
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {job.role}
                </h3>
                <p className="mt-2 text-lg text-signal">{job.company}</p>
                <ul className="mt-5 space-y-3 text-muted-foreground">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-px w-5 shrink-0 bg-brass" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2 lg:col-span-1 lg:text-right">
                <p className="text-sm text-muted-foreground">{job.location}</p>
                {index === 0 ? (
                  <span className="mt-3 inline-flex rounded-sm bg-accent px-2.5 py-1 font-mono text-[0.65rem] font-semibold tracking-[0.14em] text-accent-foreground uppercase">
                    Current
                  </span>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
