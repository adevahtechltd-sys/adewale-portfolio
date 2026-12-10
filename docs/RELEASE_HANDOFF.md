# Portfolio release handoff

## Optional Creative and Software QA intake

Send one batch of whichever samples you want to add. Existing category pages and case study routes can launch with the current skills content.

| Section | Useful samples | Details to include |
| --- | --- | --- |
| Creative Portfolio | Logos and identity, corporate branding, flyers and promotional graphics, print and product mockups, social designs, digital content and animation, or website and app interfaces | Title, brief, your contribution, deliverables, any material AI assistance, and the exact files you authorize for public display. Include any client, artwork, music or stock-media permissions that apply. |
| Software QA Portfolio | Anonymized samples of functional, web, mobile, responsive or regression testing, UI/UX evaluations, or documented defects | Title, platform type, test scope, expected and actual behavior, impact, your contribution, and any verified retest or resolution. Approve the exact anonymized screenshots or excerpts. |
| Optional project images | The three replacement candidates and remaining conditional screenshots | One grouped decision covering exact candidate IDs and any outstanding imagery rights. |

Keep originals in the existing private intake folders. Use captions or a transcript for video where applicable. Remove private identifiers, credentials, customer data and internal URLs from QA examples.

## Before GitHub and Netlify

- Obtain explicit authorization for the target GitHub repository and Netlify site. Confirm the public domain and set `VITE_SITE_URL`.
- Use Node 24 and the lockfile. Stage both exact approved CVs in the build runner's ignored `content/resume-files` intake or publish the verified local `dist` artifact. Keep private originals out of the remote repository.
- Run final Phase 7 checks on the intended origin, including canonical URLs, sitemap and robots policy, social preview behavior, accessibility, mobile layout, security headers and build size.
- Once authorized, check the deployed HTTPS site for deep links, missing-page behavior, both CV downloads, contact actions and the six demo destinations. The checked-in non-forced SPA fallback preserves real assets; unknown paths render the missing-page view and may return HTTP 200.
