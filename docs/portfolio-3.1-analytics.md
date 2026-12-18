# Portfolio 3.1 — analytics setup

Google Analytics measurement ID: G-8KYX2CW379. No secrets are needed.

The Google tag is not requested without explicit, affirmative consent. Preferences are available across all seven original pages and the new privacy notice; the notice is untracked. Analytics only activates on the HTTPS production hostname, not localhost or Netlify draft domains. The visitor can decline and continue without any loss of functionality. Withdrawal disables measurement, clears accessible GA cookies and reloads the page if Google code had been loaded. Existing collected data is not deleted. The site stores consent locally for up to 180 days.

In Google Analytics, keep site search, video engagement and form interactions disabled; keep Google signals and advertising personalization disabled. Enable email and URL-query redaction in the web stream as appropriate; do not send names, email addresses, or contact form values to Analytics. Review actual enhanced measurement and data retention settings before use. The privacy notice is a starting point, not a legal compliance certification; the site owner must verify that it reflects actual processing, retention and applicable obligations.

Test locally: decline, navigate page-to-page, confirm choice persists, use preferences to allow and withdraw, check mobile and keyboard operation. Local and draft domains deliberately do not collect analytics. After deploying to the production hostname, verify before/after consent using the browser network inspector and GA Realtime. Check that only one GA tag loads, no analytics requests occur before consent, and withdrawal stops subsequent measurement. Use a private browsing session to test a fresh visitor. Ad blockers may prevent recording even with consent.

The original site pages and stylesheet are preserved except for added consent links, footer controls and the defer script. The original Search Console verification file is not included in this overlay and must remain in the existing repository.
