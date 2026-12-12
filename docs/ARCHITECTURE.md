> Superseded details: see [12 December 2026 realism release](REALISM_UPDATE.md) and [current acceptance checks](CURRENT_TEST_REPORT.md). Earlier entries below record the previous release.

# Architecture

The existing HTML/CSS/JS shop remains in `app.js`. Report additions adapt its persistence through `/api/*`; `commerce.js` remains the common pricing/variant validation implementation for browser and server.

`server/store.mjs` implements authenticated API routes. `drizzle/` owns schema changes. Products are JSON records with optimistic revisions; stock is normalized in a separate variant table. Orders contain immutable invoice snapshots. A transaction inserts an order and its variant lines; a trigger decrements stock only when sufficient stock exists. The batch rolls back on failure. An order-status trigger restores stock once when entering Cancelled/Returned. Sessions store only token hashes and expiries. Passwords use salted PBKDF2-SHA256. Public roles/prices/verified badges are never trusted from the browser.

R2 stores compressed admin uploads. D1 stores catalog, stock, orders, customers, sessions, coupons, contacts and reviews. Public reads hide drafts and hidden reviews. Customer orders are scoped to the authenticated user id; the owner can see all orders. Verified-review eligibility joins the authenticated buyer's order lines and rejects cancelled/returned orders. Generic review rows are explicitly marked samples.

`scripts/build-worker.mjs` produces a dependency-free Worker ES module with gzip-compressed static assets embedded in the module. This follows the Worker deployment contract without an implicit static asset binding. SQL migrations are included in the built artifact. `build.mjs dist/client` produces the static front end for Vercel; `vercel.json` proxies the API to the existing shared backend.

`server/local-env.mjs` provides an SQLite-backed D1-shaped adapter for development and isolated integration tests. It does not simulate authentication by trusting localStorage. `scripts/dev-server.mjs` serves the local site/API on port 4174. Production secrets and user records are never included in seed data or release archives.

`world.js` owns the original silk mesh and light/camera animation. `audio.js` owns user-activated original procedural sound. `invoice-pdf.js` writes a self-contained PDF with a rasterized invoice. `sw.js` caches interface files, excludes `/api/` and downloads, and updates the cache on version changes. The native Java Android wrapper loads the canonical live site, so website updates also reach the app.
