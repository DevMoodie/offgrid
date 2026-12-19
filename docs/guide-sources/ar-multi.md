# Arabic (ar) + multilingual publishers (ja, ko, ru, tr, hi, ur, fr, de, ar)

Researched 2026-12-19. Methods: Ready.gov's English pages were downloaded and their `hreflang` alternates read
(229 pages); every translated page was downloaded and its text length compared with the English page; MedlinePlus
`/languages/<lang>.html` pages were parsed item by item (publisher per item); small PDFs were fetched only to read
their licence line. Saudi Civil Defense (998.gov.sa), Saudi Red Crescent (srca.org.sa), UAE NCEMA (ncema.gov.ae),
and the Jordanian, Egyptian and Kuwaiti health ministries did not answer from this network (timeouts or DNS
failures). getready.govt.nz (NZ) and fema.gov send 403 to automated clients.

**Headline:** the one big usable cross-language source is **Ready.gov (FEMA)**. It has real HTML translations in
**ar, fr, ja, ko, ru** of about 38 hazard and preparedness pages, all complete (see the length check below). It
has nothing usable in hi, ur, tr or de. The next best are Health Information Translations' 2007 **emergency series**
("without copyright restrictions", bilingual PDFs in ar fr hi ja ko ru) and **GOV.UK/UKHSA** heat, cold, flood and
drought leaflets under OGL (ar, hi, ur). No Arabic-country government source has an open licence for its guidance
pages: Saudi MOH and the UAE portal forbid copying outright.

## 1. Sources

