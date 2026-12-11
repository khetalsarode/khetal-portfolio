export const storyChapters = [
  {
    id: "hero",
    chapter: "Prologue",
    number: "00",
    title: "A developer enters the universe",
    narration:
      "Every product story starts with a person. This one begins in Mumbai — with Python, APIs, and systems that need to ship.",
    nextLabel: "Meet the human",
  },
  {
    id: "about",
    chapter: "Chapter 01",
    number: "01",
    title: "The human behind the code",
    narration:
      "Before the roadmaps and builds, here is who Khetal is — how he thinks about software, data, and delivery.",
    nextLabel: "Follow the career path",
  },
  {
    id: "experience",
    chapter: "Chapter 02",
    number: "02",
    title: "The path so far",
    narration:
      "From internship to full-stack Python delivery — each role added a new layer to the craft.",
    nextLabel: "See what was built",
  },
  {
    id: "projects",
    chapter: "Chapter 03",
    number: "03",
    title: "Things built along the way",
    narration:
      "Selected milestones where problems met code — analytics, dashboards, and prediction systems.",
    nextLabel: "Open the toolkit",
  },
  {
    id: "skills",
    chapter: "Chapter 04",
    number: "04",
    title: "The toolkit",
    narration:
      "Languages, frameworks, and data skills that power the journey — click any skill to filter the story.",
    nextLabel: "How he learned",
  },
  {
    id: "education",
    chapter: "Chapter 05",
    number: "05",
    title: "How the craft was learned",
    narration:
      "Formal learning and certifications that shaped how he approaches systems and analytics.",
    nextLabel: "Hear other voices",
  },
  {
    id: "voice",
    chapter: "Chapter 06",
    number: "06",
    title: "What collaborators notice",
    narration:
      "A few words from people who have worked alongside him — the story told from another angle.",
    nextLabel: "Write the next page",
  },
  {
    id: "contact",
    chapter: "Epilogue",
    number: "07",
    title: "Let’s write the next chapter",
    narration:
      "If this journey fits what you are building next, reach out — the next page can start with a conversation.",
    nextLabel: null,
  },
] as const;

export type StoryChapter = (typeof storyChapters)[number];
