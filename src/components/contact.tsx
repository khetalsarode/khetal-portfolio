import { ExternalLink, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="section-shell overflow-hidden rounded-[1.75rem] bg-ink px-6 py-14 text-foam sm:px-10 sm:py-16 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-sm font-medium tracking-[0.18em] text-teal-200/80 uppercase">
              Contact
            </p>
            <h2 className="mt-3 max-w-xl font-display text-4xl tracking-tight text-white sm:text-5xl">
              Have a role, product, or collaboration in mind?
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70">
              I am open to Python, full-stack, and data-engineering conversations.
              Reach out and I will get back promptly.
            </p>
          </div>

          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3 transition hover:bg-white/10"
            >
              <Mail className="size-4 text-teal-200" />
              <span>{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3 transition hover:bg-white/10"
            >
              <Phone className="size-4 text-teal-200" />
              <span>{profile.phone}</span>
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3 transition hover:bg-white/10"
            >
              <ExternalLink className="size-4 text-teal-200" />
              <span>LinkedIn profile</span>
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/5 px-4 py-3 transition hover:bg-white/10"
            >
              <ExternalLink className="size-4 text-teal-200" />
              <span>GitHub repositories</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
