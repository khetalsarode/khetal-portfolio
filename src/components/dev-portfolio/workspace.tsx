"use client";

import { useEffect, useRef, useState } from "react";
import { Command, Menu, Moon, Sun, TerminalSquare, X } from "lucide-react";
import { KsLogo } from "@/components/ks-logo";
import { CommandPalette } from "@/components/dev-portfolio/command-palette";
import { DevTerminal } from "@/components/dev-portfolio/terminal";
import {
  files,
  getActiveFileId,
  scrollToFile,
  type FileId,
} from "@/components/dev-portfolio/nav";
import {
  AboutSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
  SkillsSection,
  VoiceSection,
} from "@/components/dev-portfolio/sections";
import { useTheme } from "@/components/theme-provider";
import { profile } from "@/data/profile";

export function DevWorkspace() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState<FileId>("hero");
  const [skill, setSkill] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const tabsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const strip = tabsRef.current;
    const tab = strip?.querySelector<HTMLElement>(`[data-file="${active}"]`);
    if (!strip || !tab) return;
    const left = tab.offsetLeft - strip.clientWidth / 2 + tab.clientWidth / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const updateActive = () => setActive(getActiveFileId());
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const meta = event.metaKey || event.ctrlKey;
      if (meta && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      }
      if (event.key === "`" && !(event.target instanceof HTMLInputElement)) {
        event.preventDefault();
        setTerminalOpen((value) => !value);
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
        setTerminalOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const activeFile = files.find((file) => file.id === active) ?? files[0];

  return (
    <div className="ws-app">
      <header className="sticky top-0 z-50 border-b border-[var(--ws-line)] bg-[color-mix(in_oklab,var(--ws-chrome)_92%,transparent)] backdrop-blur-xl">
        <div className="flex h-12 items-center justify-between gap-3 px-3 sm:px-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-md border border-[var(--ws-line)] lg:hidden"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Close files" : "Open files"}
            >
              {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
            <a href="#hero" className="flex items-center gap-2">
              <KsLogo className="size-7" />
              <span className="font-mono text-xs sm:text-sm">
                khetal<span className="text-[var(--ws-gold)]">@</span>runtime
              </span>
            </a>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <span className="rounded-full border border-[var(--ws-line)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--ws-mint)]">
              {profile.availability.status}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--ws-line)] px-2.5 py-1.5 font-mono text-xs"
              aria-label="Open command palette"
            >
              <Command className="size-3.5" />
              <span className="hidden sm:inline">K</span>
            </button>
            <button
              type="button"
              onClick={() => setTerminalOpen((value) => !value)}
              className="inline-flex size-9 items-center justify-center rounded-md border border-[var(--ws-line)]"
              aria-label="Toggle terminal"
            >
              <TerminalSquare className="size-4" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex size-9 items-center justify-center rounded-md border border-[var(--ws-line)]"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)_220px]">
        <aside
          className={`${
            menuOpen ? "block" : "hidden"
          } border-b border-[var(--ws-line)] bg-[var(--ws-chrome)] lg:sticky lg:top-12 lg:block lg:h-[calc(100svh-5rem)] lg:border-r lg:border-b-0`}
        >
          <p className="px-4 pt-4 font-mono text-[0.68rem] tracking-[0.18em] text-[var(--ws-faint)] uppercase">
            Explorer
          </p>
          <nav className="p-2" aria-label="Portfolio files">
            {files.map((file) => (
              <button
                key={file.id}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  window.setTimeout(() => scrollToFile(file.id), 40);
                }}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left font-mono text-sm ${
                  active === file.id
                    ? "bg-[var(--ws-gold-dim)] text-[var(--ws-text)]"
                    : "text-[var(--ws-muted)] hover:bg-[var(--ws-panel)]"
                }`}
              >
                <span>{file.file}</span>
                <span className="text-[0.65rem] text-[var(--ws-faint)]">{file.lang}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0">
          <div
            ref={tabsRef}
            className="sticky top-12 z-40 flex gap-1 overflow-x-auto border-b border-[var(--ws-line)] bg-[var(--ws-elev)] px-2 py-1.5"
          >
            {files.map((file) => (
              <button
                key={file.id}
                type="button"
                data-file={file.id}
                onClick={() => scrollToFile(file.id)}
                className={`shrink-0 rounded-md px-3 py-1.5 font-mono text-xs ${
                  active === file.id
                    ? "bg-[var(--ws-panel)] text-[var(--ws-gold)]"
                    : "text-[var(--ws-faint)]"
                }`}
              >
                {file.file}
              </button>
            ))}
          </div>

          <HeroSection />
          <AboutSection />
          <ExperienceSection skill={skill} />
          <ProjectsSection skill={skill} />
          <SkillsSection skill={skill} onSkill={setSkill} />
          <EducationSection />
          <VoiceSection />
          <ContactSection />

          <footer className="border-t border-[var(--ws-line)] px-4 py-8 font-mono text-xs text-[var(--ws-faint)] sm:px-8">
            {profile.name} · {profile.title} · {profile.location}
          </footer>
        </main>

        <aside className="hidden border-l border-[var(--ws-line)] bg-[var(--ws-chrome)] lg:sticky lg:top-12 lg:block lg:h-[calc(100svh-5rem)]">
          <p className="px-4 pt-4 font-mono text-[0.68rem] tracking-[0.18em] text-[var(--ws-faint)] uppercase">
            Outline
          </p>
          <div className="space-y-3 p-4 font-mono text-xs text-[var(--ws-muted)]">
            <p>
              file <span className="text-[var(--ws-gold)]">{activeFile.file}</span>
            </p>
            <p>branch main</p>
            <p>runtime python</p>
            <p>
              filter {skill ?? "none"}
            </p>
            <div className="border-t border-[var(--ws-line)] pt-3">
              {profile.availability.focus.map((item) => (
                <p key={item} className="py-1">
                  · {item}
                </p>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <div className="sticky bottom-0 z-50 flex h-8 items-center justify-between border-t border-[var(--ws-line)] bg-[var(--ws-chrome)] px-3 font-mono text-[0.68rem] text-[var(--ws-muted)]">
        <span>
          {activeFile.file} · UTF-8
        </span>
        <span className="hidden sm:inline">Ctrl/Cmd+K palette · ` terminal</span>
        <span>{theme} · {profile.location}</span>
      </div>

      {paletteOpen ? (
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onToggleTheme={toggleTheme}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
      ) : null}
      <DevTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
