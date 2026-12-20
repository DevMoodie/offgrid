# Guide cards in Russian: review notes

38 cards (7 vital), 2026-12-19. All sentences are word for word from the sources; `check-sources.mjs` finds every one.
Metric equivalents in brackets (`прим. Offgrid`) are ours.

Sources: Ready.gov ru (public domain), InfoFinland ru (CC BY 4.0), Health Information Translations (HIT, footer of each PDF used: "Available for use as a public service without copyright restrictions").

## 1. Imported cards

Vital cards in bold.

| id | source | for a native-speaking medic |
|---|---|---|
| **earthquake** | Ready.gov | "Лечь (или заблокировать)" = Drop (or Lock the wheelchair); reads oddly. Lacks the English "move to an open area, hold until shaking stops" |
| **house-fire** | Ready.gov | "яркой тряпкой": the English says light-coloured, and "at the window" is missing |
| **generators** | Ready.gov | — |
| **chemical-release** | Ready.gov + HIT | About 480 words: the decontamination steps were not cut. The upwind advice comes from HIT, because Ready's is mistranslated (below). It lacks "find the closest building to shelter" |
| **nuclear-explosion** | Ready.gov | About 450 words. Different source from the English card (CDC): blast first, then shelter 24 h, then washing. Lacks "don't scrub", "cover wounds", "boiling doesn't remove radioactivity" |
| **biological-attack** | Ready.gov | — |
| **calling-112** | InfoFinland | Much shorter than the English (no "where first", no "no coverage" part) |
| earthquake-prepare | Ready.gov | "контакт за пределами штата" (out-of-state) reads American |
| flood | Ready.gov | — |
| landslide | Ready.gov | "двигайтесь в гору" (uphill) for someone in the path |
| tsunami | Ready.gov | — |
| thunderstorms | Ready.gov | — |
| wildfire | Ready.gov | — |
| wildfire-smoke-ash | Ready.gov | "респиратор" without a type: the sentence naming N95 is mistranslated (below) |
| power-outage | Ready.gov | — |
| heating-without-power | Ready.gov | — |
| candle-safety | InfoFinland + Ready.gov | — |
| fridge-outage | Ready.gov | 40 °F converted to ≈ 4 °C; dry ice quantity |
| emergency-food | Ready.gov | — |
| water-storage | Ready.gov | — |
| boiling-water | Ready.gov | One minute; nothing about 3 minutes at altitude |
| extreme-heat | Ready.gov | No symptoms or treatment (left out, below) |
| keeping-home-cool | Ready.gov | — |
| winter-storm | Ready.gov | — |
| emergency-kit | Ready.gov + HIT | Radio line from HIT (Ready's names NOAA) |
| first-aid-kit | HIT | "щипцы" (tongs) for tweezers; "Бинтовая лента" for adhesive tape; dated 2007 |
| documents-money | Ready.gov | — |
| evacuation | Ready.gov | — |
| shelter-in-place | Ready.gov | — |
| pets | Ready.gov | — |
| livestock | Ready.gov | "хендлеры" (handlers) is jargon |
| family-plan | Ready.gov | — |
| texts-not-calls | Ready.gov | — |
| phones-batteries | Ready.gov | — |
| prepare-small-budget | Ready.gov | "от вашего штата" reads American |
| utility-shutoffs | Ready.gov | — |
| explosion | Ready.gov | Crush and blast injuries not covered |
| active-attacker | Ready.gov | "вывести из строя"; run, hide, fight wording |

## 2. Sentences left out as mistranslated

- hazmat, outdoors: "с подветренной стороны" means downwind; the English says upwind. **Dangerous.** HIT's chemical PDF has the same error in another sentence.
- hazmat, "find clean air / closest building": garbled.
- hazmat, glasses in bleach: not in our English card either.
- home-fires, cool a burn "три–пять минут": too short; burns are another card.
- power-outages, discard food above "40 градусов": no °F, so it reads as 40 °C. **Dangerous.**
- food: melted/refrozen food and "холодная"; infant formula as "сухое молоко"; chafing dishes as "жаровни" (braziers, a carbon monoxide risk indoors).
- heat: the definition opens with a garbled joke and converts 90 °F to 30 °C (it is 32); the insulation sentence says "keep the heat in".
- landslide: "журчание" (babbling) for rushing water.
- thunderstorms: avoid running tap water rendered as "потоков воды"; one sentence with a broken word.
- wildfires: N95 mask as "маска №95"; one sentence with a stray Latin "a".
- shelter: plastic sheeting as "пластины" (plates), three steps and the measuring one.
- get-tech-ready, back-up sentence; safety-skills, two gas and electricity sentences; explosion, two sentences ("Оставайтесь на низком уровне"); evacuation, emergency kit as first-aid kit; low-and-no-cost, "Бросай, накрывай" for Drop, Cover.
- winter-weather: the watch/warning definitions (US system) and the hypothermia/frostbite part (95 градусов without °F; "Не используйте воду" for "keep dry").
- InfoFinland, 112 "работает во всех странах Европы": the English card only says the European Union.

Also left out: FEMA app, NOAA radio, SMS shelters, US phone lines, Finland-only services.

## 3. Conflicts with the English card

- water-bleach: the brief rules out Ready's dose, and the page gives no doubling for cloudy water → no card.
- heat-stroke: "dry skin, no sweat" and no move to shade → no card.
- handwashing: HIT says 15 seconds, the English 20 → no card.
- disinfecting-surfaces: HIT's bleach is 1:10, the English ratios are CDC's → no card.
- HIT's nuclear PDF says to leave or drive away from an explosion; the English says get inside → PDF not used.

## 4. Near misses

- **high-rise-fire (vital): gap, no card.** The card must tell people to leave by the stairs when they are clear of fire and smoke, and no usable Russian source we could read says it.
  - InfoFinland (https://infofinland.fi/ru/housing/safety-at-home, CC BY 4.0): don't use the lift, stay in if the stairwell has smoke. Nothing on clear stairs.
  - Ready.gov (https://www.ready.gov/ru/plan-for-locations): "Держитесь правой стороны, спускаясь по лестничным клеткам…" says how to go down, not when.
  - МЧС России's regional pages appear to say it (search results only). Their sites don't load from our network, so neither the text nor the licence could be checked: a CC BY 4.0 footer shows in search results, but regional pages say non-commercial. Verdict stays **ask**.
- radiation-decontamination (vital): Ready lacks "don't scrub", "cover wounds" and "bag far from people"; its steps are in nuclear-explosion.
- hypothermia, frostbite: too short and mistranslated (above).
- kitchen-oil-fire: InfoFinland only says lid and no water.
- carbon-monoxide, cooking-without-power, gas-leak, flood-return-home, car-floodwater, crush-injury, blast-injuries, stranded-car, lightning-outdoors, suspicious-object, wildfire-house-prep, medical-devices, grab-and-go, children-at-school: one to three sentences each, not a protocol.
- toxic-cloud-escape, after-toxic-cloud: the only useful sentences carry the downwind error.
- poisoning: the household chemicals page has the same wind error and a US poison line.
- home-isolation: garbled COVID-era text.
- avalanche, radio-alerts: US warning systems.
- coping, suicidal-thoughts: InfoFinland lists only services in Finland.
