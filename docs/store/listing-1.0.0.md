# Offgrid 1.0.0: both store pages

What goes into App Store Connect and Play Console for the first release (2026-12-20). Written in English (U.S.); the
other 11 languages are in `docs/store/locales/`. Images: `docs/store/artwork/a-paper/`
(App Store) and `docs/store/artwork/play/` (Google Play).

Not claimed, because our builds don't have it: CarPlay (our team has no CarPlay entitlement).

## Shared

| Field | Value |
|---|---|
| Name | Offgrid: Offline Survival Kit |
| Price | $3.99, one time; no in-app purchases |
| Version | 1.0.0 (iOS build 2, Android versionCode 2) |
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
| App Privacy | Collected, not linked to the person, no tracking, App Functionality: **Coarse Location** (the 0.1° square the alerts server keeps) and **Device ID** (the notification token). Only with official alerts on |

**Promotional text (170):**

```
Blackouts, storms, cyberattacks: when the network goes down, your phone still knows where the hospital is, how to get there and what to do. Get ready today.
```

**Description (4000):**

```
What if the internet goes down tomorrow?

A blackout, a cyberattack, a storm or a massive IT failure, and your phone goes silent: no maps, no search, no answers. Right when you need them most.

Offgrid is your offline survival kit: it keeps working when everything else fails. Set it up today while you're online. Tomorrow, with no network, your phone still knows where you are, how to get where you need to go, where the nearest hospital or drinking water is, and what to do about a wound. All it needs is battery.

SET UP ONCE
• Pick your country and download your kit: one proposal sized for your country and your phone's storage
• Leave it on Wi-Fi; from then on, everything works offline
• Home tells you how prepared you are and what's missing, so you can finish while the network is still up
• It tells you when your maps, archives and courses have newer versions, and keeps the old copy until the new one is ready

WHEN THE EMERGENCY COMES
• Emergency guide: 200+ step-by-step cards based on official sources (CPR, bleeding, burns, choking, fires, floods…), in the app from the first minute
• Hospitals, health centres, pharmacies, defibrillators, police, fire stations, drinking water and fuel near you, one tap to be guided there
• Call the emergency number of the country you're in and share your exact position (coordinates and UTM) by message
• Official alerts (optional): severe weather warnings for the US, Canada and most of Europe, and strong earthquakes near you, as soon as they're issued. They don't replace your authorities' alerts or 911/112
• Family plan: meeting points, contacts and everyone's medical details, also as a PDF
• Emergency bag sized to your household, with expiry reminders

MAPS THAT DON'T SWITCH OFF
• Your whole country on your phone: streets, paths and buildings
• Offline routes by car, on foot and by bike, across borders too, with spoken directions that keep guiding you with the screen locked
• By car, the road's speed limit and a warning when you go over it
• Tap any point of the map to see what it is; search streets, house numbers and places with no internet
• Maps for 241 countries and territories, plus a world map built in

ALL THE KNOWLEDGE, NO NETWORK
• Wikipedia in English or Spanish, whole or its best articles, to fit your storage
• 80 archives: medicine and first aid, survival, water and food, farming, repairs, PDF guides… plus thousands more from the Kiwix catalog
• Full-text search, bookmarks and a paper reading mode
• 14 courses to learn whatever you need

AN AI THAT DOESN'T NEED THE INTERNET
• Ask "how do I make water safe to drink?" in the middle of nowhere: it answers from your library and shows its sources
• Ask it about the map: the nearest pharmacy, how to get somewhere or where you are
• Runs on your phone, with an open model you download or Apple Intelligence; urgent questions are answered from the guide even with no model
• Dictate your questions; your voice is processed on the device itself

YOURS AND NOBODY ELSE'S
No accounts. One-time purchase. No ads, no subscriptions, no tracking. Your plan and your questions stay on your phone: they only leave it if you share the plan's PDF, or in your backup. Only instant official alerts, if you turn them on, use a small server of ours that doesn't know who you are: of your position, it only gets the grid square of about 10 km you're in.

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

**Full description:** the App Store's, with "Runs on your phone, with an open model you download; urgent questions are
answered from the guide even with no model" (no Apple Intelligence) and one more line in the AI section:
`• An inappropriate answer? Report it from the answer itself`.

**Release notes:** `First release: offline maps and routes, emergency help near you, first aid and survival guides, Wikipedia, a family plan and an AI assistant that runs on your phone.`

| Form | Answer |
|---|---|
| App access | Everything is available without sign-in |
| Ads | None |
| Health apps | **Emergency and First Aid**, **Medical Reference and Education** |
| Content rating | Answered for what the app carries with first aid in: medical archives with photographs of injuries (real, medical context), articles that mention drugs and quote strong language, an on-device AI. |
| Target audience | 18 and over while the rating is 18 |
| Data safety | Phone number (the family plan's contacts leave the phone in the shared PDF and in Auto Backup), approximate location (the 0.1° cell the alerts server keeps while official alerts are on: `site/privacy.html`), device IDs (the FCM token that delivers alerts); collected, optional, not shared, app functionality, encrypted in transit |
| Foreground service | Location: turn-by-turn navigation the person starts; needs a short video |
| News, government, financial, COVID | No |
