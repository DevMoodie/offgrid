# Progress

Living document: current status, backlog, known issues and a dated log. Update it at
the end of every work block (status table, a log entry, next steps) so the next session
can pick up without re-deriving anything.

## Current state (2026-12-26)

- **Release**: Offgrid is public on Google Play since 2026-12-24 (now 1.2.0); on iOS 1.2.0 is in review, on the App
  Store for the first time. Nothing goes to a
  store without the owner's go-ahead. Versions and how to ship: `docs/RELEASE.md`; Android and Play: `docs/ANDROID_PLAY.md`.
- **Store pages**: `docs/store/listing-1.0.0.md` (both stores) and `docs/store/locales/` (11 more languages, not yet read
  by native speakers); App Store artwork A "Paper" and B "Night" in `docs/store/artwork/`; Play graphics in
  `docs/store/play/`. CarPlay isn't claimed (no entitlement for Offgrid's team); Android Auto is off in 1.0.0.
- **Alerts server**: Offgrid's own Firebase project `offgrid-58547` (`europe-west1`), deployed 2026-12-19, healthy;
  iPhone push confirmed end to end. Android push (FCM) untested.
- **Country packages**: built and hosted on `DevMoodie/offgrid`'s releases (237 routing packs, 258 maps).
- **Look and languages**: light "Chart" and dark "Night" themes (`docs/STYLE_GUIDE.md`); interface in 12 languages.
- Checks: `npm test`, `tsc` and lint clean, i18n keys complete; the pre-commit hook runs them.

| Area | Plan / doc |
|---|---|
| Catalog, library and reader (Kiwix ZIM archives, Wikipedia picker, OPDS explore, Files import), courses | `docs/ESSENTIAL_CONTENT.md` |
| Downloads (queue, segmented multi-mirror engine, resume after a kill, size + sha-256 checks) | `docs/DOWNLOADS_SPEED_PLAN.md` |
| Maps: country packages (map + routing pack + points; regions for the USA, Canada, Russia), bundled world map, search | `docs/COUNTRY_REGIONS_PLAN.md`, `docs/PACKAGE_HOSTING.md` |
| Routing on the device (Valhalla), routes across packs, turn-by-turn with voice and the screen locked | `docs/MAPS_NAVIGATION_PLAN.md`, `docs/ROUTING_ACROSS_PACKS.md`, `docs/NAVIGATION_VIEW_PLAN.md` |
| CarPlay and Android Auto | `docs/CARPLAY_PLAN.md`, `docs/ANDROID_AUTO_PLAN.md` |
| Assistant (Apple Intelligence / downloadable GGUF models, RAG with citations, map answers) | `docs/ASSISTANT_QUALITY_PLAN.md`, `docs/ASSISTANT_MAP_PLAN.md` |
| Emergency guide, family plan, kit, official points | `docs/EMERGENCY_GUIDE_PLAN.md`, `docs/OFFICIAL_POINTS.md` |
| Official alerts (local checks + push server) | `docs/ALERTS_PLAN.md` |
| Content updates | `docs/CONTENT_UPDATES_PLAN.md` |
| E2E suite (Maestro, iOS + Android) + pre-commit hook | `docs/E2E.md` |

## Decisions

- Standalone app (no server besides the alerts push), React Native + Expo, iOS + Android.
- GPL-3.0-or-later (libkiwix). Public repo `DevMoodie/offgrid`.
- Name "Offgrid" (store name "Offgrid: Offline Survival Kit"), bundle id and package `com.deenod.offgrid`,
  iOS 16.4+ / Android 8+. $3.99 one time on both stores; no accounts, ads or analytics.
- Light and dark themes, following the phone or fixed in Settings (`docs/STYLE_GUIDE.md`).
- Maps: prebuilt country packages, in-app extraction from the Protomaps daily build as fallback.
- AI: Apple Foundation Models (iOS) + downloadable GGUF via llama.rn (both platforms).
- Health features on for both platforms: the Play account is an organization's (`docs/ANDROID_PLAY.md`).
- E2E suite run by hand (no CI, no E2E git hook); release builds uploaded locally with xcodebuild and Gradle (no EAS).

## Next steps / backlog

1. **Release 1.0.0** when the owner says so: App Store and Google Play (`docs/RELEASE.md`, `docs/ANDROID_PLAY.md`).
2. **Alerts push on Android** end to end (FCM), and optionally server deploys from GitHub (`GCP_WIF_PROVIDER`,
   `GCP_DEPLOY_SA` unset).
3. **Android Auto** on once the app is live on Play (`docs/ANDROID_AUTO_PLAN.md`); CarPlay needs Offgrid's own
   entitlement (`docs/CARPLAY_PLAN.md`).
4. **Native speakers** for the store texts, the interface (`docs/i18n-review/`), the guide's translations and the
   assistant's health terms.
5. **Real devices**: voice guidance with the screen locked, CarPlay and Android Auto in a car, a Canada or Russia
   region download, routing time and memory on a phone, the download engine on an Android phone.
6. **Android issues seen in E2E, not fixed**: the OpenStreetMap credit shows ~1 s instead of 5 (map-18 is `ios-only`
   until then); the setup wizard's buttons sit under the keyboard while searching a country; the country picker takes
   ~2–3 s to draw on the emulator; the content updates check at launch can run before seeded (E2E-only) files are
   registered.
7. **Work streams with their own plans**: official points country by country (`docs/OFFICIAL_POINTS.md`), the
   assistant's map answers (`docs/ASSISTANT_MAP_PLAN.md`) and quality (`docs/ASSISTANT_QUALITY_PLAN.md`), official
   alerts follow-ups (`docs/ALERTS_PLAN.md`), an "update automatically on Wi-Fi" switch (`docs/CONTENT_UPDATES_PLAN.md`).
8. Smaller: map extraction off the JS thread; the reader's auto-hiding toolbar; OCR for scanned PDFs and opening a PDF
   at the cited page; bundled quick cards that need no download; an optional Face ID lock for the plan.

