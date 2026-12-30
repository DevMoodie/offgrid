# Offgrid 1.0.0: both store pages

What goes into App Store Connect and Play Console for the first release (2026-12-20). Written in English (U.S.); the
other 11 languages are in `docs/store/locales/`. Images: `docs/store/artwork/a-paper/`
(App Store) and `docs/store/artwork/play/` (Google Play).

Not claimed, because our builds don't have it: CarPlay (our team has no CarPlay entitlement).

## Shared

| Field | Value |
|---|---|
| Name | Offgrid: Offline Survival Kit |
| Price | One time; no in-app purchases. By World Bank income group (2026-12-21): high $3.99, upper-middle $1.99, lower-middle $0.99, low $0.49, each store converting to local currency |
| Version | 1.2.0 (iOS build 4, Android versionCode 4) |
| Support | https://offgrid-58547.web.app/help, support@deenod.com |
| Website | https://offgrid-58547.web.app |
| Privacy policy | https://offgrid-58547.web.app/privacy |

## App Store

| Field | Value |
|---|---|
| Subtitle (30) | Maps, first aid, no internet |
| Categories | Reference, Navigation |
| Keywords (100) | `emergency,preparedness,prepper,gps,navigation,blackout,bugout,earthquake,hurricane,hiking,camping,ai` |
| Copyright | 2026 Deenod |
| App Privacy | Collected, not linked to the person, no tracking, App Functionality: **Coarse Location** (the 0.1° square the alerts server keeps) and **Device ID** (the notification token), only with official alerts on. **From the first version with Help and feedback, add** (App Functionality, no tracking, **linked to the person**, because an email can come with it): **Email Address**, **Customer Support** (the message) and **Other Diagnostic Data** (app version, phone model, system version) |

**Promotional text (170):**

```
Blackouts, storms, cyberattacks: when the network goes down, your phone still knows where the hospital is, how to get there and what to do. Get ready today.
```

**Description (4000):**

```
Your phone is a genius right up until the signal dies. Then it's a very expensive flashlight.

Offgrid fixes that. Download your kit once, on Wi-Fi, in your socks. After that, maps, first aid, Wikipedia and an AI work with no internet at all. All it asks for is battery.

Your whole country fits in your pocket, down to the footpaths, with spoken directions by car, on foot or by bike. Offgrid also finds the nearest hospital, pharmacy or drinking water, and never once says "searching for network".

When things get serious, so does Offgrid. More than 200 step-by-step cards based on official sources cover CPR, bleeding, burns, fires and floods, and they're in the app from the first minute. The local emergency number is one tap away, and the family plan settles where to meet without a 47-message group chat.

More bored than endangered? Bring Wikipedia in English or Spanish, 80 archives and 14 courses. Or ask the AI that lives on your phone: it answers from your library and shows its sources, unlike your uncle.

No accounts. One-time purchase. No ads, no subscriptions, no tracking. Your plan and your questions stay on your phone: they only leave it if you share the plan's PDF, or in your backup. Instant official alerts, if you turn them on, use a small server of ours that doesn't know who you are: of your position, it only gets the grid square of about 10 km you're in. If you write to us from Help and feedback, we get your message, the app version, your phone's model and system, and your email only if you add it.

In 12 languages. Open source (GPL-3.0), based on Nomad Pocket by Fran Linde Blázquez. Data from OpenStreetMap, Wikipedia, Kiwix, Protomaps, official health registers and weather services; Offgrid is not affiliated with them.

The AI can make mistakes and medical information is no substitute for a professional. In an emergency, always call the emergency services if you can.
```

**App Review notes (4000):**

```
Offgrid is a one-time paid app: no in-app purchases, no subscriptions, no ads, no accounts. It is open source (GPL-3.0, https://github.com/DevMoodie/offgrid) and based on Nomad Pocket. Content is openly licensed public data downloaded from public servers: Wikipedia and other archives from Kiwix and its mirrors, OpenStreetMap maps and routing packages from GitHub Releases, and optional open AI models from Hugging Face.

How to review: no sign-in is needed. On first launch, pick a country and the app proposes a kit sized for the free space. A small country such as Andorra downloads in seconds. After that everything works in airplane mode: the map with routes and search, Emergency (nearby hospitals, pharmacies, water), the emergency guide, the library reader, the AI assistant and the family plan.

Background modes: location is used in the background only while the user follows turn-by-turn directions they started ("Start" on a route), so guidance continues with the screen locked; it is never stored or sent. Audio is for the spoken prompts during that guidance. "fetch" and "processing" keep an on-device check of official alerts as a fallback when the alerts server can't be reached; they don't read the location. To try navigation: download Andorra, open Maps, tap a place, choose the directions button and then "Start".

Official alerts (off by default; Settings > Official alerts): warnings from the US NWS, Environment and Climate Change Canada, AEMET and MeteoAlarm (Europe), GDACS and USGS/EMSC for the user's last known position, pushed by our own small alerts server (Firebase, EU). It keeps only the notification token, the 0.1 degree grid square of the last position (never the position), country, language, time zone and thresholds; turning alerts off deletes it. Time Sensitive is used only for red and tsunami warnings; no Critical Alerts.

Permissions: location (while in use, and in the background only during navigation as above) shows the user on the offline map and sorts emergency points by distance. Microphone and speech recognition are used only when the user taps the dictate button in the assistant; recognition runs on the device and nothing is stored or sent. Notifications: reminders for expiry dates in the emergency bag, and the optional official alerts. The app never accesses the photo library (the purpose string is there because a bundled library references the Photos framework).

The emergency guide is bundled: 202 cards, each from a cited official source or labelled as our own wording. The AI assistant runs on the device (Apple Intelligence when available, otherwise a downloadable open model through llama.cpp); nothing is sent to any server. Medical content shows a "not medical advice" notice.
```

**Age rating:** medical or treatment information: frequent (first-aid cards and medical archives); everything else none.
Unrestricted web access: no.

## Google Play

Organization account. Category Books & Reference. Contains ads: no.

**Short description (80):** `Offline maps, first aid, Wikipedia and an AI that work with no internet.`

**Full description:** the App Store's, word for word.

**Release notes (1.2.0):** `Settings now has Help and feedback, so you can tell us what broke or what's missing. It needs the internet, which we know is a bit rich coming from us.`

| Form | Answer |
|---|---|
| App access | Everything is available without sign-in |
| Ads | None |
| Health apps | **Emergency and First Aid**, **Medical Reference and Education** |
| Content rating | Answered for what the app carries with first aid in: medical archives with photographs of injuries (real, medical context), articles that mention drugs and quote strong language, an on-device AI. |
| Target audience | 18 and over while the rating is 18 |
| Data safety | Phone number (the family plan's contacts leave the phone in the shared PDF and in Auto Backup), approximate location (the 0.1° cell the alerts server keeps while official alerts are on: `site/privacy.html`), device IDs (the FCM token that delivers alerts); collected, optional, not shared, app functionality, encrypted in transit. **From the first version with Help and feedback, add** on the same terms: **Email address**, **Other user-generated content** (the message) and **Diagnostics** (app version, phone model, system version); people can ask for deletion by email |
| Foreground service | Location: turn-by-turn navigation the person starts; needs a short video |
| News, government, financial, COVID | No |
