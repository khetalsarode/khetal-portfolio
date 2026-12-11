import { profile } from "@/data/profile";
import { storyChapters } from "@/components/portfolio-3d/story-chapters";

export const stages = [
  { id: "hero", label: "Prologue", eyebrow: "Prologue" },
  { id: "about", label: "Ch. 01", eyebrow: "Chapter 01" },
  { id: "experience", label: "Ch. 02", eyebrow: "Chapter 02" },
  { id: "projects", label: "Ch. 03", eyebrow: "Chapter 03" },
  { id: "skills", label: "Ch. 04", eyebrow: "Chapter 04" },
  { id: "education", label: "Ch. 05", eyebrow: "Chapter 05" },
  { id: "voice", label: "Ch. 06", eyebrow: "Chapter 06" },
  { id: "contact", label: "Epilogue", eyebrow: "Epilogue" },
] as const;

export const totalPages = stages.length;

export const stageIndex = Object.fromEntries(
  stages.map((stage, index) => [stage.id, index])
) as Record<(typeof stages)[number]["id"], number>;

export { profile, storyChapters };
