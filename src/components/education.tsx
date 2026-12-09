import { profile } from "@/data/profile";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell grid gap-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-tide">06 — Education</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
            Engineering roots. Analytics depth.
          </h2>

          <ul className="mt-10 space-y-0">
            {profile.education.map((item, index) => (
              <li
                key={item.school}
                className="grid gap-2 border-t border-border py-7 sm:grid-cols-[88px_1fr]"
              >
                <p className="font-display text-3xl font-semibold text-brass/70">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <p className="font-mono text-xs tracking-[0.14em] text-tide uppercase">
                    {item.period}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink sm:text-2xl">
                    {item.credential}
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    {item.school} · {item.location}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-tide">07 — Certifications</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
            Kept sharpening the craft.
          </h2>

          <ul className="mt-10 border-y border-border">
            {profile.certifications.map((cert) => (
              <li
                key={cert.name}
                className="flex flex-col gap-2 border-b border-border py-6 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-muted-foreground">{cert.issuer}</p>
                </div>
                <p className="font-mono text-xs tracking-[0.16em] text-brass uppercase">
                  {cert.year}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
