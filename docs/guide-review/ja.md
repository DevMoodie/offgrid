# Guide cards in Japanese: review notes

36 cards (10 vital), 2026-12-19. All sentences are word for word from the sources; `check-sources.mjs` finds every one. No native speaker has read them yet.

Sources: 政府広報オンライン, 首相官邸, 総務省消防庁, 厚生労働省, 気象庁, 環境省 (公共データ利用規約 1.0, "…を加工して作成" in the licence line); 国民保護ポータルサイト (政府標準利用規約 2.0, CC BY 4.0 compatible); Ready.gov ja (public domain). gov-online and FDMA pages show no date, so those cards carry the access date.

## 1. Imported cards

Vital cards in bold.

| id | source | for a native-speaking medic |
|---|---|---|
| **cpr-adult** | gov-online + FDMA WEB講習 | The text never says to put the second hand on top or to let the chest rise fully between pushes (the English card does). Only explanation sentences of the FDMA quiz are used, never its true/false statements. On the AED checks, the source's "→" is a nested bullet here |
| **heat-stroke** | gov-online + FDMA | Severity table (Ⅰ–Ⅳ度) turned into bullets. The source says to call an ambulance when the person can't drink or is confused; the English card calls at once for heat stroke |
| **calling-112** | gov-online | Ambulance only (119): nothing on fire or police (110) |
| **kitchen-oil-fire** | FDMA e-カレッジ | Adds extinguisher (4–5 m) and wet sheet, which the English card lacks. Does not say to call 119 |
| **earthquake** | 首相官邸 + Ready.gov | Bed, wheelchair and after-the-shaking lines are Ready.gov's. "シート付きの車いすや歩行器" |
| **air-raid** | 国民保護ポータル | Written for ballistic missiles, not aircraft or drones |
| **chemical-release** | 国民保護 PDF ch. 4 | Shorter than the English: no eye rinsing, no bagging of clothes, no car advice |
| **biological-attack** | 国民保護 PDF ch. 4 | Shorter than the English |
| **nuclear-explosion** | Ready.gov | See section 3: the Japanese government's own leaflet differs. Going outside to fetch relatives, and safe food, water and medicines, are not covered. "フォールアウト", "シェルター待機" |
| **generators** | Ready.gov | Distances in feet (20フィート, about 6 m) |
| tsunami | 首相官邸 + 気象庁 | — |
| landslide | 首相官邸 | — |
| flood | Ready.gov | "最高レベルの場所" means the highest floor |
| evacuation | gov-online | Japan's 警戒レベル system, different from the English card |
| earthquake-prepare | gov-online | — |
| emergency-kit | gov-online | — |
| emergency-food | gov-online | — |
| water-storage | gov-online + 首相官邸 | Tap water kept as drinking water for about 3 days; 3 litres a day |
| family-plan | gov-online + 首相官邸 | 171 |
| texts-not-calls | Ready.gov + 首相官邸 | "帯域幅を必要としない" (English: less bandwidth). 171 |
| phones-batteries | Ready.gov | — |
| extreme-heat | gov-online | 1.2 litres a day of water to drink |
| explosion | 国民保護 PDF ch. 3 | — |
| power-outage | Ready.gov | 20フィート |
| wildfire | Ready.gov | "呼吸器" means a respirator mask |
| winter-storm | Ready.gov + 首相官邸 | Frostbite and hypothermia signs left out (section 2) |
| thunderstorms | Ready.gov + 首相官邸 | Tornado part added from 首相官邸. 6インチ / 1フィート |
| active-attacker | Ready.gov | "Run, Hide, Fight": Japanese police may advise otherwise on fighting |
| documents-money | Ready.gov (two pages) | "投薬" means medicines |
| prepare-small-budget | Ready.gov | — |
| shelter-in-place | Ready.gov | "外の不確実性を回避", "室内" for "interior room" |
| insurance-claims-aid | gov-online | Japan only (罹災証明書); amounts may change |
| pets | 環境省 | Preparation more than steps |
| coping | 厚生労働省 | Written after the 2016 Kumamoto earthquake ("今回の地震のように"). Breathing: out 6 s, in 6 s |
| wild-foods | gov-online | Covers plants too. Says to go to a clinic when ill; no "keep a sample" |
| signalling-rescue | gov-online + 首相官邸 | Wait in open ground or on a ridge; snow part says to dig a snow hole |

## 2. Sentences left out (Ready.gov ja unless noted)

