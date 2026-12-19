# Guide cards in Korean: review notes

44 cards (14 vital), 2026-12-19, all `kind: excerpt`. `check-sources.mjs` finds every sentence. No native speaker has read them yet.

Sources: Ready.gov/ko (public domain); CDC PDFs (public domain); Health Information Translations (HIT) PDFs whose footer allows use "without copyright restrictions"; pages and press releases with the KOGL type 1 mark (출처표시), checked on each page: Incheon, 행정안전부 (MOIS), 질병관리청 (KDCA).

Ready.gov/ko and HIT print many words glued together ("즉각적인위험", "나가게한"). That is in the sources and is kept as it is.

## 1. Imported cards

Vital cards in bold.

| id | source | for a native-speaking medic |
|---|---|---|
| **cpr-adult** | Incheon, KOGL 1 | No AED, no "let the chest rise fully", no hands-only CPR for the untrained (all in the English card). Breathing is checked "under 119's instructions". Source typo "완전히 엎은 다음" (= 덮은). "1초에 1회" for the breaths |
| **stroke** | KDCA press release | No face/arm/speech test, no "note the time", no TIA |
| **heart-attack** | KDCA press release | Shorter symptom list than the English: no sweating, nausea or light-headedness |
| **heat-stroke** | Ready.gov + KDCA | Lists only dry skin (the English card adds profuse sweating). KDCA's "증상이 호전되지 않으면 의료기관" follows Ready.gov's "call 9-1-1 or go to hospital at once": check that the two don't read as contradictory. 103 °F without °C. The sentence on cramps and exhaustion is partly glued |
| **carbon-monoxide** | HIT + MOIS + CDC | "석탄" (coal) where HIT means charcoal. No "don't drive yourself" and no "don't go back in" |
| **cooking-without-power** | Ready.gov + HIT | One sentence left out, see section 2 |
| **generators** | Ready.gov | — |
| **earthquake** | Ready.gov | "자세 낮추기(또는 잠그기)" = drop (or lock) |
| **house-fire** | Ready.gov | — |
| **nuclear-explosion** | Ready.gov | The sentence "stay 24 hours in the safest place (underground or the middle of a large building)" is fully glued; kept because it is the key step. Not covered: not going out for relatives, staying away from walls and roof |
| **radiation-decontamination** | Ready.gov + CDC PDF | No line on putting the bag far from people, or on wiping eyelids and ears: mistranslated, see section 2 |
| **chemical-release** | Ready.gov | "오염원으로부터 바람이 부는 반대 방향으로" is meant as upwind: check that nobody reads it as downwind |
| **biological-attack** | Ready.gov | — |
| **flash-flood-camping** | MOIS PDF | Centred on landslides and muddy water. No list of flash-flood signs, nothing on waiting on high ground |
| caring-sick-person | HIT | Flu sheet. "전해물질" = electrolytes |
| stomach-bug-home | KDCA | Bleach 1:39 for surfaces and 1:266 for laundry, for Korean 4 % bleach |
| lightning-outdoors | MOIS | Does not say to leave ridges or to spread out |
| boiling-water | Ready.gov | 1 minute; no "3 minutes above 2,000 m" and no warning that boiling doesn't remove chemicals |
| water-storage | Ready.gov | Gallons, quarts and teaspoons. The bleach line is for cleaning the container, not for drinking water |
| fridge-outage | Ready.gov | 40 °F without °C in the first part |
| heating-without-power | Ready.gov | "3피트" without metres |
| emergency-kit | Ready.gov | "Several days" of water but "at least 3 days" of food |
| flood | Ready.gov | Trapped by fast water: stay in the car, go to the roof if it fills |
| tsunami | Ready.gov | — |
| landslide | Ready.gov | — |
| explosion | Ready.gov | "지반이 약해진 바닥과 계단" = weakened floors and stairs |
| evacuation, shelter-in-place, power-outage, winter-storm, thunderstorms, wildfire, extreme-heat, keeping-home-cool, active-attacker | Ready.gov | — |
| earthquake-prepare, emergency-food, family-plan, prepare-small-budget, documents-money, pets, livestock, texts-not-calls, phones-batteries | Ready.gov | — |

119 stays where the source prints it (cpr-adult, stroke, heart-attack, heat-stroke, flash-flood-camping), with a `note:` saying it is South Korea's number.

## 2. Sentences left out

