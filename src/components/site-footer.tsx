import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 pb-10 pt-8">
      <div className="section-shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-lg text-ink">
          {profile.name}
          <span className="text-signal"> · Portfolio</span>
        </p>
        <p className="text-sm text-muted-foreground">
          Python Developer · Mumbai · Built for clarity in every release.
        </p>
      </div>
    </footer>
  );
}
