"use client";

import { useEffect, useState } from "react";
import {
  portfolioScroll,
  tickWarp,
} from "@/components/portfolio-3d/scroll-store";
import { cn } from "cn";

const WORD_POOL = [
  "import",
  "async",
  "await",
  "if",
  "else",
  "elif",
  "return",
  "const",
  "let",
  "var",
  "def",
  "class",
  "try",
  "catch",
  "except",
  "finally",
  "SELECT",
  "FROM",
  "WHERE",
  "JOIN",
  "export",
  "lambda",
  "yield",
  "map",
  "filter",
  "reduce",
  "True",
  "False",
  "None",
  "null",
  "typeof",
  "instanceof",
  "while",
  "for",
  "break",
  "continue",
  "switch",
  "case",
  "print",
  "len",
  "self",
  "this",
  "super",
  "new",
  "Promise",
  "fetch",
  "JSON",
  "API",
  "Flask",
  "Django",
  "React",
  "useState",
  "useEffect",
  "pip",
  "npm",
  "git",
  "commit",
  "push",
  "pull",
  "merge",
  "TODO",
  "FIXME",
  "console.log",
  "raise",
  "throw",
  "async def",
  "@app.route",
  "pandas",
  "numpy",
  "MySQL",
  "REST",
] as const;

const DRIFTS = ["a", "b", "c"] as const;

function buildKeywords() {
  const items: {
    text: string;
    top: string;
    left: string;
    size: string;
    delay: string;
    drift: (typeof DRIFTS)[number];
    warpX: string;
    warpY: string;
  }[] = [];

  // Deterministic scatter so SSR/client match, but reads as random placement
  for (let i = 0; i < 48; i += 1) {
    const word = WORD_POOL[i % WORD_POOL.length];
    const col = i % 8;
    const row = Math.floor(i / 8);
    const jitterX = ((i * 37) % 11) - 5;
    const jitterY = ((i * 53) % 9) - 4;
    const top = Math.min(94, Math.max(3, row * 16 + 6 + jitterY));
    const left = Math.min(92, Math.max(2, col * 12.5 + 3 + jitterX));
    const size = `${0.65 + ((i * 17) % 5) * 0.06}rem`;
    const delay = `${((i * 0.37) % 4).toFixed(2)}s`;
    const drift = DRIFTS[i % DRIFTS.length];
    const outwardX = (left - 50) * 0.55;
    const outwardY = -28 - ((i * 13) % 18);
    items.push({
      text: word,
      top: `${top}%`,
      left: `${left}%`,
      size,
      delay,
      drift,
      warpX: `${outwardX}vw`,
      warpY: `${outwardY}vh`,
    });
  }

  return items;
}

const KEYWORDS = buildKeywords();

export function CodeKeywords() {
  const [warping, setWarping] = useState(false);

  useEffect(() => {
    let raf = 0;
    let last = false;

    const tick = () => {
      tickWarp();
      const next = portfolioScroll.warping > 0.28;
      if (next !== last) {
        last = next;
        setWarping(next);
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className={cn(
        "code-keywords-layer pointer-events-none absolute inset-0 z-[1] overflow-hidden",
        warping && "is-warping"
      )}
      aria-hidden
    >
      {KEYWORDS.map((item, index) => (
        <span
          key={`${item.text}-${index}`}
          className={`code-keyword code-keyword-${item.drift} absolute font-mono`}
          style={{
            top: item.top,
            left: item.left,
            fontSize: item.size,
            animationDelay: warping
              ? `${(index % 8) * 0.04}s`
              : item.delay,
            ["--warp-x" as string]: item.warpX,
            ["--warp-y" as string]: item.warpY,
          }}
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}
