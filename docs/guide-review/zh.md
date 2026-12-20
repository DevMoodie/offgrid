# Guide cards in Simplified Chinese: review notes

70 cards (26 vital), 2026-12-20, all excerpts. No medic has read them.

**Desk check, 2026-12-20, by Claude, not a clinician.** The 26 vital cards were read in full and matched to their sources by
`check-sources.mjs`; the seven to start with were also compared line by line with the English cards. Every emergency number was
checked to turn into the reader's own. Two changes, both with official text only:
- **burns**: the step "持续浸泡冷水30分钟" is out (`[…]`). It set no limit, while the other source, kept below it, says not to soak
  large burns (risk of chilling).
- **babies-heat**: NSW Health's heat-stroke signs added (fits, loss of consciousness, hot dry skin) with its "call at once".

Nothing else found that would send someone the wrong way. The gaps below stay for a clinician, first of all:
radiation-decontamination (no "don't scrub", no "cover wounds"), shock (says to get to hospital fast but gives no number to
call), choking (no rescue breaths for an unconscious child).

Two groups: 48 cards from Chinese editions published by US, Australian and Finnish bodies (already Simplified), and 22 from
Taiwanese public bodies, whose Traditional text was converted character by character (the licence line of each card says so).
`check-sources.mjs` finds every sentence but nine: eight sit in PDFs whose text layer is broken (heat-stroke, wildfire-smoke-ash,
wildfire-house-prep, flood-cleanup-health; compared by hand), and one in stroke names 沈静芬, a surname the converter gets wrong.
Sources and licences: `docs/guide-sources/zh.md`.

**Start with** cpr-adult, choking, bleeding, burns, heart-attack, babies-heat and radiation-decontamination.

## 1. Cards from Chinese editions published abroad

Vital cards in bold.

| id | source | for a native-speaking medic |
|---|---|---|
| **carbon-monoxide** | HIT + EPA + FEMA | "瓦斯炉" is a Taiwan/HK-leaning word for gas stove. No "don't go back in" |
| **heat-stroke** | FEMA + NSW Health | Follows FEMA and the English card: nothing to drink in heat stroke. NSW's own heat-stroke advice (small sips if able, feet raised) was left out. FEMA says "可能需要紧急医疗" (may need), softer than the English card. Symptoms list both dry skin and heavy sweating. Heat exhaustion: "see a doctor at once if no better", while the English card sends everyone to a clinic |
| **babies-heat** | NSW Health | Seizures, loss of consciousness and hot dry skin come from NSW Health's general heat sheet, which names babies as a risk group. No "no water under 6 months" in so many words: it says breast milk needs no extra water |
| **cooking-without-power** | EPA + HIT + Ready.gov | EPA's sentences on vented appliances are left out and marked `[…]` |
| **generators** | Ready.gov + EPA + Energy Safe Victoria | One dangerous mistranslation left out, see section 3 |
| **earthquake** | Ready.gov + FEMA | The headings 伏地 / 掩护 / 抓牢 are ours; the page prints "爬下（或锁好）", "盖住", "扶好". China's usual advice differs in places (see section 4) |
| **house-fire** | Ready.gov | Burn treatment lines left out |
| **flood-return-home** | FEMA + Energy Safe Victoria + Victoria + Ready.gov | No "turn off the main gas valve" step; says open windows and leave. 8 to 10 m from fallen lines is the Victorian distance |
| **nuclear-explosion** | Ready.gov + FEMA | "Get inside within 10 minutes", 24 hours, centre or basement: all present |
| **radiation-decontamination** | Ready.gov + HIT | Missing: don't scrub or scratch the skin, cover wounds, put the bag far from people, wipe nose, eyelids and ears |
| **chemical-release** | Ready.gov + HIT | "请用布或毛巾浅呼吸" = take shallow breaths through a cloth. The "outside" part is HIT's because Ready.gov's "朝源头的上风方向" is ambiguous. "一桩建筑物" is HIT's typo for 一栋 |
| **biological-attack** | Ready.gov | — |
| potassium-iodide | EPA | No dose table, no over-40 advice, nothing on nuclear bombs. Says only on officials' instruction, and that too much can kill |
| boiling-water | Ready.gov | 1 minute only: no "3 minutes above 2,000 m" |
| water-storage | Ready.gov | The teaspoon of bleach per quart is for rinsing the container, not for drinking water. The sentence is clumsy: check it can't be misread |
| fridge-outage | Ready.gov + FEMA | — |
| emergency-food | Ready.gov | — |
| power-outage | Ready.gov + FEMA | "40 度" has no unit in the source; our bracket adds °F and °C |
| heating-without-power | EPA + Ready.gov | Allows kerosene heaters with ventilation and K-1 fuel, as Ready.gov does |
| flood-cleanup-health | EPA + Ready.gov | — |
| handwashing | FEMA + HIT + FDA | Time and occasions, no hand-rubbing steps |
| extreme-heat | Ready.gov + NSW Health | — |
| keeping-home-cool | Ready.gov + EPA | No fan blowing on you above 32.2 °C |
| wildfire-smoke-ash | EPA + Ready.gov + NSW Health | "portable air cleaner" is left in English in the source, with the Chinese in brackets |
| disabilities-older | HIT + Ready.gov + FEMA | "氧浓缩器" = oxygen concentrator (usual word 制氧机). Covers power for dialysis, oxygen and refrigerated medicines |
| explosion | Ready.gov + HIT | — |
| active-attacker | Ready.gov + FEMA | Run, hide, fight: differs from some mainland school advice |
| fake-workers-scams | FEMA + Ready.gov | US terms: 社会保障号码, 联邦工作人员 |
| insurance-claims-aid | FEMA | Generic steps only |
| tsunami | Ready.gov | 100 ft / 1 mile |
| landslide | Ready.gov | — |
| wildfire-house-prep | FEMA + Ready.gov | Zones in feet |
| winter-storm, thunderstorms, flood, wildfire, shelter-in-place, evacuation | Ready.gov, some + FEMA or Victoria | — |
| candle-safety, emergency-kit, documents-money, pets, grab-and-go, prepare-small-budget, family-plan, texts-not-calls, earthquake-prepare, phones-batteries | Ready.gov and others | — |

