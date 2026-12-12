# Tejas Naik J — Portfolio

Personal software engineering, AI/ML research, AR spatial computing, and 3D digital twin portfolio built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**.

## Structure
- `lib/data.ts` — Single source of truth for profile metadata, About Me narrative, live-deployed projects, peer-reviewed publications, experience, certifications, and technical stack.
- `components/Hero.tsx` — Dark editorial introduction featuring portrait card (`public/images/tejas.jpg`) and direct quick-reach links.
- `components/AboutMe.tsx` — Dedicated About Me profile overview, academic/research snapshot, engineering tracks, and metrics.
- `components/Projects.tsx` — 2×2 project grid for live renderable apps (`HAL_HACK`, `DigitalTwinProject`, `Scientific & Symbolic Calculator`, `Skylark Ops Coordinator`) with GitHub links, live demo links, and inline preview modal for Vercel apps.
- `components/Research.tsx` — Expandable conference paper cards for IEEE SmartNets 2026 (`CareNav`) and IJCACI 2026 (`CAR-HAL`).
- `components/CommandPalette.tsx` — Keyboard-driven `⌘K` / `Ctrl+K` quick navigator.
- `public/images/tejas.jpg` — Portrait photo.
- `public/resume.pdf` — Updated resume PDF.
- `public/papers/` — Conference paper PDFs (`CareNav_SmartNets_2026.pdf`, `CAR-HAL_IJCACI_2026.pdf`).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
