"use client";

import { useEffect, useRef, useState } from "react";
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

type KeywordItem = {
  text: string;
  topPct: number;
  leftPct: number;
  size: string;
  delay: string;
  drift: (typeof DRIFTS)[number];
  depth: number;
  warpX: string;
  warpY: string;
};

function buildKeywords(): KeywordItem[] {
  const items: KeywordItem[] = [];

  for (let i = 0; i < 56; i += 1) {
    const word = WORD_POOL[i % WORD_POOL.length];
    const col = i % 8;
    const row = Math.floor(i / 8);
    const jitterX = ((i * 37) % 11) - 5;
    const jitterY = ((i * 53) % 9) - 4;
    const topPct = Math.min(94, Math.max(3, row * 14 + 5 + jitterY));
    const leftPct = Math.min(94, Math.max(2, col * 12.2 + 2 + jitterX));
    const size = `${0.62 + ((i * 17) % 6) * 0.055}rem`;
    const delay = `${((i * 0.37) % 4).toFixed(2)}s`;
    const drift = DRIFTS[i % DRIFTS.length];
    const depth = 0.35 + ((i * 17) % 7) * 0.12;
    const outwardX = (leftPct - 50) * 0.55;
    const outwardY = -28 - ((i * 13) % 18);
    items.push({
      text: word,
      topPct,
      leftPct,
      size,
      delay,
      drift,
      depth,
      warpX: `${outwardX}vw`,
      warpY: `${outwardY}vh`,
    });
  }

  return items;
}

const KEYWORDS = buildKeywords();

type Runtime = {
  x: number;
  y: number;
};

export function CodeKeywords() {
  const [warping, setWarping] = useState(false);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const runtime = useRef<Runtime[]>(KEYWORDS.map(() => ({ x: 0, y: 0 })));
  const mouse = useRef({ x: -9999, y: -9999, active: false });
  const reducedRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      reducedRef.current = media.matches;
    };
    syncMotion();
    media.addEventListener("change", syncMotion);

    const onMove = (event: PointerEvent) => {
      mouse.current.x = event.clientX;
      mouse.current.y = event.clientY;
      mouse.current.active = true;
    };
    const onLeave = () => {
      mouse.current.active = false;
      mouse.current.x = -9999;
      mouse.current.y = -9999;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let lastWarp = false;

    const tick = () => {
      tickWarp();
      const nextWarp = portfolioScroll.warping > 0.28;
      if (nextWarp !== lastWarp) {
        lastWarp = nextWarp;
        setWarping(nextWarp);
      }

      if (!reducedRef.current) {
        const ww = window.innerWidth;
        const wh = window.innerHeight;
        const mx = mouse.current.x;
        const my = mouse.current.y;
        const active = mouse.current.active;
        // Axima-like void (~120px) that follows the cursor
        const radius = Math.min(120, Math.min(ww, wh) * 0.18);
        const parallaxX = active ? (0.5 - mx / ww) * 12 : 0;
        const parallaxY = active ? (0.5 - my / wh) * 8 : 0;

        KEYWORDS.forEach((item, index) => {
          const el = nodeRefs.current[index];
          const state = runtime.current[index];
          if (!el || !state) return;

          const baseX = (item.leftPct / 100) * ww;
          const baseY = (item.topPct / 100) * wh;
          let targetX = parallaxX * item.depth;
          let targetY = parallaxY * item.depth;

          if (active) {
            const dx = baseX - mx;
            const dy = baseY - my;
            const dist = Math.hypot(dx, dy) || 0.0001;
            if (dist < radius) {
              const force =
                Math.pow(1 - dist / radius, 1.15) * (48 + item.depth * 18);
              targetX += (dx / dist) * force;
              targetY += (dy / dist) * force;
            }
          }

          // ~0.4s ease toward target (axima duration feel)
          const ease = 0.16;
          state.x += (targetX - state.x) * ease;
          state.y += (targetY - state.y) * ease;
          el.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0)`;
        });
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      media.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <div
      className={cn(
        "code-keywords-layer pointer-events-none absolute inset-0 z-[1] overflow-hidden",
        warping && "is-warping"
      )}
      aria-hidden
      data-cursor-field="keywords"
    >
      {KEYWORDS.map((item, index) => (
        <span
          key={`${item.text}-${index}`}
          ref={(node) => {
            nodeRefs.current[index] = node;
          }}
          className="code-keyword-anchor absolute will-change-transform"
          style={{
            top: `${item.topPct}%`,
            left: `${item.leftPct}%`,
            opacity: 0.14 + item.depth * 0.12,
          }}
          data-keyword={item.text}
        >
          <span
            className={`code-keyword code-keyword-${item.drift} font-mono`}
            style={{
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
        </span>
      ))}
    </div>
  );
}
