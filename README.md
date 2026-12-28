# India e-Visa Guide

[India e-Visa Guide](https://www.indiaevisaguide.com/) is an independent static field guide for India’s official e-Visa form. Search a confusing field or follow the continuous walkthrough beside the official form. Look up airport names and prepare a passport PDF/photo locally. Old guide links still open the matching field on home. Complete the application and make payments only on the government portal.

The build uses `https://www.indiaevisaguide.com` for canonical links, the sitemap and robots.txt. Set `SITE_URL` only to override that origin. The bare domain is normalized to `www` to match the production redirect.

## Run locally

Use Node.js 22.13+ (Node 24 recommended) and npm.

```sh
npm ci
npm run build
npm run start
```

Open <http://127.0.0.1:4173/>. The preview binds only to loopback. `npm run dev` serves a development build on port 3000; use the production preview to test the actual privacy policy. The development server has its own hot-reload connections.

```sh
npm run build
npm run typecheck
npm run lint
npm test
npx playwright install chromium
npm run test:e2e
```

Run build before typecheck/e2e; do not run build and standalone typecheck concurrently because Next regenerates `.next/types`. Playwright starts the static preview automatically if port 4173 is free. All checked-in fixtures and automated-test answers are synthetic. Tests do not visit or submit anything to the government portal.

## Current experience

- **Walkthrough:** choose “Walk through the form” on home or open `/walkthrough/`. The page starts with that title, a short description explaining field guidance, and a prominent “Open official form” button below. One continuous page has eight sections for registration, personal/passport details, addresses/family, visa/references, background questions, photograph, passport upload and payment. A sticky step bar jumps to any section and follows your position as you scroll. Narrow windows show compact numbered steps with the current section name.
- Straightforward fields (including email, repeated email and birthplace) appear as plain labels in form order. Expandable help is reserved for useful choice lists, formatting guidance and common issues; those rows start closed. No answers are needed to use the guide. All existing fields and conditional labels remain available, including carried-over prompts. The official verification screen is omitted; reviewing application details is left to the applicant. There are no pagination, Save draft or Continue controls.
- Expanded walkthrough help and search use the same `FieldReference` content and canonical field records: identical controls, hints, explanations, sources and dates. Only the surrounding heading/accordion differs. All fields remain searchable, including the plain walkthrough rows. Religion’s OTHERS explanation appears inline in both views; it has no duplicate walkthrough input.
- Optional text and selections survive collapsing/reopening and section jumps in memory, and clear on reload/leaving. Large blue and green callouts lead the photograph and passport upload sections, with prominent buttons opening the local file tools separately. Public links such as `/walkthrough/#page-applicant` jump to a section; `/walkthrough/#religionOther` opens Religion and reveals its explanation field. Browser history works, with only public identifiers in URLs and no persistence or transmission.
- Live capture: a user-authorized synthetic U.S. ordinary-passport, 30-day tourist session on 18 October 2026 covered registration through initial photograph upload. The guide follows its field order and conditional sections. Document upload and payment remain sample-based. Full metadata—including fields without expanded help—is exported to `/reference/portal-capture.json`; ordered guide entries are at `/reference/walkthrough.json`.

- Home starts with prominent “Walk through the form” and “Go to official portal” buttons above a full-width search aligned with the preparation cards. The buttons sit side by side on larger screens and stack on mobile. The unnumbered cards are Checklist, Common questions (linking to the FAQs), Walk through the form, Prepare passport PDF, Prepare photo and After you’re approved. Field guides retain stable links, multiword search, aliases and expandable results. Search runs entirely in memory; no query goes into URLs or storage.
- Exact observed choice lists for nationality (179 entries, including the portal’s literal TEST entry), passport type (5) and arrival port (86). These are interface observations, not eligibility lists.
- Live metadata separates visible required markers, HTML `required`, HTML character limits and tested validation results. Passport Place of Issue is 20 characters; employer phone exists and was accepted blank. Mobile was required on the tested route despite the page’s “One Contact No is Mandatory” help.
- Exact Gender, Religion, education, marital status, nationality acquisition, occupation and previous-visa choices are now live observations. Historical reported transcriptions remain in the research record. The country catalog contains 263 later-page choices; registration has a separate nationality list. District capture preserves 821 initial entries and the DELHI-specific filtered list without pretending every state uses all entries.
- Each field has a compact “Verified At” footer using its recorded observation or source-review date. Short explanations cover useful distinctions such as city/airport aliases, conditional fields and employer punctuation. Source links stay in the disclosure; raw research caveats are not rendered as field help.
- Compact field previews show one-line hints; source notes stay under Details & source. All available lists share the Port of Arrival style: a searchable input, inset chevron, rounded menu and consistent option highlighting. This includes nationality, passport type, religion, education, marital status and nationality acquisition in both search and walkthrough, with exact labels and keyboard selection preserved. Religion → OTHERS reveals an editable “If Others, Please specify” field with an NA-if-applicable hint. Sample state stays in memory, survives toggling in the current page, and clears on reload/navigation. Text fields accept optional input and display concise local feedback. No saved worksheet or submission flow. `/worksheet/` preserves old field destinations and offers explicit encrypted backup export/delete for older saved drafts. It does not unlock, import, edit or create drafts, and never deletes existing data automatically. Keep the original passphrase with a backup.
- **Common Problems:** 12 concise FAQs with a Verified date below each answer, including fields that may be cleared after Save and Exit on the official application. The airport-name FAQ includes five bullet examples pairing alternate names and airport codes with exact portal listings; other answers remain one sentence. Questions open inline, and existing individual URLs show the same content. Local search finds questions, answers and bullet examples; research commentary, evidence badges and source filters are omitted from the UI. Source metadata remains in the content records, and dates reflect the recorded checks rather than the copy-edit date.
- Optional preparation checklist, after-approval guidance, and airport aliases.
- Local passport PDF/photo JPEG conversion, crop/rotate/tone controls, HEIC software decoding, real downloads and explicit file-size/unsupported-format errors. Existing compliant single-page PDFs are downloaded unchanged.

## Privacy and implementation

Next.js App Router, React, strict TypeScript and static export. The local preview serves GET/HEAD files only. There are no application APIs, server actions, remote fonts, accounts or submission/payment flows.

Queries and selected files stay in volatile browser memory. Optional file tools never upload documents. HEIC may download bundled same-origin decoder code; after relevant static assets load, processing works with networking blocked. No service worker means fresh-page offline navigation is not supported.

Production CSP uses hashed scripts, `connect-src 'none'` when analytics is disabled (or `'self'` for the same-origin Vercel endpoint when enabled), `form-action 'none'`, and `worker-src blob:` for the bundled decoder. Hosting request logs may contain ordinary network metadata. Downloaded files are managed by the user; local processing cannot protect against a compromised device or extension.

Legacy drafts use PBKDF2-SHA-256 (600,000 iterations) and AES-256-GCM. The existing crypto/schema code and unit tests remain for backup compatibility; no new drafts can be created in the UI. Export preserves ciphertext exactly. Deletion checks the previous nonce to avoid deleting a draft changed by another tab.

## Sources and validation

Build generates static public JSON references. `portalObservations` contains directly observed control facts, with per-field date, source and context. Older internal field seeds contain sample/provisional metadata and must not be treated as a complete live form schema. The UI and public JSON distinguish observed lists from separately sourced reported lists; legacy preparation options/validation rules are excluded. The National ID example reads “U.S. applicant without a national ID? Enter NA.” The official sample supports NA when not applicable; the U.S. scenario is a reported walkthrough example, not a blanket exemption.

Run the commands above for build, typecheck, lint, unit tests and Chromium end-to-end tests. `TESTING.md` records the current verification pass and historical checks; `TODO.md` lists coverage limits. A synthetic government draft was created during the explicitly authorized manual research session. The user separately approved the CAPTCHA and background declaration. Research stopped at PhotoUpload: no file was uploaded, no final application was submitted and no payment was made. The guide itself contains no government automation.

Text fields accept optional in-memory input with character counts, known limits, email/date checks and employer punctuation feedback. Formatting suggestions are explicit and undoable; unknown portal restrictions are not treated as validation rules. Switching fields clears the input.

Every text field supports Copy. If a formatting preview is available, Format & copy applies it after a successful clipboard write; Copy original preserves the literal text. Undo restores the field, not the clipboard. Company cleanup removes punctuation/symbols, expands & to AND and tidies spaces; it preserves letters/numbers and never truncates to an unverified length.

Port of Arrival has an inline searchable dropdown: alternate airport names and IATA codes resolve to the exact observed portal label. Distinct ports remain separate (including the two Goa airports and Goa seaport). A selected label can be copied without leaving the home field view. Home search indexes the same mapped names and codes.

Dropdowns show known alternate names in parentheses in both menu options and the selected value, including airport names/codes and Religion’s OTHERS aliases. A wrapping hint keeps the full alias list readable on narrow screens. These are display labels only: Copy portal name still copies the exact official airport label, and conditional fields still use the original option value. Choices without aliases keep their original labels.

Field UI shows character counts and established limits only; verification-status labels are omitted. Unset restrictions remain unset in the data, and source provenance stays under Details & source. Airport results only include records with observed portal entries.

Field footers distinguish directly observed portal fields (Verified At) from sourced or user-confirmed guidance (Reviewed). Previous e-Visa hints explain the ETA number and New Delhi issuance location. City/region/reference-address hints explain alternate place names such as Gurgaon/Gurugram; home search indexes these explanations. Remaining research gaps are tracked in TODO.md.

Religion uses a searchable dropdown with keyboard navigation. Agnostic, atheist, non-religious and not religious all match the single OTHERS option and reveal its explanation field when selected. The original 11 portal labels are preserved; aliases do not create additional options or fill an answer automatically.

## Search indexing

The site owner reports that Google Search Console shows the following 17 pages as indexed by Google. Submission of the same pages to Bing Webmaster Tools is planned. All 17 appear in the [production sitemap](https://www.indiaevisaguide.com/sitemap.xml).

### Guides and tools

- [Form walkthrough](https://www.indiaevisaguide.com/walkthrough/)
- [Passport PDF tool](https://www.indiaevisaguide.com/tools/passport-pdf/)
- [Photo JPEG tool](https://www.indiaevisaguide.com/tools/photo-jpeg/)
- [Common problems](https://www.indiaevisaguide.com/problems/)
- [Preparation checklist](https://www.indiaevisaguide.com/before-you-start/)
- [Airport finder](https://www.indiaevisaguide.com/reference/airports/)
- [After approval](https://www.indiaevisaguide.com/after-approval/)

### Individual questions

- [Reference in India](https://www.indiaevisaguide.com/problems/reference-in-india/)
- [National ID number](https://www.indiaevisaguide.com/problems/national-id/)
- [Document requirements](https://www.indiaevisaguide.com/problems/document-requirements/)
- [Pending payments](https://www.indiaevisaguide.com/problems/payment-pending/)
- [Retrying a payment](https://www.indiaevisaguide.com/problems/payment-retry/)
- [Airport names](https://www.indiaevisaguide.com/problems/airport-names/)
- [Previous visa place of issue](https://www.indiaevisaguide.com/problems/visa-place-of-issue/)
- [ETA or application ID](https://www.indiaevisaguide.com/problems/eta-or-application-id/)
- [Previous visa validity](https://www.indiaevisaguide.com/problems/previous-visa-validity/)
- [Phone number format](https://www.indiaevisaguide.com/problems/phone-format/)

## Visitor counts on Vercel

Enable **Web Analytics** in the Vercel project dashboard, then deploy. Production Vercel builds enable the component automatically (`VERCEL_ENV=production`); local and preview builds disable it. Set `NEXT_PUBLIC_VISITOR_ANALYTICS=false` to disable it, or `true` to test an enabled build. These are build-time settings. No API key is needed.

We use `@vercel/analytics/react` with fixed `route` and `path` values of `/`. The Next.js adapter automatically records routes, which is outside the requested visitor-count scope. A `beforeSend` filter accepts only page views and replaces their URL with the origin root; it discards paths, queries, fragments and extra event properties. Client-side navigation and form interactions do not trigger new events. No custom events, identity calls or analytics cookies are enabled. Vercel still derives standard browser/device, country and referrer metadata; this service is not strictly a count-only datastore.

Analytics-enabled builds allow same-origin runtime connections in CSP for `/_vercel/insights/view`; external connections remain blocked. This relaxes the former blanket network block, but no applicant data is wired to analytics. Files and answers remain local. Non-Vercel static hosts do not supply the analytics endpoint; leave analytics disabled there. The local static preview does not emulate Vercel ingestion. Verify live visitor counts in the dashboard after deployment; automated tests use a stub and do not send telemetry.
