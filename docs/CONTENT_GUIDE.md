# Content guide

All the text of the site lives in `src/data/`. Components never contain hard-coded copy, so you
update the site by editing data files only.

| File | What it holds |
| --- | --- |
| `src/data/en.ts` | English copy |
| `src/data/es.ts` | Spanish copy (same structure as English) |
| `src/data/links.ts` | URLs shared by both languages and package URLs |
| `src/data/types.ts` | TypeScript types that describe the content |

`npm run check` tells you if a language is missing a field, because both files must satisfy the
same `SiteContent` type.

## Change the headline or summary

Edit `hero` in `en.ts` and `es.ts`.

## Add or update a job

Open `experience.companies` and add an object to the top of the array (most recent first):

```ts
{
  name: 'Company',
  location: 'City, Country',
  period: 'Jan 2027 – Present',
  roles: [
    {
      title: 'Role title',
      period: 'Jan 2027 – Present',
      highlights: ['Achievement 1', 'Achievement 2'],
    },
  ],
  stack: ['Tech 1', 'Tech 2'],
},
```

Writing tips for highlights: start with a verb, say what you did and the result, and add numbers
(users, time saved, team size) whenever you have real ones.

## Add a package

1. Add its URLs to `packageUrls` in `src/data/links.ts`.
2. Add an entry to the right group in `openSource.groups` in both languages.

## Add a certification or education

Add an item to `credentials.certifications` or `credentials.education` in both languages.
Use `href` for the verification link. The English-course work is prepared in its own branch, see
[BRANCHING.md](BRANCHING.md).

## Update the EF SET certificate after you retake the test

In both language files, change the item inside `credentials.certifications`: the name (score and
level), the `date`, the `detail` (Reading and Listening levels) and the link in `links.ts`
(`efSetCertificate`).

## Change colors

Edit `src/styles/tokens.css`. The site uses three colors only: white (base), gray and blue.

## Add a language

1. Add the code to `locales` and `localeLabels` in `src/i18n/config.ts` and to `astro.config.mjs`.
2. Create `src/data/<code>.ts` and register it in `src/data/index.ts`.
3. Create `src/pages/<code>/index.astro` that renders `<HomePage locale="<code>" />`.
