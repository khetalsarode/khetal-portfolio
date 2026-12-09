import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 pb-10 pt-8">
      <div className="section-shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-lg font-semibold tracking-tight text-ink">
          {profile.firstName}
          <span className="text-brass"> / </span>
          {profile.lastName}
        </p>
        <p className="max-w-md text-sm text-muted-foreground sm:text-right">
          Python Developer · Mumbai · Open to new opportunities.
        </p>
      </div>
    </footer>
  );
}
