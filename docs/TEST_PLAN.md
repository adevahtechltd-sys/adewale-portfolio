# Test plan

| Check | Coverage |
| --- | --- |
| Lint, type checks, build | ESLint, Prettier check, TypeScript no-emit and Vite production build. |
| Vitest | Filter composition, duplicate slug rejection, optional media and links, publication rules and metadata. |
| Playwright | Production preview in Chromium, Firefox and WebKit. Direct routes, 404, theme, filters, dialogs, actual actions and console errors. |
| Responsive | Check 320, 390, 768, 1024 and 1440 px, landscape, zoom and overflow. |
| Accessibility | Keyboard and screen-reader smoke tests, focus, landmarks, contrast, reduced motion and captions. |
| SEO | Initial HTML tags, canonical URLs, robots, sitemap and deployed status codes. |
| Lighthouse | Run against built Home, Projects and a media route. Target 90+ performance and 95+ accessibility. Record actual scores, audit environment and issues. |

## Phase 0 results

On 9 December 2026, PowerShell reported Git 2.54.0.windows.1, Node v24.13.1 and npm 11.8.0. GitHub CLI was absent from PATH. The proposed folder was absent and the active workspace is outside a Git repository. Eight reference checks returned no verified destination. No application exists to build, lint, type-check or benchmark in this phase.

## Phase 1 results, 9 December 2026

- Clean npm ci succeeded with Node v24.13.1 and npm 11.8.0. npm reported zero vulnerabilities.
- Type checking, ESLint and the configured Prettier check passed. Vitest passed 2 tests.
- The Vite 8.4.2 production build completed. The main JS chunk was 361.86 kB, 120.29 kB gzip. The main CSS was 13.59 kB, 3.93 kB gzip.
- Chromium passed 10 functional tests across 320, 375, 390, 768, 1024, 1440 and 1920 px. Checks covered both themes, overflow, assets and console errors on the shell and showcase, desktop routing, mobile keyboard and focus behaviour, theme persistence, reduced motion and production exclusion of the showcase.
- The first browser run found 320 px overflow. The narrow layout was corrected and rechecked. The initial evidence run could not write directly to the chat outputs. The separate evidence run passed and generated six screenshots in local test artifacts for copy into the chat outputs.
- This round covered Chromium and the Phase 1 shell. Firefox, WebKit, screen-reader smoke testing and Lighthouse remain for later verification.

## Phase 2 results, 9 December 2026

- TypeScript, ESLint and Prettier passed. Vitest passed five tests.
- Chromium passed 19 functional tests and the screenshot capture test. All 10 Phase 1 functional checks passed again. Home and About passed at 320, 375, 390, 768, 1024, 1440 and 1920 px in both themes.
- Checks cover horizontal overflow, missing assets, console errors, keyboard focus, reduced motion, theme persistence, navigation, working CTA destinations, portrait and project artwork fallbacks, optional links, and confirmed career and education.
- Production screenshot review found a stylesheet cascade issue affecting headings and section spacing. The CSS import order was corrected and an automated hero typography check was added. The complete suite was rerun and eight production screenshots were regenerated and checked.
- The Vite production build completed. Main JavaScript was 124.57 kB gzip and main CSS was 5.19 kB gzip. The legal name is absent from the public JS bundles. The dependency lockfile is unchanged.
- Firefox, WebKit, manual screen-reader checks and Lighthouse remain for later verification.

## Phase 2 professional content follow-up

The profile now distinguishes the 2019 career start and approximately seven years of multidisciplinary work from documented freelance web development and digital design experience. TypeScript, ESLint, Prettier, five Vitest tests, the production build and 19 Chromium checks passed. The new assertions cover the two experience figures, known earlier-role timing, printing equipment and current degree programme. The legal name is absent from the production JavaScript.

## Phase 3 results, 9 December 2026

- TypeScript, ESLint and Prettier passed. Vitest passed eight tests.
- Chromium passed 29 functional checks and the separate browser screenshot capture check in one run. This includes all 19 prior functional checks, both themes at 320, 375, 390, 768, 1024, 1440 and 1920 px, direct detail-route refresh, invalid slugs, omission of absent sections, homepage links and gallery keyboard interaction with a development fixture.
- The first run found that changing filters in quick succession could omit a parameter. Filter updates now merge from the current URL and the full rerun passed.
- The Vite production build completed. Main JavaScript was 129.24 kB gzip and main CSS was 6.01 kB gzip. The dependency lockfile is unchanged. The production JavaScript contains no legal-name, test gallery or private evidence markers.
- Ten actual production screenshots were captured. Approved project images were unavailable. The gallery used a development fixture for keyboard verification. Firefox, WebKit, manual screen-reader testing and Lighthouse remain for later phases.

## Phase 4 results, 9 December 2026

