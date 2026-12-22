# Masjid Al-Ezz Website

Static React 18 + TypeScript + Vite SPA, styled with Tailwind. There is no backend: content is hardcoded in components or fetched from third-party services.

## Commands

- `npm run dev`: dev server on port 3000 (opens a browser)
- `npm run build`: production build; does **not** type-check
- `npx tsc --noEmit`: type-check. Known existing errors: `<Link href>` should be `<Link to>` in several pages. Don't add new ones.
- `npx prettier --write <files>`: format only the files you touched; `npm run format` rewrites the whole repo

There are no tests or linter. Pushing to `main` deploys to production (GitHub Pages).

## Design

When using `frontend-design`, keep the existing brand (plum primary, amber accents, serif headings) unless asked for a redesign.

## Conventions

- Import from `src/` with `@/`.
- Style with Tailwind classes, and merge conditional ones with `cn()` from `@/lib/utils`. Use the `primary` color token (`tailwind.config.ts`), not its hex value.
- Reuse the shadcn-style components in `src/components/ui/` before adding new ones.
- Routed pages go in `src/pages/`, home page sections in `src/components/home/`. Each page renders its own `<Navbar />` and `<Footer />`.

## Common changes

- **Add a page**: add the route in `src/Router.tsx`. If it belongs in the menu, also add it to `allNavigationItems` in `src/components/layout/Navbar.tsx`, which drives both desktop and mobile. Set `expiresAt` there for temporary items; it hides the menu item, not the route.
- **Edit programs**: edit the `programs` array in `src/components/home/Programs.tsx`, used by both the home page (first 6) and `/programs`.
  - Set `enabled: false` to hide a program without deleting it.
  - `pinnedTitles` matches on exact `title`, so update it when renaming a program.
  - The cost filter counts only `cost: "Free"` as free; any other value is paid.
- **Change donation links**: URLs differ by campaign and are spread across `Router.tsx` (`/donate`, `/fundraiser`, `/fundraise`), `Navbar.tsx` (mobile menu) and `home/Donate.tsx`. Check with the user which should change. `src/pages/Donate.tsx` is not routed.
- **Change the WhatsApp link**: it appears twice in `Navbar.tsx` (mobile and desktop).
- **Change the Instagram feed**: the Behold.so URL is repeated in `FeaturedEvent.tsx`, `InstagramEvents.tsx` and `VideoReels.tsx`.

## Gotcha

Direct visits to nested URLs work on GitHub Pages because `public/404.html` redirects to `/?redirect=<path>`, which `Router.tsx` then handles. Keep the two in sync.
