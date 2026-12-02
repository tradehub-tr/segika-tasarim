# CookieConsent 3.1.0 local patch

The upstream MIT license and version header remain unchanged.

`cookieconsent.umd.js`: the internal focus helper calls `focus({preventScroll:true})` instead of `focus()`. A first visit could scroll the document to the consent dialog's original document position in WebKit, despite the dialog being fixed to the viewport. Focus trapping, keyboard interaction and consent choices are preserved. `layout.js` uses cache key `3.1.0-focus1` for the patched script.

When upgrading the library, verify first-visit scroll position and preference-dialog focus in Chromium, Firefox and WebKit. The regression is covered by the `coldLoad` check in `tests/ali-pages-audit.cjs`; Chromium also uses slow 4G and 4x CPU slowdown.
