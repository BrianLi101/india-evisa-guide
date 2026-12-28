# Continue work on [India e-Visa Guide](https://www.indiaevisaguide.com/)

Read `AGENTS.md`, the current-direction revision at the top of `SPEC.md`, `README.md` and `TODO.md` before editing.

The current product is a searchable field guide with optional local passport/photo tools. The worksheet is retired. Do not restore applicant answer entry or new draft creation. `/worksheet/` exists only for older field links and encrypted backup export/delete.

Verify labels, choices and restrictions directly on the official portal. Record the precise field, source, date and session context in `src/content/portalObservations.ts` and `reference/SOURCES.md`. Do not guess options or generalize a gate’s HTML limit to another field. Religion and later-page choices remain unverified until an authorized applicant session can be inspected; the user accepted this limitation.

Run build, typecheck, lint, unit and Playwright tests. Use synthetic data only. Do not transmit applicant answers or files, create government applications, solve CAPTCHA, or submit/pay for an application as part of verification.
