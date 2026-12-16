"use client";

import { TerminalSquare, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { profile, stages } from "@/components/portfolio-3d/sections-data";
import { useTheme } from "@/components/theme-provider";
import { cn } from "cn";

type Line = {
  id: number;
  kind: "in" | "out" | "err" | "sys";
  text: string;
};

type DevTerminalProps = {
  onJump: (pageIndex: number) => void;
  brandReady?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const COMMAND_TO_STAGE: Record<string, number> = {
  home: 0,
  intro: 0,
  hero: 0,
  start: 0,
  about: 1,
  me: 1,
  experience: 2,
  exp: 2,
  work: 2,
  career: 2,
  projects: 3,
  project: 3,
  builds: 3,
  skills: 4,
  skill: 4,
  stack: 4,
  education: 5,
  edu: 5,
  certs: 5,
  certifications: 5,
  voice: 6,
  recs: 6,
  recommendations: 6,
  contact: 7,
  hire: 7,
  email: 7,
};

const HELP_LINES = [
  "Available commands:",
  "  help                 show this list",
  "  ls / sections        list stages",
  "  cd <section>         jump to a stage",
  "  about | projects …   shortcuts (same as cd)",
  "  whoami               short identity dump",
  "  neofetch             profile overview",
  "  resume               open resume download",
  "  theme [dark|light]   toggle or set theme",
  "  clear                clear the screen",
  "  exit                 close terminal",
];

let lineId = 0;
function nextId() {
  lineId += 1;
  return lineId;
}

export function DevTerminal({
  onJump,
  brandReady = true,
  open: openProp,
  onOpenChange,
}: DevTerminalProps) {
  const { theme, toggleTheme, setTheme } = useTheme();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = openProp ?? uncontrolledOpen;
  const setOpen = useCallback(
    (value: boolean | ((prev: boolean) => boolean)) => {
      const next = typeof value === "function" ? value(open) : value;
      onOpenChange?.(next);
      if (openProp === undefined) setUncontrolledOpen(next);
    },
    [onOpenChange, open, openProp]
  );
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [lines, setLines] = useState<Line[]>(() => [
    {
      id: nextId(),
      kind: "sys",
      text: "khetal@portfolio — interactive shell. Type help to begin.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const sectionNames = useMemo(
    () => stages.map((stage) => stage.label.toLowerCase()).join(" · "),
    []
  );

  const pushLines = useCallback((entries: Omit<Line, "id">[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: nextId() })),
    ]);
  }, []);

  useEffect(() => {
    if (!open) return;
    const node = scrollerRef.current;
    if (node) node.scrollTop = node.scrollHeight;
    inputRef.current?.focus();
  }, [open, lines]);

  useEffect(() => {
    if (!brandReady) return;

    const onKey = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const typing =
        tag === "input" ||
        tag === "textarea" ||
        target?.isContentEditable;

      if ((event.key === "`" || (event.key === "/" && event.ctrlKey)) && !typing) {
        event.preventDefault();
        setOpen((value) => !value);
        return;
      }

      if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [brandReady, open]);

  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;

      pushLines([{ kind: "in", text: `$ ${trimmed}` }]);
      setHistory((prev) => {
        if (prev[0] === trimmed) return prev;
        return [trimmed, ...prev].slice(0, 40);
      });
      setHistoryIndex(-1);

      const parts = trimmed.split(/\s+/);
      const cmd = parts[0]?.toLowerCase() ?? "";
      const arg = parts.slice(1).join(" ").toLowerCase();

      if (cmd === "help" || cmd === "?" || cmd === "man") {
        pushLines(HELP_LINES.map((text) => ({ kind: "out", text })));
        return;
      }

      if (cmd === "clear" || cmd === "cls") {
        setLines([]);
        return;
      }

      if (cmd === "exit" || cmd === "quit" || cmd === "close") {
        setOpen(false);
        pushLines([{ kind: "sys", text: "Session minimized. Press ` to reopen." }]);
        return;
      }

      if (cmd === "ls" || cmd === "sections" || cmd === "dir") {
        pushLines([
          { kind: "out", text: "Stages:" },
          ...stages.map((stage, index) => ({
            kind: "out" as const,
            text: `  ${String(index).padStart(2, "0")}  ${stage.label.padEnd(12)}  ${stage.eyebrow}`,
          })),
          { kind: "out", text: `Tip: cd ${stages[3]?.label.toLowerCase() ?? "projects"}` },
        ]);
        return;
      }

      if (cmd === "whoami") {
        pushLines([
          { kind: "out", text: profile.name },
          { kind: "out", text: profile.title },
          { kind: "out", text: profile.location },
          { kind: "out", text: profile.email },
        ]);
        return;
      }

      if (cmd === "neofetch" || cmd === "fetch" || cmd === "info") {
        pushLines([
          { kind: "out", text: `${profile.firstName}@portfolio` },
          { kind: "out", text: "----------------------" },
          { kind: "out", text: `OS        WebGL journey` },
          { kind: "out", text: `Role      ${profile.title}` },
          { kind: "out", text: `Years     ${profile.experienceYears}` },
          { kind: "out", text: `Focus     ${profile.availability.focus.join(" · ")}` },
          { kind: "out", text: `Status    ${profile.availability.status}` },
          { kind: "out", text: `Shell     interactive terminal` },
          { kind: "out", text: `Sections  ${sectionNames}` },
        ]);
        return;
      }

      if (cmd === "resume" || cmd === "cv") {
        pushLines([{ kind: "out", text: `Downloading ${profile.resumeHref} …` }]);
        const anchor = document.createElement("a");
        anchor.href = profile.resumeHref;
        anchor.download = "";
        anchor.click();
        return;
      }

      if (cmd === "theme") {
        if (arg === "dark" || arg === "light") {
          setTheme(arg);
          pushLines([{ kind: "out", text: `Theme set to ${arg}.` }]);
          return;
        }
        toggleTheme();
        pushLines([
          {
            kind: "out",
            text: `Theme toggled (was ${theme}).`,
          },
        ]);
        return;
      }

      if (cmd === "pwd") {
        pushLines([{ kind: "out", text: "/portfolio" }]);
        return;
      }

      if (cmd === "echo") {
        pushLines([{ kind: "out", text: parts.slice(1).join(" ") || "" }]);
        return;
      }

      if (cmd === "mail" || cmd === "mailto") {
        pushLines([{ kind: "out", text: `Opening mailto:${profile.email}` }]);
        window.location.href = `mailto:${profile.email}`;
        onJump(7);
        return;
      }

      const target =
        cmd === "cd" || cmd === "goto" || cmd === "open" || cmd === "jump"
          ? arg.split(/\s+/)[0] ?? ""
          : cmd;

      if (target && target in COMMAND_TO_STAGE) {
        const index = COMMAND_TO_STAGE[target];
        const label = stages[index]?.label ?? target;
        pushLines([{ kind: "out", text: `→ jumping to ${label}` }]);
        onJump(index);
        return;
      }

      if (cmd === "cd" && !arg) {
        pushLines([
          { kind: "err", text: "cd: missing operand" },
          { kind: "out", text: `Try: cd projects · sections: ${sectionNames}` },
        ]);
        return;
      }

      pushLines([
        {
          kind: "err",
          text: `command not found: ${cmd}`,
        },
        {
          kind: "out",
          text: "Type help for commands, or ls to list sections.",
        },
      ]);
    },
    [
      onJump,
      pushLines,
      sectionNames,
      setTheme,
      theme,
      toggleTheme,
    ]
  );

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const value = input;
    setInput("");
    runCommand(value);
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) return;
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[next] ?? "");
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setInput(history[next] ?? "");
    }
  };

  if (!brandReady) return null;

  return (
    <div className="pointer-events-none fixed right-3 bottom-[3.25rem] z-[45] sm:right-5 sm:bottom-[3.75rem]">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            "pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[var(--pf-border)]",
            "theme-hud px-3 py-2 font-mono text-[0.7rem] theme-text shadow-[var(--pf-hud-shadow)] backdrop-blur-xl",
            "transition hover:bg-purple-500/15"
          )}
          aria-label="Open developer terminal"
          title="Open terminal (`)"
        >
          <TerminalSquare className="size-3.5 text-fuchsia-500 dark:text-fuchsia-300" />
          <span>_ terminal</span>
        </button>
      ) : (
        <section
          className={cn(
            "pointer-events-auto flex w-[min(92vw,22.5rem)] flex-col overflow-hidden rounded-2xl border border-[var(--pf-border)]",
            "theme-code shadow-[var(--pf-panel-shadow)] backdrop-blur-xl sm:w-[24rem]"
          )}
          aria-label="Developer terminal"
          onWheel={(event) => event.stopPropagation()}
        >
          <header className="flex items-center justify-between gap-3 border-b border-[var(--pf-border)] px-3 py-2">
            <div className="min-w-0">
              <p className="font-mono text-[0.65rem] tracking-[0.14em] text-fuchsia-700 uppercase dark:text-fuchsia-300">
                shell
              </p>
              <p className="theme-soft truncate font-mono text-[0.7rem]">
                khetal@portfolio:~
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex size-7 items-center justify-center rounded-full border border-[var(--pf-border)] theme-soft transition hover:bg-purple-500/15 hover:text-[var(--pf-text)]"
              aria-label="Close terminal"
            >
              <X className="size-3.5" />
            </button>
          </header>

          <div
            ref={scrollerRef}
            className="max-h-[min(42vh,18rem)] space-y-1 overflow-y-auto px-3 py-3 font-mono text-[0.72rem] leading-relaxed"
          >
            {lines.map((line) => (
              <p
                key={line.id}
                className={cn(
                  "whitespace-pre-wrap break-words",
                  line.kind === "in" && "text-fuchsia-700 dark:text-fuchsia-300",
                  line.kind === "out" && "theme-muted",
                  line.kind === "err" && "text-rose-600 dark:text-rose-300",
                  line.kind === "sys" && "theme-soft"
                )}
              >
                {line.text}
              </p>
            ))}
          </div>

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-[var(--pf-border)] px-3 py-2"
          >
            <span className="font-mono text-xs text-fuchsia-700 dark:text-fuchsia-300">
              $
            </span>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onInputKeyDown}
              className="min-w-0 flex-1 bg-transparent font-mono text-xs theme-text outline-none placeholder:text-[var(--pf-faint)]"
              placeholder="help · ls · cd projects"
              aria-label="Terminal command"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              autoComplete="off"
            />
            <span className="terminal-cursor type-caret !h-3.5 !w-1.5" aria-hidden />
          </form>
        </section>
      )}
    </div>
  );
}
