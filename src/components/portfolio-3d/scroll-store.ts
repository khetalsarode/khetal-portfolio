export const portfolioScroll = {
  progress: 0,
  activeIndex: 0,
  lastProgress: 0,
  /** 0–1 fly-through intensity between stages */
  warping: 0,
  warpUntil: 0,
};

export function pulseWarp(durationMs = 900) {
  const until = performance.now() + durationMs;
  portfolioScroll.warpUntil = until;
  portfolioScroll.warping = 1;
}

export function tickWarp() {
  const now = performance.now();
  if (now < portfolioScroll.warpUntil) {
    const remaining = portfolioScroll.warpUntil - now;
    portfolioScroll.warping = Math.max(
      0.35,
      Math.min(1, remaining / 900)
    );
    return;
  }
  portfolioScroll.warping *= 0.88;
  if (portfolioScroll.warping < 0.02) portfolioScroll.warping = 0;
}
