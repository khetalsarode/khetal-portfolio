"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { cn } from "cn";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,border,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-border/70 bg-foam/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="section-shell flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-lg tracking-tight text-ink transition-colors hover:text-signal"
        >
          {profile.firstName}
          <span className="text-signal">.</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-ink"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border/80 bg-foam/70 text-ink md:hidden"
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
          "border-t border-border/70 bg-foam/95 md:hidden",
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
