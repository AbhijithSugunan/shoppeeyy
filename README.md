# Shoppeey

Phase 1: the Coming Soon landing page for Shoppeey, an online shop for dresses, jewellery and home decor.

**Stack:** React, TypeScript, Vite and Tailwind CSS v4, with self-hosted fonts (Cormorant Garamond and Inter via Fontsource).

## Develop

```bash
npm install
npm run dev
npm run build    # production build in dist/ (also renders the share image and touch icon)
```

## Structure

```
src/
  config/site.ts               brand constants (email, social links, subscribe endpoint)
  lib/subscribe.ts             email-service integration point
  components/                  shared UI (Logo, SubscribeForm)
  features/coming-soon/        the Phase 1 page
  App.tsx                      swap in routing and the storefront here later
scripts/generate-images.mjs    renders og-image.png and apple-touch-icon.png before each build
```

## Email sign-ups

No email service is connected yet, so the form validates addresses but **doesn't store them**, and it tells visitors that the list isn't open yet. To turn on sign-ups:

1. Create a form endpoint, for example with Formspree (`https://formspree.io/f/xxxx`).
2. In the repo, go to Settings → Secrets and variables → Actions → Variables and add `VITE_SUBSCRIBE_ENDPOINT`.
3. Push or re-run the deploy workflow.

## Deploy

Every push to `main` builds the site and deploys it to GitHub Pages using `.github/workflows/deploy.yml`.
If `public/CNAME` exists, the site is built for the custom domain (`/`). Otherwise it’s built for `/<repo-name>/`.
