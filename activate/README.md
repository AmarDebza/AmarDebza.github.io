# Activate booking widget — client demo & integration rig

Live: <https://amardebza.github.io/activate/>

A look-alike of activate-games.fr (fixed header, marquee, fixed bottom bar,
aggressive host CSS) that runs the **exact tag the client is given** against the
TEST bundle `https://sdk.activate-test.smeetz.com/activate-booking.js`. The
origin `amardebza.github.io` is licensed on the TEST key only.

Every page shows one integration case and prints its own tag:

| Page | Case |
|---|---|
| `index.html` | default — the four tiles |
| `sessions.html` | `show="game60,game90"` |
| `gift.html` | `show="giftcard"` |
| `birthday.html` | `show="birthday"` |
| `buttons.html` | `show="none"` + the site's own buttons (`data-smtz-offer`, `?smtz-offer=` links, `element.open()`) |
| `english.html` | `lang="en"` forced on the element |
| `links.html` | campaign links (`?smtz-offer`, `smtz-date`, `smtz-time`) |
| `two.html` | two `<activate-booking>` on one page |

`?lang=fr|en` on any page sets `<html lang>` before the widget boots (else the
browser language). `rig.css` / `rig.js` are the demo's own chrome.

Never `type="module"` on the script tag (IIFE; `document.currentScript` would be
null and the fonts 404). The GTM container on these pages is GTM-M34N2W2W.
