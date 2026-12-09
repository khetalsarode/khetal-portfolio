import { ExternalLink, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-sm bg-[#0b1016] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 50% 60% at 90% 10%, rgba(201,133,45,0.25), transparent 55%), radial-gradient(ellipse 40% 50% at 10% 90%, rgba(15,118,110,0.28), transparent 55%)",
            }}
            aria-hidden
          />

          <div className="relative grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow text-brass">08 — Contact</p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
                Let&apos;s build the next release together.
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
                Open to Python, full-stack, and data-engineering conversations.
                Prefer email for first contact.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-8 inline-flex break-all font-display text-2xl font-semibold text-ember transition hover:text-brass sm:text-3xl"
              >
                {profile.email}
              </a>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 border border-white/15 bg-white/5 px-4 py-3.5 transition hover:border-brass/60 hover:bg-white/10"
              >
                <Mail className="size-4 text-brass" />
                <span className="truncate text-white">{profile.email}</span>
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 border border-white/15 bg-white/5 px-4 py-3.5 transition hover:border-brass/60 hover:bg-white/10"
              >
                <Phone className="size-4 text-brass" />
                <span className="text-white">{profile.phone}</span>
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 border border-white/15 bg-white/5 px-4 py-3.5 transition hover:border-brass/60 hover:bg-white/10"
              >
                <ExternalLink className="size-4 text-brass" />
                <span className="text-white">LinkedIn</span>
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 border border-white/15 bg-white/5 px-4 py-3.5 transition hover:border-brass/60 hover:bg-white/10"
              >
                <ExternalLink className="size-4 text-brass" />
                <span className="text-white">GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
