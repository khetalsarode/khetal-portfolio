# Khetal Sarode — Portfolio

Personal portfolio site for **Khetal Sarode**, Python Developer based in Mumbai.

## What’s included

- Full-viewport **3D portfolio journey** (React Three Fiber + scroll)
- Stages: Intro, About, Experience, Projects, Skills, Education, Voice, Contact
- Roadmap timelines, project architecture tours, work highlights, interactive skill filter
- Responsive layout: mobile analysis sheet, tablet-friendly panels, desktop two-column frame
- Fast first paint: UI loads first, 3D scene is deferred and code-split
- Recommendations, availability focus, and downloadable resume PDF
- Contact links (email, phone, LinkedIn, GitHub)

Theme direction: cyberpunk developer aesthetic — purple/cyan neon, terminal boot loader, pill nav, HELLO WORLD hero with orbiting tech marks, floating code windows, perspective grid, and scroll-synced 3D journey. Profile content stays in `src/data/profile.ts`.

## Run locally

```bash
npm install
npm run dev -- -H 127.0.0.1 -p 4317
```

Open [http://127.0.0.1:4317](http://127.0.0.1:4317).

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui

## Content

Profile copy lives in `src/data/profile.ts`. Update that file to refresh experience, projects, or contact details.
