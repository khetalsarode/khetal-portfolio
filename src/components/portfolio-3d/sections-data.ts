import { profile } from "@/data/profile";

export const stages = [
  {
    id: "hero",
    label: "Intro",
    eyebrow: "00 — Intro",
  },
  {
    id: "about",
    label: "About",
    eyebrow: "01 — About",
  },
  {
    id: "experience",
    label: "Work",
    eyebrow: "02 — Experience",
  },
  {
    id: "projects",
    label: "Projects",
    eyebrow: "03 — Projects",
  },
  {
    id: "skills",
    label: "Skills",
    eyebrow: "04 — Skills",
  },
  {
    id: "education",
    label: "Education",
    eyebrow: "05 — Education",
  },
  {
    id: "contact",
    label: "Contact",
    eyebrow: "06 — Contact",
  },
] as const;

export const totalPages = stages.length;

export { profile };
