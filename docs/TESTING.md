> Historical verification record. For this final ZIP, use [HANDOVER_TEST_REPORT.md](HANDOVER_TEST_REPORT.md); earlier visual results are not fresh handover checks.

# Testing checklist

Run `node scripts/setup-local.mjs`, `npm test`, `node tests/shared-flow.mjs`, `npm run build` and `npm run build:sites` with Node 24+. The shared-flow suite uses isolated in-memory SQLite unless TEST_ORIGIN explicitly names a non-production server. Never use real personal or card details.

The completed pass/fail record is [REPORT_ACCEPTANCE.md](REPORT_ACCEPTANCE.md). It distinguishes local browser, isolated server, hosted API and physical-device scope.

- [x] Guest browsing, search suggestions, filters, sorting and correct routes.
- [x] Product scroll chapters, size/color stock, cart login gate and pending-action resume.
- [x] Signup/login, bag quantities, coupons and demo checkout totals.
- [x] Customer PDF and owner PDF download; matching serial and requested template.
- [x] Admin order view/status, atomic stock deduction, idempotent retries and cancellation restore.
- [x] Admin multiple-image upload, preview, publication, new arrivals and tag search.
- [x] Verified product reviews, nonbuyer rejection, sample labels, helpful deduplication and moderation.
- [x] Contacts submission/success and shared admin inbox/status.
- [x] 13 categorized FAQ accordions/search and support navigation.
- [x] Install instructions, actual signed APK download, PWA guidance and sound toggle.
- [x] Phone-width layout, no horizontal overflow, readable header and forms.
- [x] Static/Worker build, syntax checks, application console checks and release exclusion checks.
- [x] Hosted catalog API, hosted signup/session and resumed Add to Bag.
- [ ] Physical Android installation, PDF file picker, image chooser and speaker listening test.
- [ ] GitHub repository creation/push after repository access is available.
- [ ] Vercel deployment and final-origin allowlist on the existing API host.

The interface has a service worker. After a large update, an already-open older version may need one reload after its new cache activates. API requests are never cached. The local dev server must provide `/api/*`; a static-only server cannot verify auth or shared writes.
