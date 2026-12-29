# Android on Google Play — policies, decisions and how to ship

Single entry point for anything about the Android build and Google Play: the rules we must keep, why
they exist, where each one lives in the code and the exact steps of a release. Written for the next session (human or agent) to work from without re-deriving anything.
Details that already live elsewhere are linked, not repeated:

| Doc | What it adds |
|---|---|
| `docs/store/listing-1.0.0.md`, "Google Play" | Every Play Console text and form answer (listing, App content, Data safety, content rating, release notes); other languages in `docs/store/locales/` |
| `docs/RELEASE.md`, "Android (Google Play)" | Upload key, AAB build commands, ABIs, 16 KB pages, notices |
| `docs/PROGRESS.md`, log | What was done day by day |
| `docs/E2E.md` | Android tour (`npm run e2e:android`, 4 flows) |

## 1. Hard rules (read before touching Android or Play Console)

1. **Health features are on, and declared.** Offgrid is published by an organization account, the only kind Play lets
   publish medical apps (owner's decision, 2026-12-20). `HEALTH_FEATURES` (`src/lib/health.ts`) is true on Android too.
   The Health apps declaration ("Emergency and First Aid", "Medical Reference and Education"), the content rating and
   the listing must say so. Section 2 keeps how a build without them works, for the day one is needed.
2. **`HEALTH_FEATURES` is fixed at build time, never remote.** Play forbids turning on, after review, features
   the declarations don't list. No server flag, no catalog field, no kv switch may bring health back on Android.
3. **No Google Play services, Firebase or other proprietary code in the APK.** libkiwix is GPL; the owner chose
   (option A, 2026-10-28) to ship no proprietary library next to it. A dependency that pulls
   `com.google.android.gms`, Firebase or the Install Referrer needs the same treatment as the current ones
   (section 3). Play's "automatic protection" (installer check) stays **off** for the same reason. Talking to the
   Play services already on the phone through intents, with only our own code in the APK, is a different case:
   `modules/offgrid-push` does it for alert push (spike GO 2026-11-12, `docs/ALERTS_PLAN.md`, "Android: FCM over IPC").
   It must keep no dependency at all; the `releaseRuntimeClasspath` check above stays empty.
4. **Never misrepresent the app to Google.** Declarations must match the binary, the listing and the screenshots.
   If the app changes (a new feature, a new permission, new data leaving the device), update the matching form
   (`docs/store/listing-1.0.0.md`) in the same release.
5. **Who does what in Play Console** (the agent drives Chrome, the owner decides):
   - The owner uploads AABs (files over 10 MB can't be uploaded by the agent's browser tool). When the owner is away and
     asks the agent to: split the AAB in 9 MB parts, upload each to a file input the agent adds to the page, join them
     there into a File (check its SHA-256 with `crypto.subtle`) and set it on Play's `.aab` input with a DataTransfer.
     A fetch from the page to a localhost server doesn't work: Chrome asks for local-network
     permission.
   - The owner accepts any terms, declarations or policies (IARC terms, Health apps checkboxes, app creation).
   - The owner clicks **«Enviar cambios a revisión»**. The agent prepares everything and says when it's ready.
   - The agent never enters passwords or keys and never changes account or security settings.
6. **`versionCode` grows with every upload** (`app.json` › `android.versionCode`), even for a build that never
   reaches review. Tag each uploaded build `v<version>-android-<versionCode>` unless iOS and Android share the
   commit (`docs/RELEASE.md`).
7. `android/` is generated (CNG): never edit it. Configure in `app.json`, `plugins/` and `modules/*`.

## 2. Health gate (`HEALTH_FEATURES`)

`src/lib/health.ts`: `HEALTH_FEATURES`. True on both platforms since Offgrid 1.0.0. The rest of this section describes a
build with it false, kept working for the day one is needed.

### What is off without health, and where

| Area | Behaviour without health | Code |
|---|---|---|
| Catalog | No `medicine` category, no resource with `medical: true`, no `subject: 'health'` course, no `zimgit-post-disaster_en` ("Después del desastre") | `features/catalog/health-core.ts` (`withoutHealth`, `FIRST_AID_ARCHIVES`; pure, tested), applied in `features/catalog/index.ts` |
| Explore (Kiwix OPDS) | Hides catalog health ids and anything `looksMedical` | `app/(tabs)/library/explore.tsx`, `features/catalog/index.ts` (`isHiddenHealthBook`), `features/library/medical.ts` |
| Home | Survival guides shortcut (`home-guides`, Tent icon) instead of first aid (`home-first-aid`); it opens the emergency guide without its health cards, which ends with a link to the Library's survival archives (`guide-more-library`) | `app/(tabs)/(home)/index.tsx`, `app/guide/index.tsx` |
| Readiness | Points to the survival category instead of medicine | `features/home/readiness.ts` |
| Onboarding | Welcome, guides and plan texts without medicine (`*NoHealth` keys) | `app/onboarding.tsx` |
| Plan | No health card (medication, allergies, blood type); hub text `hub.planEmptyNoHealth`; the PDF has no Health section, not even blank lines (`health` input of `planDocument`) | `app/(tabs)/(home)/prepare/{index,plan}.tsx`, `features/prepare/{document,share}.ts` |
| Emergency guide | Cards with `health: yes` (first aid, medicines, masks, the sick, coping, babies' feeding, disabilities) are neither listed, searched nor shown as answers | `features/guide/guide.ts` (`visibleCards`), `src/data/guide/*.md` front matter |
| Assistant | A health question gets a fixed reply with the emergency number; the system prompt forbids treatment and first-aid steps; suggested questions only for guide cards the build shows (no health ones, `features/assistant/suggestions.ts`); empty-screen disclaimer without health | `features/assistant/rag-core.ts` (`isHealthQuestion`, `noHealthAnswer`, `NO_HEALTH_NOTE`), `features/assistant/chats.ts`, `app/(tabs)/assistant/index.tsx` |

### What stays without health (and why it's allowed)

Emergency number per country and the call button; the map's hospitals and pharmacies (Play support: general
utility); the kit's health supplies (shopping list); Ready.gov and CD3WD archives; Wikipedia (general
encyclopedia, like the Kiwix and Wikipedia apps); the reader's "not medical advice" banner.

