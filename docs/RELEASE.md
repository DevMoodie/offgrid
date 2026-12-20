# Release

How Offgrid gets to the App Store and Google Play. Builds are made and uploaded locally: `xcodebuild` for iOS, a signed AAB
from Gradle for Android (no EAS). Store texts and form answers: `docs/store/listing-1.0.0.md`.

## Identity

| | |
|---|---|
| App name | Offgrid (store name: Offgrid: Offline Survival Kit) |
| Bundle id / package | `com.deenod.offgrid` |
| Apple team | `4LVL647LQT` |
| Price | $3.99, one time, on both stores |
| Google Play account | an organization's, so medical content is allowed (`docs/ANDROID_PLAY.md`) |
| Website (landing, help, privacy) | https://offgrid-58547.web.app (`site/`) |

## Versions

Everything lives in `app.json`; `ios/` and `android/` get it from `npx expo prebuild`.

- Marketing version: `expo.version` (currently **1.0.0**; `package.json`'s `version` equal).
- iOS build number: `expo.ios.buildNumber` (currently **"1"**). Bump it for every upload.
- Android: `expo.android.versionCode` (currently **1**). Bump it for every upload.

| Version | iOS build | Android code | State |
|---|---|---|---|
| 1.0.0 | 1 | 1 | first release, in preparation (2026-12-20). Nothing is sent to review without the owner's go-ahead |

Offgrid starts again at 1.0.0. Nomad Pocket's own version history, up to 2.5.1 (the code Offgrid forked), is in this
file's git history before 2026-12-20; its tags `v1.x` to `v2.5.1` are in the repo. Offgrid's tags are
`offgrid-v<version>-ios-<build>` and `offgrid-v<version>-android-<versionCode>`.

## Before uploading

Archive from a tree that holds exactly the commit: Metro bundles whatever is in the working tree,
so another session's uncommitted edits ship too (build 17). With other work in the checkout,
archive from a clean `git worktree` of the commit (`npm ci`, `OFFGRID_STORE_BUILD=1 npx expo prebuild --platform ios`).

1. `npx tsc --noEmit && npx expo lint && npm test && npm run check:i18n` and
   `node scripts/licenses.mjs --check` (the Credits screen data is current).
2. `npm run e2e -- --build` (smoke). Before an App Store submission also
   `npm run e2e:full` and `npm run e2e:ipad` (look at the iPad screenshots), and the
   Android tour if shared code changed (`docs/E2E.md`).
3. Bump `ios.buildNumber` (and `android.versionCode`) always, `version` (+ `package.json`)
   for a new marketing version; then `OFFGRID_STORE_BUILD=1 npx expo prebuild` (+ `pod install` if it
   regenerated `ios/`; see the store prebuild note below) and check `CFBundleVersion` in `ios/Offgrid/Info.plist`.
4. Update `docs/PROGRESS.md` (log entry) and the table above.
5. After the archive, check the generated `Info.plist` of the archived app: the localised
   location string (from `locales/`) is there, and no dev-launcher keys leaked in (`exp+` URL scheme,
   `RCTMetroPort`, `NSAllowsLocalNetworking`, `NSBonjourServices`).
6. **Tag every store build** (`offgrid-v1.0.0-ios-1`) on the
   commit it was built from and push the tag, so the corresponding source is identifiable (GPL
   section 6). Do it right after the upload.

**Store prebuild.** The generated `Info.plist` and the main `AndroidManifest.xml` are shared by Debug and
Release, so a plain prebuild carries the dev client's leftovers. `plugins/with-store-build.js` removes them
when `OFFGRID_STORE_BUILD=1` (iOS: the `exp+offgrid` URL scheme, `RCTMetroPort`, `NSAllowsLocalNetworking`,
`NSBonjourServices`, `NSLocalNetworkUsageDescription`; Android: the `exp+offgrid` intent-filter scheme;
the `src/debug` manifest only applies to debug builds). Use it for every archive that goes to a store, and
**never** for dev builds or `npm run e2e`: the E2E Release builds read their manifests over plain http from
localhost (`scripts/e2e.sh`), which needs `NSAllowsLocalNetworking`. Switching between the two needs
`npx expo prebuild --clean`, because prebuild merges into the existing `ios/`.

## Upload to App Store Connect (iOS)

```bash
AUTH=(-allowProvisioningUpdates)   # the Apple account signed in to Xcode; there is no API key

xcodebuild archive -workspace ios/Offgrid.xcworkspace -scheme Offgrid \
  -configuration Release -destination 'generic/platform=iOS' \
  -archivePath ios/build/Offgrid.xcarchive -packageAuthorizationProvider netrc \
  DEVELOPMENT_TEAM=4LVL647LQT CODE_SIGN_STYLE=Automatic "${AUTH[@]}"

cat > ios/build/ExportOptions.plist <<'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>method</key><string>app-store-connect</string>
  <key>destination</key><string>upload</string>
  <key>teamID</key><string>4LVL647LQT</string>
  <key>signingStyle</key><string>automatic</string>
  <key>uploadSymbols</key><true/>
  <key>manageAppVersionAndBuildNumber</key><false/>
</dict></plist>
EOF

xcodebuild -exportArchive -archivePath ios/build/Offgrid.xcarchive \
  -exportOptionsPlist ios/build/ExportOptions.plist -exportPath ios/build/export "${AUTH[@]}"
```

`signingStyle automatic` matters: there is no distribution certificate in the keychain,
and without it the export fails with `No "iOS Distribution" signing certificate`; with it
the signed-in account gets a cloud-managed one. Everything goes under `ios/build/` (gitignored with `ios/`). After processing (~10–30 min) the build
appears in TestFlight. Export compliance is answered by `ITSAppUsesNonExemptEncryption =
false` in `app.json`.

## TestFlight

Internal group "Equipo" has access to every build; the owner is its tester. No external
testing so far.

## App Store listing

- Texts, privacy label, age rating and review notes: `docs/store/listing-1.0.0.md`.
- **The owner looks at the page and says when it is sent to review.**
- The App Store Connect API cannot create apps or edit privacy labels: those need the web page.
- In-app requirements already met: Settings links to the privacy policy
  (`PRIVACY_URL` in `src/app/settings/index.tsx`) and to Credits & licenses; the assistant
  shows an AI / health disclaimer; medical archives show "information, not medical advice" (also
  Explore and imported archives, by a heuristic, `library/medical.ts`); the map shows the
  OpenStreetMap credit.

### Screenshots

Offgrid's own App Store images (two sets, A and B, with their icons) are in `docs/store/artwork/`: see its README. The
rest of this section describes Nomad Pocket's older pictures.

Raw simulator captures go to `docs/store/screenshots/<lang>/<iphone|ipad>/NN-name.png`
(gitignored). `python3 scripts/store-screenshots.py` adds the headline (captions in the
script, es + en) and writes `docs/store/marketing/<lang>/<device>/` at App Store sizes:
iPhone 1320×2868 (iPhone 17 Pro Max simulator), iPad 2064×2752 (iPad Pro 13-inch).

Google Play (Android): `android` captures from an emulator (pixel_6 AVD `Nomad_Shots`, 1080×2400, SystemUI demo
mode for the status bar) composed at 1080 × 1920 (Play refuses a long side over twice the short one); same
eight screens and kits as iOS (2026-10-29), assistant with the downloaded Qwen3.5 2B. The script also writes
Play's 512 px icon and the 1024 × 500 feature graphics (`docs/store/play/`).

Current set (2026-11-03, for 2.0.0; texts in `docs/store/listing-2.0.0.md`): home, emergency, navigation,
emergency guide (`04-firstaid`: the guide's index), assistant, family plan, library, kit (iPhone only). Frame
"D", the owner's pick: the whole frame signal yellow, black Chakra Petch headline, black phone; the header keeps
the room of a two-line headline so every phone sits at the same size, and the iPad takes smaller type. Spanish
shots use the Spain kit in Madrid, English ones the US Northeast kit in New York, each on an iOS 27 simulator in
that language and region (iPhone 17 Pro Max, iPad Pro 13-inch M5), without the complete Wikipedia (a small
edition instead, to keep the downloads short). Fictional family plan and a full emergency bag are written straight
into the kv-store (key `prepare`, app closed). Navigation: a route started from a fixed point and
`simctl location start --speed=…` along it (Madrid: Castellana to La Paz, 50 km/h with the limit sign; New York:
1st Avenue), with the status bar clock set to match the arrival time. The assistant answer is a non-guide
question with "Usar mi biblioteca" on (the suggested questions land on guide cards by design); the iPads reuse it
from the history. Screens with the map (`navigation`, `emergency`) get "© OpenStreetMap contributors" under the
phone from the script. How they were made: a store Release build for the simulator with the real catalogs (no
`EXPO_PUBLIC_*_MANIFEST_URL`), the kit downloaded once per language and cloned into the iPad's app container
(`cp -c` of Documents and Library/Application Support into a fresh install), `simctl status_bar` at 9:41, `axe`
taps and pasted text (`simctl pbcopy` + Cmd-V: `axe type` can't type accents). Android captures (2026-11-03, same
yellow frame, `python3 scripts/store-screenshots.py android`): the same 8 screens on the `Nomad_Shots` emulator with
the store APK, without health content (`docs/ANDROID_PLAY.md`, section 8).

CarPlay shot (`09-carplay`, made 2026-11-04 for the next version after 2.2.0; not uploaded yet): the car screen
above and the phone on the same trip below, no overlap (the phone hid the car's estimates wherever it went). Raw
inputs per language and device: `09-carplay.png` (phone) and `09-carplay.car.png` (the car screen,
`xcrun simctl io <udid> screenshot --display=external`, 1600×960). Made on the CarPlay simulator (`NP-carplay-26`,
`scripts/carplay/carplay-sim.sh setup`) with a Release simulator build without `EXPO_PUBLIC_*_MANIFEST_URL`, the
country's map and routing pack fetched with curl from the catalogs and copied loose into `Documents/content/{maps,routing}`
(registered at startup), the trip started on the phone with Maestro (coordinates search, "Iniciar") and the app opened
on the car: Madrid, Príncipe de Vergara at O'Donnell towards the Gregorio Marañón ("Gire a la derecha hacia Calle de
Alcalá"); New York, 1st Avenue at E 16th St towards the Flatiron ("Turn left onto East 23rd Street", the device in
en-US). Pick a trip whose next maneuver is followed by a long stretch: when another maneuver comes close behind,
CarPlay's second row hides under the estimates at 800×480. `simctl status_bar … override --time` with the real time,
so the clock and the arrival agree. Only the Xcode 26.5 Simulator may be running: with Xcode 27's open too, the
External Displays menu can reach the wrong one.

## Website (landing, privacy, support)

`site/` is a static site on Firebase Hosting (below), deployed by hand. It holds the landing page in 13 languages (`index.html` in English at the root, `<lang>/index.html` for es, fr, de, ar,
ru, ja, zh-Hans, hi, ur, ko, tr, id; ar and ur right to left),
`privacy.html` (both languages, English first, also the support/privacy URL of both stores), `help.html`, `terms.html` and
`copyright.html` (modelled on deenod.com's; text in `scripts/site/copy/docs/<lang>.mjs`, translations at
`<lang>/help.html` etc., where Terms says the English text prevails), `404.html`, `sitemap.xml`,
`robots.txt` and `site.webmanifest`. "Trail" look (paper, ink green, blaze orange, contour lines): `style.css` (tokens,
self-hosted Space Grotesk and IBM Plex Mono in `site/fonts`, the document pages) and `landing.css`. No analytics and no third-party requests.

- **The landing page is generated:** edit the copy in `scripts/site/copy/<lang>.mjs` (en.mjs is the source; every file
  has its keys), the template in `scripts/site/build.mjs`, then
  `node scripts/site/build.mjs` (`--check` fails if `site/` is stale). Don't hand-edit `site/index.html`,
  `site/<lang>/index.html`, `site/[<lang>/]{help,terms,copyright}.html` or `site/sitemap.xml`. Old `/en/` URLs redirect to `/`
  (`site/firebase.json`).
- **Images:** `python3 scripts/site/images.py [--extra DIR]` turns the raw store captures
  (`docs/store/screenshots/<lang>/iphone/NN-name.png`, matched by name: home, navigation|route, emergency,
  firstaid|guide, assistant, library, kit, carplay; the car's screen from `NN-carplay.car.png` as `carplay-car`), then
  the captures only the page and the README show (`docs/site-captures/<lang>/iphone/`: `10-alerts.png`, the stand-in
  orange warning over Madrid of `scripts/e2e-alerts-feed.py` with the "(E2E)" label taken out, on the E2E build) into
  `site/img/screens/<lang>/*.webp` and draws the social cards
  `site/img/og-<lang>.jpg`, plus the README's screens (`docs/readme/<lang>/*.jpg`) and banner
  (`docs/readme/hero-<lang>.jpg`). A screen missing in one language falls back to the other; missing in both, the page
  shows the feature's icon instead of a phone. Rerun `build.mjs` after it.
- **Google Play:** when the listing is public, set `GOOGLE_PLAY` in `build.mjs` to the store URL and rebuild:
  the dimmed store button becomes a link (`APP_STORE` likewise). In both READMEs, swap the
  "Google Play: coming soon" line under the App Store badge for that badge, and update Status and the FAQ. Also drop
  "Próximamente / coming soon" from the Android FAQ answers.
- **Store buttons** are drawn in the Trail style (ink pills with the Apple and Google Play logos, wording from each
  store's localized badge) instead of the official badge artwork; Apple's and Google's badge guidelines ask for the
  official badges, so swap them back if a review or a store objects. Keep the trademark lines in the footer.
- **Hosting: Firebase Hosting**, project `offgrid-58547`, at `https://offgrid-58547.web.app` (no custom domain).
  `site/firebase.json` serves `site/` itself (config files and dotfiles aren't uploaded), with clean URLs, `/en` → `/en/`
  and cache headers; `site/.firebaserc` names the project. Nothing deploys on push: after rebuilding, run
  `cd site && firebase deploy --only hosting --project offgrid-58547` (logged in with `firebase login`). Try it first with
  `cd site && firebase emulators:start --only hosting --project demo-offgrid`.
- **Google Search Console**: domain property `nomad-pocket.app` (owner's Google account), verified by a `TXT @`
  `google-site-verification=…` record at GoDaddy: keep it or the property loses verification. Sitemap
  `https://nomad-pocket.app/sitemap.xml` submitted 2026-11-03 (read OK, 3 pages). After a big change to the
  landing, URL inspection › Request indexing speeds up the refresh.
- Keep the privacy policy in line with what the app does (no accounts, no analytics, no data leaves the device
  except content download requests and the catalog checks). Update its "Last updated" date whenever the policy
  changes, in both languages, and re-check the host list against `docs/ARCHITECTURE.md` (External services).
  The landing page's claims (0 accounts, ads, trackers, servers; 200+ cards, 100+ archives, 14 courses) must stay
  true too.

## Alerts server (Firebase)

`server/alerts` (docs/ARCHITECTURE.md, "Alerts server"). Deploy from `server/` after `npm run check` in
`server/alerts`:

```bash
cd server && npx firebase-tools deploy --only functions --project offgrid-58547   # + firestore:rules when they change
curl -s https://europe-west1-offgrid-58547.cloudfunctions.net/api/health          # ok: true, poll under 5 min old
```

`npm run build` (the predeploy step) also writes `server/alerts/data/emma.json.gz`, MeteoAlarm's region shapes for
matching, when it is missing: the first build needs the network (33 MB from MeteoAlarm's GitLab, cached in
`server/.zones-cache/`, outside the deployed folder). When MeteoAlarm's redistribution hub publishes a new geocodes file
(https://meteoalarm.org/en/live/page/redistribution-hub), bump `GEOCODES` in `scripts/build-zones.mjs`, run
`npm run zones` and deploy.

**Deploys from GitHub Actions** (owner's request 2026-11-12): `.github/workflows/alerts-deploy.yml` deploys on every
push to `main` that touches `server/**`, the alerts cores the server bundles (`src/features/alerts/{alerts,feeds,cap,
tar,present}-core.ts`, the fixtures its tests read) or `src/i18n/locales/*/alerts.json`, and on demand (Actions › Alerts
server deploy › Run workflow, `main` only). One deploy at a time (`concurrency`, a newer push waits). Steps: `npm ci`
in `server/alerts` (a `node_modules` link at the repo root lets the cores under `src/` find `fflate` without the app's
Expo install), the geocodes download cached by file name, `npm run check`, sign-in by Workload Identity Federation,
`firebase-tools@15.36.0 deploy --only functions --force --non-interactive`, then `/health` polled until a poll that
ran after the deploy finished answers ok (about 1–2 min; the job fails after ~5). A failure emails the owner. Pushes happen
22:00–08:00 (commit-hours hooks), so deploys do too. Firestore rules still go by hand (`--only firestore:rules`).
- **Google Cloud, set up once** with `scripts/alerts/setup-github-deploy.sh` (run in Cloud Shell by the owner; safe to
  run again): service account `github-deploy@offgrid-58547.iam.gserviceaccount.com` with only what a functions deploy
  needs (cloudfunctions.developer, run.admin, cloudbuild.builds.editor, artifactregistry.writer, cloudscheduler.admin,
  secretmanager.viewer: the deploy checks that `APNS` and `TEST_PUSH_SECRET` exist and never reads them,
  firebase.viewer, serviceusage consumer + viewer, and serviceAccountUser on the functions' runtime account and on
  `offgrid-58547@appspot.gserviceaccount.com`, which firebase-tools checks before any functions deploy);
  Workload Identity pool `github`, OIDC provider `github-actions` with the condition `assertion.repository ==
  'DevMoodie/offgrid' && assertion.ref == 'refs/heads/main'`, and workloadIdentityUser for that repo on the
  service account. No key file anywhere. A 403 naming a permission in a run's log means a missing role: add it to the
  script and run it again, never Editor.
- **Repo variables** (Settings › Secrets and variables › Actions › Variables; not secrets, they aren't secret):
  `GCP_WIF_PROVIDER` (`projects/<number>/locations/global/workloadIdentityPools/github/providers/github-actions`) and
  `GCP_DEPLOY_SA`. The script prints both. Without them the workflow checks and skips the deploy with a warning.
- The command above stays as the manual fallback (and for a deploy that can't wait for the 22:00 push).

The owner's Google account is logged in (`npx firebase-tools login` in Terminal). Secrets live in Secret Manager
(`npx firebase-tools functions:secrets:set NAME --data-file <file>`; local copies in `~/.offgrid/secrets/`).
Budget alert at 1 € a month on the billing account. `.github/workflows/alerts-health.yml` checks `/health` twice an
hour and fails (GitHub emails the owner) when the last poll is over 5 minutes old. A test push to a token:
`curl -X POST …/api/v1/test-push -H "Authorization: Bearer $(cat ~/.offgrid/secrets/test-push-secret)" -d
'{"platform":"ios","env":"sandbox","token":"…"}'` (`node scripts/alerts/fcm-send.mjs <token>` for FCM directly).

## Android (Google Play)

Policies, current state of the tracks, the health gate and the step-by-step release with Play Console's
gotchas: **`docs/ANDROID_PLAY.md`** (start there). This section keeps the build and signing details.

Nomad Pocket's history on Google Play (personal account, closed tests, the rejection over medical content) is in
`docs/ANDROID_PLAY.md`, sections 2 and 3.

**Signing.** Play App Signing holds the app signing key; we sign uploads with the **upload key** (PKCS12, alias `upload`,
certificate SHA-256 `BD:4E:69:60:…:E5:C9:41`). The key and its password are outside the repo, kept privately by the
owner with a copy elsewhere; the build reads them from the Gradle properties `OFFGRID_UPLOAD_STORE_FILE`,
`OFFGRID_UPLOAD_STORE_PASSWORD`, `OFFGRID_UPLOAD_KEY_ALIAS` and `OFFGRID_UPLOAD_KEY_PASSWORD`, given as
`ORG_GRADLE_PROJECT_…` environment variables. Never committed. A lost upload key can be reset from Play Console
(Setup › App integrity), which takes days. `plugins/with-store-build.js` signs release builds with it when
`OFFGRID_STORE_BUILD=1`, and a store release build without those properties fails. Builds without the
variable (dev, E2E) stay signed with the debug key, so a store build and an E2E build can't replace
each other on a device without `adb uninstall`.

**Build an upload** (from a tree that holds exactly the commit, as for iOS). The `fcm-env.mjs` line gives the
build the Firebase client config for the alerts push (kept out of the repo); without it Android just doesn't
register for push:

```bash
export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
eval "$(node scripts/alerts/fcm-env.mjs)"
OFFGRID_STORE_BUILD=1 npx expo prebuild --platform android --clean --no-install
(cd android && ./gradlew :app:bundleRelease)       # android/app/build/outputs/bundle/release/app-release.aab
```

Then check it: `keytool -printcert -jarfile <aab>` shows the upload certificate's SHA-256;
`bundletool dump manifest --bundle=<aab>` lists only the permissions the app uses (location, network,
notifications and boot for the kit reminders, microphone, vibrate: no `SYSTEM_ALERT_WINDOW` and no
storage permissions, which `android.blockedPermissions` in `app.json` removes); `bundletool build-apks`
+ `bundletool get-size total --dimensions=ABI` gives the download size (1.1.0: arm64 ~90 MB, x86_64
~66 MB; Play's limit is 200 MB). Upload the AAB in Play Console (internal test first), then tag the
commit as for iOS (`v1.1.0-23` is shared when the iOS and Android builds come from the same commit;
otherwise tag `v<version>-android-<versionCode>`).

**ABIs.** Only `arm64-v8a` and `x86_64` (`expo-build-properties` `android.buildArchs`): llama.rn
ships no 32-bit libraries, so a 32-bit phone would install an app whose assistant can't load. Play then
doesn't offer the app to 32-bit-only devices.

**Native libraries and 16 KB pages.** Play requires 16 KB page support (Android 15+ targets). Every
`.so` of the 1.1.0 build has 16 KB-aligned LOAD segments and the APK passes `zipalign -c -P 16`;
re-check after updating libkiwix, valhalla-mobile, llama.rn or MapLibre:
`llvm-objdump -p <lib>.so | grep LOAD` (alignment `2**14` or more).

**AI-generated content.** Play's policy asks for a way to report offensive AI output inside the app:
each finished answer has "Report answer" (flag icon, Android only: the App Store doesn't ask for it), which opens the user's mail app with the answer
(`features/assistant/report-core.ts`).

**TODO before any Play release** (owner decision 2026-10-26, details in `docs/PROGRESS.md`):
ML Kit GenAI (Gemini Nano) is removed and Firebase is kept out of the APK
(`plugins/with-android-no-firebase.js`; re-check it after an expo-notifications update), so the app
has no third-party analytics-capable SDK. The full transitive Android notice set is in Credits
(Android libraries, Android builds only) since 2026-10-28: `node scripts/licenses/android-deps.mjs`
(after `npx expo prebuild --platform android`) lists every Maven artifact of the release runtime classpath
with its POM licence into `scripts/licenses/android.json`, then `node scripts/licenses.mjs`; re-run both
after a dependency or SDK change. Since 2026-10-29 (owner's decision, option A) none of them is
proprietary: the five that were (Android SDK terms) are gone. play-services-location/base/basement/tasks
came only from expo-location (MapLibre adds them only with `locationEngine=google`, not set): Android
location is `modules/offgrid-location` and expo-location is out of Android autolinking (`package.json`).
`com.android.installreferrer` (expo-application, via expo-notifications; never called) is excluded by
`plugins/with-android-no-install-referrer.js`. The dex still names `com.google.android.gms.tasks` and the
referrer classes from code that never runs (expo-notifications' push token, expo-application's referrer):
R8 `-dontwarn`s them; check `./gradlew :app:dependencies --configuration releaseRuntimeClasspath | grep -i
'gms\|installreferrer'` is empty after an Expo update. The Data safety answers that match
`site/privacy.html` are in `docs/store/play-listing.md`.
