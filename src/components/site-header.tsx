"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { cn } from "cn";

const links = [
  { href: "#about", label: "About" },
  { href: "#signal", label: "3D" },
  { href: "#experience", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border/80 bg-foam/92 text-ink backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-black/55 via-black/25 to-transparent text-white"
      )}
    >
      <div className="section-shell flex h-[4.25rem] items-center justify-between gap-4">
        <a
          href="#top"
          className={cn(
            "font-display text-base font-semibold tracking-tight sm:text-lg",
            overHero ? "text-white" : "text-ink"
          )}
        >
          {profile.firstName}
          <span className="text-brass"> / </span>
          <span className={overHero ? "text-ember" : "text-signal"}>
            {profile.lastName}
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "eyebrow transition-colors",
                overHero
                  ? "text-white/80 hover:text-white"
                  : "text-muted-foreground hover:text-ink"
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="rounded-sm bg-brass px-3.5 py-2 font-display text-sm font-semibold text-ink transition hover:bg-ember"
          >
            Hire me
          </a>
        </nav>

        <button
          type="button"
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-sm border lg:hidden",
            overHero
              ? "border-white/35 bg-white/10 text-white"
              : "border-border bg-foam text-ink"
          )}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-4 flex-col gap-1.5">
            <span className={cn("h-0.5 w-full bg-current transition", open && "translate-y-2 rotate-45")} />
            <span className={cn("h-0.5 w-full bg-current transition", open && "opacity-0")} />
            <span className={cn("h-0.5 w-full bg-current transition", open && "-translate-y-2 -rotate-45")} />
          </span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn("border-t border-border/70 bg-foam text-ink lg:hidden", open ? "block" : "hidden")}
      >
        <nav className="section-shell flex flex-col gap-1 py-3" aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm px-2 py-2.5 font-display text-base text-ink hover:bg-muted"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="mt-1 rounded-sm bg-brass px-3 py-2.5 text-center font-display text-sm font-semibold text-ink"
            onClick={() => setOpen(false)}
          >
            Hire me
          </a>
        </nav>
      </div>
    </header>
  );
}
