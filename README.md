# Adewale Sunday · Professional Portfolio

A standalone personal portfolio for Adewale Sunday, a digital product developer and creative technologist based in Lagos, Nigeria. The site presents software projects, creative and QA practice, services, professional experience and contact options.

**Website** [adewalesunday.netlify.app](https://adewalesunday.netlify.app/)

## Stack and features

- React, TypeScript, Vite and React Router. Node 24 and npm for local and hosted builds.
- Fifteen project case studies, category and status filters, approved demo links and keyboard-accessible galleries.
- Responsive light and dark layouts, email and WhatsApp actions, and downloadable PDF and Word CVs.
- Prerendered public routes, sitemap, social metadata, JSON-LD and Netlify static hosting.

## Run locally

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The build produces `dist/`. Set `VITE_SITE_URL` to the public HTTPS origin if hosting elsewhere. Keep the exact reviewed CV files in `content/resume-files/`. The build verifies their hashes against `content/resume-approvals.json`.

## Verify

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
npx playwright install chromium
npm run test:e2e
```

## Add portfolio work

Add projects and approved media references to `src/projects.ts`. Add authorized creative work or anonymized QA case studies to `src/portfolioContent.ts`. Store approved web-ready images under `public/media/` and give each image meaningful alternative text. Keep private review records and originals outside the repository. Rebuild to refresh the route HTML and sitemap.
