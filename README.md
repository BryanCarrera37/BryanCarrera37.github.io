# Bryan Carrera · Portfolio

Personal portfolio built with [Astro](https://astro.build) and published on GitHub Pages.
It is a static, bilingual (English and Spanish) site with no client-side JavaScript.

- Live site: <https://bryancarrera37.github.io>
- English: `/` · Spanish: `/es/`

## Tech stack

- Astro 5 (static output) and TypeScript (strict)
- Plain CSS with design tokens (white base, gray and blue accents)
- GitHub Actions for deployment to GitHub Pages

## Getting started

Requirements: Node.js 20.3 or newer (22 recommended) and npm.

```bash
npm install        # install dependencies and create package-lock.json
npm run dev        # start the dev server at http://localhost:4321
npm run check      # type-check .astro and .ts files
npm run build      # generate the static site in ./dist
npm run preview    # serve ./dist locally
npm run format     # format the whole project with Prettier
```

> After the first `npm install`, commit the generated `package-lock.json`.
> The deploy workflow uses it for fast, reproducible installs.

## Project structure

```text
.
├── .github/workflows/deploy.yml   # build and deploy to GitHub Pages
├── docs/                          # architecture, deployment and content guides
├── public/                        # static files copied as-is (favicon, robots.txt)
└── src/
    ├── components/
    │   ├── layout/                # Header, Footer, NavLinks, LanguageSwitcher
    │   ├── ui/                    # reusable primitives: Section, Card, Tag, TagList, LinkButton
    │   ├── sections/              # one component per page section
    │   ├── experience/            # pieces of the Experience section
    │   ├── open-source/           # pieces of the Open Source section
    │   ├── skills/                # pieces of the Skills section
    │   ├── credentials/           # pieces of the Education & certifications section
    │   └── pages/                 # HomePage: composes sections for a given language
    ├── data/                      # all copy and links (en.ts, es.ts, links.ts, types.ts)
    ├── i18n/                      # supported locales
    ├── layouts/                   # BaseLayout: <head>, SEO, global styles
    ├── pages/                     # routes: index.astro (EN) and es/index.astro (ES)
    ├── styles/                    # tokens.css (colors, spacing) and global.css
    └── utils/                     # small helpers (paths)
```

## Documentation

- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): publish the site on GitHub Pages step by step
- [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md): update text, add a job, a package or a certification
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): conventions and how the pieces fit together
- [docs/BRANCHING.md](docs/BRANCHING.md): git workflow, including the pending English-course branch

## License

The code is free to reuse as a template. The personal content (text, names, links) belongs to
Bryan Carrera.
