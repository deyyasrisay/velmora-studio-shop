> Historical verification record. For this final ZIP, use [HANDOVER_TEST_REPORT.md](HANDOVER_TEST_REPORT.md); earlier visual results are not fresh handover checks.

# VELMORA realism update — 12 December 2026

The final command authorizes GitHub publication after checks. This release updates the existing storefront and Android wrapper; publication is verified separately. See [current acceptance record](CURRENT_TEST_REPORT.md).

## Catalog

145 unique products: 120 new designs plus the original 25 retained with realistic galleries and richer data. Every product has two color swatches, SKU, description, composition, GSM, origin, fit, lining, care, measurements and per-variant stock. The 12 curated collections form a complete partition of the seed catalog:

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

Owner-added products and custom collections are preserved and may increase live counts. Children use age/body-height sizes, modest product-only photography and no child models. Essentials use tasteful flat lays without people. Collection cards show a matching cover, story, season and live count.

## Images and performance

Built-in image generation created original studio photo sheets. With explicit owner approval, Pillow split and compressed them without recoloring. There are 800 distinct gallery frames, each encoded as 240/480 filename variants in WebP and AVIF: 3,200 catalog files, approximately 31.36 MB in total. Three editorial WebP files bring the uploaded set to 3,203 files / 31.94 MB. Assets load lazily with responsive picture sources; the full catalog is not downloaded on entry. Original sheet resolution limits actual frame dimensions; the 480 filename is an asset tier, not a claim of additional captured detail. Images are never upscaled. Zoom presents the available photograph and dedicated macro views, not invented high-resolution detail.

New products have five photographs (front, back, standalone, detail and second-color front). Their second color opens its matching front photograph; four alternate views are available for the primary color. The original 25 have four views for each color. Gallery thumbnails, hover views and enlarged viewing are connected to the same product data.

Photos are served from R2 through the same Site origin; they are excluded from the embedded Worker. The static Vercel build includes the same local optimized files. Raw sheets remain in local working storage and are excluded from release source.

## Experience and commerce

The background is actual Three.js/WebGL: an oversized deforming silk mesh, physical sheen, moving lights and scroll/mouse camera parallax. A 16-second procedural cycle has stronger hero presence and reduced inner-page opacity. Mobile rendering is capped at 20 FPS and 1× pixel ratio; desktop at 30 FPS / 1.5×. Hidden tabs pause updates; reduced motion freezes animation; context loss uses an original silk poster. This is a procedural surface, not a cloth physics simulation.

Reviews use a marketplace-style two-column layout, orange proportional rating bars, filtering/sorting, readable review rows and helpful voting. The 651 fictional starter reviews contribute to the portfolio catalog rating. Only a qualifying stored order can produce a Verified Purchase badge. Actual customer reviews and owner moderation remain intact.

The compact icon header has heart/bag counts, profile name, contained speaker animation, visible search and Install App. Footer channels open contact views or local brand profile previews. Contact details and social statistics are fictional; no external social account, phone call, WhatsApp delivery or email transport is connected. The reserved `.test` email and 555 number cannot be used as real payment/support credentials. Small footer print discloses the fiction.

Eight payment options are displayed: Easypaisa, JazzCash, SadaPay, debit card, credit card, Payoneer, Cash on Delivery and bank transfer. All are simulations. Wallet/card/account fields are fixed, masked and have no form names. The server whitelists shipping/order fields and discards injected card/PIN/OTP credentials. Invoices and owner/customer orders retain the method and simulated status. No gateway, charge or real bank integration exists. Catalog currency remains USD; there is no simulated currency conversion claim.

The original invoice layout is preserved. Downloaded PDFs are raster-based and printable, with Unicode rendered by browser fonts; they do not have searchable/selectable text. New order/invoice IDs use six-digit human serials. Historical order links remain valid.

## Validation and limits

Run `node --run test` (or `npm test`) and `node build.mjs dist/client`, then `node scripts/build-worker.mjs`. Tests cover the entire seed catalog, all responsive image paths, collection counts, stock, checkout authorization, coupons, all payment methods, order/invoice ownership, admin publication, status updates, verified reviews, contact persistence, newsletter deduplication and oversell prevention.

Browser checks additionally cover guest Add to Bag → signup → restored action → coupon → credit-card simulation → confirmation → actual customer PDF download, color gallery/zoom, New Arrivals/filter counts, social previews, contact submit, 13 FAQs, sound toggle, wishlist persistence, actual APK download and PWA fallback guidance. Responsive emulation is checked separately; it is not a physical-device performance benchmark.

The signed APK is real, but no Android device is connected for an installation test. This browser did not expose an OS PWA installation prompt; fallback guidance was tested. Real payments, emails, shipping and external social actions are intentionally absent.
