# Roadmap

| Phase | Work | Review gate |
| --- | --- | --- |
| 0 | Environment checks and planning | Nine docs and content gaps verified. |
| 1 | Stack, design system, shell, theme and navigation | Clean install/build, theme persistence, keyboard and viewport smoke checks. |
| 2 | Home and About | Accurate copy and working primary actions. |
| 3 | Catalogue and case studies | Search/filter and slug tests pass. Confirmed links appear conditionally. |
| 4 | Creative and QA | Accessible previews and approved anonymized evidence only. |
| 5 | Services, Résumé and Contact | Working service enquiries and real, conditional downloads. |
| 6 | Content integration | Verify rights, URLs, copy, asset sizes and alternatives. |
| 7 | SEO, accessibility and performance | Automated checks pass and audit results are recorded. |
| 8 | GitHub and Netlify | Reproducible build and, after approval, deployed-site smoke tests and rollback information. |

For every implementation phase, run relevant tests, lint, type checking and the production build. Review responsive behaviour, report changed files, results and issues, and commit locally where appropriate. Pause for approval after each phase.

Phase 1 established local tooling, the application shell and the development preview. Phase 2 covers the complete homepage and professional profile and requires explicit owner approval.

Phase 2 implemented Home and About. Phase 3 will build the searchable catalogue and reusable case study routes after explicit approval. Project screenshots, verified destinations and individual contributions remain content inputs.

Phase 3 implements the project catalogue, project links from Home, reusable case study routes and the screenshot gallery. Phase 4 covers Creative and QA portfolios and requires approval. Approved project screenshots, role details and verified public destinations remain outstanding.

Phase 4 implements Creative and QA overviews, independent catalogues, reusable detail routes, optional approved media and development fixtures. Phase 5 will implement Services, Résumé and Contact after explicit approval. Use the owner-supplied CV files and approved contact details when available. Approved Creative and QA evidence remains a Phase 6 integration input.

Phase 5 implemented Services, the printable HTML résumé and Contact. The two original CV files and approved direct contact destinations remain pending. Phase 6 starts after owner approval and uses the [consolidated asset checklist](PHASE_6_ASSET_CHECKLIST.md).

The Phase 6 intake checkpoint is verified. Continue with 6A once the portrait and About copy approval arrive, then 6B with individual CV and contact decisions. Stages 6C–6G remain open. See [publication readiness](PHASE_6_PUBLICATION_READINESS.md).


## Phase 6B checkpoint

Phase 6A biography and visual work is integrated. Phase 6B contact is integrated. PDF and Word review and final approval remain pending separately. Phase 6C requires explicit authorization.

## Final Phase 6B résumé publication

The production preflight accepts the two individually approved Reviewed files from the ignored résumé intake directory. It requires their exact SHA-256 values and emits only the stable PDF and DOCX destinations under documents/. The résumé offers PDF download, Word download, PDF viewing and the printable HTML. The original CVs remain private.

The owner verified the Word layout in Microsoft Word and confirmed two pages. This is owner-provided verification. Production browser checks verify download bytes, the PDF viewing endpoint and print controls. The production privacy audit checks for excluded originals, private paths and fixtures.

## Phase 6C evidence checkpoint

The evidence inventory tracks all 15 projects and separates tracked source review from observed public demo interfaces. Candidate screenshots and individual approvals are kept in private staging. Existing case studies and project actions are unchanged pending those decisions. See [the Phase 6C evidence matrix](PROJECT_EVIDENCE.md#phase-6c-project-evidence-readiness).

## Phase 6C local integration

The owner approved ten case studies or concepts, eight exact screenshot sources and two demonstration destinations. Five title-only projects retain artwork fallbacks. The gallery uses dimensioned, lazy-loaded WebP assets with keyboard enlargement. Public derivatives are pixel-identical to their approved sources. Original screenshots, conditional assets, candidate URLs and the approval register are private. The production audit checks the exact project media allowlist and hashes.

See [the Phase 6C publication matrix](PHASE_6C_PUBLICATION.md) for all statuses, published evidence and remaining approvals.

## Accelerated local release preparation

Phase 6C is closed with six individually approved demonstration links verified in Chromium. The eight approved workflow images and all 15 project records remain available. Additional imagery is optional. Phase 6D supports the approved Creative and QA categories through the existing publication gates, gallery and case study routes. The three intake folders contained no assets. Netlify SPA fallback is included locally. Confirm the final public origin and perform hosted verification after deployment authorization.
