"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { World } from "@/components/portfolio-3d/world";
import { portfolioScroll } from "@/components/portfolio-3d/scroll-store";

type SceneCanvasProps = {
  isDesktop: boolean;
};

export function SceneCanvas({ isDesktop }: SceneCanvasProps) {
  return (
    <Canvas
      className="h-full w-full"
      dpr={isDesktop ? [1, 1.35] : [1, 1.1]}
      camera={{ position: [0, 0.15, 5.4], fov: 42, near: 0.1, far: 50 }}
      gl={{
        antialias: isDesktop,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      onCreated={() => {
        portfolioScroll.progress = 0;
      }}
    >
      <Suspense fallback={null}>
        <World />
      </Suspense>
    </Canvas>
  );
}
