import { profile } from "@/data/profile";

export const stages = [
  { id: "hero", label: "Intro", eyebrow: "Introduction" },
  { id: "about", label: "About", eyebrow: "Profile" },
  { id: "experience", label: "Experience", eyebrow: "Career roadmap" },
  { id: "projects", label: "Projects", eyebrow: "Project roadmap" },
  { id: "skills", label: "Skills", eyebrow: "Skills map" },
  { id: "education", label: "Education", eyebrow: "Learning roadmap" },
  { id: "contact", label: "Contact", eyebrow: "Next step" },
] as const;

export const totalPages = stages.length;

export { profile };
