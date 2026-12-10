# Architecture

React and TypeScript run on Vite. React Router handles pages and project slugs. Tailwind uses CSS theme tokens, Motion handles reduced-motion-aware transitions and Lucide supplies icons. The initial release uses local content and static hosting.

```text
README.md
AGENTS.md
docs/
public/media/{portrait,projects,design,videos,resume}/
src/
  app/          router, layout, theme and metadata
  routes/       page views and project detail
  components/   reusable cards, filters and media previews
  content/      profile, projects, services, skills, experience,
                education, creative, QA, social and contact
  styles/       tokens and global styles
scripts/        sitemap and static route output
tests/{unit,e2e}/
netlify.toml
package.json
package-lock.json
```

Routes are `/`, `/about`, `/projects`, `/projects/:slug`, `/creative`, `/qa`, `/services`, `/resume`, `/contact` and a catch-all. Use URL search parameters for keyword, category and status filters. Match keyword against title, summary and technologies. Keep unknown statuses optional.

A typed project entry supports a unique slug, title, short description, cover and alt text, categories, status, technology tags and verified links. Case study data supports overview, problem, solution, contribution, development approach, features, screenshots, challenges and future improvements. Omit absent fields from public views. Publish eligibility is independent of development status. An unknown slug opens the missing-page view.

Use one route manifest for titles, descriptions, canonicals, Open Graph tags and sitemap entries. In Phase 7, generate HTML for indexable routes at build time using React's server renderer, so route tags reach social crawlers in the initial response. Hydrate for navigation and provide a Netlify SPA fallback.

| Layer | Packages |
| --- | --- |
| Runtime | react, react-dom, react-router, motion, lucide-react |
| Build | vite, @vitejs/plugin-react, typescript, React types, tailwindcss, @tailwindcss/vite |
| Quality | vitest, @playwright/test, eslint, @eslint/js, typescript-eslint, eslint-plugin-react-hooks, prettier |

