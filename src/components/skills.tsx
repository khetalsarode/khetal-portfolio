import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell">
        <p className="text-sm font-medium tracking-[0.18em] text-tide uppercase">
          Skills
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl tracking-tight text-ink sm:text-5xl">
          A practical stack for full-stack Python delivery.
        </h2>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {profile.skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-medium tracking-wide text-tide uppercase">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-border/70 pb-3 text-lg text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
