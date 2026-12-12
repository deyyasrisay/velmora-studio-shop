# Setup

Use Node.js 24 or newer. The storefront and Worker build have no npm dependencies. Local durable storage uses Node's built-in SQLite; hosted storage uses D1/R2.

```powershell
npm install
node scripts/setup-local.mjs
npm run dev
```

Open http://127.0.0.1:4174. `setup-local.mjs` creates a random local owner password in ignored `.private/owner-password.txt`. Owner email: `admin@velmora.example`. Read the file locally to sign in. Do not publish its contents. Production has its own provider secret.

Create a fictional customer with Sign Up. Example test inputs: `Demo Shopper`, `shopper@example.invalid`, a new demo-only password of at least six characters, `0000000000`, and `14 Example Lane`. There is no shared public owner password and no seeded real customer information. The previous browser-only `studio24` / `velmora24` demo logins no longer authorize server access.

```powershell
npm test
node tests/shared-flow.mjs
npm run build
npm run build:sites
```

The integration test uses an isolated in-memory SQLite adapter implementing the same D1 transaction API, plus local image fixtures. `TEST_ORIGIN` can target an explicitly designated non-production server instead; it creates test accounts, products, orders, and messages, so do not point it at a real shop.

Local development data lives in ignored `.tmp/store.sqlite` and `.tmp/uploads`. Clear it only when you intend to reset local testing. Hosted data is separate and survives builds. Device-local records from the earlier demo are backed up once under `velmora-local-backup-v1`; they are not silently imported into the shared store or used as server identity.

## Android build

The repository includes a real signed Android APK and Java source. The author's private signing key is excluded. To make your own APK, install JDK 17 and Android SDK platform 35 / build-tools 35, adapt the paths in `scripts/build-android.py`, and generate your own private signing key. A new key cannot update an already-installed APK signed by the old key. The current package needs Android 8.0+, internet, and supports image upload, PDF export through the Android file picker, and native invoice printing. No device test is claimed without a connected Android device.
