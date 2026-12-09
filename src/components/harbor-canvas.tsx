"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { HarborScene } from "@/components/harbor-scene";
import { cn } from "cn";

type HarborCanvasProps = {
  className?: string;
  interactive?: boolean;
  accent?: "hero" | "studio";
};

export function HarborCanvas({
  className,
  interactive = false,
  accent = "studio",
}: HarborCanvasProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (reducedMotion) {
    return (
      <div
        className={cn(
          "relative overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(127,217,203,0.35),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(47,111,143,0.35),transparent_50%),#0a171f]",
          className
        )}
        aria-hidden
      />
    );
  }

  return (
    <div className={cn("relative", className)}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{
          position: accent === "hero" ? [1.8, 0.35, 5.4] : [0, 0.35, 5.1],
          fov: 40,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <HarborScene
            interactive={interactive && !reducedMotion}
            accent={accent}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
