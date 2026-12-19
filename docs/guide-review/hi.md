# Guide cards in Hindi: review notes

24 cards (4 vital), 2026-12-19. Sentences are word for word from the sources, compared with the rendered pages.

Sources: NEMA New Zealand booklet "NZ" (CC BY 4.0); Health Information Translations sheets "HIT" (each footer used says "without copyright restrictions"); UKHSA "UK" (OGL v3.0): hot weather leaflet, respiratory symptoms leaflet, household infographic.

**What `check-sources.mjs` can't match** (PDF artefacts, read on the page):

- heat-stroke 23, extreme-heat 15, keeping-home-cool 12: the UK hot weather PDF maps glyphs to the wrong letters (म → र्म, न → ि…). The page is legible.
- home-isolation 10: the UK symptoms PDF puts ि before its consonant and loses conjuncts. The page is legible.
- caring-sick-person 1: "गर्दन में तनाव" has a stray space in the text layer.
- chemical-release 1: "शरीर पर रसायन" is our own short heading (see section 2).

The NZ page itself prints unshaped Devanagari (visible viramas, misplaced ि); the cards carry the same letters, properly shaped. The script ignores vowel signs, so a second comparison that keeps them was run on the HIT and NZ text: no differences.

## 1. Imported cards

Vital cards in bold.

| id | source | for a native-speaking medic |
|---|---|---|
| **carbon-monoxide** | HIT Power Outages | Misprint "कार्बन मानो आक्साइड" in the "go outside, call 911" sentence; charcoal is "कच्चा कोयला" |
| **chemical-release** | HIT Chemical | "हौज" for hose; "साँसे छोटी होना अथवा रुँघना" for short breath or choking. 384 words, whole protocol |
| **earthquake** | NZ p. 17 | "बाहर न दौड़ें या … जोखिम उठाएं" is awkward; "खड़ा करना" for standing |
| **heat-stroke** | UK hot + HIT Power Outages | Seizures are missing from the signs, see section 2. Two lists of signs, one per source. 999 kept with a note |
| extreme-heat | UK hot | — |
| keeping-home-cool | UK hot | — |
| explosion | HIT Bombing | — |
| flood | NZ | Short. The page prints "बाढ़ के दौरानें"; the card's heading is "बाढ़ के दौरान" |
| tsunami | NZ | — |
| earthquake-prepare | NZ p. 12 | Misprint "आपसे में जुड़े" |
| power-outage | HIT Power Outages | — |
| water-storage | NZ | No bleach treatment, see section 2 |
| emergency-food | HIT Plan + NZ | — |
| emergency-kit | NZ | — |
| first-aid-kit | HIT Plan | "गेज पैड" for gauze pads. A list, 113 words |
| family-plan | HIT Plan | Misprint "नंबंर" |
| grab-and-go | NZ | — |
| evacuation | NZ | — |
| shelter-in-place | HIT Plan + NZ p. 6 | — |
| pets | NZ + HIT Plan | Misprint "नंबंर" |
| disabilities-older | HIT Plan + Power Outages | — |
| texts-not-calls | NZ p. 11 | — |
| caring-sick-person | HIT Home Care for Pandemic Flu | 374 words; see section 2 for what is missing |
| home-isolation | UK symptoms + infographic | COVID-19 wording (2021–2023) |

## 2. Sentences left out

Mistranslated or wrong:

- chemical-release: the lead-in "यदि आपने कुछ रसायन ग्रहण कर लिया है…" reads as having taken the chemical in, not having it on you; our short heading replaces it.
- heat-stroke (UK): "बरामदगी" for seizures means confiscation; "गड़बड़ी" for confusion; "बीमार महसूस करना या बीमार होना" for nausea.
- heat-stroke (HIT): nausea is given as "चक्कर आना" (dizziness); "40 °C (103 °F)" doesn't add up; "धमाकेदार सिरदर्द" (explosive headache); the home treatment.
- carbon-monoxide: "…घर में मोनो आक्साइड (CO)…" drops "carbon".
- water-storage: the two bleach sentences (about twice the CDC dose).
- emergency-food: "3 सप्ताह की आपूर्ति" where the sheet's English says 3 days.
- first-aid-kit: "धुले कपड़े तथा गीले तौलिए". pets: the kit sentence (carrier → "डोली", litter → "बिछौना").
- caring-sick-person: dehydration is given as "अतिसार" (diarrhoea); the "दौरे तब पड़ते हैं…" and "कंघे" sentences; 15-second hand washing (20 is current); the 1:10 bleach mix.
- home-isolation: the "stay home until…" sentence, whose "और तेज़ बुख़ार न होने तक" can read as "until more fever"; the mask item tied to vaccination.
- emergency-kit: one sentence misprinted "हैे".

Local: 111, councils and whānau (NZ); NHS 111 and NHS.UK, GermDefence (UK); Red Cross (US).

## 3. Conflicts with the English card

- **nuclear-explosion (vital), no card**: HIT's first step is to leave the area at once and drive away; the English card says get inside and stay. Cutting that step would hide that the source disagrees, so the sheet isn't used (nor in ru or fr).
- water-storage: the NZ source says 3 litres a person a day, the English card 1 gallon.
- Missing compared with the English: eye rinsing and sealing the room (chemical-release); in bed, in a car and afterwards (earthquake); "go to higher ground" (flood); bleach, laundry and 2 m distance (home-isolation).

## 4. Near misses

- **high-rise-fire (vital): gap, no card.** No usable Hindi source says to leave by the stairs when they are clear. The UK Government "Fire Safety in the Home" leaflet (Crown copyright 2022, https://manchesterfire.gov.uk/media/kfqcd40k/hindi-fire-safety-in-the-home-web.pdf, p. 21) only says "आग लगने पर लिफ़्ट और बालकनी का उपयोग करने से बचें।" (avoid lifts and balconies) and to count the doors to the stairs; the Hindi file states no open licence. Fire Rescue Victoria has a Hindi high-rise leaflet, all rights reserved. Fire and Rescue NSW refused the download (403), not read.
- fridge-outage: the fridge heading is mistranslated as freezer, and it says 2 hours against 4.
- hypothermia (vital): no warming steps or care for an unconscious person.
- biological-attack (vital): says "chemical" where it means biological.
- radiation-decontamination (vital): HIT describes a staffed hospital shower; the DECON step sheets have no reuse line.
- handwashing: 15 seconds against 20.
- staying-warm-cold-home: only an easy-read version.
- dehydration: prevention only.
- medical-devices, children-after-disaster, blackout-getting-home, documents-money, landslide, thunderstorms, winter-storm, masks, coping: one to three sentences each.