## 2. Cards from Taiwan's public bodies

- **cpr-adult**: has the AED, full recoil, 30:2 and hands-only. Doesn't say: lie them on their back, second hand on top, straight arms, pinch the nose, gasping is not breathing.
- **choking**: 5 back blows then abdominal thrusts. Doesn't give a number of thrusts; compressions at "about 100" a minute; for unconscious children English starts with rescue breaths; no check-up after thrusts. "大拇置" is the source's typo.
- **bleeding**: pressure, tourniquet 5-8 cm above the wound and note the time, head, chest, objects left in. The neck and "press the chest wound lightly" lines are out (section 3). Two sources: one puts cloth on first, the other says never remove it.
- **burns**: cooling 20-30 min, cover, no ointments. Soaking ("泡") only with its "not for large burns" limit. Says nothing on blisters or on chilling a child.
- **stroke**: smile/arms/speech, note the time, don't drive, call; mini-stroke. "3小時內" is when to reach hospital.
- **heart-attack**: built from six MOHW news pages. Symptoms incl. arm pain, women's signs, don't drive, CPR+AED if they collapse. Not there: jaw/neck pain, angina vs heart attack. Some sentences open with weather or news, kept because sentences stay whole.
- **high-rise-fire**: says go down when the way is clear of smoke, else close the door and seal it.
- **kitchen-oil-fire**: lid, heat off, never water, keep the lid on. Doesn't say not to move the pan.
- **air-raid**: Taiwan's siren patterns are left out (`[…]`), the mainland's differ. 「防空避难」 signs are Taiwan's. No unexploded ordnance.
- **gas-leak**: no switches, valve off, windows, out, call from outside. Doesn't say not to go back in.
- **seizures**: 5 minutes, side position, nothing in the mouth. Doesn't list: first seizure, pregnancy, diabetes, in water.
- **shock**: lie down, legs up if no fracture, warm, nothing to drink. Says "頭傾向一側" and check pulse every 10 min; spinal injury only covered by "don't move".
- **altitude-sickness**: go down 500-1000 m at once for HACE/HAPE, never alone. Page last updated 01/10/2012.
- **calling-112**: numbers as printed are 119. Doesn't say not to hang up. A joking section on staying calm is out.
- diarrhoea-vomiting: children only (title says so). Runs "see a doctor" without a 24-hour limit.
- pain-relievers: acetaminophen only; Taiwan's 乙酰胺酚, explained in `note:` as 对乙酰氨基酚. Max 4,000 mg a day for adults, no child doses.
- wild-foods: mushrooms only. fever-children: "see a doctor" cases first. sprains: ankle, no signs of a fracture.
- stings-ticks: no scorpions. grief-loss: no child-specific part. signalling-rescue: no three-signal rule.

Taiwan words a mainland reader may stumble on, left as they are: 瓦斯 (燃气), 公分 (厘米), 行動電話 (手机), 心肌梗塞, 冷氣, 網路, 仿單 (说明书), 硬蜱/壁虱.

