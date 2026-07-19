# Bharath Kunamneni — Resume Site

A componentized React + Vite + Tailwind rewrite of the original single-file resume page.

## Getting started

```bash
npm install
npm run dev       # starts local dev server
npm run build     # production build to /dist
```

## Folder structure

```
src/
├── components/
│   ├── ui/                  Reusable, presentation-only primitives used across
│   │                        multiple sections (no page-specific data).
│   │   ├── Reveal.jsx           Scroll-triggered fade/slide-in wrapper
│   │   ├── Eyebrow.jsx          Small mono label above section titles
│   │   ├── SectionHeader.jsx    Eyebrow + title + subtitle, used by every section
│   │   ├── Tag.jsx              Tech-stack pill (Experience cards)
│   │   ├── SkillChip.jsx        Skill chip (Skills section)
│   │   ├── StatCard.jsx         Metric tile (Hero stats row)
│   │   ├── ContactPill.jsx      Quick-contact pill (Hero + Contact)
│   │   └── index.js             Barrel export — `import { Reveal, Tag } from "components/ui"`
│   └── layout/
│       └── NavBar.jsx       Sticky top navigation
│
├── sections/                One folder per page section. Each folder owns its
│   │                        section-specific sub-components so they're easy to
│   │                        find and don't pollute the shared `ui/` folder.
│   ├── HeroSection/
│   │   ├── HeroSection.jsx
│   │   └── HeroCodeBlock.jsx    The fake-code signature element
│   ├── RoadmapSection/
│   │   ├── RoadmapSection.jsx
│   │   ├── RoadmapBar.jsx       Horizontal tenure bar
│   │   ├── YearTicks.jsx        Year labels under the bar
│   │   └── LegendCard.jsx       Legend grid card
│   ├── ExperienceSection/
│   │   ├── ExperienceSection.jsx
│   │   └── ExperienceCard.jsx   Single job "ticket" card
│   ├── SkillsSection/
│   │   ├── SkillsSection.jsx
│   │   └── SkillGroupCard.jsx   One skill category card
│   ├── EducationSection/
│   │   └── EducationSection.jsx
│   └── ContactSection/
│       └── ContactSection.jsx
│
├── hooks/
│   ├── useReveal.js         IntersectionObserver — fires once on viewport entry
│   └── useActiveSection.js  Tracks which section is currently in view (for NavBar)
│
├── data/
│   └── resumeData.js        All content: nav items, stats, roadmap segments,
│                             experience entries, skill groups, contact info.
│                             Edit this file to update resume content without
│                             touching any component.
│
├── styles/
│   └── globals.css          CSS variables (design tokens), font import,
│                             keyframe animations, Tailwind directives.
│
├── App.jsx                  Composes NavBar + all sections in order.
└── main.jsx                 React DOM entry point.
```

## Design notes

- **Data/presentation split** — every section pulls its content from
  `src/data/resumeData.js`. To update the resume (add a job, change a stat,
  fix a typo) you only ever touch that one file.
- **`components/ui/` vs `sections/*`** — `ui/` holds generic, reusable
  pieces with no knowledge of resume content (they just take props).
  `sections/*` holds components that are specific to one part of the page
  and are unlikely to be reused elsewhere.
- **Colocation** — a section's sub-components live inside that section's
  folder (e.g. `RoadmapBar` lives inside `RoadmapSection/`, not in a
  generic `components/` bucket) since they aren't reused outside that
  section.
- **Design tokens** — all colors/spacing "constants" are CSS custom
  properties in `globals.css` (`--teal`, `--navy`, etc.), so the whole
  palette can be re-themed from one place.
