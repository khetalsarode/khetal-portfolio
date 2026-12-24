# Khetal Sarode — Developer Portfolio

Personal portfolio site for **Khetal Sarode**, Python Developer based in Mumbai.

## What’s included

- Developer workspace UI: file explorer, editor tabs, outline, status bar
- Same profile content as the professional portfolio: about, experience, projects, skills, education, recommendations, contact
- Command palette (`Ctrl/Cmd+K`) and interactive terminal (`` ` ``)
- Skill filter across experience and repositories
- Project case studies with architecture flow
- Dark and light themes, resume PDF, GitHub / LinkedIn / email / phone

Theme direction: **khetal.runtime** — a Python workspace look with warm charcoal, gold, and blueprint cyan. Profile content stays in `src/data/profile.ts`.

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
