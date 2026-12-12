# VELMORA Studio

A cinematic fashion-shopping portfolio with an original Three.js orbit hero, flowing silk background, responsive catalog, shared shop API and Android companion.

**Live demo:** [velmora-studio-shop.vercel.app](https://velmora-studio-shop.vercel.app/)  
**Repository:** [deyyasrisay/velmora-studio-shop](https://github.com/deyyasrisay/velmora-studio-shop)  
**Android APK:** [Download signed APK 1.1.0](https://velmora-studio-shop.vercel.app/public/downloads/VELMORA-Studio-Android.apk?v=1.1)

Explore the live storefront above, or run the complete source locally using the setup instructions below. Automated verification and the limits of mobile/device testing are recorded in [the handover test report](docs/HANDOVER_TEST_REPORT.md).

## Features

- Home, Shop, 12 Collections, New Arrivals, About, Reviews, Contacts, 13 FAQs, support pages, account, wishlist, bag, checkout, invoices, admin and install guidance.
- 145 unique synthetic fashion products with 800 original gallery frames, AVIF/WebP variants, realistic garment data, color/size stock and measurements. Children are sized by age/height; essentials use tasteful flat-lay photography.
- Real curved Three.js orbit cards on supported desktops; swipeable mobile fallback. Procedural silk mesh, lighting and parallax, reduced-motion support and poster fallback.
- Original Web Audio ambience and interaction sounds; starts after user interaction, with mute/unmute.
- Live search suggestions, relevant multiword search, collection/category/size/color/price filters, current-sale-price sorting, matching result/count badges, coat-name search ranking and filtered initial search rendering.
- Public browsing; sign-in gates for wishlist, bag, Buy Now and checkout. Signed-in footer shows Account/Logout.
- Variant validation, coupons, delivery, demo tax, order confirmation, stock deduction and order history.
- Eight simulated payment methods: Easypaisa, JazzCash, SadaPay, debit card, credit card, Payoneer, Cash on Delivery and bank transfer.
- Customer and owner invoice PDF download/print using the supplied invoice style.
- Owner products, multiple-image uploads, collection assignment, publish/draft, scheduled sales, stock, orders/status, coupons, invoices, reviews and contact inbox.
- Shared products, sales, stock, orders, reviews and contact messages across web and Android. Cart, wishlist and preferences remain device-local.
- Dark animated signup, floating Install App shortcut, signed Android APK and browser-specific PWA fallback instructions.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript, SVG; no frontend framework |
| 3D / sound | Bundled Three.js, WebGL, Web Audio API |
| Local development | Node.js 24+, ES modules, built-in SQLite and HTTP server |
| Shared production API | Cloudflare Worker runtime through ChatGPT Sites, D1 and R2 |
| Website hosting | Vercel static frontend with `/api/*` proxy |
| Android | Java WebView wrapper; Android 8.0+; signed public APK |
| Install | Web App Manifest and service worker |
| Checks | Node assertions/VM, isolated SQLite integration tests, browser/manual checks |

## Screenshots

Captured from the live VELMORA website on 12 December 2026.

### Home - orbit cards hero

![Home - orbit cards hero](screenshots/01-home-orbit-hero.jpg)

### Shop - search and filters

![Shop - search and filters](screenshots/02-shop-search-and-filters.jpg)

### Shop - product cards

![Shop - product cards](screenshots/03-shop-product-grid.jpg)

### Product details - sizes, colors and stock

![Product details - sizes, colors and stock](screenshots/04-product-details-and-variants.jpg)

### Collections - stories and product counts

![Collections - stories and product counts](screenshots/05-collection-cards.jpg)

### Customer reviews - ratings and filters

![Customer reviews - ratings and filters](screenshots/06-customer-reviews.jpg)

### Contacts - full page

![Contacts - full page](screenshots/07-contacts-full-page.jpg)

### FAQ - expanded answer

![FAQ - expanded answer](screenshots/08-faq-accordion.jpg)

### Sign up - fashion panel

![Sign up - fashion panel](screenshots/09-signup-fashion-panel.jpg)

### Install App - Android and web app options

![Install App - Android and web app options](screenshots/10-install-app-options.jpg)

### Search - coat query and filtered count

![Search - coat query and filtered count](screenshots/11-coat-search-and-result-count.jpg)

### Search - coats ranked first

![Search - coats ranked first](screenshots/12-coat-search-product-grid.jpg)

Earlier customer invoice template, using fictional order information:

![Customer invoice](screenshots/invoice-customer.png)

These are desktop captures; they do not certify mobile behavior or physical Android compatibility. See [capture notes](screenshots/README.md).

## Setup and run

Install Node.js **24 or newer**. There are no third-party npm dependencies. Individual public images are included directly in the project; no asset download or generation is required.

```sh
npm install
node scripts/setup-local.mjs
npm run dev
```

Open `http://127.0.0.1:4174/`. Use this shared-API preview rather than a static-only server.

If npm is not on your PATH, the equivalent dependency-free commands are:

```sh
node scripts/setup-local.mjs
node scripts/dev-server.mjs
node --run test
node build.mjs dist/client
```

Local SQLite, uploads and test data are created under ignored `.tmp/`. The local owner password is generated in ignored `.private/owner-password.txt`; neither directory is included in the handover.

## Demo accounts and payment note

Create a fictional customer through Sign Up, for example `shopper@example.invalid`, with a demo-only password, synthetic phone and address. Local owner email: `admin@velmora.example`; read the password generated by setup locally. There is no bundled production owner password.

**All payments, tax, delivery and orders are portfolio simulations. No real charge or shipment occurs.** Payment fields are fixed/masked; do not enter real payment credentials. Password recovery, outgoing email and newsletter delivery are not connected.

## Build and test

```sh
npm test
npm run build
npm run build:sites
```

- Static output: `dist/client`.
- Worker output: `dist/server/index.js`, hosting manifest and SQL migrations.
- Test commands exercise isolated databases; they do not upload designs or place orders on the live shop.
- [Handover test report](docs/HANDOVER_TEST_REPORT.md) records pass/fail and verification limits.

## Deployment

Clone this repository, review your changes, and commit/push using your own GitHub authentication. GitHub stores the project source; Vercel hosts the public frontend. A push triggers deployment only when the repository and branch are connected in Vercel.

Vercel settings: **Other**, repository root, Node **24+**, build **`npm run build`**, output **`dist/client`**. Keep the committed `vercel.json`. The shop API/database remain on the existing Sites backend; frontend deployment alone does not create a database. For authenticated writes, allowlist the exact frontend origin on that backend. Keep the Vercel site public and the shop's login/admin authentication enabled.

See [deployment and architecture notes](docs/DEPLOYMENT.md), [.env.example](.env.example) and [limitations](docs/LIMITATIONS.md). Never put the production owner secret in browser code or GitHub.

## Future improvements

- Real payment-provider integration with server-side verification.
- Transactional emails, account recovery and newsletter delivery.
- Independent backend deployment/backups and automated CI.
- Larger source photography and wider real-device/browser testing.
- Production operations for shipping, tax, privacy and customer support.

## Included source and assets

`public/`, `vendor/`, `server/`, `drizzle/`, `android/`, `scripts/`, `tests/`, `screenshots/`, `docs/`, `.openai/`, root source/config/package files and `.env.example`. Public photos are individual files, not hidden in nested media ZIPs. The signed APK is public; signing keys and SDK/toolchain files are excluded.

Synthetic products, photographs, reviews and contacts are fictional. No Igloo logo, text, photographs or audio were copied. Three.js licensing is in `vendor/THREE-LICENSE.txt`.
