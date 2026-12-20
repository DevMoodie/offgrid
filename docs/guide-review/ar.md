# Guide cards in Arabic: review notes

38 cards (9 vital), 2026-12-19. Sentences are word for word from the sources.
Only punctuation spacing was normalised (a space after a full stop or colon, none before a comma); a stray "و" was dropped at the start of one flood sentence. Metric equivalents in brackets (`ملاحظة Offgrid`) are ours.

Sources: Ready.gov ar (public domain), Health Information Translations (HIT, footer of each PDF: "Available for use as a public service without copyright restrictions"), UKHSA leaflets (OGL v3.0).

**Check.** `check-sources.mjs` finds every sentence of the 28 Ready.gov-only cards. The 10 cards with a PDF source report misses: `pdftotext` writes lam-alef backwards ("المالبس" for "الملابس"), detaches tanwin and shadda, and moves numbers and brackets. Those sentences were typed from the rendered pages. With lam-alef and diacritics folded on both sides, all match except about 25 cut by line breaks, numbers or columns; those were compared again with the rendered page. The PDF cards: carbon-monoxide, cooking-without-power, heat-stroke, extreme-heat, keeping-home-cool, staying-warm-cold-home, flood-cleanup-health, biological-attack, chemical-release, caring-sick-person.

## 1. Imported cards

Vital cards in bold.

| id | source | for a native-speaking medic |
|---|---|---|
| **earthquake** | Ready.gov | Page is an older version; doesn't say "hold on until the shaking stops" in so many words |
| **generators** | Ready.gov | — |
| **house-fire** | Ready.gov | 911 is stored as "1-1-9" (see the end) |
| **nuclear-explosion** | Ready.gov | 438 words. Fallout is "التهاطل"; one sentence ends "من الآمن مغادرة ." (object missing in the source) |
| **carbon-monoxide** | HIT | No "turn the equipment off"; nothing on seizures |
| **cooking-without-power** | HIT + Ready.gov | "الفحم النباتي أو الحيواني" for charcoal |
| **heat-stroke** | UKHSA | Gives hot skin *without sweating* (English: dry skin *or* heavy sweating); no loss of consciousness; says to drink under heat exhaustion, with no warning for a drowsy person; cooling is weaker than NIOSH's (no ice bath, no soaking of clothes) |
| **biological-attack** | HIT | Dated 2019; police are called last, as in the source |
| **chemical-release** | Ready.gov + HIT | 498 words, decontamination not cut. Upwind advice is HIT's ("الاتجاه المعاكس للرياح"), because Ready's is mistranslated (below) |
| caring-sick-person | HIT | Fever thresholds, paracetamol ("أسيتامينوفين") or ibuprofen, no aspirin under 18. "السوائل المثلجات" lacks "and" |
| extreme-heat | UKHSA | Fasting advice; "stay out of the sun 11:00–15:00" is for the UK |
| keeping-home-cool | UKHSA | Fans only below 35 °C |
| staying-warm-cold-home | UKHSA | Doesn't say never to heat with an oven, barbecue or generator (heating-without-power does) |
| flood-cleanup-health | UKHSA | No rat-urine fever or bleach advice; one sentence says "clean and use waterproof plasters" without "the wound" |
| heating-without-power | Ready.gov | — |
| power-outage | Ready.gov | "40 درجة" has no unit in the source; our bracket adds Fahrenheit |
| fridge-outage | Ready.gov | Same temperatures, 40 and 140 °F |
| emergency-food | Ready.gov | — |
| water-storage | Ready.gov | — |
| boiling-water | Ready.gov | One minute; nothing about 3 minutes at altitude |
| emergency-kit | Ready.gov | "(للتثبيت)" after duct tape is odd |
| earthquake-prepare | Ready.gov | — |
| flood | Ready.gov | — |
| winter-storm | Ready.gov | Frostbite and hypothermia treatment left out (below) |
| tsunami | Ready.gov | 355 words |
| thunderstorms | Ready.gov | — |
| landslide | Ready.gov | — |
| wildfire | Ready.gov | Different content from the English (Spanish) card: no advice for escaping outdoors on foot |
| explosion | Ready.gov | Crush and blast injuries not covered |
| active-attacker | Ready.gov | Run, hide, fight wording |
| shelter-in-place | Ready.gov | — |
| evacuation | Ready.gov | 358 words |
| pets | Ready.gov | — |
| family-plan | Ready.gov | — |
| texts-not-calls | Ready.gov | — |
| phones-batteries | Ready.gov | — |
| documents-money | Ready.gov | — |
| prepare-small-budget | Ready.gov | — |

