# Deploying to GitHub Pages (first time)

This guide assumes you have never used GitHub Pages. It takes about 10 minutes.

## 1. Create the repository

The repository name decides the address of your site.

1. Go to <https://github.com/new>.
2. Repository name: **`BryanCarrera37.github.io`** (exactly this, same capitalization as your username).
3. Visibility: **Public** (GitHub Pages on a free account needs a public repository).
4. Do **not** add a README, `.gitignore` or license (this project already has them).
5. Click **Create repository**.

Your site will be published at `https://bryancarrera37.github.io`.

## 2. Run the project locally once

```bash
cd bryancarrera37.github.io
npm install          # creates package-lock.json
npm run check        # should finish without errors
npm run build        # should create the dist/ folder
npm run dev          # open http://localhost:4321 and review the site
```

If you see anything wrong, fix it before publishing. Then commit the lock file:

```bash
git add package-lock.json
git commit -m "chore: add package-lock.json"
```

## 3. Push the code

The zip already contains a git repository with the `main` branch and a feature branch.

```bash
git remote add origin https://github.com/BryanCarrera37/BryanCarrera37.github.io.git
git push -u origin main
```

Optionally push the feature branch too (see [BRANCHING.md](BRANCHING.md)):

```bash
git push -u origin feature/english-course
```

GitHub asks you to sign in. Use your account with a Personal Access Token or GitHub CLI
(`gh auth login`) when it asks for a password.

## 4. Turn on GitHub Pages

1. Open the repository on GitHub, then **Settings**.
2. In the left menu choose **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

That is all. You do not choose a branch or folder because the workflow
(`.github/workflows/deploy.yml`) builds and publishes the site.

## 5. Watch the deployment

1. Open the **Actions** tab of the repository.
2. Open the latest run called **Deploy to GitHub Pages**.
3. Wait for both jobs (`build` and `deploy`) to turn green.
4. Open <https://bryancarrera37.github.io>.

The first run may need a minute. If you pushed before enabling Pages (step 4), open the run and
click **Re-run all jobs**, or go to **Actions → Deploy to GitHub Pages → Run workflow**.

From now on, every push to `main` redeploys the site automatically.

## 6. Make it visible

- Add the URL to your GitHub profile (**Profile → Edit profile → Website**).
- Add it to the **Contact info** and **Featured** sections of LinkedIn.
- Add it to the header of both CVs.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Site shows 404 | Check Settings → Pages → Source is **GitHub Actions** and the workflow finished successfully. |
| Workflow fails on `npm run check` | Run `npm run check` locally, fix the reported error, push again. |
| CSS or links are broken | You are probably using a repository with a different name. See "Using another repository name" below. |
| Workflow does not start | Make sure you pushed to the `main` branch. |

## Using another repository name (project site)

If you ever publish from a repository such as `portfolio`, the address becomes
`https://bryancarrera37.github.io/portfolio/`. In that case edit `astro.config.mjs`:

```js
export default defineConfig({
  site: 'https://bryancarrera37.github.io',
  base: '/portfolio', // uncomment and use the repository name
  // ...
});
```

All links in the project already go through `withBase()` so they keep working.

## Using a custom domain (optional)

Buy a domain, then add it in **Settings → Pages → Custom domain**, create the DNS records that
GitHub shows, and update `site` in `astro.config.mjs` and the URL in `public/robots.txt`.
