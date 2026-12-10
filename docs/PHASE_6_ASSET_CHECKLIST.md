# Phase 6 asset checklist

Use this register once Phase 6 is approved. Phase 5 leaves production data and deployment gated on owner approval.

| Area | Needed from the owner | Acceptance before publication |
| --- | --- | --- |
| Professional profile | Final biography and approach wording, portrait and right to use it. | Approve the final copy. Supply a clear alt description, a crop and an optimized image. |
| CV downloads | Original Adewale_Alonge_Sunday_CV.pdf and Adewale_Alonge_Sunday_CV.docx plus explicit approval for each reviewed file. | Verify names, type, size, content and personal-data permissions. Use the exact approved bytes and recheck both downloads in production preview. |
| Contact | Explicitly approved public email and/or WhatsApp number in international format, any additional approved social destination. | Verify ownership and correctness. Confirm that public exposure of the destination is intended. Check draft URLs with the approved values. |
| Project library | Approved screenshots and captions, confirmed descriptions, technologies, contributions, status and links for all identified projects where available. | Verify external destinations and public access, record evidence and rights, and keep confidential details and historical test counts out of current claims. |
| Creative portfolio | Approved originals or exports, client-name permission, exact contributions, captions, alt text and any AI disclosures. | Review image or video rights, credits, delivery status and accessible preview behaviour. Keep development fixtures excluded. |
| QA cases | Anonymized case descriptions and approved evidence with explicit authorization. | Confirm the actual observation, severity basis, role, recommendation and any claimed resolution or retest. Exclude employer-specific private material. |
| Release metadata | Confirmed production origin and approved social share artwork. | Verify page titles, canonical and social tags, sitemap and robots output when SEO work begins. |

## Supplying approved CV files

1. Attach the original PDF and DOCX to the portfolio chat or provide their exact paths. State which versions may be distributed publicly. Review phone, email, address, credentials, IDs, hidden comments, tracked changes and document metadata before granting approval. Send sanitized approved copies if any details must stay private.
2. After approval, inspect the exact files and put them in the git-ignored `content/resume-files/` staging directory. Use the exact original filenames above. Keep staged files out of `public/`.
3. On Windows, run `Get-FileHash -Algorithm SHA256 -LiteralPath <approved-file>`. Record each approved filename and hash in `content/resume-approvals.json` with `approved: true`. Bind the approval to the reviewed bytes. A changed file needs a new review, hash and approval.
4. Run `npm run build` and `npm run preview`. Verify both controls, actual byte counts and file types, and compare the downloaded hashes with the approved originals. The HTML résumé stays available when the manifest is empty or a file fails preflight.
5. For Contact, provide the exact public email or WhatsApp number and explicitly approve publishing it in the website code. Add confirmed values to `src/contact.ts` in `publicContact`. Use `+<country code><subscriber number>` for WhatsApp. Verify URL encoding, recipient and preview wording with test data. Keep private alternatives out of source and deployment settings.

The manifest and public contact configuration currently contain no approved download or direct-contact destinations. A hosted build will need an authorized way to provide approved files to the same staging directory before running the Vite build. Determine that delivery path when deployment is approved.

## Phase 6 private intake

Begin with the original CVs in 02-Resume of the external asset intake folder. Keep the independent PDF and Word approval records in 07-Publication-Approvals. Copy only the exact reviewed and approved bytes to the existing ignored build staging folder. The [publication readiness report](PHASE_6_PUBLICATION_READINESS.md) maps all content, approval and verification statuses to the new private staging structure.
