import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <p className="eyebrow text-tide">05 — Skills</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink sm:text-5xl lg:text-6xl">
          A stack shaped for shipping, not slideshows.
        </h2>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {profile.skillGroups.map((group, groupIndex) => (
            <div
              key={group.title}
              className="relative overflow-hidden rounded-sm border border-border bg-foam/70 p-6 sm:p-8"
            >
              <p className="font-display text-6xl font-semibold text-ink/8">
                {String(groupIndex + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-mono text-xs tracking-[0.18em] text-brass uppercase">
                {group.title}
              </h3>
              <ul className="mt-6 space-y-0">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-border/70 py-3 font-display text-xl font-medium tracking-tight text-ink"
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
