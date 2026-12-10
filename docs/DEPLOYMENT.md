# Deployment

Use a standalone GitHub repository named `adewale-portfolio` and a separate Netlify site. Align Node versions and use the checked-in lockfile for clean installs. Confirm the free hosting allowance and canonical origin before release.

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "24"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Use the non-forced fallback so static assets and prerendered routes can be served directly. The SPA fallback can return 200 for unknown routes. Verify the custom missing-page view and evaluate a true HTTP 404 when prerendered routes are available. Generate sitemap and robots output for the production origin. Set and verify a preview-specific noindex header. Keep credentials out of client files and Vite environment variables.

After release checks pass, obtain approval before pushing or publishing. Smoke-test the independent site over HTTPS including deep links, error routes, metadata, downloads and contact actions. Record the successful deploy and commit for rollback. [Netlify Vite guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/)

Phase 1 uses local Git only. Keep both repository creation on GitHub and Netlify deployment behind explicit approval. Retry all supplied project URLs before deployment and only publish working, approved destinations.

## Phase 5 privacy checks before deployment

Keep unapproved documents and contact details out of public assets and build-time client settings. Approved CV files must be staged in content/resume-files and matched to the allowlist and SHA-256 manifest before the build. The staging path is ignored by Git and denied in Vite development serving. Production receives only emitted approved documents. Provide approved staged files to the build runner only after authorization. Keep source maps out of the public build and inspect the artifact for unexpected documents and private contact details. See [the exact review and staging procedure](PHASE_6_ASSET_CHECKLIST.md).

## Phase 6 intake and publication gate

The private intake manifest and approval records are outside the repository and build. Intake does not grant permission to publish. Review and approve each asset individually before adding a web derivative or the exact approved CV bytes to a publication path. The [publication readiness report](PHASE_6_PUBLICATION_READINESS.md) tracks missing inputs and blocked real-asset checks. Deployment still requires explicit approval.


## Phase 6B checkpoint

The production build may include the two explicitly approved contact destinations. The private manifest and unapproved files remain excluded. Keep the CV allowlist empty until the exact reviewed bytes for each format receive final approval.

## Final Phase 6B résumé publication

The production preflight accepts the two individually approved Reviewed files from the ignored résumé intake directory. It requires their exact SHA-256 values and emits only the stable PDF and DOCX destinations under documents/. The résumé offers PDF download, Word download, PDF viewing and the printable HTML. The original CVs remain private.

The owner verified the Word layout in Microsoft Word and confirmed two pages. This is owner-provided verification. Production browser checks verify download bytes, the PDF viewing endpoint and print controls. The production privacy audit checks for excluded originals, private paths and fixtures.

The checked-in public/_redirects file provides the non-forced SPA fallback. See [the release handoff](RELEASE_HANDOFF.md) for the consolidated intake and remaining launch checks.
