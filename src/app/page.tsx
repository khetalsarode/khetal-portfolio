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
      <div className="flex min-h-svh items-center justify-center bg-[#0a1017] text-white">
        <p className="text-sm font-medium tracking-wide text-slate-400">
          Loading profile
        </p>
      </div>
    ),
  }
);

export default function Home() {
  return <Portfolio3DExperience />;
}
