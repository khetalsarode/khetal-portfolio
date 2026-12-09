"use client";

import dynamic from "next/dynamic";
import { ProfileLoader } from "@/components/portfolio-3d/profile-loader";

const Portfolio3DExperience = dynamic(
  () =>
    import("@/components/portfolio-3d/experience").then(
      (mod) => mod.Portfolio3DExperience
    ),
  {
    ssr: false,
    loading: () => <ProfileLoader />,
  }
);

export default function Home() {
  return <Portfolio3DExperience />;
}
