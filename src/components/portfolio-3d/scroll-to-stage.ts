export const STAGE_DOM_IDS = [
  "intro",
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "voice",
  "contact",
] as const;

type ScrollToStageOptions = {
  duration?: number;
  /** Wait for layout (aside grid / typing) before measuring */
  settleMs?: number;
};

let activeAnim = 0;
let animatingUntil = 0;
let targetPageIndex = 0;

export function isStageScrollAnimating() {
  return performance.now() < animatingUntil;
}

export function stageScrollTargetIndex() {
  return targetPageIndex;
}

export function scrollToStage(
  scroller: HTMLElement,
  pageIndex: number,
  options: ScrollToStageOptions = {}
) {
  const duration = options.duration ?? 560;
  const settleMs = options.settleMs ?? 40;
  const targetId = STAGE_DOM_IDS[pageIndex] ?? STAGE_DOM_IDS[0];
  const stage = scroller.querySelector<HTMLElement>(
    `[data-stage="${targetId}"]`
  );
  if (!stage) return;

  // Ignore duplicate jumps to the same stage while one is already in flight
  if (pageIndex === targetPageIndex && isStageScrollAnimating()) {
    return;
  }

  const animId = ++activeAnim;
  targetPageIndex = pageIndex;
  animatingUntil = performance.now() + settleMs + duration + 120;
  scroller.style.scrollSnapType = "none";
  scroller.classList.remove("scroll-smooth");

  const finish = () => {
    if (animId !== activeAnim) return;
    scroller.scrollTop = Math.max(0, stage.offsetTop);
    scroller.classList.add("scroll-smooth");
    scroller.style.scrollSnapType = "y proximity";
    animatingUntil = performance.now() + 80;
  };

  const run = () => {
    if (animId !== activeAnim) return;
    // Force layout read after intro↔aside grid swap
    void scroller.offsetHeight;
    const from = scroller.scrollTop;
    const start = performance.now();
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (now: number) => {
      if (animId !== activeAnim) return;
      const t = Math.min(1, (now - start) / duration);
      // Track live offset — intro↔aside layout can shift mid-flight
      const latestTo = Math.max(0, stage.offsetTop);
      scroller.scrollTop = from + (latestTo - from) * ease(t);
      if (t < 1) {
        window.requestAnimationFrame(step);
        return;
      }
      // Remeasure after paint in case the aside grid finished late
      scroller.scrollTop = Math.max(0, stage.offsetTop);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(finish);
      });
    };

    window.requestAnimationFrame(step);
  };

  window.setTimeout(run, settleMs);
}

export function nearestStageIndex(scroller: HTMLElement) {
  let best = 0;
  let bestDist = Number.POSITIVE_INFINITY;
  STAGE_DOM_IDS.forEach((id, index) => {
    const stage = scroller.querySelector<HTMLElement>(`[data-stage="${id}"]`);
    if (!stage) return;
    const dist = Math.abs(stage.offsetTop - scroller.scrollTop);
    if (dist < bestDist) {
      bestDist = dist;
      best = index;
    }
  });
  return best;
}
