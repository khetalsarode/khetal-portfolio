"use client";

import dynamic from "next/dynamic";

const Portfolio3DExperience = dynamic(
  () =>
    import("@/components/portfolio-3d/experience").then(
      (mod) => mod.Portfolio3DExperience
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-svh items-center justify-center bg-[#070b10] text-white">
        <p className="font-mono text-xs tracking-[0.2em] text-[#ffb454] uppercase">
          Loading 3D portfolio…
        </p>
      </div>
    ),
  }
);

export default function Home() {
  return <Portfolio3DExperience />;
}
