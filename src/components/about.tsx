import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-sm font-medium tracking-[0.18em] text-tide uppercase">
            About
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
            Steady engineering for products that need to ship.
          </h2>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="section-shell mt-14 grid gap-8 border-y border-border/80 py-8 sm:grid-cols-3">
        {profile.highlights.map((item) => (
          <div key={item.label}>
            <p className="text-sm tracking-wide text-tide uppercase">{item.label}</p>
            <p className="mt-2 font-display text-2xl text-ink sm:text-3xl">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