- radiation: "屋内にとどまる：特に指示がない限り、避難してください。" says evacuate; the English says take shelter.
- radiation: "カバーしきれなかった肌や髪" (wipe skin "that was not covered") and "気分が高揚しているとき" (English: upset) are mistranslated. So the card has no advice for people who cannot wash, marked […].
- winter-weather: "冬季暴風警報が…すぐに避難してください。" says evacuate; the English says find shelter.
- winter-weather: "体温が95度以下" is Fahrenheit with no unit, so the whole frostbite and hypothermia part is out.
- power-outages: three "40度" food sentences are Fahrenheit with no unit (a Japanese reader takes 40 °C); "完全な冷凍庫" for "a full freezer".
- floods: "具合が悪くて…その場に避難", "振り返りましょう！", "現時点に留まりましょう", "ダウンした電力線も水を充電する": garbled.
- wildfires: "避難を命じられていないのに煙が…" drops "stay inside"; "避難所を確保" for "shelter in place".
- earthquakes: "Drop, Cover, Hold On の準備" is in English; the cover and hold-on steps are clumsy, so 首相官邸's are used.
- public-spaces: "障壁を設けるます" (typo). shelter: "テープテープ" (typo), and the heading "外出自粛" is wrong for sheltering in place.
- financial-preparedness: "考えられるすべての危険に.", "機会からの働きかけ": broken sentences.
- low-and-no-cost, get-tech-ready, thunderstorms: FEMA app, SMS codes, NOAA and other US-only lines.

## 3. Conflicts with the English card

No card was made from these texts, except where noted.

- nuclear-explosion: 国民保護 leaflet says to get as far from the explosion as possible, avoiding downwind; the English card and Ready.gov say get inside and stay 24 hours. The card uses Ready.gov.
- cpr-child, choking-infant (gov-online 6450, FDMA): two-finger compressions and chest thrusts, against two thumbs; 5–6 blows per set, against 5; no 5 initial breaths.
- burns (gov-online 9262): cool 10 minutes or more, against 20–30.
- poisoning (gov-online 6450): water or milk for detergent and vomiting for tobacco, against nothing by mouth and never vomit.
- stomach-bug-home (gov-online 7449): 200 ppm chlorine for surfaces, against 1,000–5,000 ppm.
- utility-shutoffs (Ready.gov): only a professional may turn the gas back on; in Japan the user resets the マイコンメーター (gov-online 9034).

## 4. Near misses

- **high-rise-fire (vital): gap, stays in English.** No usable source tells people to leave by the stairs when they are clear of fire and smoke. Looked at:
  - 大阪市消防局, https://www.city.osaka.lg.jp/shobo/page/0000552305.html: only "エレベーターがあっても絶対使用しないで下さい。" It also says to try to get out even at some risk when flames block the only exit, against the English card's close the doors and wait.
  - FDMA leaflet for 民泊 guests, https://www.fdma.go.jp/mission/prevention/suisin/items/minpaku_leaf_jpn.pdf: "玄関から廊下を通じて避難階段から建物の外に避難します。" has no condition about smoke.
  - FDMA guideline 消防予第639号, https://www.fdma.go.jp/laws/tutatsu/items/221216_yobou_639.pdf: "階段室に煙が流入していない場合" is an example in a list for managers of buildings with a single staircase, not an instruction to residents.
- gas-leak (vital), FDMA e-カレッジ: ventilate, close valves, call the gas company, but never says to leave the building or to call from outside.
- lithium-batteries (vital), gov-online radio 2025-12: only an interview; its extinguishing sentence has a typo (消化器), and nothing on not puncturing or where to leave the battery.
- radiation-decontamination (vital), Ready.gov: no bagging of the contaminated clothes, and the wiping step is mistranslated (section 2). Its clear clothing and washing lines are in nuclear-explosion.
- house-fire (vital), Ready.gov: the door-check step is garbled and burns are cooled 3–5 minutes; FDMA keeps the escape steps in a video.
- suicidal-thoughts (vital), gov-online 7514: good advice for helpers, but nothing for immediate danger.
- choking, gov-online 9901: about 餅 only, no chest thrusts for pregnant or large people.
- flood-return-home (vital), gov-online 9034: nothing on standing water or damaged structures.
- flash-flood-camping (vital), gov-online 9827: warning signs only.
- blood-clot-leg (vital), MHLW Q&A: credited to a research group, and no "call an ambulance".
- carbon-monoxide (vital), MHLW: prevention only, no rescue steps.
- feeding-babies, MHLW: one paragraph that has powdered formula as the fallback, with no safe mixing steps.
- fridge-outage, Ready.gov: the same Fahrenheit problem.
- Other FDMA WEB講習 topics: one or two usable sentences each.

Licence problems: gov-online's 防災特集 pages are "提供：＋ソナエ・プロジェクト"; JMA's thunder page quotes 日本大気電気学会; 首相官邸's avalanche text is credited to 全国地すべりがけ崩れ対策協議会; FDMA's 地震防災マニュアル is All Rights Reserved. All skipped.
