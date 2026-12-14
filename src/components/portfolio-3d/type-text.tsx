"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "cn";

const StageTypingContext = createContext(false);

export function StageTypingProvider({
  active,
  children,
}: {
  active: boolean;
  children: ReactNode;
}) {
  return (
    <StageTypingContext.Provider value={active}>
      {children}
    </StageTypingContext.Provider>
  );
}

export function useStageTyping() {
  return useContext(StageTypingContext);
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

function paceFor(length: number, cps: number) {
  if (length > 140) return Math.max(6, Math.round(1000 / (cps * 2.4)));
  if (length > 70) return Math.max(8, Math.round(1000 / (cps * 1.7)));
  return Math.max(12, Math.round(1000 / cps));
}

type TypeTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Characters per second */
  cps?: number;
  caret?: boolean;
  /** Replay typing every time the stage becomes active */
  replay?: boolean;
};

export function TypeText({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  cps = 48,
  caret = true,
  replay = true,
}: TypeTextProps) {
  const stageActive = useStageTyping();
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(reduced ? text : "");
  const [done, setDone] = useState(reduced);

  useEffect(() => {
    if (!stageActive) {
      if (replay) {
        setShown("");
        setDone(false);
      }
      return;
    }

    if (reduced) {
      setShown(text);
      setDone(true);
      return;
    }

    let cancelled = false;
    let tickTimer = 0;
    setShown("");
    setDone(false);

    const startTimer = window.setTimeout(() => {
      let index = 0;
      const stepMs = paceFor(text.length, cps);

      const tick = () => {
        if (cancelled) return;
        index += 1;
        setShown(text.slice(0, index));
        if (index >= text.length) {
          setDone(true);
          return;
        }
        tickTimer = window.setTimeout(tick, stepMs);
      };

      tick();
    }, delay);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      window.clearTimeout(tickTimer);
    };
  }, [stageActive, text, delay, cps, reduced, replay]);

  const showCaret = stageActive && !done && caret && !reduced;

  return (
    <Tag className={cn("type-text grid max-w-full", className)}>
      <span
        className="invisible col-start-1 row-start-1 whitespace-pre-wrap"
        aria-hidden
      >
        {text}
      </span>
      <span className="col-start-1 row-start-1 whitespace-pre-wrap">
        <span className="sr-only">{text}</span>
        <span aria-hidden>{shown}</span>
        {showCaret ? <span className="type-caret" aria-hidden /> : null}
      </span>
    </Tag>
  );
}

/** Stagger helper for mapped blocks */
export function typeDelay(index: number, base = 180, step = 220) {
  return base + index * step;
}

export function TypeLines({
  lines,
  as = "p",
  className,
  delay = 0,
  gap = 280,
  cps = 52,
}: {
  lines: readonly string[];
  as?: ElementType;
  className?: string;
  delay?: number;
  gap?: number;
  cps?: number;
}) {
  const items = useMemo(() => lines, [lines]);
  return (
    <>
      {items.map((line, index) => (
        <TypeText
          key={`${index}-${line.slice(0, 24)}`}
          as={as}
          text={line}
          className={className}
          delay={delay + index * gap}
          cps={cps}
          caret={false}
        />
      ))}
    </>
  );
}
