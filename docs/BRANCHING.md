# Branching workflow

| Branch | Purpose |
| --- | --- |
| `main` | Production. Every push is deployed to GitHub Pages. |
| `feature/english-course` | Work in progress for the English-course credential, ready to finish later. |

## What is in `feature/english-course`

The branch is created from `main` and adds the new credential to the site data
(`src/data/en.ts` and `src/data/es.ts`) as an **in progress** certification. It is not merged yet,
so the live site does not mention the course.

When you have the real information, update the two items marked with `TODO(english-course)`
(course name, institution, dates and credential link).

## Finish and publish it

```bash
git switch feature/english-course
# edit the TODO(english-course) items in src/data/en.ts and src/data/es.ts
npm run check
git add -A
git commit -m "feat: complete English course credential"

git switch main
git merge --no-ff feature/english-course
git push origin main            # triggers the deployment
git branch -d feature/english-course
```

If you prefer pull requests: push the branch, open a PR into `main` on GitHub, review the
**Files changed** tab and click **Merge pull request**.

## Updating the EF SET score

When you retake the EF SET test, do it in a new branch so `main` stays clean:

```bash
git switch main
git switch -c feature/update-ef-set
# edit credentials.certifications in en.ts and es.ts, and efSetCertificate in links.ts
git commit -am "feat: update EF SET certificate"
```

Then merge it as shown above.
