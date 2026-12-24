"use client";

import { useMemo, useState } from "react";
import { profile } from "@/data/profile";
import { files, scrollToFile } from "@/components/dev-portfolio/nav";

type Action = {
  id: string;
  label: string;
  hint: string;
  run: () => void;
};

export function CommandPalette({
  open,
  onClose,
  onToggleTheme,
  onOpenTerminal,
}: {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenTerminal: () => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = useMemo<Action[]>(
    () => [
      ...files.map((file) => ({
        id: file.id,
        label: `Open ${file.file}`,
        hint: file.label,
        run: () => scrollToFile(file.id),
      })),
      {
        id: "email",
        label: "Copy email",
        hint: profile.email,
        run: () => {
          void navigator.clipboard.writeText(profile.email);
        },
      },
      {
        id: "github",
        label: "Open GitHub",
        hint: "external",
        run: () => window.open(profile.links.github, "_blank", "noreferrer"),
      },
      {
        id: "resume",
        label: "Download resume",
        hint: "pdf",
        run: () => {
          window.location.href = profile.resumeHref;
        },
      },
      {
        id: "theme",
        label: "Toggle theme",
        hint: "light / dark",
        run: onToggleTheme,
      },
      {
        id: "terminal",
        label: "Open terminal",
        hint: "`",
        run: onOpenTerminal,
      },
    ],
    [onOpenTerminal, onToggleTheme]
  );

  const filtered = actions.filter((action) =>
    `${action.label} ${action.hint}`.toLowerCase().includes(query.toLowerCase())
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/55 px-4 pt-[12vh]"
      onClick={onClose}
    >
      <div
        className="ws-window w-full max-w-xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        <input
          autoFocus
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActiveIndex((index) =>
                filtered.length === 0 ? 0 : (index + 1) % filtered.length
              );
            }
            if (event.key === "ArrowUp") {
              event.preventDefault();
              setActiveIndex((index) =>
                filtered.length === 0
                  ? 0
                  : (index - 1 + filtered.length) % filtered.length
              );
            }
            if (event.key === "Enter") {
              event.preventDefault();
              const action = filtered[activeIndex] ?? filtered[0];
              if (!action) return;
              action.run();
              onClose();
            }
          }}
          placeholder="Jump to a file, copy email, open GitHub…"
          className="w-full border-b border-[var(--ws-line)] bg-transparent px-4 py-3 font-mono text-sm outline-none"
        />
        <ul className="max-h-80 overflow-auto py-2">
          {filtered.map((action, index) => (
            <li key={action.id}>
              <button
                type="button"
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-[var(--ws-gold-dim)] ${
                  index === activeIndex ? "bg-[var(--ws-gold-dim)]" : ""
                }`}
                onClick={() => {
                  action.run();
                  onClose();
                }}
              >
                <span>{action.label}</span>
                <span className="font-mono text-xs text-[var(--ws-faint)]">{action.hint}</span>
              </button>
            </li>
          ))}
          {filtered.length === 0 ? (
            <li className="px-4 py-6 font-mono text-sm text-[var(--ws-faint)]">
              No matching commands.
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  );
}
