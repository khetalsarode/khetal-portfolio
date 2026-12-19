"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

export type ArchitectureNode = {
  id: string;
  label: string;
  kind: "source" | "process" | "store" | "output";
  x: number;
  y: number;
  role: string;
  why: string;
};

export type ArchitectureEdge = {
  from: string;
  to: string;
  label?: string;
};

export type ProjectArchitecture = {
  summary: string;
  before: string;
  after: string;
  nodes: readonly ArchitectureNode[];
  edges: readonly ArchitectureEdge[];
  notes: readonly { label: string; text: string }[];
};

const NODE_W = 132;
const NODE_H = 58;
const WORLD_W = 880;
const WORLD_H = 320;

const KIND_LABEL: Record<ArchitectureNode["kind"], string> = {
  source: "Source",
  process: "Process",
  store: "Store",
  output: "Output",
};

function nodeCenter(node: ArchitectureNode) {
  return { x: node.x + NODE_W / 2, y: node.y + NODE_H / 2 };
}

type ArchitectureTourProps = {
  architecture: ProjectArchitecture;
};

export function ArchitectureTour({ architecture }: ArchitectureTourProps) {
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef({
    active: false,
    moved: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });
  const [offset, setOffset] = useState({ x: 10, y: 8 });
  const [scale, setScale] = useState(0.7);
  const [selectedId, setSelectedId] = useState(architecture.nodes[0]?.id ?? "");
  const [view, setView] = useState<"flow" | "before">("flow");

  const fitDiagram = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const next = Math.min(
      1,
      Math.max(0.55, (canvas.clientWidth - 20) / WORLD_W),
      Math.max(0.55, (canvas.clientHeight - 28) / WORLD_H)
    );
    setScale(Number(next.toFixed(3)));
    setOffset({ x: 10, y: 8 });
  };

  useEffect(() => {
    fitDiagram();
  }, [view]);

  const selected =
    architecture.nodes.find((node) => node.id === selectedId) ??
    architecture.nodes[0];

  const connected = useMemo(() => {
    const ids = new Set<string>();
    if (!selected) return ids;
    ids.add(selected.id);
    for (const edge of architecture.edges) {
      if (edge.from === selected.id) ids.add(edge.to);
      if (edge.to === selected.id) ids.add(edge.from);
    }
    return ids;
  }, [architecture.edges, selected]);

  const clampScale = (value: number) => Math.min(1.35, Math.max(0.7, value));

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    // Node clicks must stay clicks — capturing the pointer on the canvas swallows them
    if ((event.target as HTMLElement | null)?.closest(".architecture-node")) {
      dragRef.current.active = false;
      return;
    }
    dragRef.current = {
      active: true,
      moved: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    setOffset({ x: drag.originX + dx, y: drag.originY + dy });
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== event.pointerId) return;
    drag.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[0.65rem] tracking-[0.12em] text-fuchsia-700 uppercase dark:text-fuchsia-300">
          Architecture tour
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            size="xs"
            variant={view === "flow" ? "default" : "outline"}
            onClick={() => setView("flow")}
          >
            Flow
          </Button>
          <Button
            type="button"
            size="xs"
            variant={view === "before" ? "default" : "outline"}
            onClick={() => setView("before")}
          >
            Before / after
          </Button>
          <Button
            type="button"
            size="xs"
            variant="outline"
            aria-label="Zoom out"
            onClick={() => setScale((value) => clampScale(value - 0.1))}
          >
            −
          </Button>
          <Button
            type="button"
            size="xs"
            variant="outline"
            aria-label="Zoom in"
            onClick={() => setScale((value) => clampScale(value + 0.1))}
          >
            +
          </Button>
          <Button
            type="button"
            size="xs"
            variant="ghost"
            onClick={() => fitDiagram()}
          >
            Reset
          </Button>
        </div>
      </div>

      <p className="theme-muted mt-2 text-sm leading-relaxed">
        {architecture.summary}
      </p>

      {view === "flow" ? (
        <>
          <div
            ref={canvasRef}
            className="architecture-canvas mt-3"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <div
              className="architecture-world"
              style={{
                width: WORLD_W,
                height: WORLD_H,
                transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              }}
            >
              <svg
                className="pointer-events-none absolute inset-0"
                width={WORLD_W}
                height={WORLD_H}
                aria-hidden
              >
                {architecture.edges.map((edge) => {
                  const from = architecture.nodes.find(
                    (node) => node.id === edge.from
                  );
                  const to = architecture.nodes.find(
                    (node) => node.id === edge.to
                  );
                  if (!from || !to) return null;
                  const a = nodeCenter(from);
                  const b = nodeCenter(to);
                  const active =
                    connected.has(edge.from) && connected.has(edge.to);
                  const midX = (a.x + b.x) / 2;
                  return (
                    <path
                      key={`${edge.from}-${edge.to}`}
                      d={`M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`}
                      fill="none"
                      stroke={active ? "#c026d3" : "currentColor"}
                      strokeWidth={active ? 2.4 : 1.6}
                      className={
                        active ? "" : "text-purple-700/75 dark:text-purple-300/60"
                      }
                    />
                  );
                })}
              </svg>

              {architecture.nodes.map((node) => {
                const isSelected = selected?.id === node.id;
                const isLinked = connected.has(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={cn(
                      "architecture-node",
                      `is-${node.kind}`,
                      isSelected && "is-selected",
                      !isLinked && "is-dim"
                    )}
                    style={{ left: node.x, top: node.y, width: NODE_W, height: NODE_H }}
                    onClick={() => {
                      if (!dragRef.current.moved) setSelectedId(node.id);
                    }}
                  >
                    <span className="architecture-node-kind">
                      {KIND_LABEL[node.kind]}
                    </span>
                    <span className="architecture-node-label">{node.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="architecture-hint">Drag to pan · select a node</p>
          </div>

          {selected ? (
            <div className="mt-3 rounded-xl border border-[var(--pf-border)] bg-purple-500/[0.05] p-3 sm:p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="theme-text text-sm font-semibold">{selected.label}</p>
                <p className="font-mono text-[0.65rem] tracking-[0.12em] theme-soft uppercase">
                  {KIND_LABEL[selected.kind]}
                </p>
              </div>
              <p className="theme-muted mt-2 text-sm leading-relaxed">
                {selected.role}
              </p>
              <p className="theme-soft mt-2 text-sm leading-relaxed">
                {selected.why}
              </p>
            </div>
          ) : null}
        </>
      ) : (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--pf-border)] p-3 sm:p-4">
            <p className="font-mono text-[0.65rem] tracking-[0.12em] theme-soft uppercase">
              Before
            </p>
            <p className="theme-muted mt-2 text-sm leading-relaxed">
              {architecture.before}
            </p>
          </div>
          <div className="rounded-xl border border-fuchsia-400/30 bg-fuchsia-500/10 p-3 sm:p-4">
            <p className="font-mono text-[0.65rem] tracking-[0.12em] text-fuchsia-700 uppercase dark:text-fuchsia-300">
              After
            </p>
            <p className="theme-muted mt-2 text-sm leading-relaxed">
              {architecture.after}
            </p>
          </div>
        </div>
      )}

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {architecture.notes.map((note) => (
          <div
            key={note.label}
            className="rounded-xl border border-purple-300/15 bg-white/[0.03] p-3"
          >
            <p className="font-mono text-[0.65rem] tracking-[0.12em] text-fuchsia-700 uppercase dark:text-fuchsia-300">
              {note.label}
            </p>
            <p className="theme-muted mt-1.5 text-sm leading-relaxed">
              {note.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