## 2. Sentences left out as mistranslated or conflicting

- hazmat, outdoors: "اتجاه صعودي إلى الأعلى" means upwards; the English says upwind. **Dangerous.**
- hazmat, glasses in bleach: not in our English card.
- power-outages, freezer keeps food 48 hours: lacks "if full". **Dangerous.**
- home-fires, cool a burn 3–5 minutes: too short, and burns are another card.
- water, bleach dose (16 drops a gallon): excluded by the brief; "edible containers" for food-grade ones.
- tsunamis, boat in harbour, "اذهب إلى الداخل": can read as "go indoors"; the English says go inland.
- earthquakes, "ترجل للأسفل": garbled "drop".
- winter-weather, hypothermia: "95 درجة" without a unit, garbled steps; frostbite steps garbled too.
- wildfires, "التنفس الصناعي": ventilator instead of respirator; "ابتعد الرماد الساخن" lacks "عن" (keep away *from*).
- radiation, "يمتص المواد في الهواء" and the FEMA app line.
- food, "to avoid" list: each item reads as an order ("تناول الأطعمة من العلب المنتفخة", eat from swollen tins) and only the heading says not to. **Dangerous** if read alone. Also candle warmers and dry ice.
- shelter, "فتاة الحطام" (typo for debris); kit, cash "بمبالغ معينة".
- explosion, public-spaces, evacuation, landslide, thunderstorms, pets, get-tech-ready, financial, low-cost: single sentences with fused words, untranslated English, or US-only services (NOAA, EAS, FEMA app).
- HIT power outages, "العرض المبكر الوحيد": makes confusion the *only* early sign of CO poisoning; the English says one early sign. **Dangerous.**
- HIT home care: 15-second hand wash, 10:1 bleach mix, sponge bath, mask sentence with a typo.

## 3. Conflicts with the English card

- heat-stroke: sweating, see the table. UKHSA says exhaustion need not be an emergency if better in 30 minutes; the English card (NIOSH, for workers) sends everyone to a clinic. Official texts differ; the Arabic follows UKHSA.
- nuclear-explosion: different source from the English card (Ready.gov, not CDC).
- No dose, ratio or number conflicts in the cards imported.

## 4. Near misses: no card

- **high-rise-fire: gap, stays in English.** No usable Arabic source tells people to leave by the stairs when they are clear of fire and smoke.
  - InfoFinland ar (CC BY 4.0, https://infofinland.fi/ar/housing/safety-at-home): only "لا تستخدم المصعد."
  - Ready.gov ar /plan-for-locations: "don't use the lifts" and "keep right while going down the stairs"; a general high-rise list, not about fire, with no smoke condition.
  - UK Home Office leaflet (Crown copyright 2017, no OGL line): avoid lifts, count the doors to the stairs.
  - New York Fire Department notice: has the instruction, but NYC.gov asks for permission.
  - Fire Rescue Victoria: reuse forbidden. Fire and Rescue NSW: 403, terms not read.
- hypothermia: HIT says not to use heat or hot water, Ready.gov is garbled.
- heat-stroke from HIT: rejected (drinks for heat stroke, "103 °F (38 °C)" is wrong).
- water-bleach: Ready.gov's dose is double CDC's. water-filters: not enough text.
- radiation-decontamination: Ready.gov lacks the full washing steps; HIT's nuclear sheet says to leave the area, against "get inside".
- gas-leak, utility-shutoffs: the gas sentences are garbled.
- handwashing: HIT says 15 seconds, not 20. disinfecting-surfaces: 10:1 bleach without "never mix".
- frostbite, candle-safety, blast-injuries, wildfire-smoke-ash, flood-return-home, car-floodwater, stranded-car, babies-heat, medical-devices, poisoning, toxic-cloud-escape, first-aid-kit, livestock, children-at-school, avalanche: only a line or two each.
- CDC Arabic CO flyer and generator sheet: cdc.gov answered 403, so not used.
- calling-112: InfoFinland ar wasn't in this brief's source list; worth checking, as Russian and Turkish used it.

## For the app

Ready.gov ar stores 911 as "1-1-9" (right-to-left text shows it as 9-1-1) in house-fire, active-attacker and wildfire. `cardBody` in `guide-core.ts` turns it into the reader's own number, like any other 911. heat-stroke keeps 999, with a `note:`.
