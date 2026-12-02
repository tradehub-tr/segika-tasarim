# CookieConsent 3.1.0 combined local patches

The upstream MIT license and version header remain unchanged.

Main's consent-bar patches remain: no focus trap or automatic focus for the bar; the preferences dialog keeps its focus management. Details and upstream source: [KAYNAK.txt](KAYNAK.txt). Main's current layout callbacks expose the bar as a nonmodal region and reset the sequential focus start when consent closes.

Ali's focus helper patch remains: `focus({preventScroll:true})` avoids document scroll jumps when focus moves to or returns from the preferences dialog. The combined cache key is `3.1.0-p3-focus1`.

Verify first-visit scroll position, skip-link order, reaching page content past the bar, preference-dialog focus trapping, close/Escape and restored focus in Chromium, Firefox and WebKit.