### Assistant details (the part most likely to regress)

- `isHealthQuestion(question)` is a word-prefix keyword match (`HEALTH_TERMS` in `rag-core.ts`, es + en, normalized without accents; `NOT_HEALTH` lists words that only look medical). It
  also catches emergencies that name no condition ("me he cortado", "swallowed bleach", fainting, choking,
  seizures…). Watch false positives: "vendaval", "corto leña", "potabilizo agua", "paint", "medición", "sangría",
  "picadillo", "burner" must stay **false** (asserted in `rag-core.test.ts`).
- The app's other ten languages are in `health-terms.ts`: regular expressions per language, every one tried on every question, with
  a `not` list for what only sounds medical. On 400 health questions written blind to it, it caught 360 (90%) and took 27 of 600
  ordinary ones (2026-12-20; 10 of the 400 before). The terms were then fixed on those questions, now in
  `fixtures/health-questions.json` and all passing: a new measurement needs new questions. No native speaker has read the terms.
- A typed question it misses can still reach the model there, with `NO_HEALTH_NOTE`. If the English keywords the model writes for the
  search name a health matter, it gets no guide card either (`extraGuideRanked` in `rag.ts`).
- On Android a health question it recognizes never reaches the model: `chats.ts` returns `noHealthAnswer(lang, emergencyNumber)`.
- Everything else gets `NO_HEALTH_NOTE` in the system prompt. Its wording matters: an earlier, broader one ("don't
  give health advice") made small models refuse water questions or append "see a doctor". The current one forbids
  only medical treatment and first-aid steps and says water, food, shelter, fire and hygiene are **not** health.
- **Changing the prompt or the terms → check with a real model**, not just unit tests: run `llama-server`
  (Homebrew) with Qwen3.5 2B/4B GGUFs and a small node script that imports `rag-core.ts` (`systemPrompt`,
  `buildRagUserMessage`, `isHealthQuestion`) and asks the same questions 3 times each with the old and new prompt
  (water, fire, a cut, a poisoning, in es and en). Expect clean water answers and no first-aid steps.

### Adding anything new about health, medicine or first aid

1. Gate it: `import { HEALTH_FEATURES } from '@/lib/health'` (pure `*-core.ts` modules take it as a parameter, as
   `systemPrompt(…, { noHealth })` does).
2. New catalog resources: tag them `medical: true`, category `medicine` or subject `health`, or add the id to
   `FIRST_AID_ARCHIVES` if it's mostly first aid under another category. Add a test in `health-core.test.ts`.
3. New copy that mentions health: add a `…NoHealth` i18n key in es and en for Android.
4. New assistant starters or prompts: no health topic on Android; re-run the model check above.
5. Run the Android tour (`npm run e2e:android`) and look at the changed screens on the emulator.
6. If it's visible in the listing or screenshots, the Health apps declaration must cover it (`docs/store/listing-1.0.0.md`).

## 3. Other Play requirements and how we meet them

| Requirement | How | Where / check |
|---|---|---|
| No proprietary code next to GPL libkiwix (owner's rule) | Location without Play services; Firebase and Install Referrer excluded; ML Kit GenAI removed | `modules/offgrid-location`, `src/lib/location.ts` (ESLint bans `expo-location` elsewhere), `plugins/with-android-no-firebase.js`, `plugins/with-android-no-install-referrer.js`, `package.json` (expo-location out of Android autolinking). Check: `./gradlew :app:dependencies --configuration releaseRuntimeClasspath \| grep -i 'gms\|installreferrer\|firebase'` is empty |
| AI-generated content: users can report offensive output | "Report answer" flag under each finished answer (Android only) opens the mail app with the answer | `features/assistant/report-core.ts`, `features/assistant/ui/Message.tsx`; privacy policy mentions it |
| Minimal permissions | `SYSTEM_ALERT_WINDOW` and storage permissions blocked. Left: location, network, notifications + boot (kit reminders), microphone, vibrate | `app.json` › `android.blockedPermissions`. Check: `bundletool dump manifest --bundle=<aab>` |
| Foreground service (from the `carplay` branch, 2026-10-31) | Guidance with the screen off runs in a foreground service of type `location` (`FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_LOCATION`, notification "Navegación en curso"), started while the app is in front: no `ACCESS_BACKGROUND_LOCATION`. **Before the release that ships it**: Play Console › App content › Foreground service permissions: declare "Location" (navigation the user started) with a short video of starting a trip and locking the screen | `modules/offgrid-location/android` (`NavigationService.kt`, manifest) |
| 16 KB page support (Android 15+) | Every `.so` aligned | `llvm-objdump -p <lib>.so \| grep LOAD` (`2**14`+), `zipalign -c -P 16` |
| 64-bit, size limit | arm64-v8a + x86_64 only (llama.rn has no 32-bit); ~90 MB download on arm64 (limit 200 MB) | `expo-build-properties` `android.buildArchs` |
| Data safety | **Phone number** (collected, optional, app functionality, not shared: the plan's contact numbers leave by backup or share sheet), **approximate location** (the 0.1° cell, only with official alerts on, deletable by turning alerts off) and the device push token; from the first version with Help and feedback also **email address**, **other user-generated content** and **diagnostics** (only what the person sends from that pop-up); everything else on-device; downloads send only the request | `docs/store/listing-1.0.0.md`, must match `site/privacy.html` |
| Open-source notices | Full transitive Android notices in Credits › Android libraries | `scripts/licenses/android-deps.mjs` then `node scripts/licenses.mjs` |
| Auto Backup | Only the user's own data (SQLite folder, kv-store) goes to Google Drive backup; re-downloadable content stays out (cloud backup skips an app over 25 MB) | `plugins/with-android-backup-rules.js` |

## 4. Release procedure (Android)

1. **Code ready**: `npx tsc --noEmit`, `npx expo lint`, `npm test`, `npm run check:i18n`; Android tour
   (`npm run e2e:android`, on a network without TLS interception: one that intercepts TLS breaks the emulator's
   downloads). Health-related change → section 2 checklist.
2. **Bump** `android.versionCode` in `app.json`; update the "currently" line in `docs/RELEASE.md`; commit.
3. **Build** from a clean tree at that commit (`docs/RELEASE.md`, "Build an upload"):
   `eval "$(node scripts/alerts/fcm-env.mjs)"` (alert push config), `OFFGRID_STORE_BUILD=1 npx expo prebuild --platform android --clean --no-install`, then
   `cd android && ./gradlew :app:bundleRelease` with `JAVA_HOME` set to Android Studio's jbr. (`npm run e2e:android --
   --build` prebuilds with `OFFGRID_E2E=1`, which lets the APK use plain http to localhost for the updates flow;
   the store prebuild takes that out: check `bundletool dump manifest` has no `networkSecurityConfig`.)
4. **Verify the AAB**: versionCode; upload certificate SHA-256 `BD:4E:69:60:…:E5:C9:41` with
   `"$JAVA_HOME/bin/keytool" -printcert -jarfile <aab>` (the system `keytool` fails: ivm config); permissions
   unchanged (`bundletool dump manifest`). Copy it to `~/Downloads/offgrid-<version>-<versionCode>.aab`.
5. **Tag** `v<version>-android-<versionCode>` (local; push only when the owner says).
6. **Play Console** (section 5): new release on the track → owner uploads the AAB → agent fills the release notes →
   «Siguiente» → «Guardar» → check the publishing overview lists the new versionCode → owner clicks
   «Enviar cambios a revisión».
7. **Docs**: `docs/PROGRESS.md` log + status row, `docs/store/listing-1.0.0.md` if a form changed, the agent's memory.

## 5. Play Console: navigation and gotchas

Base URL: `https://play.google.com/console/u/0/developers/<developer-id>/app/<app-id>/`

| Page | Path |
|---|---|
| Publishing overview (where changes are sent to review) | `publishing` |
| Closed testing list | `closed-testing` (then «Gestionar canal» on the track) |
| Store listing (es-ES default) | `store-listings/default/edit` |
| Content rating | `app-content/content-rating-overview` |
| Target audience | `app-content/target-audience-content` |
| Policy status (rejection reasons) | Policy and programs › Policy status |

Gotchas seen so far:

- **Publishing is not managed** («Publicación gestionada desactivada»): saving a release or a form only queues it in
  the publishing overview. Nothing reaches Google until «Enviar N cambios a revisión». After sending, Play runs
  quick checks (up to ~15 min) and then submits on its own.
- **A rejected release can't be edited into a new one**: use «Crear nueva versión» on the track. The old bundle shows
  as "No incluido" (good: don't click «Incluir»).
- **A release saved as a draft doesn't replace the old one in the overview.** Go through «Siguiente» → «Revisar y
  confirmar» → «Guardar»; then the overview shows the new versionCode. Always check it there before sending.
- **Release notes textarea** is pre-filled with a real template (`<es-ES>Introduce o pega…</es-ES><en-US>…`), not a
  placeholder: select all and replace. Format: `<es-ES>\n…\n</es-ES>\n<en-US>\n…\n</en-US>`.
- «Guardar como borrador» stays disabled until a bundle is attached; leaving the page before the upload loses typed
  notes.
- The track page sometimes renders scrolled sideways (content cut on the left); a reload or `scrollLeft = 0` fixes it.
  Some deep URLs (`tracks/closed-testing`) error: go through `closed-testing`.
- Screenshots: upload one at a time through the panel's hidden file input; they're added in order. Deleting several:
  the refs change after each delete, so click `button[aria-label^="Quitar 0"]` in a loop. An en-US listing with no
  screenshots shows the es ones faded (inherited): upload its own set.
- Content rating questionnaire: category "Todos los demás tipos de aplicaciones"; answers in
  `docs/store/listing-1.0.0.md`. The owner ticks the IARC terms box.
- Target audience checkboxes shift the layout after a click: take a new screenshot before the next click.

## 6. Store assets for Android

- Screenshots: `scripts/store-artwork.py` draws them from the app's own screens (`docs/store/artwork/README.md`).
- Icon 512 px and feature graphics 1024 × 500: `docs/store/play/`.
- Texts: `docs/store/listing-1.0.0.md` ("Google Play") and `docs/store/locales/` (Play has no subtitle or keywords;
  the short description does that job).
