export const portfolioScroll = {
  progress: 0,
  activeIndex: 0,
  lastProgress: 0,
  /** 0–1 fly-through intensity between stages */
  warping: 0,
  /** When the soft warp envelope may begin */
  warpStart: 0,
  warpUntil: 0,
};

/** Queue a gentler warp: delay first, then a soft rise/fall. */
export function pulseWarp(durationMs = 1400, delayMs = 280) {
  const start = performance.now() + delayMs;
  portfolioScroll.warpStart = start;
  portfolioScroll.warpUntil = start + durationMs;
}

export function tickWarp() {
  const now = performance.now();

  if (now < portfolioScroll.warpStart) {
    // Hold off cubes/keywords until the delay elapses
    portfolioScroll.warping *= 0.82;
    if (portfolioScroll.warping < 0.02) portfolioScroll.warping = 0;
    return;
  }

  if (now < portfolioScroll.warpUntil) {
    const total = Math.max(1, portfolioScroll.warpUntil - portfolioScroll.warpStart);
    const t = (now - portfolioScroll.warpStart) / total;
    // Soft sine envelope; peak kept low so cubes never strobe
    portfolioScroll.warping = Math.sin(t * Math.PI) * 0.42;
    return;
  }

  portfolioScroll.warping *= 0.9;
  if (portfolioScroll.warping < 0.02) portfolioScroll.warping = 0;
}
