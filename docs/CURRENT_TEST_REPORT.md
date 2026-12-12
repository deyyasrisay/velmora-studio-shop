> Historical verification record. For this final ZIP, use [HANDOVER_TEST_REPORT.md](HANDOVER_TEST_REPORT.md); earlier visual results are not fresh handover checks.

# VELMORA acceptance record — 12 December 2026

PASS applies to the stated environment. Physical Android installation, OS-level PWA installation and other browser engines remain pending. Publication is verified separately from local acceptance.

| Acceptance item | Result | Evidence / scope |
|---|---|---|
| Original orbit hero | PASS | Desktop curved Three.js/WebGL photo cards, eight collection links, pause/resume, six-look lookbook; mobile swipe fallback. No reference assets copied. |
| Header preservation | PASS | Locked markup/styles/audio hashes unchanged. Only approved 2.5px action-gap override at narrow header content widths. Menu clicked successfully at 360px. |
| Hero/header clearance | PASS | 13 viewport profiles from 360×800 to 3840×2160; no clipped header controls, at least 24px clearance. |
| Silk background | PASS | Real Three.js deforming cloth, lighting, parallax; mobile FPS/resolution caps, 2.4M pixel limit, hidden-tab pause, reduced-motion/poster paths. |
| Catalog / collection links | PASS | 145 unique products; all 12 filtered collection pages matched their counts. |
| Photography / rich data | PASS | 800 distinct frames; all 3,200 responsive WebP/AVIF paths present. SKU, variants, fabric/GSM, fit, care, origin and measurements checked. Children age/height sizing; underwear flat-lay. |
| Ratings / reviews | PASS | Shared rating calculation, 651 fictional seed reviews; verified badges require server-validated qualifying orders. Helpful deduplication and moderation tested. |
| Search / filters / sorting | PASS | Live suggestions, collection/category/size/color/sale filters, result counts and sort paths; ampersand collection names decode correctly. |
| Product gallery / scroll story | PASS | Color-specific views, enlargement and scroll chapters. Fixed narrow-screen story-photo overflow and wrapped title click-target gap. |
| Logged-out gate / signup / login | PASS | Browser guest add → signup → resumed bag action; server rejects anonymous checkout/admin. Browse remains public. |
| Cart / coupon / totals | PASS | Size/color/quantity, sale and coupon calculations, delivery, rounded demo tax, stock revalidation and idempotency. |
| Eight payment panels | PASS | All eight selected in browser, including at 360px; fixed masked fields. Eight API orders checked for method/status and credential discard. |
| Demo order / stock | PASS | Browser credit-card simulation → VM-2026-000002; server concurrency/oversell, exactly-once stock reduction and cancellation restoration checks. |
| Customer invoice | PASS | Actual PDF download; visually checked requested bold invoice/two-address/gray-table/wave template, totals and payment method/status. Raster PDF text is not searchable. |
| Owner order / invoice / status | PASS | Isolated owner UI: VM-2026-000001, Bank Transfer, Packed status saved; actual owner PDF download. API privacy and shared status refresh passed. |
| Admin new-arrival upload | PASS | UI uploaded four WebP photos, unique SKU, measurements, stock, published status and sale price. Appeared in New Arrivals, Shop search and collection; four-image gallery and discounted price checked. Test product remains in isolated local DB. |
| Contacts / social | PASS | Form success, shared owner inbox/status, WhatsApp/email prefill and local social profile previews/posts/follow. Profiles are fictional, not connected external accounts. |
| FAQ | PASS | 13 categorized accordion answers, filtering and navigation links. |
| Install App | PARTIAL | Signed APK and browser download; PWA fallback guidance works. Physical APK install and actual OS PWA prompt pending device checks. |
| Sound | PASS | Interaction-only procedural sound, mute/unmute and remembered preference. No copied audio. |
| Responsive commerce | PASS | 50 page/profile checks across Shop, product, Contacts, Reviews and Install; no page overflow after fix. Populated checkout checked at 360/390/430/768/844/1366/1920/3840 widths. Eight panels fit at 360. |
| Newsletter / wishlist / tracking | PASS | Shared newsletter duplicate prevention, per-user device-local wishlist persistence, private order/invoice lookup. No email delivery. |
| Console / links | PASS | Fresh QA tabs had no console errors. All 21 static destinations and referenced local downloads/modules/styles checked. |
| Production builds | PASS | Static and Worker builds succeeded; Worker about 6.82MB raw / 4.53MB gzip. Final packaging/publication verified separately. |
| Android compatibility | PARTIAL | APK 1.1.0: official SDK v2/v3 signature and alignment PASS, API26 minimum/API35 target, universal DEX, no native ABI libraries, all screen buckets/densities. Physical device test pending. |
| Safari / Firefox / iOS | NOT VERIFIED | No real engines/devices available. Website/PWA intended for modern browsers; APK is Android-only. |

## Seed collection counts

| Collection | Products |
|---|---:|
| Formal Dress — Men | 10 |
| Formal Dress — Women | 14 |
| Old Money Style — Men | 12 |
| Old Money Style — Women | 15 |
| Children Suits & Dresses | 10 |
| Three-Piece Suits | 10 |
| T-Shirts | 11 |
| Trousers | 12 |
| Pants / Chinos / Jeans | 12 |
| Underwear & Essentials | 10 |
| Shirts & Polos | 12 |
| Coats, Jackets & Knitwear | 17 |
| **Total** | **145** |

Owner-created/edited products are preserved, so a database may contain extra products.

## Display profiles observed

Hero/header: 360×800, 390×844, 430×932, 600×900, 768×1024, 820×1180, 1024×768, 1280×720, 1366×768, 1440×900, 1920×1080, 2560×1440, 3840×2160. Other commerce tests included landscape 844×390. These are CSS browser viewports, not physical device lab tests. Widths below 360px are not certified under the preserved-header constraint.

## Remaining limits

Generated frames are small: responsive filenames denote tiers, not invented source resolution. New products have four primary-color views and one secondary-color view. No real payments, email delivery, shipments, external social accounts or payment credentials. Cart/wishlist/preferences are device-local; products, sales, stock, orders and invoices share the API. See [compatibility](COMPATIBILITY.md), [deployment](DEPLOYMENT.md) and [limitations](LIMITATIONS.md).

## Follow-up UI changes

Published 12 December: removed the legacy 300px main-image cap and fixed aspect container to prevent empty photo frames; dark split signup with animated original fashion frames, pause control and reduced motion; compact bottom-right Install App shortcut; responsive footer icon/name buttons. Header lock, JavaScript syntax checks and production builds passed. The automated browser connection failed during these follow-up changes, so fresh visual regression checks are pending; earlier viewport results above apply to their recorded version. The owner accepted the signup/photo presentation in chat.

The current Sites release is version 10. GitHub writes still return integration permission error 403. Vercel publication and access settings have a separate delivery status; do not infer completion from a configured project name.
