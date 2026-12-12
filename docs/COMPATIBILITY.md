# Compatibility and test limits

The APK is an Android application, not an iOS binary. The website and Install Web App flow are available to iPhone/iPad browsers. No honest test can certify every Android model, browser, OS build, graphics driver and display size.

## Android package 1.1.0

- Minimum Android 8.0 / API 26; target API 35. Android prevents installation below the declared minimum. No maximum API is declared.
- Universal Java/DEX package: no ARM-, ARM64- or x86-specific native `.so` library is bundled. Manifest supports small, normal, large and extra-large screens and any density.
- Current/latest-available Android System WebView or Chrome is needed for the modern storefront. A browser capability guard shows update guidance on engines lacking essential JavaScript/platform features. Older devices that cannot update their engine cannot be promised full compatibility.
- HTTPS only, internet permission only, no card/payment credentials, storage, camera, location or phone permissions.
- Native window insets protect against system status/navigation bars, including Android 15 edge-to-edge behavior. Responsive viewport settings, pinch zoom, orientation changes, keyboard resize, multi-image picker (up to 12), PDF save/print, back navigation and offline retry are included.
- WebView creation failure has a browser/update fallback instead of an immediate app crash. Actual OEM behavior still needs a device test.
- APK signature schemes v2/v3, alignment, manifest metadata, DEX presence and ZIP integrity are checked with official SDK tools. Signing key continuity is preserved for upgrades.

The owner will test physical Android installation after the review build is delivered. That check is **pending**, not passed. TVs, Wear OS, Android below 8.0, enterprise installation restrictions and devices without a usable WebView are not certified targets.

## Website

Responsive acceptance covers phone widths 360/390/430, tablet and split-screen widths 600/768/820/1024, laptop widths 1280/1366, desktops 1440/1920, and large-monitor widths 2560/3840. Layout tests use actual browser viewport overrides and inspect clipping/overflow; this is not a physical-device or browser-engine laboratory certification.

Modern Chrome/Edge, Firefox and Safari use standard HTML, CSS, SVG and JavaScript. Only the available Chromium-based browser is exercised here; real Safari/Firefox and mobile OEM testing are listed as remaining checks rather than invented passes.

The fabric renderer caps mobile resolution/FPS and total desktop background pixels. Low-memory/save-data conditions and WebGL failures use a real silk poster. The orbit uses real curved Three.js cards on capable desktop browsers and a swipeable photo strip on mobile/save-data devices. Reduced motion and hidden-tab pauses are implemented. WebP picture fallbacks accompany AVIF; essential information and commerce remain HTML.

The header is frozen apart from the owner's approved narrow spacing fix: at a header content width at most 320px, the existing action gap becomes 2.5px. No icons, inputs, buttons, markup or general header styles were redesigned. The hero observes header height and positions its content at least 24px below it.

## Primary references

- [Android manifest platform compatibility](https://developer.android.com/guide/topics/manifest/uses-sdk-element)
- [Android WebView behavior and capabilities](https://developer.android.com/develop/ui/views/layout/webapps/webview)
- [Android 15 edge-to-edge behavior](https://developer.android.com/about/versions/15/behavior-changes-15#edge-to-edge)

These references explain platform contracts; they do not replace physical device tests.

## Observed checks on 12 December 2026

All 13 Home/header profiles passed with no clipped controls or horizontal page overflow. Fifty Shop/product/Contacts/Reviews/Install profile checks passed after constraining story photos. Populated checkout fits 360/390/430/768/844/1366/1920/3840 widths; every payment panel passed at 360px. Fresh Chromium QA tabs recorded no console errors. A 360px Menu click opened navigation. Widths below 360px are outside the tested header contract. Real device FPS, touch keyboards, zoom, Safari, Firefox and OEM WebViews are not certified by these viewport checks.

APK 1.1.0 SHA-256: `032cadf87d0fddb9f3ed0bfce779b04c3ed9569cc43c25c6ae24ebabace4520a`. Official SDK verified v2/v3 signatures, alignment, API26 minimum, API35 target, universal DEX, optional touchscreen and all screen buckets/densities. Physical installation remains pending.

## Final owner-approved header changes

The final source removes Install App from the header, keeps its bottom-right animated shortcut, and orders actions Heart → Bag → Sound → Account. Other header markup/styles/audio match the frozen baseline; the existing 360px gap override remains. Fresh visual 360/390/430 checks were explicitly left unverified; see HANDOVER_TEST_REPORT.md.
