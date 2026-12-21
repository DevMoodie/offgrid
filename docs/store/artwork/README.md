# App Store artwork

Two complete sets. **A (`a-paper`) is the launch version; B (`b-night`) is tested against it** once the app is live.

| | Where it goes | Size |
|---|---|---|
| `icon-1024.png` | preview only: both icons are inside the app (`assets/expo.icon` is A, `assets/night.icon` is B, added by `plugins/with-alternate-icon.js`) | 1024 × 1024 |
| `iphone/*.png` | iPhone screenshots | 1206 × 2622 |
| `ipad/*.png` | iPad 13" screenshots | 2064 × 2752 |
| `android/*.png` | Google Play phone screenshots (Pixel 8 emulator captures) | 1080 × 1920 |
| `header.png` | product page header | 3840 × 1646 |
| `search.png` | search results image | 3840 × 2560 |

## Making them again

1. `python3 scripts/brand/make-icons.py` draws both icons.
2. Take the app's screens on an iPhone 18 Pro and an iPad Pro 13" into `docs/store/screenshots/en/{iphone,ipad}/`
   (not in git): `01-home`, `02-route`, `03-guide`, `04-assistant`, `05-library`, `06-plan`. English (US), 9:41, kit fully
   downloaded, invented people and 555 phone numbers.
3. `python3 scripts/store-artwork.py [word in the path …]` writes every image. Needs Google Chrome.

Home is shown in the app's own offline state. The map screenshot carries the OpenStreetMap credit.

## Testing A against B

App Store Connect, Product Page Optimization, after release. Apple only offers an icon for a test when it is already in
the live build, so B's icon ships from the first version. Change one thing per test (icon first, then the screenshots),
otherwise the result doesn't say which one worked.
