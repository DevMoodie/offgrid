# Interface translations: review for native speakers

The ten languages added in December 2026 (fr, de, tr, ru, ar, ur, hi, ja, ko, zh) were machine-translated from English
and have not yet been checked by a native speaker. Each file below lists the strings the translator was unsure of,
and the safety-critical ones (calling, alerts, first aid, warnings) are marked "safety-critical, please confirm".

| Language | File | Register |
|---|---|---|
| French | [fr.md](fr.md) | « vous », infinitive buttons, « Réglages » |
| German | [de.md](de.md) | "du", infinitive buttons |
| Turkish | [tr.md](tr.md) | "siz" |
| Russian | [ru.md](ru.md) | «вы», infinitive buttons |
| Arabic | [ar.md](ar.md) | MSA, verbal-noun buttons |
| Urdu | [ur.md](ur.md) | "آپ" |
| Hindi | [hi.md](hi.md) | everyday Hindi, "आप" |
| Japanese | [ja.md](ja.md) | です/ます, short noun labels |
| Korean | [ko.md](ko.md) | 해요체, short noun labels |
| Simplified Chinese | [zh.md](zh.md) | mainland usage, 你, short verb buttons |

To fix a string, edit `src/i18n/locales/<lang>/<namespace>.json` (the key is `<namespace>:<key>` in the tables),
`locales/<lang>.json` for iOS permission prompts (`system:`), or the `<lang>` field in `src/data/catalog.json`
(`catalog:`). `npm run check:i18n` checks every language has every key in its plural forms.

## Not translated yet (English shown)

- The emergency guide's cards (`src/data/guide/`): a separate effort is sourcing official texts. The guide shows a
  note saying so.
- The assistant: its prompts, canned answers and the parser for map commands ("save where I am as the car",
  "petrol stations on the way to…") understand Spanish and English only. The translated example commands in
  `assistant:map.missing.*` and the suggestions won't trigger anything in the other languages yet.
- Country and region names (Spanish or English), official alert texts (as the issuing agency publishes them).
- Turn-by-turn directions in Urdu (Valhalla has no Urdu locale): they come in English, spoken by an English voice.
  Valhalla has no Chinese either: those directions are our own (`src/features/maps/directions-zh.ts`),
  and so are the Arabic ones (`directions-ar.ts`), because Valhalla's are two thirds English.

## Source-side issues the translators found

- `assistant:map.routeAlertsUndrawn` takes `{{count}}` but has no plural keys: German and others can't agree the
  noun and verb for 1. Add `_one`/`_other` in English.
- Russian: the Emergency screen is titled «Экстренная помощь» while `maps:points.footer` calls it «SOS». Pick one.
- Spoken directions: the voice lowercases the first letter of each routing instruction after "In 200 m,"; German
  keeps it (nouns are capitalised).

## Added at the merge with the redesign (not reviewed by the translation agents)

`home:tiles.openMap`, `home:tiles.ask`, `home:onboarding.stepOf` and `home:onboarding.tagline` were added in all nine
languages when `claude/i18n-languages` was merged into `main`, since the Trail redesign introduced them after the
branch was cut. Check them with the rest. `home:crisis.title` was dropped, as in English and Spanish.

`home:ready.complete` was corrected later in fr, de, tr, ar, ur and ja (it said "Completed"; it's a button that opens
the setup), and Hindi's `home:tiles.openMap` now says मैप. Check these too.
