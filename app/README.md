# ATS Web App

A web-based Applicant Tracking System (ATS) built with React, TypeScript, Vite, Tailwind CSS, Zustand, and dnd-kit.

## Features

- Job posting management: list, create, details
- Candidate management: list, profile/resume view, notes
- Application pipeline with drag-and-drop across stages
- Basic search and filtering for candidates
- Local persistence using `localStorage` with seed data on first load

## Tech

- React + TypeScript + Vite
- Tailwind CSS (colors and tokens per style guide)
- Zustand (state and persistence)
- React Router (routing)
- dnd-kit (drag-and-drop)

## Getting started

1. Install dependencies:

```bash
cd app
npm install
```

2. Start dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build && npm run preview
```

## Project structure

- `src/components` — layout and shared components
- `src/pages` — route pages (`Dashboard`, `Jobs`, `JobDetail`, `JobForm`, `Candidates`, `CandidateDetail`, `Pipeline`)
- `src/store` — Zustand store with persistence
- `src/seed.ts` — initial data
- `src/types.ts` — TypeScript types

## Style guide

Colors and tokens declared in Tailwind config:

- Primary `#6366F1` (indigo)
- Secondary `#8B5CF6` (purple)
- Success `#10B981` (emerald)
- Warning `#F59E0B` (amber)
- Error `#EF4444` (red)
- Background `#F9FAFB`
- Text `#111827`

Base spacing: 16px. Cards with rounded corners (8px). Inter/Roboto fonts via Google Fonts.