Cards with phone numbers in the text: 119 in cpr-adult, choking, bleeding, burns, stroke, heart-attack, high-rise-fire,
calling-112, gas-leak, seizures, stings-ticks. `guide-core.ts` already swaps Taiwan's 119 (120 on the mainland, all
three numbers on non-health cards). No 911, 110 or 112 in the 22 bodies. The drowning draft has 119, 118, 110, 112.

## 3. Sentences and cards left out

### Editions published abroad

Wrong or dangerous in the Chinese (worth reporting to the publisher):
- **Energy Safe Victoria, generators**: tells people to put the generator in a "车库" (garage), eaves or corridor. The English says carport. Deadly: left out.
- **Energy Safe Victoria, floods**: "排气前" (before venting) for "before evacuating" in the LPG cylinder line. The meter handle "to horizontal" is specific to Australian meters.
- **Ready.gov evacuation**: "除非有水淹的危险，否则不要把冰箱和冰柜的插头插上" says the opposite of the English (don't plug in, for don't unplug). FEMA's correct sentence is used.
- **Ready.gov heat**: the illness section calls heat stroke "心脏病" (heart disease) and heat exhaustion "中暑". The whole section is out.
- **Ready.gov hazmat**: "找到距离就地避难所最近的建筑物", the stove/tape line, glasses in bleach, the "避难所 12345" text line.
- **Ready.gov thunderstorms**: "避开流水" (keep away from flowing water; means taps). FEMA's sentence is used.
- **Ready.gov wildfires**: the 30 ft zone reads as a zone built 30 ft away; "使用湿碎屑尽量减少"; "不必要的远足" (unnecessary hikes).
- **Ready.gov explosion**: "大声喊叫只是作为避免吸入灰尘的最后手段" (shouting as a way to avoid dust).
- **Ready.gov winter-weather**: "95 度" with no unit for hypothermia; "双手摸索"; a garbled line on freezing rain.
- **Ready.gov food**: garbled lines on perishables, alternative cooking and letting rubbish pile up; "不要…" mixing formula as a last resort.
- **Ready.gov water**: the bleach dose for drinking water (ruled out by the brief), the oxygen line, "不要喝碳酸饮料…而不是喝水".
- **Ready.gov power-outages**: throw away refrigerated medicines after a day. Conflicts with FDA's exception for life-saving drugs.
- **Ready.gov home-fires**: cool burns "3 到 5 分钟" and cover with a dry cloth. In the English too, but conflicts with the burns card.
- **Ready.gov radiation**: the line on removing radioactive material from inside the body.
- **Ready.gov tsunamis, pets, landslide, low-and-no-cost, financial, safety-skill, public-spaces, car, floods, earthquakes**: single broken lines (for example "额外的载玻片" for further slides, "开发好友系统", "电表的正确关闭程序" for the gas meter, "召开文件袋会议", one line still in English).
- **Ready.gov safety-skill**: "如果天然气泄漏，电火花会点燃天然气" was dropped from the electricity part, because next to "how to cut the power" it could send someone to the panel during a gas leak.
- **HIT**: 15-second hand washing, 1:10 bleach, the pain medicine line, "confusion is an early sign" of carbon monoxide poisoning, the 2-hour fridge rule (the other sources say 4 hours), and the nuclear sheet's "leave right away".
- **NSW Health**: sips of water and raised feet in heat stroke, and the aspirin/ibuprofen/paracetamol line.
- **EPA radiation**: three sentences with typos ("血液收的速度", "一次计量").
- **InfoFinland**: "ventilate thoroughly if you suspect carbon monoxide" (weaker than get out and call).
- COVID-19 lines everywhere.
- caring-sick-person, utility-shutoffs, livestock: cards were made, then dropped, for saying less about safety than the English ones (a baby under 3 months with fever, not touching switches when gas smells, letting animals out).

### Taiwan

