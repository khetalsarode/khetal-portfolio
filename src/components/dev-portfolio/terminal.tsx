"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { files, scrollToFile } from "@/components/dev-portfolio/nav";

const HELP = [
  "help                 list commands",
  "ls                   list portfolio files",
  "open <file>          jump to a section",
  "whoami               print profile",
  "skills               print stack",
  "email                print email",
  "github               open GitHub",
  "resume               download resume",
  "theme                toggle light / dark",
  "clear                clear the terminal",
];

export function DevTerminal({
  open,
  onClose,
  onToggleTheme,
}: {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}) {
  const [lines, setLines] = useState<string[]>([
    "khetal.runtime — type help",
    `${profile.name} · ${profile.title}`,
  ]);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight });
  }, [lines, open]);

  if (!open) return null;

  function run(command: string) {
    const trimmed = command.trim();
    if (!trimmed) return;
    const [name, ...rest] = trimmed.split(/\s+/);
    const arg = rest.join(" ");
    const next = [`$ ${trimmed}`];

    switch (name) {
      case "help":
        next.push(...HELP);
        break;
      case "ls":
        next.push(...files.map((file) => file.file));
        break;
      case "open": {
        const match = files.find(
          (file) => file.id === arg || file.file === arg || file.label.toLowerCase() === arg
        );
        if (match) {
          scrollToFile(match.id);
          next.push(`opened ${match.file}`);
        } else {
          next.push("file not found. try ls");
        }
        break;
      }
      case "whoami":
        next.push(`${profile.name} · ${profile.title} · ${profile.location}`);
        next.push(profile.tagline);
        break;
      case "skills":
        next.push(profile.skillGroups.flatMap((group) => group.items).join(" · "));
        break;
      case "email":
        next.push(profile.email);
        break;
      case "github":
        window.open(profile.links.github, "_blank", "noreferrer");
        next.push(profile.links.github);
        break;
      case "resume":
        window.location.href = profile.resumeHref;
        next.push("downloading resume");
        break;
      case "theme":
        onToggleTheme();
        next.push("theme toggled");
        break;
      case "clear":
        setLines([]);
        return;
      default:
        next.push(`command not found: ${name}`);
    }

    setLines((current) => [...current, ...next]);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    run(value);
    setValue("");
  }

  return (
    <div className="fixed inset-x-0 bottom-8 z-[70] px-3 sm:px-6">
      <div className="ws-window mx-auto max-w-4xl">
        <div className="flex items-center justify-between border-b border-[var(--ws-line)] bg-[var(--ws-chrome)] px-3 py-2 font-mono text-xs">
          <span>terminal — khetal@mumbai</span>
          <button type="button" onClick={onClose} className="text-[var(--ws-faint)]">
            close
          </button>
        </div>
        <div
          ref={scrollerRef}
          className="max-h-56 overflow-auto px-4 py-3 font-mono text-[0.78rem] leading-6 text-[var(--ws-muted)]"
        >
          {lines.map((line, index) => (
            <p key={`${line}-${index}`}>{line}</p>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-[var(--ws-line)] px-4 py-2">
          <span className="font-mono text-sm text-[var(--ws-gold)]">$</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="w-full bg-transparent font-mono text-sm outline-none"
            aria-label="Terminal command"
          />
        </form>
      </div>
    </div>
  );
}
