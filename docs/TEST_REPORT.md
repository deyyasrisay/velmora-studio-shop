> Historical verification record. For this final ZIP, use [HANDOVER_TEST_REPORT.md](HANDOVER_TEST_REPORT.md); earlier visual results are not fresh handover checks.

> Superseded details: see [12 December 2026 realism release](REALISM_UPDATE.md) and [current acceptance checks](CURRENT_TEST_REPORT.md). Earlier entries below record the previous release.

> Historical record of an earlier version. Current results: [report acceptance](REPORT_ACCEPTANCE.md).

# Verification report - 11 December 2026

Scope: local demo in the connected Chromium browser; desktop and a 390 × 844 phone viewport. These results cover a browser-local portfolio store, not shared server persistence or real payments.

| Requested check | Result | Evidence |
| --- | --- | --- |
| Browse without login | PASS | Anonymous catalogue and collection/product pages open |
| Search/filter/sort | PASS | Search `coat` returned The Form Coat; combined Women/M/Espresso returned one item; price sort was ascending |
| Five products per category | PASS | Women 5; Men 5; Streetwear 5; Accessories 5; Formal 5 |
| On sale | PASS | 7 designs with valid sale prices |
| Expanded collections | PASS | Quiet Form 9; Soft Structure 8; Off Hours 8; Night Shift 7; Studio Essentials 9; Night Shift filter returned 7 |
| Product detail scroll story | PASS | Material chapter revealed after scrolling, with persistent purchase controls and real scene behind it |
| Add to bag logged out | PASS | Sign-in gate opened |
| Signup and resumed action | PASS | Name, email, password, phone and address accepted; requested coat appeared in bag after signup |
| Profile edit/persistence | PASS | Customer phone/address edits survived a reload |
| Returning login/logout | PASS | Customer and owner credentials worked; sign-out emptied the current visible bag and isolated account data |
| Wishlist and Buy Now gates | PASS | Both anonymous actions opened the account dialog |
| Checkout gate | PASS | Anonymous checkout opened account dialog |
| Cart, coupon and totals | PASS | $428 coat, WELCOME10: discount $42.80; express $22; 5% demo tax $19.26; final total $426.46 |
| Checkout validation | PASS | Empty city field blocked submission; valid contact/address/delivery/payment placed order |
| Demo payment | PASS | Card demo and cash-on-delivery flows use no card number/CVV fields; no real payment processing |
| Order confirmation | PASS | Order ID, total, address, delivery estimate and status displayed |
| Customer invoice/history | PASS | Account showed the order and its invoice; owner status change appeared as Shipped |
| Customer PDF download | PASS | Actual PDF downloaded, parsed as A4 PDF 1.4, rendered and visually inspected |
| Owner order and invoice | PASS | Owner dashboard showed customer order and same total; owner-copy PDF downloaded |
| Print invoice | PARTIAL | Print handler and stylesheet present. Browser print click reached a native/blocked print step; completing a physical print was not verified. Downloadable PDFs are verified |
| Admin order status | PASS | Changed Confirmed to Shipped; customer account reflected it |
| Variant stock reduction | PASS | Coat aggregate stock changed 12 → 11; purchased M/Espresso variant reduced; other variants retained |
| Admin image upload | PASS | PNG selected through file chooser; compression produced visible preview |
| Draft/publish and new arrival | PASS | QA Orbit Jacket saved as draft, published, found in New Arrivals/search, and opened with entered sizes/colors/stock |
| Dashboard/customers/invoices | PASS | Dashboard reflected demo revenue/order and product inventory; customer and invoice lists implemented |
| Coupon rules | PASS | Automated checks cover percent/fixed/shipping rules, inactive/expired codes; owner QA20 coupon was created and appeared in the list; edit/active controls are present |
| Sound toggle | PASS | Pressed state toggled false → true → false; original audio engine starts only through interaction |
| All cue types | IMPLEMENTED | Procedural source includes ambient, Enter, whoosh, hover, click, product, cart, checkout and error. Subjective listening quality requires human review |
| Mobile layout | PASS WITH LIMIT | Checked phone entry, home, navigation, account and invoice; corrected headline clipping. Real devices not profiled |
| Broken catalogue images | PASS AFTER FIX | Replaced unavailable image; bundled catalogue files locally; image-path assertions pass |
| Console errors | PASS | Connected browser error log was empty in final inspected flows. Initial PMREM sampling warning fixed; platform shader precision warnings may vary by GPU |
| Syntax/build | PASS | JavaScript syntax checks; static build; 17 deterministic commerce checks; catalogue count/asset checks |

## Automated commands

`node tests/commerce.test.cjs`

`node tests/catalog.test.cjs`

`node --check app.js` (also audio.js, world.js, commerce.js and invoice-pdf.js)

`node build.mjs`

## Demo boundary

Admin uploads, products, customers and orders are saved in localStorage. Publishing a design updates this browser's shop immediately; it does not synchronize catalogue changes to another visitor or device. A shared database, authenticated admin API and object storage are required for a real multi-user shop. No real card data, email delivery, fulfillment or production authentication is connected.

## Android and sale follow-up

- PASS: APK compiled with Android SDK 35 and OpenJDK 17; universal package studio.velmora.app, minimum API 26 (Android 8). APK v2/v3 signatures and ZIP alignment verified.
- NOT DEVICE-TESTED: no physical Android test was performed. Image chooser, PDF save and native print adapters are implemented and compile successfully.
- PASS: specific-product sale enabled through owner editor, $428 → $300 displayed in On Sale; disabling the flag removed it from the sale filter.
- PASS: scheduled sale start/end boundaries, disabled sale pricing and historical invoice price retention covered by automated tests.