- high-rise-fire (臺北市 FAQ): "濃煙中應儘速逃生" and feeling along the wall (send people through smoke, against its own other page); ropes of sheets and drainpipes.
- gas-leak: leaving only "if the leak is serious"; the leak-testing part.
- seizures: "勿移動" (against the side position) and the "超過1小時" sentence.
- stings-ticks: tweezers on a bee's sting.
- altitude-sickness: the risk table (it swaps the abbreviations HACE and HAPE), drug lists, folk remedies.
- diarrhoea-vomiting: "急性期可先短暫禁食" (against the page's own advice).
- fever-children: the MOHW copy of the FDA text has "5°C" for 38.5°C; the FDA page was used.
- signalling-rescue: a radio frequency misprint and a Taiwan-only app.
- heart-attack: 臺北市 slogan limited to people "with a heart history".
- bleeding: no force on a neck wound, and only light pressure on a chest or belly wound with nothing in it (against the English card's firm pressure).
- air-raid: Taiwan's siren patterns, including the 90-second all-clear.
- calling-112: the section for callers who panic. heart-attack: a sentence of news.

## 4. Conflicts with the English cards

### Editions published abroad

- **heat-stroke**: NSW Health lets the person sip water if able. FEMA says nothing to drink; the English card says nothing about it. FEMA's is used.
- **earthquake**: "stay inside, don't run out" is US advice. Mainland advice may say to run out from a ground floor; don't mix the two.
- **flood**: car trapped in fast water: stay in, go to the roof if it fills. Same as the English card.
- **nuclear-explosion**: HIT's "leave right away" contradicts Ready.gov, so it was not used.

### Taiwan (no card made)

- **cpr-child**: five cycles of CPR before leaving to call, no five rescue breaths first (English: five breaths, then 1 minute of CPR before leaving to call).
- **choking-infant**: complete while awake; once unconscious it has no rescue breaths. Another page still uses two fingers, dropped by the AHA in 2025.
- **drowning**: good on reaching and throwing; no first five breaths, no AED.
- snake-bite: MOHW, CDC and Taipei advise a band above the wound.
- tourniquet: 連江 says not too tight and loosen it now and then.
- chemical-burns: Taipei says some chemicals must not be rinsed.
- asthma-attack (消防署 article 881): no dose, waits an hour.
- water-bleach: two amounts in the same text don't match.
- pesticide-poisoning: 10-15 min rinse, clothes not mentioned; third-party author too.
- disinfecting-surfaces: CDC 2001 text uses bleaching powder and cresol.

## 5. Gaps and near misses

### Editions published abroad

Vital ids with **no card** from these editions:
- **stroke, heart-attack** (made from Taiwan's sources): the HIT sheets are non-commercial, and the FDA heart sheet has no "call emergency" step. CDC's pages refused automated requests.
- **hypothermia**: no source covers severe cases, CPR or the unconscious person.
- **babies-cold, lithium-batteries**: no Chinese source found.
- **car-floodwater**: only "stay in, go to the roof, don't drive through"; those lines are in flood.

Near misses: frostbite (no "seek medical care" step), lightning-outdoors (lines are in thunderstorms), medical-devices (lines are in disabilities-older), food-after-flood, coping, home-isolation, masks, stranded-car, pipes-frozen-burst (one or two lines each).

Nothing usable: medicines-after-disaster, insulin-no-power, water-filters, hidden-water, water-after-flood, feeding-babies, powdered-formula, staying-warm-cold-home, snow-shovelling, suspicious-object, after-toxic-cloud, nuclear-plant-zones, stomach-bug-home, mosquitoes, children-after-disaster, replacing-documents.

### Taiwan, Hong Kong, Macau, Singapore and the mainland

- **hypothermia**: the 疾管署 page (https://www.cdc.gov.tw/Category/ListContent/wL-8Abm9o5_5l4gSOR8M5g?uaid=_VBRPRbLJSqI9J9_wSjD2w) gives the 35 °C limit, symptoms, keep warm and dry, get help; no order for warming, nothing on unconscious people or CPR. Not enough for a vital card. 玉山's 25-point text is a repost of someone else's.
- typhoon: the guide has no such id; flood, landslide and evacuation already have zh cards.
- One sentence or too short: recovery-position, poisoning, road-accident, toxic-cloud-escape, stuck-in-lift, suicidal-thoughts.
- mushroom-poisoning: no text warns that symptoms come late. low-blood-sugar: only 彰化 (ask) and the FDA weekly (no changes).
- electric-shock: only a Taipei labour PDF with no licence. crowd-crush: a Hualien PDF, licence unread (https://cs.hl.gov.tw/Upload/202301161513421017121.pdf).
- anaphylaxis, childbirth, eye-injuries, head-injury, fractures, wounds: only ambulance-crew manuals or hospital pages.
- Nothing usable found: help-without-voice-call, dehydration, oral-rehydration-home, alcohol-poisoning, marine-stings, blast-injuries, crush-injury, first-aid-kit, child-medicine-doses, medicine-reserve, home-canning, butane-heater, avalanche, flash-flood-camping, river-crossing, unexploded-ordnance, metro-train-emergency, toilets-no-water, rubbish-waste, panic-attack, loneliness-isolation, radio-and-sirens (Taiwan's frequencies only), lost-child, intruder, drink-spiking.
- Sites that refused or didn't answer (not worked around): hpa.gov.tw and health99 (the richest for health), tfdp.com.tw, nhi.gov.tw, taipower.com.tw, ssm.gov.mo, and those in the table.