## Known issues / limitations

- ~~Android: big GitHub / Hugging Face downloads stall~~ fixed 2026-10-29 (log): expo-file-system's download client
  queued every call past OkHttp's 5 per host, and the segmented engine's queued ranges looked stalled.
- Android, also seen then: the country picker scrolls stiffly on a Mi 9 (~240 heavy rows in a plain scroll view; a
  virtualized list needs testing inside the form sheet on both platforms); the emergency sheet's "Agua y refugio" chip
  clipped on its first render (English "Water &");
  after a location change the app kept the old country's emergency number until restarted (emulator mock location,
  may be emulator-only); the 0.8B model's Spanish first-aid answers are poor on the emulator (meta text, odd advice).
- Map search: house numbers and far-away POIs come from the country package's side files
  (published). Without them (a map from the extraction fallback), big regions are indexed at a
  lower zoom (≤ 40k tiles: Spain z14 → z12) with full detail only within ~25 km of the user or the
  searched area. House numbers are as complete as OSM (a missing number lands between its
  neighbours, marked approximate). Indexing and imports run on the JS thread in batches (Spain's side-file
  imports: 51 s on an iPhone 14 Pro); search itself runs on a second connection.
- Chinese and Japanese names: a map's tile index was rebuilt with the character-pair indexing when
  `INDEX_VERSION` went to 2 (2026-10-28). Country side-file imports (places, streets, addresses) are not
  covered by that bump: ones made before the pair indexing only match from their first character until the
  country is downloaded or imported again.
- Emergency points depend on public Overpass servers (best effort; they can be at capacity
  for minutes). Fallback: the POIs in the map's own tiles (complete only at z15).
- OSM data quality shows through: a garage mapped without `access=private`/`tunnel=yes`
  still draws as a thin line (routes no longer start in it). Not modelled: low-emission
  zones (Madrid ZBE), live closures, traffic.
- Road routing needs a routing pack for the area (else the straight line). No
  isochrones (valhalla-mobile exposes none), routes across packs only where the packs carry
  crossings. Pack and map files are verified against the
  manifest's size and sha-256. Maps downloaded as a country (map with the pack or its own points) no longer ask Overpass.
- Across the antimeridian: search, map points, locality context, routing coverage, Overpass cells and the
  camera framing of routes and trips (`fitBox`, east past 180) are handled (2026-10-28). Map boxes still
  stop at 180°: `regions.json` and the published country maps (`fj` ends at 180, `ru-far-east` too), so
  Fiji's Lau group and Chukotka's eastern tip are not in their maps, and extraction never gets a box that
  crosses (a fix spans `regions.json`, the CI outlines, the PMTiles header bounds and the camera).
- After a backup restore the database comes back without the content (items are dropped at
  startup, see ARCHITECTURE). A segmented download whose partial bytes didn't come back is marked
  failed ("didn't come back with your backup", Retry); a queued row that never started and one-chunk
  files (< 4 MiB) can't be told apart from a relaunch and still download again.
