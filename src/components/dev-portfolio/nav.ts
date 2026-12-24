export const files = [
  { id: "hero", file: "README.md", label: "Intro", lang: "md" },
  { id: "about", file: "about.py", label: "About", lang: "py" },
  { id: "experience", file: "experience.log", label: "Experience", lang: "git" },
  { id: "projects", file: "projects/", label: "Projects", lang: "dir" },
  { id: "skills", file: "requirements.txt", label: "Skills", lang: "txt" },
  { id: "education", file: "education.md", label: "Education", lang: "md" },
  { id: "voice", file: "reviews.md", label: "Voice", lang: "md" },
  { id: "contact", file: "contact.py", label: "Contact", lang: "py" },
] as const;

export type FileId = (typeof files)[number]["id"];

export function scrollToFile(id: string) {
  const node = document.getElementById(id);
  if (!node) return;
  const headerOffset = window.matchMedia("(min-width: 1024px)").matches ? 112 : 108;
  const top = node.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

export function getActiveFileId(): FileId {
  const marker = window.matchMedia("(min-width: 1024px)").matches ? 128 : 124;
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 32;
  if (atBottom) return "contact";

  let current: FileId = files[0].id;
  for (const file of files) {
    const node = document.getElementById(file.id);
    if (!node) continue;
    if (node.getBoundingClientRect().top - marker <= 12) {
      current = file.id;
    }
  }
  return current;
}
