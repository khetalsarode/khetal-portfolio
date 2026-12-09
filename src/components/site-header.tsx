"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { cn } from "cn";

const links = [
  { href: "#about", label: "About" },
  { href: "#signal", label: "3D" },
  { href: "#experience", label: "Experience" },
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
        "fixed inset-x-0 top-0 z-50 transition-[background,border,backdrop-filter,color] duration-300",
        scrolled || open
          ? "border-b border-border/70 bg-foam/90 text-ink backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-black/45 via-black/20 to-transparent text-white"
      )}
    >
      <div className="section-shell flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className={cn(
            "font-display text-lg tracking-tight transition-colors",
            overHero ? "text-white hover:text-teal-100" : "text-ink hover:text-signal"
          )}
        >
          {profile.name}
          <span className={overHero ? "text-teal-200" : "text-signal"}>.</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm transition-colors",
                overHero
                  ? "text-white/90 hover:text-white"
                  : "text-muted-foreground hover:text-ink"
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md bg-signal px-3.5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-signal-deep"
          >
            Email me
          </a>
        </nav>

        <button
          type="button"
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-md border md:hidden",
            overHero
              ? "border-white/35 bg-white/15 text-white backdrop-blur-sm"
              : "border-border/80 bg-foam/70 text-ink"
          )}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-4 flex-col gap-1.5">
            <span
              className={cn(
                "h-0.5 w-full bg-current transition",
                open && "translate-y-2 rotate-45"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-full bg-current transition",
                open && "opacity-0"
              )}
            />
            <span
              className={cn(
                "h-0.5 w-full bg-current transition",
                open && "-translate-y-2 -rotate-45"
              )}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "border-t border-border/70 bg-foam/95 text-ink md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav className="section-shell flex flex-col gap-1 py-3" aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-2 py-2.5 text-sm text-ink hover:bg-muted"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="mt-1 rounded-md bg-signal px-3 py-2.5 text-center text-sm font-medium text-primary-foreground"
            onClick={() => setOpen(false)}
          >
            Email me
          </a>
        </nav>
      </div>
    </header>
  );
}