- Downloads interrupted by app termination: files ≥ 4 MiB (segmented) continue from their
  verified `.part` prefix and the ranges on disk on both platforms; only the ranges in flight are
  fetched again (on iOS the orphaned tasks also fetch them once more). One-chunk files (< 4 MiB) and
  sources without ranges on iOS still restart from zero (BUG-CORE-16: the background session isn't reattached).
- The segmented engine is measured on an iPhone 14 Pro (in the foreground, and 1–2 min in the background:
  `docs/DOWNLOADS_SPEED_PLAN.md`), not on an Android phone; long stays in the background on iOS are unmeasured.
- Compass heading in landscape: iOS reports an orientation of UNKNOWN until the first rotation after
  launch, so the heading is withheld in landscape until then; Android tablets whose natural
  orientation is landscape stay 90° off.
- Map extraction runs on the JS thread in the foreground (screen kept awake); after a kill or a network
  failure it continues on the next launch, or at once with Retry in Downloads (cancel or a 4xx starts over).
- Qwen3.5 0.8B rarely emits `[n]` (all retrieved sources are shown then) and is
  unreliable for health answers — the app recommends 2B+ where RAM allows. (It answered from memory after
  saying it found nothing, dangerously wrong: bleach as "a sea salt solution"; since 2026-10-28 no model answers
  from memory when the library has nothing.) In small talk
  it sometimes rambles or echoes its instructions, and it searches some chit-chat
  ("¿te gusta la música?") on its own.
- The models still answer some famous facts from memory instead of searching ("What is
  photosynthesis?") when the router or the model takes them for small talk: the not-found guard only acts
  when an answer says it found nothing. The "Buscar en mi biblioteca" button covers it. Apple FM tends to
  open every answer with "¡Hola!" once the chat started with a greeting.
- Apple Intelligence fails on the iOS 26.5 simulator (works on iOS 27).
- Map labels in Bengali, Tamil and other Indic scripts, Myanmar and Khmer are not drawn
  (MapLibre Native can't shape them); country bboxes skip far-flung territories.
- ZIM media Range path untested with a real video archive.
- Not automated: importing a ZIM from Files (system picker) and true offline mode
  (simulator has no airplane mode); the Android tour covers country downloads, search,
  Emergencias, Preparedness and routing, but not the assistant or labels in other scripts
  (checked by hand on the emulator).

Build gotchas moved to `docs/DEVELOPMENT.md`.

## Log

### 2026-12-29 — Help and feedback in Settings

- Settings › About has a **Help and feedback** row that opens a pop-up (`app/settings/support.tsx`): a topic (a problem or
  an idea; Offgrid has no in-app purchases or accounts, so neither is a topic), a message, an optional email. It posts to the
  inbox the owner's apps share (`https://deenod.com/api/feedback`, read at deenod.com/admin) with the app version, phone
  model and system version, never the location or saved data. No queue: offline it says it needs the internet, and a
  message that fails stays in the pop-up.
- The first visit to Settings scrolls that row into view and darkens the rest (`features/support/SupportHint.tsx`), once
  per phone. E2E builds turn it off (`EXPO_PUBLIC_SUPPORT_HINT`, `docs/E2E.md`).
- Privacy policy (13 languages), the landing page's data answer and READMEs say so. Site deployed 2026-12-29.
- **Release 1.2.0 (build 4 on both)**: public on Google Play since 2026-12-30, in App Review since the same day; tags `offgrid-v1.2.0-android-4` and
  `offgrid-v1.2.0-ios-4`; iOS goes live by itself once approved. On iOS it replaced 1.1.0 (3), withdrawn while it
  waited. Play's Data safety went to review with it; App Privacy is published.
- A checkout without `modules/offgrid-{zim,route}/ios/Frameworks` fails the iOS build ("'zim/archive.h' file not
  found"): run `node scripts/postinstall.mjs` before the prebuild.
- **Store description** (12 languages) now says what Help and feedback sends. On the App Store since 2026-12-30, with 1.2.0
  in the queue. On Play it went to review on 2026-12-30, after 1.2.0 was approved (sending changes while a review runs restarts it).
- Checked: types, lint, unit tests, i18n. Not seen running on a phone or simulator; the texts in the ten languages
  other than Spanish and English are machine-translated.

### 2026-12-25 — Light and dark themes, and a welcome step that answers questions

- **Themes** (owner's pick from three palettes): light "Chart" and dark "Night" replace the light-only Trail. The phone's
  setting picks one; Settings › Appearance (Automatic, Light, Dark) fixes it. Calling emergency services has its own red
  (`call`), no longer the accent. New tokens: `panel`, `call`, `mapRoad`/`mapWater`/`mapLine`, `onLocation`. Hues come
  by name, one set per theme. Splash in both; CarPlay and Android Auto take the same colours by day and night.
- **Welcome step**: four questions (hospital, burn, water, family) that open one after another every 4.5 s, each with a
  glimpse of the answer, looping until someone taps one; no movement with Reduce Motion or a screen reader. The burn and
  water advice matches the guide's cards. The language chips moved behind a button at the top.
- **App icons** in the new colours: the main one in Chart, the alternate (`assets/night.icon`) in Night.
- **Website** in the light palette, with the tent as its favicon. **Store headers** and the Play feature graphics and
  icon redrawn; `scripts/store-artwork.py` draws A in Chart and B in Night.
- **Not redone**: the store screenshots (and `a-paper/search.png`) and the README art still show the green app. They need
  new captures of the app (`docs/store/artwork/README.md`), then `python3 scripts/store-artwork.py [--lang all]`.
- **Stores** (2026-12-26): iOS 1.1.0 (3) replaced 1.0.0, which was still waiting, in App Review; it releases by itself
  once approved. App Store headers swapped in the 12 languages. Android 1.1.0 (3) sent to Play review for production,
  with the new icon and 12 feature graphics, labelled "AI-generated" like every screenshot (owner's call). Tags `offgrid-v1.1.0-ios-3` and `offgrid-v1.1.0-android-3`.
- Built as 1.1.0 (build 3 on both). **Nobody has looked at it running**: checked by types, lint, unit tests, contrast
  figures and the release builds only (owner's call: no simulators). Look at both themes on a phone first.
- The new texts in the ten languages besides English and Spanish are machine-translated.

### 2026-12-24 — Google Play is live: the site and the README say so

The Play listing is public (`com.deenod.offgrid`). On the landing page the Google Play button is now a link in all 13
languages (`GOOGLE_PLAY` in `scripts/site/build.mjs`), the line above the buttons names only the App Store (`soonAppStore`
in every copy file), and the two Android FAQ answers no longer say "coming soon" or "closed test". The App Store logo on
its button was cut off on the left and at the bottom (its frame was smaller than the drawing): it shows whole now.
Deployed to Firebase Hosting and checked live. Both READMEs link the listing, with their Google Play button and hero pill
redrawn (`scripts/brand/make-readme.py`). Not done: a native speaker's read of the twelve translated lines.

### 2026-12-21 — Android release builds drop unused resources

`app.json` (expo-build-properties) now sets `enableMinifyInReleaseBuilds` and `enableShrinkResourcesInReleaseBuilds`:
Play asks for both, and the plugin refuses the second without the first (minify was already on by default). Checked on an
arm64 release build on an Android 15 emulator, offline: all 22 images the JS asks for are in the APK, and setup, Home and
the map open without a crash. Not checked: downloads, navigation, the assistant with a model. No version bump, nothing sent.

### 2026-12-20 — npm vulnerabilities: 21 in the app and 2 in the alerts server, now 0

- App: `cross-spawn` (critical, Windows only), `node-forge`, `ws`, `terser`, `semver` and typescript-eslint updated within
  their ranges. Not `npm audit fix`: it also moves Expo and its native modules (expo-file-system, expo-modules-core).
- What's left had no fix in range, so `package.json` has `overrides`: `zod` 4 for `@expo/cli`, `glob` 15 and `minimatch`
  11 for Expo's build tools, `css-what` 8 for `css-select` (react-native-svg's CSS support, which the app doesn't use).
  They need Node 22.12+ (ES modules through `require`). At the next Expo update, try removing each one:
  `@expo/cli` 58.1.26 no longer uses `zod`.
- Alerts server: `websocket-driver` (critical; through firebase-admin's Realtime Database client, which it doesn't use) and
  `fast-xml-parser`. Deployed 2026-12-21 03:06 UTC with the rate-limit fix (functions only): healthy, no failed sources; no
  test push sent since.
- Checked against a copy with the old packages: in the iOS and Android JS bundles only `semver` changed (used by Reanimated and
  Worklets, +18 KB before minifying); same native fingerprint and `expo prebuild` output (random Xcode ids aside); tsc, lint, unit tests, i18n; the server's typecheck, tests and build.

### 2026-12-20 — CarPlay and Android Auto in the Trail look, day and night

- The car screens still had Nomad Pocket's dark look (black panels, signal yellow route, destination and maneuver
  symbols; Android Auto a blue route and a red destination). Now the phone's: by day the Maps tab's light map on
  `mapBg`, the route blaze orange on a `surface` casing, the destination an orange dot in an orange ring, the user
  `#2563EB`; the maneuver panel is the ink block, each symbol white on an orange tile, as the phone's banner beside
  the map. At night (the car's own day/night) the dark flavor on `ink`, an ink casing and a brighter orange
  (`#EA580C`, 4.1:1 on ink; the day orange has 2.8:1). The speed badge follows too.
- `carplay.ts` sends a light and a dark style (it sent the dark one for both). The app is light only in Info.plist,
  which the car's window could inherit: the window now takes its style from `CPSessionConfiguration.contentStyle`.
- Checked: tsc, lint, unit tests; on the CarPlay simulator (Xcode 26.5, iOS 26.5, Andorra) the trip preview and
  turn-by-turn in both looks. The simulator's car always reports dark (it has no vehicle record to keep an Appearance
  choice in, and CarPlay's Settings opens blank), so the day shots came from a build forced to light, and the live switch was
  checked by calling `sessionConfiguration(_:contentStyleChanged:)` from lldb: the map went to day and back to night. CarPlay
  sending that call itself is still to see on a real car. Kotlin not compiled (no Android prebuild here). Both are off in
  1.0.0 (`with-carplay` `entitlement: false`, `with-android-auto` `enabled: false`): for a later release.
- `e2e/flows/carplay/car-00-prepare.yaml` fails: the onboarding subflow waits for "Continuar sin descargar", which is gone.

### 2026-12-20 — Store pages in 12 languages; Android Auto waits

- Store texts for ar, de, es, fr, hi, ja, ko, ru, tr, ur, zh in `docs/store/locales/` (`python3 scripts/store-locales.py`
  checks the store limits). Not yet read by native speakers. In App Store Connect and Play for all 12.
- `scripts/store-artwork.py --lang xx|all` draws the localized artwork from `docs/store/screenshots/<lang>/`.
- The alerts-server sentence no longer says the grid square is all the server knows: of the position, it is.
- Android Auto off in 1.0.0 (`app.json`), as `docs/ANDROID_AUTO_PLAN.md` says: it goes on once the app is live on Play.

### 2026-12-20 — Offgrid 1.0.0: first release prepared

- Version 1.0.0, iOS build 1, Android versionCode 1. English is the fallback language of the system's own texts.
- First aid, medical archives and health answers are on for Android too (`src/lib/health.ts`): the Play account is an
  organization's. Rules in `docs/ANDROID_PLAY.md`; the E2E flows that expected Android without them changed.
- Store pages: `docs/store/listing-1.0.0.md`. CarPlay isn't claimed: our team has no entitlement for it.
- `docs/RELEASE.md` is about Offgrid now (team, names, signing, tags).

### 2026-12-20 — Store artwork A and B, and the iPad's Home upright

- App Store images in two sets: A "Paper" for the launch, B "Night" to test against it. `scripts/store-artwork.py` makes
  them from the app's own screens; sizes, the test plan and what each image says are in `docs/store/artwork/README.md`.
  The Paper icon is the app's; the Night icon ships inside as an alternate, for the icon test.
- Home's tiles on an upright iPad grew to the height of the window. They stop at 360 and 170 pt (more with larger text).
  Seen on an iPad Pro 13" simulator; on its side nothing changes.
- The earthquake card said "coveruntil". The other English cards have no words run together like that.

### 2026-12-20 — Offgrid is the only name

- Offgrid is the only name in what people read (the guide's notes and credits, in every language), in the code, the
  native modules (`modules/offgrid-*`), the build variables (`OFFGRID_*`) and the docs. The licence credit stays.
- The database file is `offgrid.db`.
- "Report answer" and the security contact go to support@deenod.com.
- Seen on an iPhone 18 Pro simulator with a full kit: its 18 downloads and 4 messages were still
  there, Home at 6/6, the guide, emergency points and a route in Honolulu. Not seen on Android.

### 2026-12-20 — Android: a map sheet opened from another tab no longer stays a sliver

- Home's "Emergency services nearby" opened the Maps tab with only a strip of its sheet showing, and the setup's map
  download opens the same way. react-native-screens sizes a sheet once, as it is created, from its stack's height, and
  a tab still hidden has none (4.30.0; the same code on its main branch). `openFromTab` (features/maps/open-sheet.ts)
  opens the map first and the sheet once the map is in front and has a size. Use it for any new link to `/maps/…` from
  another tab. iPhone goes as before.
- Seen on an Android phone screen: the sheet four times in a row, with Maps never opened, opened before and left with
  its sheet open; back to the map; the country download from Home's list. Not seen: the two links in the assistant's
  map answers, which use the same function.

### 2026-12-20 — Side bar and two columns on iPad, Android tablets and folding phones

- On a wide window the tab bar stands at the side, with Downloads and Settings at its foot, and the screens use two
  columns (docs/STYLE_GUIDE.md, "Wide screens"). `lib/window-core.ts` (tested) decides by the window's size and the
  fold, which the new module `offgrid-fold` reads. Half open on a table: a guide card one step at a time, and a trip with
  the map above and its directions below.
- Seen running: iPad Pro 11" on its side and upright, turned in the middle of a trip; an Android tablet (1280 × 800 dp)
  both ways; an Android foldable open, turned, half open and closed; iPhone Duo (simulator) closed, half open, open and
  turned, with a trip carried over as it opened and then half open on a table.
- iPhone Duo keeps its camera and clock in a strip down the right side (an 84 pt right inset, no top one). It covered
  the settings button on Home, text in the setup and the map's first buttons. `components/screen-layout.tsx`, the
  `screenLayout` of every stack, keeps screens clear of it, measured where each one really is; the map runs under it and
  moves only its buttons and cards. Seen since on an iPad on its side and an Android phone. **Not seen yet with that
  wrapper: an ordinary iPhone**, and the Library on the Duo.
- Bugs found on the way, on phones too:
  - Home kept the old emergency number after a change of country until a restart: the React Compiler caches a call
    without arguments for good. `emergencyNumber()` now gets the two countries it depends on.
  - A link from another tab into a tab not opened yet (Home's "Emergency services nearby", its readiness rows, the
    guide, the assistant's map answers, the search) left its page as the tab's only one, with no way back to the map
    or the Library. They pass `withAnchor: true`, and Maps, Library and the assistant set
    `unstable_settings.anchor`.
  - Android: the model button in the assistant's header had square corners. Home's drawn map stopped short of the
    tile's right and bottom edges.

### 2026-12-20 — Alerts server: the rate limit can't be dodged

- The limits per IP read `req.ip`, the first `X-Forwarded-For` address, which the caller writes: a new made-up address
  each time had no limit. `callerIp()` takes the last one, which Google's front end appends (checked on the deployed
  server, on both its URLs); IPv6 counts by /64. Deployed and tried live: 63 requests with 63 made-up addresses, 60
  let through, then 429.
- The whole pushed history (541 commits, branches, tags) searched for keys: none, nor the real APNs, test-push or
  Firebase values.

### 2026-12-20 — Setup counts only the steps it shows; "Complete" leads to what is missing

- With official alerts already on, a second run of the wizard went from step 3 to 5 of 5. The step isn't counted now
  (4 steps). With everything already downloaded, the last step no longer talks about completing the downloads.
- Home's "Complete" always opened the wizard, also with only the family plan and the emergency bag missing, which the
  wizard can't fill in. `features/home/complete-core.ts` (tested) sends each case to its own screen.

### 2026-12-20 — Android's health gate in the app's other ten languages

- `isHealthQuestion` read Spanish and English only, so on Android a health question in the other ten reached the model. It now reads
  them too (`features/assistant/health-terms.ts`). On 1,000 questions written blind to the terms: 360 of 400 health ones caught (10
  before), 27 of 600 ordinary ones refused by mistake. The terms were fixed on those afterwards and all but one pass; they are the
  test now (`fixtures/health-questions.json`), so measuring again needs new questions.
- "Pain" (bread) and "enfermé" (locked in) no longer count as health in French: they matched the English and Spanish words.
- Typed questions on Android search the guide's cards again, except when the model's English keywords are about health.
- On iOS the same questions now get the "not medical advice" note in the prompt.

**Pending:** not tried on Android or with a model; no native speaker has read the terms. Seen, not fixed: in Spanish, water purification tablets
("pastillas potabilizadoras") and the gold rush ("fiebre del oro") count as health questions.

### 2026-12-20 — The assistant reads the guide in the app's other ten languages

- A question that isn't a vital one now searches the guide's cards in the app's language, then the English ones (by the English
  keywords the model writes, `query_en`). Suggested questions go straight to their card, in English where the language has none.
  Typed ones: 107 of 116 test questions (suggested ones included) get the right card among the two given to the model; 3 of 49
  off-topic ones get one.
- A vital card that is only in English is never given to the model to translate; the question gets that card
  as it is, under the line saying it's in English, also with a model ready (owner, 2026-12-20; until now only without one). Those
  patterns are looser: 3 of 234 ordinary questions open one that isn't the best card (Turkish "earthquake bag" → earthquake).
  "Search my library" under it asks the model, when something is downloaded.
- "Not in your library", "no library yet" and "no health answers" in the other nine languages, machine-translated. An answer that
  opens by saying the library has nothing is cut in all of them.
- The prompt names the language to answer in: it said "always answer in English", and French questions with "que" got the Spanish one.
- Passages in Chinese, Japanese, Korean, Hindi, Arabic, Urdu and Russian count their real size in the model's window.

**Pending:** not tried with a real model (Apple's was unavailable on the Mac, no `llama-server`) or in the app. Outside es/en, checked and left as it is:
- Map questions: none of 50 typed ones is understood, and a model's map call is dropped too (`intentFromModel` wants es/en words).

### 2026-12-20 — Guide and assistant: nested bullets on their own indented lines

`parseMarkdown` had no sub-lists: under a numbered step they were glued into its paragraph ("6. Compressions…: - Baby…
- Child…"), under a bullet they came out at the same level. A list item now carries its nested lists (any depth, also
after a blank line, as models write them), drawn indented by `ui/Markdown.tsx` and indented in the copied text. No card
touched: over the 722 card texts only the 62 with nested bullets change, and only in layout (same words). Seen on an
iPhone 18 Pro simulator in English: the child and adult CPR cards, and the child one as an assistant answer. Not looked at
in a right-to-left language, in a model's own answer or on Android.

### 2026-12-20 — Emergency guide in Chinese, from official sources only

- 70 of the 202 cards, 26 of them vital, the most of any added language: 48 from Chinese editions by US, Australian and Finnish
  bodies, 22 from Taiwan's ministries and fire services, converted to Simplified characters (the card says so). First `high-rise-fire`
  outside es/en. No native speaker or medic has read them. Sources: `docs/guide-sources/zh.md`; what to check, left out and
  missing: `docs/guide-review/zh.md`.
- Missing on purpose (no usable source, or it conflicts with the English card): `cpr-child`, `choking-infant`, `drowning`,
  `hypothermia`, `tourniquet`, `poisoning` and 44 other vital cards stay in English.
- Owner to confirm: EPA's "non-commercial" wording (9 cards), Taipei fire service's two notices (7) and Taiwan's defence site (2).
- Australia's 000 in a Chinese card becomes the local number; "4,000毫克" is left alone.
- A baby choking never opens the adults' card in a language that has one: it gets the babies' card, in English if need be.
- Country names in Chinese in the picker, Settings and map titles (`name.zh` in `regions.json`, from Unicode CLDR); the other added
  languages still show them in English. Searching a country in Chinese works.
- Environment Canada's strings in Chinese.
- The assistant's fixed answers ("not in your library", "no library yet", no health answers) in Chinese; seen in English on the
  simulator.
- Looked at on an iPhone 17e simulator (Release): setup, Home, Maps, emergency sheet, Library, Settings, alerts, guide, assistant.

- Guide, desk check of the 26 vital Chinese cards (not by a clinician) and of the licences: burns no longer says to soak for
  30 min without a limit, babies-heat lists fits and loss of consciousness, and the 18 cards under Taiwan's open data licence
  carry the full attribution it requires (`docs/guide-review/zh.md`, `docs/guide-sources/zh.md`).

**Pending:** a clinician's read of the vital Chinese cards; EPA's terms outside the US (every language). Beyond es/en the assistant doesn't
read map questions.

### 2026-12-20 — Simplified Chinese (简体中文), the 12th language

- Interface (12 namespaces), iOS permission prompts and the catalog's 281 texts, code `zh`. Machine-translated; what a
  native speaker should check first: `docs/i18n-review/zh.md`.
- A phone in Traditional Chinese gets it too, rather than English: iOS doesn't match `zh-Hant` to `zh-Hans`, so
  `app.json` lists both, with the same strings. The vital-question patterns also read Traditional characters.
- PingFang SC named on iOS, so Chinese never takes Japanese glyph shapes; Android uses the system font.
- Directions: Valhalla has no Chinese, so `maps/directions-zh.ts` writes them, shown and spoken (zh-CN voice).
- Vital-question patterns for the 74 emergencies, each with a test, and 24 ordinary questions that must open no card.
- The alerts server words its pushes in Chinese too (`server/alerts/src/core.ts`), once deployed; the other eight languages
  still get English.
- In mainland China a guide card that isn't about health now gives 119, 120 and 110 (in English cards too): it said to call
  120, which only sends ambulances, for a fire.

### 2026-12-20 — Official alerts for Canada: Environment and Climate Change Canada

Phones in Canada got only GDACS's disasters; now they get ECCC's warnings, watches and statements, in the app and from
the push server, in English or French as published (`docs/ALERTS_PLAN.md`, "Canada: ECCC": the feed, licence, choices
and limits). The phone asks ECCC for its ~10 km square; alerts without an ECCC colour are listed without one. Along
the way: a French phone's pushes are written in French, and the detail says so when a service doesn't publish in the
app's language (it only did for Spanish and English). Checked: unit tests on a real sample (phone and server), and the
server's fetch against the live feed (440 regions, 262 KB stored, 3 KB when nothing changed). Seen on an
iPhone 17 simulator (Release, English) placed in Newfoundland: Home, the list and a detail, with three live alerts.
**Not seen on a phone, as a notification, in French or on Android, and not deployed.** `site/privacy.html` (es + en)
already says that ECCC gets that square: publish it before the app build that has this. The store listing can name
ECCC too.

### 2026-12-20 — Setup stays put when a language reloads the app

Picking a language in another script during setup flashed white, showed Home and slid setup back up. On the first run
setup is now a plain screen that opens under a cover in the app's paper colour (`app/_layout.tsx`), and `app.json`'s
`backgroundColor` (expo-system-ui) colours the restart itself, so it needs a new native build. Seen on an iPhone 17
simulator, English to Arabic and back, through to Home and a relaunch. Not tried on Android. Seen on the way, not
fixed: "Continue without downloading" is cut off on its button in English.

### 2026-12-20 — Assistant: the guide's English card where a language has none

With no model ready, "wie geht wiederbelebung" got an English "I need a model". Now every vital card is answered in all nine
languages: the language's own card if there is one, else the English one under a line saying so (`englishVitalCard`; the terms
are in `guide/english-terms.ts`, card by card, the particular before the general). Any other question gets the "needs a model"
reply in the app's language. With a model ready nothing changes: it answers in the person's language. A test asks for every
card in every language that lacks it, and ordinary questions that must open none. A question about what something costs opens
no card either. The patterns are ours; no native speaker has checked them. Seen on the simulator: CPR in German, burns in Arabic, a snake bite in Turkish and an electric shock in Russian.

### 2026-12-20 — Map search: "strasse" finds "straße", and an address with its town

- Found testing Germany from our own packages (3-part map and routing pack: joined files match the published sha-256,
  app memory ≤ 410 MB, Berlin–Munich routes by car). "Leopoldstrasse" found nothing and neither did "Leopoldstraße 50 München".
- `ftsQuery` asks for the "ss" and "ß" spellings of each word and `rankKey` compares with "ss"; `splitTown` +
  `hitsInTown` read a town at the end of an address, in any country. Query side only: no re-indexing, no new packs.
- Text after the town is read too ("…, München 80802, Germany", "…, London NW1 6XE, UK"), and a town alone with its
  postcode or country ("Madrid 28014"). Fixed on the way: "221B Baker Street" was looked for in the village of Street.
- Checked under Node with the app's importer and `searchPlaces` on the published Germany + UK search files (26 M house
  numbers): the addresses are found, 12–250 ms on a Mac; plain searches as before except for the "ß" matches.
  Not checked on a phone.
- Open: towns of one name ("Hauptstraße 5, Neustadt, Hessen") give one of them, by importance and distance; the state
  or postcode typed isn't used to choose.

### 2026-12-20 — Guide and assistant looked at in the app's other languages

Release build on the iPhone Air simulator: Arabic and Urdu (Home, guide, cards, assistant), a Hindi and a Japanese card,
the assistant in Korean, French and German. Fixed: English cards read left to right inside the Arabic/Urdu app; the
quote bar, text field alignment and "go to Library" arrow follow the direction; Urdu no longer cut off in badges, the
chat field and source chips. The UK's 999 (heat stroke in ar, hi, ur) becomes the local number as 911 already did, with
a note. A card answer typed with no model installed was hidden between the model banner and the keyboard, in every
language: the keyboard now closes first.

**Pending:** Russian and Turkish screens and Android not looked at.

### 2026-12-19 — Assistant: vital cards in the app's other languages

A question in the app's language that names an emergency ("地震のときは?", "집에 불이 났어요") is answered with that language's
official card, word for word and with no model, as in es/en. Strict on purpose (`features/guide/vital-terms.ts`): a symptom
alone, getting ready, or a baby who isn't breathing goes to the model. With no model installed the empty chat suggests only
questions a card answers. Tested on the suggested questions of the nine languages plus paraphrases and near misses; the
patterns are ours and no native speaker has checked them. Where a language lacks the card (CPR in fr, de, ru…), nothing changes.

### 2026-12-19 — Emergency guide in nine more languages, from official sources only

248 cards in ko 44, ar 38, ru 38, fr 37, ja 36, hi 24, de 20, ur 7 and tr 4 (of 202; 53 of them vital), copied or
excerpted from texts that public bodies published in that language under a licence that allows a paid app; nothing
translated by us. The rest of the guide shows in English. Sources and verdicts: `docs/GUIDE_SOURCES.md`; per language,
what was left out and what a medic should check: `docs/guide-review/`. `high-rise-fire` stays in English everywhere: no
usable source says to leave by clear stairs (owner's rule). The guide screens show the app's language, and the Arabic
source's backwards "1-1-9" becomes the local number. `guide.json` grew from 1.5 to 2.4 MB.

The cards ship without waiting for a native speaker's review (owner's decision); none has read them yet.

The ten
es/en cards `check-sources.mjs` lists as missing sentences were compared with fresh copies of their sources: eight are
extraction artefacts (page breaks, ligatures, our checker dropping the source's own brackets, a dose table),
`winter-storm.en` now has Ready.gov's current wording, and `shelter-in-place.en` keeps the five lines on sealing a
room that Ready.gov dropped from its English page (its Spanish page still has them).

### 2026-12-19 — Languages: "Complete" button, launch in the wrong direction

- Home's readiness button said "Completed" in fr, de, tr, ar, ur and ja: "Complete" was read as a state. It's the
  action now. Hindi's map tile uses मैप on its button too, as everywhere else.
- A launch whose layout direction didn't match the language reloaded while the app was still loading, and closed it
  (seen once, with the saved language edited by hand). The root layout reloads once mounted instead, once per
  mismatch (`src/i18n/direction.ts`, tested).
- On the iPhone 17e simulator that still closed 1 launch in 6 (a different crash, inside React Native): the reload
  landed while the app was being drawn. Now nothing is drawn before it, and it waits 400 ms (`src/i18n/reload.ts`);
  switching language in Settings goes the same way. 20 launches, Arabic to English and back: no crash, right direction
  each time. Not checked on Android.
- "Turn on alerts" was cut off in de and ru: "Einschalten" and "Включить" now. Home's map card grows with its text
  (Urdu's ran into the bottom edge).

### 2026-12-19 — Split floating tab bar

The ink pill with icon-only tabs hid where you were and what the other tabs were. The bar is now split: a light
capsule with Home, Maps and Library, always labelled (active in blaze), and a round ink button for the assistant
beside it. Same height (60 pt), so the snackbar offset holds; same testIDs, so the E2E subflows still tap them.

### 2026-12-19 — README in Offgrid's own style

The READMEs (en, es) open with art in the app's Trail look instead of the icon and shields: a paper hero with
the tent and wordmark, the headline and rounded label chips beside the ink tile with Home, our own "coming soon"
store buttons (ink tiles, no Apple or Google badges), and a strip of five screenshots of the new UI. Emoji left
the headings. `scripts/brand/make-readme.py` draws it all with the repo's fonts from `docs/readme/src` (rerun
after new screenshots); the buttons point to the site until the store listings exist. The GitHub repo left
its upstream's fork network (credits and GPL notices stay).

### 2026-12-19 — Country packages: first full build published

Every country is on DevMoodie/offgrid's releases: 237 routing packs and 258 maps (249 GB), each catalog file checked
against its release. 34 of the 261 country jobs failed at first because Geofabrik refused connections from some GitHub
runners for longer than the scripts' 12 minutes of retries; three reruns with only the failed ids (`countries=`) filled
them in. Expect the same on the monthly run: rerun the failed ids. Missing official points until their sources answer:
Australia's NHSD, Nova Scotia's hospitals, Castilla-La Mancha, Czechia's NRPZS.

### 2026-12-19 — Offgrid: country packages built and hosted on DevMoodie/offgrid

The app reads the routing and maps catalogs from DevMoodie/offgrid's releases (`REPO` in `routing-packs.ts`,
`country-maps.ts`; `scripts/e2e-serve.sh` too). The workflows were already repo-relative; the build scripts' user agent,
sent to Geofabrik, Overpass and the official registers, now names Offgrid and this repo. No secrets needed. Until the
first `country-packages.yml` run publishes `routing-index` and `maps-index`, the app has no country downloads. Hosting
limits and the mirror plan: `docs/PACKAGE_HOSTING.md`.

### 2026-12-19 — Offgrid's own UI: tent icon, floating tab bar, bento Home, onboarding, downloads, snackbar

So Offgrid has a look of its own (owner's call):
- **Icon**: an ink tent with a blaze door on paper (picked from Seedream takes, redrawn as vectors without the
  star); `scripts/brand/make-icons.py` and `components/TentMark.tsx` draw the same shapes.
- **Tab bar**: the native tabs are replaced by headless `expo-router/ui` tabs with a floating ink capsule
  (`components/TabBar.tsx`); the active tab is a blaze pill with its label. The bar sits under the screens, so the
  tab screens get a bottom inset of 0 and `Screen`/Home now clear the status bar themselves (native tabs used to).
  E2E taps the tabs by testID on both platforms (the old SF Symbol names); Android's position taps and iPad's label
  taps are gone.
- **Home** is a bento board: map tile (`home-map`), the emergency number as the blaze tile (`home-call`), nearby and
  first aid/guides, a readiness ring tile with Complete (`home-readiness`), the family plan, and an assistant tile
  (`home-ask`); the readiness rows stay below.
- **Onboarding**: "Step n of 5" with a segmented bar, an ink hero with the tent and wordmark, the welcome points as
  tiles, kit pieces as selectable tiles with a check (still `accessibilityRole="switch"`), an ink total card.
- **Downloads**: an ink overview card (`downloads-summary`) and each download as a tile with a progress ring.
- **Snackbar** (`showToast`): an ink bar with a blaze check that rises from the bottom, above the tab bar.
- Map controls, the map search bar and the catalog download buttons are rounded (no outlines).
Re-tapping the active tab still pops its stack to the root. Not run: the Maestro suite and an Android build.
- **App id** is now `com.deenod.offgrid` (owner's pick; the Firebase Android app and the alerts server's APNs topic
  use it): `app.json`, E2E flows and scripts, DEVELOPMENT.md and E2E.md. The old `com.devmoodie.offgrid` install is a
  different app on devices.

### 2026-12-19 — Nine more interface languages (fr, de, tr, ru, ar, ur, hi, ja, ko)

- Interface, iOS permission prompts (`locales/`) and catalog texts in 11 languages; machine-translated, each with a
  review file for native speakers (`docs/i18n-review/`). The emergency guide's cards stay Spanish/English, with a
  note in the guide; the assistant's prompts and map-command parser are Spanish/English only.
- Language pickers (onboarding, Settings) list every language in its own name. The launch language is read from the
  saved settings before anything renders (`src/i18n/index.ts` `bootLanguage`): fonts and layout direction follow it,
  and a change to another script or direction reloads the app.
- RTL for Arabic and Urdu (`I18nManager.forceRTL`); chevrons follow the reading direction (`ChevronForward`/`Back`),
  turn and bearing arrows don't.
- Fonts per script (`src/theme/tokens.ts`): Space Grotesk lacks Cyrillic, so Russian uses IBM Plex Sans; Japanese
  (Hiragino on iOS), Korean, Hindi and Arabic the system fonts; Urdu Noto Nastaliq Urdu (bundled for Android, built
  into iOS). Taller lines for Devanagari, Arabic and Nastaliq; no uppercase or tracking where there is no case;
  uppercase labels follow the app language (Turkish İ), in `<Text>`.
- Directions and the navigation voice follow the app language where Valhalla has it (all but Urdu).
- `check:i18n` compares every language with English, plural keys in each language's CLDR forms (Spanish gained
  `_many`).

### 2026-12-19 — Rebrand to Offgrid, Trail theme

- The fork is **Offgrid** (`com.devmoodie.offgrid`, slug and URL scheme `offgrid`, native project `Offgrid`): app name,
  permission strings, every user-facing app name (en + es), the assistant's persona, Credits (Offgrid first, the
  original copyright and the fork credit kept in Settings › About and the app credit's note), source URL
  `github.com/DevMoodie/offgrid`, Overpass User-Agent, podspec homepages, E2E app id and deep links. Not touched here (other sessions): alerts server ids and UA, the routing/map
  pack repo (`REPO` in `maps/{routing-packs,country-maps}.ts`), `site/`, workflows.
- **Trail theme** (design canvas "Trail screens"): light only (paper `#EEEFE8`, tiles `#E1E4D9`, ink `#1D2B22`, blaze
  `#C2410C`, sage `#5E7A5A`, map ground `#E4E7DC`), Space Grotesk 400/500/700 + IBM Plex Mono, rounded tiles and pill
  buttons. Home: "offgrid." wordmark, ink emergency card
  with a 72 pt number and a blaze Call pill. Chat: ink user bubble, blaze send. Map: light basemap on the Trail ground.
- New icon and splash (contour rings around a blaze summit), `scripts/brand/make-icons.py` now Pillow only.
- Privacy URL in Settings points at `https://offgrid-58547.web.app/privacy.html` (Firebase Hosting). README and README.es rewritten for Offgrid (coming-soon store placeholders, no screenshots or donations, $3.99 one-time); `.github/FUNDING.yml` deleted.

### 2026-12-19 — Alerts server: moved to Offgrid's own Firebase project (`offgrid-58547`)

The alerts server lives in Offgrid's own Firebase project: `server/.firebaserc`, both alerts workflows, the
deploy setup script (repo `DevMoodie/offgrid`), the app's default `ALERTS_API`
(`https://europe-west1-offgrid-58547.cloudfunctions.net/api`), the sources' User-Agents (`OffgridAlerts/1.0`,
`Offgrid/<version>`, contact the repo) and the local secrets folder (`~/.offgrid/secrets/`). Region stays
`europe-west1`. `alerts-health.yml` now waits for `GCP_DEPLOY_SA` like the deploy, so the fork doesn't fail twice an
hour before the server exists. Checked: `npm run check` (13 tests), and the functions + Firestore emulators under
`demo-offgrid-alerts` (health 503 with no poll, register 200/400, alerts 200, test-push 401, unregister 200).
**Deployed** by the owner on 2026-12-19 and healthy since 22:13 UTC: `api` and `poll` in `europe-west1`, Firestore
`(default)` in `europe-west1` (first created in the US by mistake, recreated while empty), secrets `APNS` and
`TEST_PUSH_SECRET` at version 1, polling every minute with AEMET, USGS, EMSC and GDACS read (one GDACS
request failed on 2026-12-20 and the next one worked); test-push without the secret gives 401. App ID
`com.deenod.offgrid` registered with Push and Time Sensitive Notifications. The APNs key is an existing
team-wide one (sandbox + production) shared with another app: revoking it stops Offgrid's iOS pushes too.
**iPhone push confirmed end to end** on 2026-12-20: the owner's iPhone registered and the `/v1/test-push` notification
arrived on it. Still to do: the same on Android (FCM, untested) and, optionally, deploys from GitHub (`GCP_WIF_PROVIDER` and `GCP_DEPLOY_SA` unset). `alerts-health.yml` is on since 20 December.
`BUNDLE_ID` (the APNs topic) is `com.deenod.offgrid`, the app id the owner chose (the Firebase Android app too); `fcm-env.mjs` reads the console's
`google-services.json` as is.