- TypeScript, ESLint and Prettier passed. Vitest passed 12 tests.
- Chromium passed 42 checks including 29 Phase 1–3 regressions, 11 Phase 4 functional checks, one production artifact audit and one screenshot capture. Creative and QA overviews and fixture details were checked at 320, 375, 390, 768, 1024, 1440 and 1920 px in both themes.
- The first browser run found an ambiguous QA test selector matching several illustrative labels. The selector was scoped to the case header and the full rerun passed.
- Verified filtering, URL state, missing media and unavailable cases, permission gates, expected/actual comparison, native video playback without autoplay, keyboard gallery controls and focus restoration. The production artifact audit confirmed exclusion of fixture media, private evidence markers and the résumé-only legal name.
- Vite production build passed. Main JavaScript was 132.54 kB gzip and main CSS was 6.49 kB gzip. Dependencies and the lockfile are unchanged.
- Thirteen verified browser captures cover public light/dark layouts, mobile views and both empty states, with labeled development previews kept separate. Firefox, WebKit, manual screen-reader checks and Lighthouse remain for later verification.

## Phase 5 results, 9 December 2026

- TypeScript, ESLint and Prettier passed. Vitest passed 16 tests, including service IDs, draft formatting, email and WhatsApp encoding, and the CV approval preflight with in-memory format fixtures.
- Chromium confirmed 51 functional checks, two production audits and one screenshot capture. The full final application run passed 53 of 54 checks. The last assertion compared Windows native clipboard CRLF to the page's LF text. Its corrected targeted rerun passed, with no product changes between runs. Both manual copy fallback and native copying were verified.
- Checked Services, Résumé and Contact at 320, 375, 390, 768, 1024, 1440 and 1920 px in both themes. Verified navigation to all eight primary sections, print CSS, service queries, form validation and privacy exclusions.
- Vite production build passed. Main JavaScript was 137.20 kB gzip and main CSS was 7.51 kB gzip. No private staging path, test contact destinations, unapproved CVs or source map files shipped. No actual CV download or live email/WhatsApp delivery was tested because the owner-approved assets and destinations are missing.
- Twelve final production screenshots cover both themes, mobile layouts, the proposed workflow, résumé print styling, service preselection and form validation.

## Phase 6 baseline verification, 9 December 2026

On clean Phase 5 commit d0563c30136a14d20d814159ff373c954165eff4, a single Chromium run passed 54 checks without retries, including the corrected Windows clipboard assertion, 51 functional checks, two artifact audits and the Phase 5 screenshot capture. TypeScript, ESLint, Prettier, 16 Vitest tests and Vite production build also passed. Build artifacts remained free of unapproved CV and contact data. Real-image, real-video and approved-download checks require owner material, and no such assets were integrated at this checkpoint.

## Phase 6A visual refinement, 10 December 2026

The refined Home and About views passed the complete 55-check Chromium run, including light and dark layouts at the seven established widths and eight production captures. TypeScript, ESLint, Prettier, 16 Vitest tests and the production build passed. Screenshot review caught an earlier portrait width cap; the final run verifies the intended 400 px Home and 256 px About portrait widths on desktop. The approved image files and existing biography and approach are unchanged.

## Phase 6B checkpoint
TypeScript, ESLint, Prettier, 16 Vitest tests, the production build and one uninterrupted run of 56 Chromium checks passed. Production audits confirmed approved contacts and no private evidence, fixture data or unapproved CVs. Draft URLs and clipboard behaviour were verified locally without external message delivery. Fifteen production screenshot captures passed. CV file checks remain blocked by missing originals.

## Final Phase 6B résumé publication

The production preflight accepts the two individually approved Reviewed files from the ignored résumé intake directory. It requires their exact SHA-256 values and emits only the stable PDF and DOCX destinations under documents/. The résumé offers PDF download, Word download, PDF viewing and the printable HTML. The original CVs remain private.

The owner verified the Word layout in Microsoft Word and confirmed two pages. This is owner-provided verification. Production browser checks verify download bytes, the PDF viewing endpoint and print controls. The production privacy audit checks for excluded originals, private paths and fixtures.

## Phase 6C evidence checkpoint

The evidence inventory tracks all 15 projects and separates tracked source review from observed public demo interfaces. Candidate screenshots and individual approvals are kept in private staging. Existing case studies and project actions are unchanged pending those decisions. See [the Phase 6C evidence matrix](PROJECT_EVIDENCE.md#phase-6c-project-evidence-readiness).

## Phase 6C local integration

The owner approved ten case studies or concepts, eight exact screenshot sources and two demonstration destinations. Five title-only projects retain artwork fallbacks. The gallery uses dimensioned, lazy-loaded WebP assets with keyboard enlargement. Public derivatives are pixel-identical to their approved sources. Original screenshots, conditional assets, candidate URLs and the approval register are private. The production audit checks the exact project media allowlist and hashes.

See [the Phase 6C publication matrix](PHASE_6C_PUBLICATION.md) for all statuses, published evidence and remaining approvals.
