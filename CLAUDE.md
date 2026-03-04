# CLAUDE.md

## Project Overview

AI-powered course creator demo built with Next.js 14 (App Router). A frontend-only multi-step workflow that helps coaches and instructors create personalized learning journeys. No backend or external API calls — all data is client-side simulation using demo data.

## Tech Stack

- **Framework**: Next.js 14.2.35 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4.1 with CSS variable-based theming
- **Animations**: Framer Motion 12
- **Drag & Drop**: @dnd-kit/core + @dnd-kit/sortable
- **Icons**: Lucide React
- **Node**: v22+ / npm 10+

## Commands

- `npm run dev` — Start dev server (port 3000)
- `npm run build` — Production build (includes type checking)
- `npm run lint` — Run ESLint (Next.js core-web-vitals + TypeScript rules)
- `npm start` — Serve production build

## Project Structure

```
app/
├── components/       # React components (one per workflow step)
│   ├── landing.tsx          # Step 1: Introduction
│   ├── upload-zone.tsx      # Step 2: File upload
│   ├── processing.tsx       # Step 3: Loading simulation
│   ├── ai-analysis.tsx      # Step 4: AI analysis display
│   ├── content-mapping.tsx  # Step 5: Content mapping
│   ├── course-builder.tsx   # Step 6: Drag-drop course builder
│   ├── final-settings.tsx   # Step 7: Course configuration
│   ├── client-preview.tsx   # Step 8: Preview
│   ├── success-modal.tsx    # Step 9: Completion
│   ├── certificate.tsx      # Certificate component
│   └── theme-selector.tsx   # Theme picker
├── lib/
│   ├── types.ts             # TypeScript interfaces (Course, Module, ContentItem, etc.)
│   └── demo-data.ts         # Hardcoded sample data
├── fonts/                   # Geist font files
├── globals.css              # Global styles + Tailwind directives
├── layout.tsx               # Root layout
└── page.tsx                 # Main page (step state machine)
```

## Architecture Notes

- All components use `'use client'` directive — this is a fully client-side app
- Step flow is managed in `app/page.tsx` via a numeric step state (1-9)
- Theming uses CSS variables defined in `globals.css` and configured in `tailwind.config.ts`
- Core data types are in `app/lib/types.ts`: `Course`, `Module`, `ContentItem`, `CourseSettings`

## Known Issues

- **Build fails**: Type error in `app/components/client-preview.tsx:57` — `coverStyle` type mismatch (`'dark'` vs `'vibrant'` comparison)
- **Lint errors**: Multiple unused variables/imports across components (see `npm run lint` output)
- **No tests**: No testing framework is configured
