# Architecture and conventions

## How the page is built

```text
pages/index.astro ─┐
                   ├─► components/pages/HomePage.astro ─► BaseLayout
pages/es/index.astro ┘        │
                              ├─ layout/   Header · Footer
                              └─ sections/ Hero · About · Experience · OpenSource
                                           Skills · Credentials · Contact
```

1. A route (`pages/index.astro` or `pages/es/index.astro`) renders `HomePage` with a locale.
2. `HomePage` loads the copy with `getContent(locale)` and passes slices of it to each section.
3. Sections are thin: they use `Section` and delegate the details to smaller components
   (`ExperienceCompany`, `PackageCard`, `SkillGroup`, ...).

## Conventions

### Components over long files
- One component per file, named in PascalCase, with a single responsibility.
- If a file grows beyond ~80 lines or mixes concerns, split it into smaller components.
- Group components by feature folder (`experience/`, `skills/`, ...) and keep generic building
  blocks in `ui/`.
- Sections receive only the data they need, never the whole content object.

### Data and copy
- No user-facing text inside components. Copy lives in `src/data/` and is typed by `types.ts`.
- English and Spanish files must stay structurally identical. The type checker enforces it.
- External URLs live in `links.ts` once and are reused.

### Styling
- Use the semantic CSS variables from `tokens.css` (`--color-accent`, `--space-4`, ...), never raw
  hex values in components.
- Styles are scoped inside each `.astro` file. Only truly global rules go in `global.css`.
- Palette: white base, gray for text and surfaces, blue for accents.
- Mobile first and responsive with CSS grid and `auto-fit`; no JavaScript is required.

### TypeScript
- Strict mode (`astro/tsconfigs/strict`). Every component declares an `interface Props`.
- Run `npm run check` before pushing.

### Accessibility and SEO
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and one `h1`.
- Skip link, visible focus styles, sufficient color contrast, and `prefers-reduced-motion`.
- Canonical URL, `hreflang` alternates, Open Graph tags, sitemap and `robots.txt`.

### Git
- Conventional commits: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `chore:`.
- Short-lived feature branches merged into `main` (see [BRANCHING.md](BRANCHING.md)).
- Formatting is handled by Prettier (`npm run format`), configured in `.prettierrc`.
