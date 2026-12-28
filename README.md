# Kogulan — Portfolio Site

Personal engineering portfolio built with **Vite**, **React**, **TypeScript**, and **Tailwind CSS**, configured for deployment to GitHub Pages at `https://kogulan.github.io/portfolio-site/`.

## Updating Your Details

All personal details, links, availability copy, tech stack groups, and project case studies live in a single file:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

To replace the placeholder email address, update `SITE_CONFIG.email` and set `emailIsPlaceholder` to `false`.

## Local Development

```bash
npm install
npm run dev
```

To typecheck and build for production:

```bash
npm run typecheck
npm run build
npm run preview
```

## Deployment

Pushing to `master` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies, runs TypeScript checks, builds the Vite bundle with `base: '/portfolio-site/'`, and deploys to GitHub Pages.
