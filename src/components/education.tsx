import { profile } from "@/data/profile";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell grid gap-14 lg:grid-cols-2">
        <div>
          <p className="text-sm font-medium tracking-[0.18em] text-tide uppercase">
            Education
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
            Foundations in engineering and analytics.
          </h2>

          <ul className="mt-10 space-y-8">
            {profile.education.map((item) => (
              <li key={item.school} className="border-l-2 border-signal pl-5">
                <p className="text-sm text-tide">{item.period}</p>
                <h3 className="mt-1 font-display text-xl text-ink">
                  {item.credential}
                </h3>
                <p className="mt-1 text-muted-foreground">
                  {item.school} · {item.location}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium tracking-[0.18em] text-tide uppercase">
            Certifications
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
            Continued learning in cloud and BI.
          </h2>

          <ul className="mt-10 divide-y divide-border/80 border-y border-border/80">
            {profile.certifications.map((cert) => (
              <li
                key={cert.name}
                className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div>
                  <h3 className="text-lg text-ink">{cert.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
                <p className="shrink-0 text-sm text-tide">{cert.year}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
