import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="eyebrow text-tide">01 — About</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink sm:text-5xl lg:text-6xl">
              Built for products
              <span className="mt-2 block text-signal">that need to ship.</span>
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {profile.about.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? "text-ink" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-3">
          {profile.highlights.map((item) => (
            <div key={item.label} className="bg-foam px-6 py-8">
              <p className="eyebrow text-brass">{item.label}</p>
              <p className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
