import { profile } from "@/data/profile";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <p className="text-sm font-medium tracking-[0.18em] text-tide uppercase">
          Experience
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
          Roles where delivery, APIs, and data meet.
        </h2>

        <ol className="mt-14 space-y-0">
          {profile.experience.map((job, index) => (
            <li
              key={`${job.company}-${job.role}`}
              className="grid gap-6 border-t border-border/80 py-10 md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]"
            >
              <div>
                <p className="text-sm text-tide">{job.period}</p>
                <p className="mt-2 text-sm text-muted-foreground">{job.location}</p>
                {index === 0 ? (
                  <span className="mt-4 inline-flex rounded-md bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                    Current
                  </span>
                ) : null}
              </div>

              <div>
                <h3 className="font-display text-2xl tracking-tight text-ink">
                  {job.role}
                </h3>
                <p className="mt-1 text-base text-signal-deep">{job.company}</p>
                <ul className="mt-5 space-y-2.5 text-muted-foreground">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-signal"
                        aria-hidden
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
