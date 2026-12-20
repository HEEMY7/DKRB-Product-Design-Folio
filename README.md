# Dominic Kirby portfolio

Nordic editorial portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Motion and shadcn/ui primitives. The implementation preserves the six case studies, quick-inspect drawer, full case-study pages, and Brand / Motion showcase routes from the source portfolio chat.

## Development

```sh
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The dev server is also available through the v0 preview.

## Build

```sh
pnpm build
```

## Content

- `data/projects.ts` contains project copy, tags, metrics, media paths and showcase content.
- `app/page.tsx` contains the homepage, experience ledger and discipline links.
- `components/work.tsx` contains the filter, project grid and quick-inspect drawer.
- `components/story.tsx` renders both drawer summaries and full case studies.
- `public/archive/` holds the imported source media.
- `public/work/<slug>/poster.webp` holds each project's cover artwork.

The original source media remains under `public/assets/`.
