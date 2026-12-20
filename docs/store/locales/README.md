# Store pages in the app's other languages

One JSON per language (the app's own codes), translated from `../listing-1.0.0.md`. `scripts/store-artwork.py` reads the
image texts from here. Check with `python3 scripts/store-locales.py`.

| Key | What | Longest |
|---|---|---|
| `title` | App Store name and Google Play title, starts with `Offgrid: ` | 30 |
| `subtitle` | App Store subtitle | 30 |
| `keywords` | App Store keywords, comma separated, no spaces after commas, no words already in title or subtitle | 100 |
| `promo` | App Store promotional text | 170 |
| `description` | App Store description | 4000 |
| `playShort` | Google Play short description | 80 |
| `playDescription` | Google Play full description | 4000 |
| `releaseNotes` | Google Play release notes | 500 |
| `tagline` | Under the wordmark in the header image ("OFFLINE SURVIVAL KIT") | 34 |
| `searchHeadline` | Search image ("Your kit for when the internet is gone") | 48 |
| `headlines` | The six screenshot headlines, in order | 34 each |
| `mapCredit` | "Map © OpenStreetMap contributors" | |
| `plan` | The invented family plan shown in the screenshots | |

Cards of the emergency guide in each language (the rest are shown in English): all 202 in English and Spanish, 70 zh, 44 ko,
38 ar, 38 ru, 37 fr, 36 ja, 24 hi, 20 de, 7 ur, 4 tr. The page says so.