Proposed baseline is Node 24 with npm. Resolve current stable versions against peer and engine requirements in Phase 1. Commit a lockfile after a clean installation and build. Compatibility has yet to be demonstrated. [Tailwind integration](https://tailwindcss.com/docs/installation/using-vite)

## Phase 1 code layout

The small shell uses src/App.tsx, src/theme.ts, src/profile.ts, src/ui.tsx and src/styles.css. Split the route and content modules as the actual pages arrive. Vite conditionally imports the showcase only in development. Environment configuration is documented in .env.example. The app reads no env values at this stage.

## Installed dependencies

Node v24.13.1 and npm 11.8.0 were used. The lockfile pins the dependency tree.

| Package | Version |
| --- | --- |
| @fontsource-variable/inter | 5.3.1 |
| @fontsource-variable/space-grotesk | 5.3.1 |
| lucide-react | 1.89.0 |
| motion | 15.0.2 |
| react | 19.3.1 |
| react-dom | 19.3.1 |
| react-router | 8.5.3 |
| @eslint/js | 10.0.1 |
| @playwright/test | 1.65.2 |
| @tailwindcss/vite | 4.3.5 |
| @types/node | 26.6.11 |
| @types/react | 19.3.3 |
| @types/react-dom | 19.3.0 |
| @vitejs/plugin-react | 6.3.1 |
| eslint | 10.16.0 |
| eslint-plugin-react-hooks | 7.1.1 |
| prettier | 3.10.2 |
| tailwindcss | 4.3.5 |
| typescript | 6.0.3 |
| typescript-eslint | 8.75.0 |
| vite | 8.4.2 |
| vitest | 5.1.2 |

## Phase 2 routes and data

Home and About now render via src/Home.tsx and src/About.tsx. Shared career, tools and availability components live in src/Professional.tsx. src/profile.ts contains the profile, owner-review biography, experience, education, competencies, tool groups and services. src/projects.ts is the 15-record project inventory with a featured subset and optional status, image and external link. Only links with an affirmative verification flag render. The portraits and project art use typographic fallbacks while imagery is pending. Route-specific responsive layouts use src/profile.css with existing shell tokens.

## Phase 3 project architecture

ProjectCatalogue and ProjectDetail use a typed public view of the project inventory. Only public entries can be returned by search or slug lookup. Feature ordering is stable. Store draft and confidential source evidence outside the frontend module graph. The evidence inventory uses the same stable IDs and holds the source references and restrictions independently of public copy.

ProjectCard and ProjectArtwork serve the homepage, catalogue and related-project sections. ProjectGallery supports sized, lazy-loaded imagery, optional captions, arrow navigation, Escape and native focus restoration. The gallery fixture is reachable only through the dev-only design system. Project route metadata updates in the browser and supports a configured canonical origin. Build-time HTML remains planned for Phase 7.

## Phase 4 portfolio architecture

src/portfolioContent.ts defines typed public Creative and QA records and validates publication eligibility and authorization for catalogue and detail lookups. A permitted case must also have an anonymized or explicitly illustrative QA disclosure. Media requires separate authorization. Keep restricted records, assets and identifiers outside the public arrays and Vite import graph. The private review type in portfolio-evidence.schema.ts supports evidence references, restrictions and approvals keyed by stable entry ID.

src/PortfolioPages.tsx shares category and search handling, conditional case sections and navigation. ProjectGallery handles creative and QA imagery plus the existing project screenshots. Native video uses local assets with controls, poster, description and optional captions. App.tsx gates synthetic fixtures and their media behind a dev-only lazy import plus ?preview=fixtures. Do not move the development fixture media into public/.

## Phase 5 architecture

Services uses typed records and stable service IDs in src/services.ts. Contact accepts only known service and enquiry type IDs from URL parameters. The form holds the draft in component memory and produces encoded draft links only for approved publicContact destinations. Enquiry content is never written to URL state, storage or an endpoint.

The HTML résumé reads the existing profile, timeline, education and projects and has a print-only style layer. The Vite résumé plugin emits only files in the ignored content/resume-files staging folder that match the approved filenames, expected signatures and approved SHA-256 values. The build exposes the available file sizes and types through its generated manifest. Private folders remain outside public/. See [asset setup](PHASE_6_ASSET_CHECKLIST.md).

## Phase 6 private asset boundary

The external asset intake staging root has seven intake folders and an empty, schema-validated private manifest. Owner originals and approval records stay outside Git and the Vite import graph. Public derivatives require recorded approval and verification. Individually approved CVs use the existing hash-bound publication gate after their contents and metadata are reviewed. The [readiness report](PHASE_6_PUBLICATION_READINESS.md) documents the approval and verification states.


## Phase 6B checkpoint

Approved direct contact links and draft URLs share src/contact.ts. The direct link component is reused on Contact, Résumé and the footer. Approved profile text is centralized in src/profile.ts. The private approval register remains outside Git and the application build.

## Final Phase 6B résumé publication

The production preflight accepts the two individually approved Reviewed files from the ignored résumé intake directory. It requires their exact SHA-256 values and emits only the stable PDF and DOCX destinations under documents/. The résumé offers PDF download, Word download, PDF viewing and the printable HTML. The original CVs remain private.

The owner verified the Word layout in Microsoft Word and confirmed two pages. This is owner-provided verification. Production browser checks verify download bytes, the PDF viewing endpoint and print controls. The production privacy audit checks for excluded originals, private paths and fixtures.

## Phase 6C local integration

The owner approved ten case studies or concepts, eight exact screenshot sources and two demonstration destinations. Five title-only projects retain artwork fallbacks. The gallery uses dimensioned, lazy-loaded WebP assets with keyboard enlargement. Public derivatives are pixel-identical to their approved sources. Original screenshots, conditional assets, candidate URLs and the approval register are private. The production audit checks the exact project media allowlist and hashes.

See [the Phase 6C publication matrix](PHASE_6C_PUBLICATION.md) for all statuses, published evidence and remaining approvals.