| Source | Publisher | Lang | URL | Licence (quote + terms URL) | Verdict | Cards covered |
|---|---|---|---|---|---|---|
| Ready.gov translated pages | FEMA / DHS (US) | ar fr ja ko ru (hi: hurricanes + cybersecurity only; de: only the FIFA 2026 page) | `https://www.ready.gov/{ar,fr,ja,ko,ru}/<slug>` (list in §2.1) | US federal work, 17 U.S.C. §105. Ready.gov's terms page (https://www.ready.gov/terms-and-conditions) has no copyright clause, only "The Ready workmark logo and related marks are trademarked". The repo already treats FEMA/Ready.gov as public domain (docs/EMERGENCY_GUIDE_PLAN.md) | **usable** (no logos; credit FEMA) | ~45 cards (§2.1) |
| HIT emergency series ("Central Ohio Trauma System" partnership, 2007, revised 2019) | Health Information Translations (Ohio hospitals + Columbus Public Health) | ar fr hi ja ko ru (no de tr ur) | `https://storage.googleapis.com/healthinfotranslations-pdfdocs/…` (list in §2.2) | Footer of each PDF in this series: "Available for use as a public service without copyright restrictions at www.healthinfotranslations.org." (checked on 10 PDFs in 6 languages). No web terms page found (the site is a JS app) | **usable** (a waiver more than a licence: credit HIT and the partnership; keep the source note) | ~20 cards (§2.2) |
| HIT, all other sheets (heart attack, stroke, seizures, ankle sprain, hand washing, low blood sugar, burns…) | Health Information Translations | ar fr hi ja ko ru | same bucket, e.g. `HeartAttack_ARA.pdf` | Footer: "Unless otherwise stated, user may print or download information from www.healthinfotranslations.org for personal, non-commercial use only." | **not usable** (NC). Includes HandWashing_*.pdf even though its source is CDC | 1.26 1.27 1.28 1.29 1.13 1.12 11.1 (would have been) |
| GOV.UK, UKHSA translated leaflets | UK Health Security Agency | ar hi ur (+ bn gu pa pl pt ro so ta uk…); no fr de ja ko ru tr | §2.3 | GOV.UK footer: "All content is available under the Open Government Licence v3.0, except where otherwise stated" (every GOV.UK page, e.g. https://www.gov.uk/guidance/public-health-impact-of-drought-advice-for-the-public.ar) | **usable** (OGL v3: credit "Contains public sector information licensed under the Open Government Licence v3.0"; no endorsement) | 6.2 6.51 1.18 6.5 6.3 6.1 1.16 11.8 9.11 (§2.3) |
| CDC carbon monoxide flyer + generator safety sheet | CDC (US) | CO flyer: ar fr ko; generator sheet: ar fr. Nothing in ja ru hi ur tr de | https://www.cdc.gov/carbon-monoxide/media/pdfs/campaign_flyer_AR.pdf, …_FR.pdf, Flyer_Danger_KO-KR_LR.pdf; …/CO_Generator_Safety_Arabic_1.pdf, …_French_1.pdf | https://www.cdc.gov/other/agencymaterials.html: "Most of the information on the CDC and ATSDR websites is not subject to copyright, is in the public domain"; conditions: credit the agency, no endorsement implied, "You may not change the substantive content of the materials" | **usable** (PDF only) | 1.24, 5.2 |
| CDC, other translations | CDC | ar fr (hand-washing posters, archived); everything else is vaccines | — | as above | usable but negligible | 11.1 (poster images) |
| FDA "Food and Water Safety During Power Outages and Floods", French | FDA (US) | fr (+ es) | https://www.fda.gov/food/buy-store-serve-safe-food/securite-sanitaire-des-aliments-et-de-leau-lors-de-pannes-delectricite-et-dinondations (HTML) | https://www.fda.gov/about-fda/about-website/website-policies: "Unless otherwise noted, the contents of the FDA website (www.fda.gov) — both text and graphics — are not copyrighted. They are in the public domain and may be republished, reprinted and otherwise used freely by anyone without the need to obtain permission from FDA." | **usable** | 4.1 4.5 3.6 |
| FDA "Food Safety at Home" leaflet | FDA | ar fr ja ko ru | ar https://www.fda.gov/media/163601/download, fr …/163605, ja …/163608, ko …/163609, ru …/163615 (PDF) | as above | **usable** (general kitchen hygiene; weak fit) | 4.x background only |
| FDA Korean consumer updates | FDA | ko | e.g. hand sanitizer https://www.fda.gov/consumers/consumer-updates/anjeonhage-son-sejeongjeleul-sayonghagi (HTML) | as above | **usable** | 11.1 (partial) |
| FEMA.gov Arabic recovery pages | FEMA | ar (FEMA.gov's language bar suggests the same set as Ready.gov; only ar checked) | https://www.fema.gov/ar/disaster/recover/replacing-vital-documents, …/ar/disaster/recover/rumor-response, …/ar/assistance | US federal work (no terms page found; fema.gov blocks curl, read through a fetch tool) | **usable** (US-specific) | 14.2, 14.11 (partial), 14.1 (US-only) |
| NSW SES "In your language" | NSW State Emergency Service (Australia) | ar ko (flood, storm, tsunami); hi ur (flood); tr (flood tips) | https://www.ses.nsw.gov.au/languages/arabic/flood, /storm, /tsunami; …/languages/turkish/flood | https://www.ses.nsw.gov.au/privacy-copyright-disclaimer: "All NSW State Emergency Service material on this website is licensed under the Creative Commons Attribution 4.0 licence, except as noted below." But the same page's disclaimer: "You may download, store in cache, display, print and copy the information in unaltered form only. You may not re-transmit, distribute or commercialise the material without the permission of the NSW SES." | **ask permission** (terms contradict each other). Translations are infographic and poster PDFs. The site's HTML "translations" are **machine-translated** (its own banner says so): never use those | 9.2 9.6 9.7 9.9 |
| NZ Get Ready translated factsheets | National Emergency Management Agency (NZ) | ar (tsunami "Long or Strong, Get Gone", plan template), ja ko hi (Drop, Cover, Hold), hi ja ("What Would You Do?" booklet), ru (plan template) | listing: https://getready.govt.nz/prepared/resources (filter by language). File URLs not retrievable: the site returns 403 to automated clients | https://civildefence.govt.nz/about/copyright (read through search; the page itself returns 403 here): "unless indicated otherwise for specific items or collections of content, this copyright material is licensed for re-use under the Creative Commons Attribution 4.0 International licence" | **usable** (CC BY 4.0; check each file's own notice) | 9.1 9.7 8.1 (short factsheets, PDF) |
| getready.gov.au (national natural-hazards site) | Queensland Reconstruction Authority (Australia) | ar ko (+ zh fa ne pa es th vi) | https://www.getready.gov.au/languages/arabic/{bushfires,cyclones,earthquakes,floods,heatwaves,storms,tsunamis} (real HTML) | **no terms found** (no copyright or licence link anywhere on the site) | **ask permission** | 9.1 9.2 9.3 9.6 9.7 6.2 |
| Health Translations (Victoria) | Victorian Dept of Health (a directory of other publishers' leaflets) | many | https://www.healthtranslations.vic.gov.au/ | Site terms → https://www.health.vic.gov.au/copyright: "You may not publish, reproduce, adapt, modify, communicate or otherwise use any part of this website (in particular for commercial purposes)." Each listed leaflet carries its own publisher's terms | **not usable** as a source; may help find items | — |
| Australian Red Cross (Easy English RediPlan, ar hi…) | Australian Red Cross | ar hi (+ others) | https://www.redcross.org.au/globalassets/cms/emergency-services/easy-english-rediplan/easy-english-rediplan_arabic.pdf | The RediPlan PDF claims copyright over all content and forbids copying without written permission, for personal non-commercial use (per search summary); site terms https://www.redcross.org.au/legal | **not usable** | — |
| BBK Ratgeber "Vorsorgen für Krisen und Katastrophen", translations | BBK (Germany) | ar tr ru fr en (+ pl es uk per BBK) | https://www.bbk.bund.de/SharedDocs/Downloads/DE/Mediathek/Publikationen/Buergerinformationen/Ratgeber/Fremdsprachen/ratgeber-{arabisch,tuerkisch,russisch,franzoesisch,englisch}_download.pdf?__blob=publicationFile (all 200, ~5.5–6 MB each, not downloaded) | **No terms found** on bbk.bund.de (the Impressum has no copyright clause). Older BBK brochures say "Das Copyright für Texte und Bilder liegt beim Bundesamt für Bevölkerungsschutz und Katastrophenhilfe" | **ask permission** (would cover kit, water, food, power cut, fire, CBRN, first aid in ar tr ru fr) | 7.1 3.1 4.2 5.1 9.4 10.x (assumed from the German edition) |
| UK Emergency Alerts factsheet, community languages | Cabinet Office (prepare.campaign.gov.uk) | ur (+ others) | https://prepare.campaign.gov.uk/wp-content/uploads/sites/196/2025/08/Emergency-Alerts-System-factsheet-community-languages_Urdu.pdf (seen in search; every language URL returns 301 here) | Not verified; GOV.UK campaign sites are normally OGL | ask permission / check | 8.3 (UK-specific) |
| IFRC International First Aid, Resuscitation and Education Guidelines 2020 | IFRC | en (fr es ar editions exist) | https://www.ifrc.org/sites/default/files/2022-02/EN_GFARC_GUIDELINES_2020.pdf | "Copies of all or part of this study may be made for non-commercial use, providing the source is acknowledged. … Requests for commercial reproduction should be directed to the IFRC at secretariat@ifrc.org." | **ask permission** (commercial needs it) | 1.x |
| ICRC (Arabic first aid etc.) | ICRC | ar + many | https://www.icrc.org/en/copyright-and-terms-use | Per search summary of that page: commercial use or publication of its documents needs prior express authorization | **not usable** without permission | — |
| WHO | WHO | ar fr ru (+ UN languages) | https://www.who.int/about/policies/publishing/copyright | Allows reuse "for non-commercial purposes" (CC BY-NC-SA 3.0 IGO); "Permission is required for commercial uses and licensing of WHO materials" | **not usable** | — |
| UNICEF | UNICEF | ar fr ru… | https://www.unicef.org/legal | "Any other use, including reproduction or translation of anything more than a de minimis portion of the Content of the UNICEF Web Site, requires the express prior written permission of UNICEF." | **not usable** | — |
| Saudi MOH awareness platform (منصة التوعية: first aid, seasonal health…) | Ministry of Health, Saudi Arabia | ar | https://www.moh.gov.sa/awarenessplateform/firstaid/pages/default.aspx | https://www.moh.gov.sa/portal/pages/terms.aspx: "يمنع نقل أو نسخ أي من محتويات بوابة وزارة الصحة أو إنشاء أية روابط إلكترونية خاصة بها أو عرض أي منها في إطار" (copying any content is forbidden, links allowed) | **not usable** | 1.x (would have been) |
| Saudi open data licence | SDAIA / NDMO | ar en | https://open.data.gov.sa/en/pages/policies/license (not reachable here) | Applies to datasets published on the National Open Data Platform, not to ministries' web guidance pages | n/a for guidance text | — |
| Saudi Civil Defense (998.gov.sa) | General Directorate of Civil Defense | ar | https://998.gov.sa/ | **no terms found** (site did not answer) | **ask permission** | 9.2 9.4 (flood and fire advice is published mostly through the press) |
| Saudi Red Crescent (srca.org.sa) | SRCA | ar | https://www.srca.org.sa/ | **no terms found** (DNS failure here) | **ask permission** | 1.x |
| UAE government portal u.ae ("Handling emergencies") | TDRA (UAE) | ar en | https://u.ae/en/footer/copyright | "TDRA reserves all copyright … Any unauthorised use, reproduction or printing of the information and materials contained in this website, is strictly prohibited." | **not usable** | — |
| UAE NCEMA "Your Guide to Emergencies" (ar/en PDF, ~9 MB) | NCEMA | ar en | https://www.ncema.gov.ae/ (did not answer) | **no terms found** | **ask permission** | 7.1 8.1 9.x |
| Qatar MOPH | Ministry of Public Health, Qatar | ar en | https://www.moph.gov.qa/arabic/Pages/default.aspx | **no terms found** on the home page | ask permission | — |
| Egypt MOHP, Jordan MOH / Civil Defence, Kuwait MOH / Kuwait Fire Force | — | ar | mohp.gov.eg, moh.gov.jo, cdd.gov.jo, moh.gov.kw, kff.gov.kw | not reachable (timeout or 403); **no terms found** | ask permission | — |

## 2. Usable sources: card → page

### 2.1 Ready.gov (FEMA). HTML, real text. Languages: ar, fr, ja, ko, ru

URL = `https://www.ready.gov/<lang>/<slug>`, lang ∈ {ar, fr, ja, ko, ru}. Slugs are the English ones except
`landslide-debris-flow`, `explosion`, `public-spaces` (all five languages), and for **ko only** `household-chemical-emergency`,
`safety-skill`, `financialpreparedness`, `tech-ready`, `plan-locations`. Translated text length / English text
length is 1.0–1.6 on every page (ru and ar longest), so all are full translations, not stubs.
Caveats: (a) the `public-spaces` translations are the **older "Attacks in Public Places"** page (Run/Hide/Fight,
mass attacks), not the current English "Mass Gathering Incidents" (which adds crowd crush). (b) Content is US-framed
(9-1-1, WEA, NOAA radio). (c) Ready.gov `/water` gives the FEMA bleach dose ("16 drops per gallon"), which the
repo already flagged as double the CDC/EPA dose (EMERGENCY_GUIDE_PLAN.md): don't use that sentence. (d) The repo
found errors in Ready.gov's **Spanish** translation (warning/watch swapped, etc.), so expect similar ones: a native
reader should check each excerpt.

| Card | Slug (section) |
|---|---|
| 7.1 emergency-kit | `kit` (Basic Disaster Supplies Kit; Maintaining Your Kit; Kit Storage Locations) |
| 2.1 first-aid-kit | `kit` (one item in the list only, weak) |
| 7.2 documents-money | `financial-preparedness`; `kit` (Additional Emergency Supplies: documents, cash) |
| 7.3 shelter-in-place | `shelter` (Sheltering in Place) |
| 7.4 evacuation | `evacuation` (Before / During / After an Evacuation) |
| 7.10 grab-and-go | `evacuation` (Know What to Bring), partial |
| 7.5 pets | `pets` (Make a Plan; Build a Kit for Your Pet) |
| 7.7 livestock | `pets` (Tips for Large Animals) |
| 7.11 prepare-small-budget | `low-and-no-cost` |
| 7.12 stranded-car | `car` (Emergency Kit for the Car; Car Safety Tips); `winter-weather` |
| 8.1 family-plan | `plan` (Steps 1–4); `plan-for-locations` |
| 8.2 texts-not-calls | `get-tech-ready` (texting during emergencies), partial |
| 8.3 radio-alerts / 8.51 radio-and-sirens | `alerts` (WEA, EAS, NOAA Weather Radio), US systems only |
| 3.1 water-storage | `water` (Determining Water Needs; Water Storage) |
| 3.2 water-bleach | `water` (Chlorination); **dose sentence not usable** (see caveat c) |
| 3.3 boiling-water | `water` (Boiling) |
| 3.4 water-filters | `water` (Distillation), partial |
| 4.2 emergency-food | `food` (Suggested Emergency Food Supplies) |
| 4.1 fridge-outage | `food` (Managing Food without Power); `power-outages` (Food Storage) |
| 4.3 cooking-without-power | `food` (Cooking) |
| 5.1 power-outage | `power-outages` (Tips; Protect Yourself; Preparing; Returning After) |
| 5.2 generators | `power-outages` (Generator Safety); `winter-weather` (Generator Safety) |
| 5.5 medical-devices | `power-outages` (Know Your Medical Needs) |
| 5.4 phones-batteries | `get-tech-ready`, partial |
| 1.24 carbon-monoxide | `power-outages`, `winter-weather` (CO warnings), partial |
| 6.1 winter-storm | `winter-weather` |
| 1.16 hypothermia, 1.17 frostbite | `winter-weather` (signs and basic treatment of frostbite and hypothermia) |
| 5.3 heating-without-power | `winter-weather`, partial |
| 6.2 extreme-heat | `heat` (Before / During Extreme Heat) |
| 1.18 heat-stroke | `heat` (Heat-Related Illnesses: heat stroke, heat exhaustion, cramps) |
| 6.51 keeping-home-cool | `heat` (Before Extreme Heat), partial |
| 9.1 earthquake | `earthquakes` (During: Drop, Cover, Hold On) |
| 9.53 earthquake-prepare | `earthquakes` (Before; Protect Your Home) |
| 9.2 flood | `floods` |
| 9.9 car-floodwater | `floods` (Turn Around, Don't Drown), partial |
| 9.11 flood-return-home | `floods` (After), partial |
| 9.3 wildfire | `wildfires` |
| 9.13 wildfire-smoke-ash | `wildfires` (smoke, masks/respirators), partial |
| 9.51 wildfire-house-prep | `wildfires` (preparing the home), partial |
| 9.4 house-fire | `home-fires` (Smoke Alarms; Escape Plan; During a Fire; Stop, Drop, Roll) |
| 5.51 candle-safety | `home-fires` (candle tips), partial |
| 9.6 thunderstorms, 9.52 lightning-outdoors | `thunderstorms-lightning` |
| 9.7 tsunami | `tsunamis` |
| 9.8 landslide | `landslide-debris-flow` |
| 10.1 nuclear-explosion | `radiation` (Prepare NOW / Stay Safe DURING / Be Safe AFTER: get inside, stay inside) |
| 10.2 radiation-decontamination | `radiation` (shower/clothes), partial |
| 10.12 nuclear-plant-zones | `radiation` (nuclear power plants), partial |
| 10.3 chemical-release | `hazmat` (During: evacuate / stay indoors / if outside) |
| 10.11 after-toxic-cloud | `hazmat` (After an Incident; How to decontaminate) |
| 10.52 toxic-cloud-escape | `hazmat` (If outside when an incident occurs), partial |
| 1.23 poisoning | `household-chemical-emergencies` (poison control), partial |
| 1.10 chemical-burns | `household-chemical-emergencies` (skin/eye), partial |
| 10.4 explosion | `explosion` (During or Immediately After an Explosion) |
| 10.9 biological-attack | `biohazard` |
| 10.5 active-attacker | `public-spaces` (Run, Hide, Fight) |
| 10.6 suspicious-object | `public-spaces` (Stay alert / If you see something, say something) |
| 11.14 home-isolation | `pandemic`, partial |
| 12.8 avalanche | `avalanche` (preparing and surviving; no companion-rescue steps), partial |
| 14.5 utility-shutoffs | `safety-skills` / ko `safety-skill` (Know How to Shut Off Utilities) |
| 14.3 gas-leak | `safety-skills` (Natural Gas), partial |

Not translated (English only), so no help: `home-safety`, `coping-disaster`, `people-disabilities`, `older-adults`.
Hindi: only `https://www.ready.gov/hi/hurricanes` (and cybersecurity), neither matches a card. German: only
`https://www.ready.gov/de/fifa-world-cup-2026` (stay alert, report unattended packages: 10.6, weak).
Korean PDFs on https://www.ready.gov/ready-your-language: Emergency Supply List, Are You Ready? guide
(`…/2022-06/ready_are-you-ready-guide_korean.pdf`, long), Family Communication Plan, Know Your Alerts, 12 Ways to Prepare.
Arabic PDF: `https://www.ready.gov/sites/default/files/2021-12/ready_supply-list_arabic.pdf` (7.1).

### 2.2 HIT emergency series ("without copyright restrictions"). Bilingual PDFs (English + target language). ar fr hi ja ko ru

File names per language, in `https://storage.googleapis.com/healthinfotranslations-pdfdocs/`:

| Title | ar | fr | hi | ja | ko | ru |
|---|---|---|---|---|---|---|
| Plan for an Emergency (6 pp.) | Plan_for_an_Emergency_Arabic_fin.pdf | Plan_for_an_Emergency_AFr_final.pdf | Plan_for_an_Emergency_Hindi_final.pdf | Plan_for_an_Emergency_Jpn_final.pdf | Plan_for_an_Emergency_KO_final.pdf | Plan_for_an_Emergency_Ru_FINAL.pdf |
| Power Outages | Power_Outages_Arabic_fin.pdf | Power_Outages_AFr_final.pdf | Power_Outages_Hindi_final.pdf | Power_Outages_Jpn_final.pdf | Power_Outages_KO_final.pdf | Power_Outages_Ru_FINAL.pdf |
| Preventing Illness during an Emergency | Preventing_Illness_During_an_Emergency_Arabic_fin.pdf | …_AFr_final.pdf | …_Hindi_final.pdf | …_Jpn_final.pdf | …_KO_final.pdf | …_Ru_FINAL.pdf |
| Chemical Emergencies | Chemical_Emergencies_Arabic_fin.pdf | Chemical_Emergencies_AFr_final.pdf | Chemical_Emergencies_Hindi_final.pdf | Chemical_Emergencies_Jpn_final.pdf | Chemical_Emergencies_KO_final.pdf | Chemical_Emergencies_Ru_FINAL.pdf |
| Nuclear or Radiation Emergencies | Nuclear_Radiation_Emergencies_Arabic_fin.pdf | …_AFr_final.pdf | …_Hindi_final.pdf | …_Jpn_final.pdf | …_KO_final.pdf | …_Ru_FINAL.pdf |
| Biological Emergencies | Biological_Emergencies_Arabic_fin.pdf | Biological_Emergencies_AFr_final.pdf | …_Hindi_final.pdf | …_Jpn_final.pdf | …_KO_final.pdf | …_Ru_FINAL.pdf |
| Bombing or Explosion Emergencies | Bombing_Explosions_Arabic_fin.pdf | Bombing_Explosions_AFr_final.pdf | …_Hindi_final.pdf | …_Jpn_final.pdf | …_KO_final.pdf | …_Ru_FINAL.pdf |
| Decontamination | Decontamination_arabic_final.pdf | Decontamination_AfFr_FINAL.pdf | Decontamination_Hindi_final.pdf | Decontamination_jpn_final.pdf | Decontamination_Kor_final.pdf | Decontamination_Rus_FINAL.pdf |
| Anthrax: What You Need to Know | AnthraxFactSheet_ARA.pdf | AnthraxFactSheet_FRA.pdf | AnthraxFactSheet_Hindi.pdf | AnthraxFactSheet_Jpn.pdf | AnthraxFactSheet_KO.pdf | AnthraxFactSheet_RUS.pdf |
| Home Care for Pandemic Flu | HomeCarePandemicFlu_Arabic.pdf | HomeCarePandemicFlu_Fr.pdf | HomeCarePandemicFlu_Hindi.pdf | HomeCarePandemicFlu_Jp.pdf | HomeCarePandemicFlu_Kor.pdf | HomeCarePandemicFlu_Rus.pdf |
| Pandemic Flu: What It Is and How to Prepare | PandemicFlu_Arabic.pdf | PandemicFlu_Fr.pdf | PandemicFlu_Hindi.pdf | PandemicFlu_Jp.pdf | PandemicFlu_Kor.pdf | PandemicFlu_Rus.pdf |

Note: the French files are "AFr" (African French). Text extracts with `pdftotext`, but the **Arabic comes out with
broken lam-alef ligatures** (e.g. "المالبس" for "الملابس") and the **Hindi with stray spaces inside words**. Use a
better extractor or check by eye. The texts are US-framed (911).

| Card | HIT title (section) |
|---|---|
| 8.1 family-plan | Plan for an Emergency (emergency plan, contacts, out-of-town contact) |
| 7.1 emergency-kit | Plan for an Emergency (kit items), partial |
| 8.8 children-at-school | Plan for an Emergency (Plan Ahead for Special Situations: child care, schools) |
| 7.6 disabilities-older / 5.6 dialysis-outage | Plan for an Emergency (people living at home with special needs, dialysis), partial |
| 7.5 pets | Plan for an Emergency (care for pets), partial |
| 5.1 power-outage | Power Outages |
| 4.1 fridge-outage | Power Outages (food, refrigerator, freezer) |
| 5.2 generators / 1.24 carbon-monoxide | Power Outages (generators, CO) |
| 1.18 heat-stroke / 6.2 extreme-heat | Power Outages (Extreme Heat: heat stroke signs, cooling) |
| 1.16 hypothermia / 6.3 staying-warm-cold-home | Power Outages (Extreme Cold: hypothermia signs, re-warming, layers) |
| 11.1 handwashing | Preventing Illness during an Emergency (hand washing, sanitizer, cough etiquette) |
| 11.4 disinfecting-surfaces | Preventing Illness (clean surfaces), partial |
| 10.3 chemical-release / 10.11 after-toxic-cloud | Chemical Emergencies |
| 10.2 radiation-decontamination | Decontamination (decon showers, hair and body washing) |
| 10.1 nuclear-explosion | Nuclear or Radiation Emergencies (shelter, below ground; symptoms) |
| 10.9 biological-attack | Biological Emergencies; Anthrax |
| 10.4 explosion | Bombing or Explosion Emergencies |
| 1.38 blast-injuries | Bombing or Explosion (seek care for: head injury, eye injuries, hearing problems, chest pain; less serious injuries) |
| 11.3 caring-sick-person | Home Care for Pandemic Flu (fluids, rest, when to call the doctor, preventing spread) |
| 11.14 home-isolation | Home Care for Pandemic Flu; Pandemic Flu: How to Prepare |
| 1.19 dehydration | Home Care for Pandemic Flu (signs of dehydration), partial |
| 1.31 fever-children | Home Care for Pandemic Flu (children with seizure, when to call), partial |
| 2.8 medicine-reserve | Pandemic Flu: How to Prepare (stock medicines), partial |

### 2.3 GOV.UK, UKHSA (OGL v3). ar, hi, ur (no fr de ja ko ru tr)

| Card | Page / file |
|---|---|
| 6.2 extreme-heat, 6.51 keeping-home-cool, 1.18 heat-stroke, 6.5 babies-heat (partial) | "Beat the heat: resources for hot weather": ar https://www.gov.uk/government/publications/beat-the-heat-resources-for-hot-weather.ar (PDFs: Staying safe in hot weather, Keep cool at home checklist, Easy read), hi `.hi`, ur `.ur` |
| 6.3 staying-warm-cold-home, 6.1 winter-storm, 1.16 hypothermia (partial) | "Keeping warm and well: staying safe in cold weather": ar https://www.gov.uk/government/publications/keeping-warm-and-well-staying-safe-in-cold-weather.ar (PDF: https://assets.publishing.service.gov.uk/media/65e1ebab2f2b3b00117cd861/Keeping-warm-and-well-staying-safe-in-cold-weather_Arabic.pdf), hi `.hi` (easy read only), ur `.ur` |
| 11.8 flood-cleanup-health, 9.11 flood-return-home, 3.6 / 4.5 (partial) | "Flooding and health: public advice": ar https://assets.publishing.service.gov.uk/media/65e1ab222f2b3b001c7cd80a/Flooding-and-health-advice-for-the-public_Arabic.pdf, ur https://assets.publishing.service.gov.uk/media/65e1bd557bc3290011b8c249/Flooding-and-health-advice-for-the-public_Urdu.pdf |
| (drought hygiene, no exact card) | "Public health impact of drought" (real HTML): https://www.gov.uk/guidance/public-health-impact-of-drought-advice-for-the-public.ar and `.ur` |

### 2.4 Smaller usable items

- CDC: 1.24 carbon-monoxide → CO flyer ar/fr/ko (PDF, §1); 5.2 generators → generator safety ar/fr (PDF).
- FDA: 4.1 fridge-outage, 4.5 food-after-flood, 3.6 water-after-flood → French HTML page (§1).
- FEMA.gov ar: 14.2 replacing-documents → https://www.fema.gov/ar/disaster/recover/replacing-vital-documents (US documents only).
- NZ NEMA (CC BY 4.0, PDFs, exact file URLs not retrievable here): 9.7 tsunami (ar "Long or Strong, Get Gone"),
  9.1 earthquake (ja ko hi "Drop, Cover, Hold"), 8.1 family-plan (ar ru plan template).

## 3. Emergency numbers (Arabic-speaking countries)

| Country | Numbers | Official source |
|---|---|---|
| UAE | Police 999, Civil Defence 997, Ambulance 998, Electricity 991 | u.ae footer "Emergency Contacts": https://u.ae/en/footer/copyright (and every u.ae page) |
| Kuwait | 112 (police, ambulance, fire); Civil Defence 1804000 | Ministry of Interior, "أرقام الطوارئ": https://www.moi.gov.kw/main/ |
| Saudi Arabia | 911 unified number in Makkah, Madinah, Riyadh and the Eastern Province; elsewhere 999 police, 998 civil defense, 997 ambulance | **not verified on an official site** (998.gov.sa and srca.org.sa unreachable). Sources: press reports citing Civil Defense, e.g. https://sabq.org/article/YLeFrIc |
| Qatar 999, Bahrain 999, Oman 9999, Jordan 911, Egypt 122 police / 123 ambulance / 180 fire | — | **not verified**: the official sites did not answer or render without JS here |

The multilingual sources point to their own country's number (US 911, UK 999/111, AU 000, NZ 111). An excerpt
that names one must be adapted or the sentence left out.

## 4. Gaps and notes

- **Hindi, Urdu, Turkish, German get almost nothing from the multilingual publishers.** hi: HIT series (§2.2) +
  UKHSA heat/cold (§2.3). ur: UKHSA heat, cold, flood, drought. tr: only NSW SES flood tips (ask permission) and the
  BBK Ratgeber (ask permission). de: nothing usable (the Ready.gov FIFA page only). These languages need their
  national sources (AFAD, NDMA, NDMA-Pakistan, BBK/§5 UrhG…): the per-language researchers.
- **Arabic:** Ready.gov ar (~45 cards) + HIT ar (~20, overlapping) + UKHSA ar (heat, cold, flood) + CDC CO and
  generator. No Arab-government text is reusable: Saudi MOH and the UAE portal forbid copying; the others publish
  no terms or could not be reached (ask permission: the Saudi Civil Defense, Saudi Red Crescent, NCEMA "Your Guide
  to Emergencies").
- **Topics no usable source covers in any of these languages:** CPR, choking, recovery position, bleeding,
  tourniquet, burns, fractures, wounds, snake bite, anaphylaxis, seizures, stroke, heart attack, low blood sugar,
  childbirth (the whole first-aid block 1.1–1.76 except heat, cold, CO and blast injuries), medicines (2.x), mental
  health (13.x; Ready.gov `coping-disaster` is English only), survival skills (12.x), most of 14.x. The only
  translated first-aid sheets found (HIT) are non-commercial. MedlinePlus's own pages are en/es only, and its
  multilingual lists hold no US-government first-aid items in these languages (only CDC/FDA items on vaccines,
  asthma, women's health, CO, food safety).
- **Health gate (Android):** Ready.gov `heat`/`winter-weather` sections on heat illness, frostbite and hypothermia,
  HIT pandemic flu and the blast-injuries sheet are health content: keep them behind `HEALTH_FEATURES`.
- **Licence nuances:** CDC asks for no substantive changes and a no-endorsement note (excerpting whole sentences
  fits, as for the existing cards). Ready.gov/FEMA translations were likely made by contractors; no notice claims
  otherwise, and the repo already treats Ready.gov as public domain. HIT's emergency series is a "without copyright
  restrictions" statement, not a formal licence: credit it as printed. NSW SES's CC BY clause and its "unaltered
  form only" disclaimer contradict each other, so ask before using.
- **Not done:** HIT's own catalogue (a JS app) was read only through MedlinePlus's index, so more items from the
  2007 series may exist (none found beyond the 11 titles above). The getready.govt.nz file list and the BBK
  translated PDFs (5.5–6 MB) were not opened. The Israeli Home Front Command (oref.org.il) has Arabic pages
  (air raid, shelters), but the gov.il terms returned 403: unchecked lead for 10.7.
