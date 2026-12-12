> Historical verification record. For this final ZIP, use [HANDOVER_TEST_REPORT.md](HANDOVER_TEST_REPORT.md); earlier visual results are not fresh handover checks.

> Superseded details: see [12 December 2026 realism release](REALISM_UPDATE.md) and [current acceptance checks](CURRENT_TEST_REPORT.md). Earlier entries below record the previous release.

# Requirements report acceptance

Report applied: 11 December 2026. PASS means observed in the stated verification layer. LIMIT means an environment or external setup step remains; it is not claimed as passed.

## Shopping flow

| Check | Result | Evidence / scope |
|---|---|---|
| Browse without login | PASS | Browser storefront and public catalog API |
| Search, suggestions, category/size/color/price filters and sorting | PASS | Shared search fields, live result cards/count; browser search and deterministic catalog checks |
| Product detail scroll story | PASS | Material/fit/care/journey chapters, sticky buy panel, observer reveals |
| Logged-out Add to Bag gate | PASS | Browser opened signup/login dialog |
| Signup/login and resume action | PASS | Fictional browser customer; bag changed to one item after signup |
| Coupon | PASS | WELCOME10 reduced $428 by $42.80; total $404.46 with demo tax |
| Checkout/demo order | PASS | Browser confirmation and server-stored order; no card fields |
| Customer invoice download | PASS | Actual downloaded one-page PDF opened with a PDF parser and rendered for layout inspection |
| Admin order and owner invoice | PASS | Owner saw the same order; downloaded owner PDF with same invoice number |
| Order status update | PASS | Browser changed Confirmed → Packed; owner invoice reflected Packed; API test reflected Delivered to customer |
| Stock reduction | PASS | Only selected variant reduced; idempotent retry and final-unit concurrent checkout tests |
| Admin new arrival upload | PASS | Browser selected two JPEGs, generated per-variant stock, previewed and published test design |
| Product appears across sections | PASS | Browser found upload in New Arrivals by tag; shared API returned collections/category/tags/featured/new flags to another client |
| Sale enable/disable and schedule | PASS | Shared price fields; deterministic active/future/expired/disabled tests; immutable prior invoice |

## Reviews and shared state

| Check | Result | Evidence / scope |
|---|---|---|
| Specific-product reviews after purchase | PASS | Server joins authenticated buyer to qualifying order lines |
| Fake verified review / nonbuyer rejected | PASS | API rejected forged client flag and unrelated customer |
| Avatar/name/stars/title/text/product/date/badge/helpful | PASS | Product and Reviews page templates |
| Rating summary and bars | PASS | Genuine qualifying reviews only; sample content excluded |
| Helpful count and moderation | PASS | Duplicate vote counted once; hidden review absent publicly |
| Products, sales, orders and stock sync | PASS | Shared API used by website and live-origin Android wrapper; independent client tests |
| Admin authorization | PASS | Anonymous/customer shared writes rejected; private owner secret only |
| Stale admin stock edit | PASS | Optimistic revision conflict rejected |
| Customer order privacy | PASS | Other customer cannot list buyer's order; owner can |
| Physical Android cross-device runtime | LIMIT | No Android device connected; APK signature/package verified, shared API architecture and independent sessions tested |

## Pages, visual design and support

| Check | Result | Evidence / scope |
|---|---|---|
| Home naming | PASS | Header/footer/route titles use Home |
| Contacts fields and success | PASS | Browser submitted name/email/phone/subject/message and received saved-to-inbox notice |
| Admin contact messages | PASS | Browser owner saw the submitted message; API status update test |
| Dummy contact/social details | PASS | Labeled placeholders; social controls open explanatory modal |
| FAQ | PASS | 13 categorized accordion entries; browser search and expanded invoice answer |
| FAQ/Contacts links | PASS | Browser support CTA navigated correctly after automatic-scroll fix |
| Collection containers | PASS | Image collage/name/description/count/season/View Collection; dynamic membership |
| Matching product images | PASS | 25 original garment-specific illustrations, explicitly labeled; actual merchandise photos remain an owner content task |
| Fabric background | PASS | Real sheen-lit deforming mesh; particle/hoop props removed; readable surfaces |
| Mobile layout | PASS | Phone-width layout inspected; no horizontal overflow; final header/form checks documented with browser QA |
| Reduced motion/fallback | PASS | Source checks for frozen motion and static fallback; no separate physical reduced-motion device test |

## Install, sound and technical checks

| Check | Result | Evidence / scope |
|---|---|---|
| Install App page | PASS | APK version/size/date, steps/security note and iOS/PWA instructions |
| APK download | PASS | Actual browser download; signed package verified with Android SDK tools |
| APK installation on phone | LIMIT | No connected physical Android device |
| PWA install guidance | PASS | Browser-specific instructions and prompt when supported; actual OS install requires user action |
| Sound interaction/mute | PASS | Browser entered with sound, header state toggled; original Web Audio engine has no startup autoplay |
| Actual speaker audibility | LIMIT | No speaker loopback listening test; do not infer audible output solely from UI state |
| Build/syntax checks | PASS | Static build and Worker build; JS syntax; 17 commerce checks; catalog/report checks; isolated shared-flow tests |
| Hosted catalog, signup and session | PASS | Deployed browser received the 25-product/75-sample catalog and resumed Add to Bag after server signup |
| Console errors | PASS | No application console errors during exercised browser flows |
| Dead links | PASS | Registered internal route destinations and interactive controls reviewed; deliberate social/contact placeholders are labeled, not real profiles |
| Secrets/personal data in release | PASS | Explicit release allowlist excludes private credentials, keys, local DB, test contacts/accounts and toolchains |
| GitHub repository push | LIMIT | Waiting for an accessible target repository; connected account listed none and connector cannot create one |
| Vercel live publication | LIMIT | Exact documented steps/config prepared; no Vercel deployment URL claimed until deployed and allowlisted |

## Reproduce

Run `npm test`, `node tests/shared-flow.mjs`, `npm run build`, and `npm run build:sites`. `shared-flow.mjs` defaults to isolated in-memory storage. See `.tmp/shared-flow-results.txt` for local run output (excluded from Git). The original audit and earlier test report describe historical versions and are not the acceptance record for this update.