- earthquake: "전화하하십시오", "기울이하십시오" (typos) and three fully glued lines.
- winter-storm: "화씨 95도(섭씨 32도)" for hypothermia (95 °F is 35 °C); "겨울 기상 예보" for "advisory"; "가스 탱크" for the petrol tank.
- tsunami: "손을 내리고 무릎을 꿇습니다", "물 안에서 작업하고 있을 경우" (wrong sense).
- thunderstorms: "흐르는 물에 가까이 가지 마십시오" (says "keep away from flowing water"; the English means taps and showers).
- landslide: a garbled line on deaths during sleep.
- chemical-release: the local radio line ("지시시항", typo) and the line on cleaning glasses with bleach.
- nuclear-explosion: "별도의지시가없는한대피하십시오" and "대피는 보통 최소 24시간": "대피" can be read as leave, the opposite of staying inside.
- radiation-decontamination (CDC): "멀리 떨어져서 곳으로 가방을 옮기십시오" (broken) and "적은 청소포" ("few wipes" for "moist wipes").
- house-fire: cool burns with cold water "3~5분". Ready.gov says it in English too, but it conflicts with the burns card.
- fridge-outage: "다시 얼 수 있습니다" (can freeze again, for "can be refrozen"), the infant formula line, and "10% 표백제".
- water-storage: the bleach dose for drinking water (ruled out by the brief), "추운 곳을 피해", "식수를 배급하지", "온대 기후".
- boiling-water: the distillation line, a fragment without the method.
- wildfire: "송기식 마스크" (supplied-air respirator) and "열 구멍".
- emergency-kit: "교체해 두기" for a change of clothes; the one-person sleeping bag line.
- prepare-small-budget: "30~100피트(1~30미터)" (30 ft is 9 m).
- evacuation: the line on filling the tank "when evacuation looks necessary" (garbled).
- shelter-in-place: "생각하 만한", "플라스틱 테이프".
- cooking-without-power: the sentence that allows candle warmers, fondue pots, the fireplace and "신선로 냄비" (for chafing dish). A 신선로 is heated with charcoal, so indoors it is a carbon monoxide risk.
- carbon-monoxide: HIT's "일산화타소" line. Also MOIS's advice to use charcoal in a tent "as little as possible" and with ventilation, because it weakens "never indoors".
- caring-sick-person: the antivirals sentence, 15-second hand washing, 10:1 bleach, and the line pairing fever and pain medicines.
- lightning-outdoors: the claim that metal attracts lightning.
- flash-flood-camping: the car and valley-pitch lines, see section 3.

## 3. Conflicts with the English cards

- **flash-flood-camping**: MOIS says to open the door away from the current and get out of a car trapped by fast water. The English car-floodwater card and Ready.gov say to stay in it and go to the roof if water comes in. Left out. MOIS also explains how to pitch a tent by a valley stream, which the English card forbids. Left out.
- **stings-ticks (no card)**: KDCA says not to remove an attached tick yourself but to see a doctor. The English card says to take it out at once with tweezers.
- **marine-stings (no card)**: MOIS (nttId 71923) scrapes stingers off with a card. The English card lifts them off with tweezers or two cards and says never to rub.
- **poisoning (no card)**: a MOIS release (nttId 70717) tells people to make themselves vomit.
- **snake-bite (no card)**: KDCA tells people to keep the bite below the heart, which the English card doesn't.

## 4. Gaps and near misses

- **high-rise-fire: gap, no card.** The card must tell people to leave by the stairs when they are clear of fire and smoke, and no usable source says so. 20 MOIS fire releases were read. The closest is nttId 123546 (https://www.mois.go.kr/cmm/fms/FileDown.do?atchFileId=FILE_00142443PgC6h-a&fileSn=1): "대피 시에는 고립이나 연기·유독가스 유입 위험이 있는 승강기보다는 계단을 이용한다." That only prefers stairs to the lift. For a fire elsewhere in the block, the same text tells people to stay in, close the windows and follow announcements. Ready.gov/ko has no high-rise fire advice. The app falls back to English.
- snake-bite (vital): KDCA says nothing on rings and tight clothing or on tourniquets.
- hypothermia (vital): only a short Ready.gov avalanche passage; no wet clothes, alcohol or CPR.
- choking, choking-infant: the KDCA page is narrative and carries the type 0 mark, not type 1.
- frostbite, mushroom-poisoning, avalanche, gas-leak, candle-safety: one or two sentences each.
- handwashing: FDA and KDCA give only the time, not the technique.
- water-bleach: Ready.gov's dose is ruled out by the brief.
- potassium-iodide: the CDC Korean text has a wrong statement.
- nuclear-explosion: CDC's "where to go" PDF was not used because it says it is taken from Ventura County, California, material, so it may not be a US government work.
- flood-return-home, after-toxic-cloud, toxic-cloud-escape: covered only in part; what exists is in flood and chemical-release.
- utility-shutoffs: the Ready.gov page doesn't say where the valves and the panel are or how to turn them, nor "don't touch switches if you smell gas", and its gas step is mistranslated ("가스 자금").
- air-raid: only drill notices.
- drowning: two KDCA releases (311895, 214408) were found but not read.
