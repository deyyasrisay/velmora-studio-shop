# VELMORA Android app

Package: `studio.velmora.app` · Version: `1.1.0` · Minimum Android: 8.0 · Target SDK: 35.

This is a native Android WebView wrapper for the hosted VELMORA demo. It loads `https://velmora-studio-yazi.jocosecarol4.chatgpt.site` and requires an internet connection. Website updates appear in the app. Products, sales, stock, orders, invoices and reviews use the shared API and synchronize with the website. Bag, wishlist and preferences stay local to the device.

## Features

- Hardware accelerated WebGL and responsive storefront.
- Customer account, cart, demo checkout and invoices.
- Owner product editor, category and collection membership, draft/publication, new-arrival and featured controls.
- Per-product sales, discounted price, enabled/disabled state and optional date window.
- Native photo chooser for up to 12 design images.
- Invoice PDF save picker and Android print dialog.
- Android back navigation and connection/retry screen.

The APK uses only the INTERNET permission. It does not request camera, contacts or unrestricted storage permissions. Invoice saving uses Android's document picker. Only the official hosted site stays inside the app; external web/email/download links open an external app.

## Build

`python scripts/build-android.py` uses the official Android SDK platform/build tools and portable Microsoft OpenJDK 17 under `.tooling/`. This directory is local build infrastructure, not part of the public download. The APK is aligned and signed; signing verification runs as part of the script. Signing keys remain under `.android-signing/`, excluded from Git and public packages. Preserve those private local files to sign compatible updates.

The APK has been compiled and its signature/package metadata verified. A physical Android-device run is still needed for device-specific WebGL, image picker and printing validation.
