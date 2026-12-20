# Portfolio handoff

This project is the migrated Next.js portfolio from the source v0 chat. Work on it from this chat and use the Preview tab to review changes.

## Where to edit

- Project copy, links and gallery items: `data/projects.ts`
- Homepage and experience: `app/page.tsx`
- Filter, cards and drawer: `components/work.tsx`
- Case-study layout: `components/story.tsx`
- Colours, typography and spacing: `app/globals.css`

## Review checklist

1. Check all six projects in the work grid.
2. Exercise every discipline filter and confirm the count updates.
3. Open a drawer, move Previous / Next, and open a full case study.
4. Check the Brand and Motion showcase pages.
5. Review mobile at 375px and desktop at 1440px.
6. Confirm keyboard focus, Escape-to-close and reduced-motion behavior.

The earlier Vite implementation is preserved in Git history. The current app is Next.js; use `pnpm dev` and `pnpm build` rather than the old Vite commands.
