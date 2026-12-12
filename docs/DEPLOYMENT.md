# Final handover and Vercel deployment

Live public website: https://velmora-studio-shop.vercel.app/
Target GitHub repository: https://github.com/deyyasrisay/velmora-studio

No GitHub push was performed. The closeout storefront fixes were deployed to the existing public Vercel URL and shared Sites host. The handover ZIP contains their source plus documentation and tests.

## Architecture

Vercel hosts the static frontend. `vercel.json` proxies `/api/*` to the existing ChatGPT Sites Worker at `https://velmora-studio-yazi.jocosecarol4.chatgpt.site/api/*`. That backend uses D1 for shared data and R2 for uploads. Products, sales, stock, orders and invoices share that store. The Android wrapper currently loads the Sites origin. Both services must remain active for shared shopping features.

This ZIP has complete backend source, schema and seed data, but no production database dump, account records, credentials or signing material. Uploading code to GitHub does not migrate the running database.

## Local verification

1. Install Node.js 24+.
2. Extract `VELMORA-Studio/` to a new directory.
3. Run `npm install` (no external npm dependencies).
4. Run `node scripts/setup-local.mjs`; it generates an ignored local owner password.
5. Run `npm test`, `npm run build`, and `npm run build:sites`.
6. Run `npm run dev` and open `http://127.0.0.1:4174/`.

The ZIP contains every optimized public image directly. The optional `scripts/package-assets.py` utility can regenerate browser-uploadable media bundles; it is not needed for setup/build.

## Manual GitHub publication

Use a fresh clone of `https://github.com/deyyasrisay/velmora-studio.git` to preserve existing history. Copy the extracted folder's contents into that clone; do not copy a nested folder as the repository root. Then review and run:

```sh
git switch -c codex/portfolio-handover
git add -A
git diff --cached --stat
git status --short
git commit -m "Finalize VELMORA portfolio handover"
git push -u origin codex/portfolio-handover
```

Review your branch before merging. No force-push is required. Public optimized photos are intentionally tracked; `.gitignore` excludes private/runtime/build data and optional generated ZIP bundles.

## Vercel

1. Open the existing `velmora-studio` project in your `deyyasrisey` workspace, or import the repository into a new project you control.
2. Framework Preset: **Other**. Root Directory: repository root.
3. Node.js: **24 or newer**. Build Command: **`npm run build`**. Output Directory: **`dist/client`**. Install Command: **`npm install`**.
4. Keep `vercel.json`, including its shared API rewrite and service-worker cache header.
5. The current public alias is `velmora-studio-shop.vercel.app`; `velmora-studio.vercel.app` was already in use. Keep the current production alias unless deliberately changing it.
6. Keep Vercel sign-in protection disabled for the public portfolio site. Shop customer/admin authentication stays in the API.
7. The existing API allowlist contains `https://velmora-studio-shop.vercel.app`. For a different frontend URL, update `ALLOWED_ORIGINS` on the **API host** with the exact HTTPS origin, then redeploy that backend. Never use a wildcard for authenticated writes.
8. Test catalog reads, customer login, bag/checkout and invoice download on the new frontend. Preview URLs need their own exact allowlist entry for writes.

`OWNER_PASSWORD` belongs only in backend provider secrets. `.env.example` contains a replacement marker, not a usable password; setup does not automatically load this file. Do not put secrets in Vercel client variables or GitHub.

## Backend rebuild / independent migration

`npm run build:sites` produces the Worker, `.openai/hosting.json` and SQL migrations under `dist/`. Production requires bindings `DB` (D1), `BUCKET` (R2) and private `OWNER_PASSWORD`. The existing manifest identifies the current Sites project; a new deployment requires your own provider resources/configuration. Schema migrations live in `drizzle/`. Do not treat this source handover as a backup of live customer/order data.

## Android

The public signed APK is in `public/downloads/`. Java source and drawable resources are in `android/`. SDK/JDK and signing keys are not included. Rebuilding an upgrade requires a compatible SDK/JDK and the original signing key kept separately. A new key does not replace an already installed app signed with another key. If changing the canonical app origin, update the native allowed origin and rebuild/sign the app.

Official references: [Vercel Git integration](https://vercel.com/docs/git), [external rewrites](https://vercel.com/docs/rewrites), [project configuration](https://vercel.com/docs/project-configuration).
