import { profile } from "@/data/profile";

export const stages = [
  { id: "hero", label: "Intro", eyebrow: "Introduction" },
  { id: "about", label: "About", eyebrow: "About" },
  { id: "experience", label: "Experience", eyebrow: "Experience" },
  { id: "projects", label: "Projects", eyebrow: "Selected projects" },
  { id: "skills", label: "Skills", eyebrow: "Skills" },
  { id: "education", label: "Education", eyebrow: "Education" },
  { id: "contact", label: "Contact", eyebrow: "Contact" },
] as const;

export const totalPages = stages.length;

export { profile };
