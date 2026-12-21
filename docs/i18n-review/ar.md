# Arabic (ar) — strings for a native speaker to check
Register and conventions chosen: Plain Modern Standard Arabic, close to iOS/Android Arabic UI wording. Buttons and menu items use verbal nouns (تنزيل، إلغاء، حذف، اتصال، فتح الإعدادات). Status lines use passive voice or verbal nouns. Where a full sentence needs the user as subject, it uses the usual masculine-singular second person (نزّل، أعِد المحاولة), as the platforms do.
Digits are Western (0–9). Quotation marks are «». Arabic punctuation is ، ؛ ؟. Brand, product and organisation names stay in Latin script; Wikipedia projects use their Arabic names (ويكيبيديا، ويكي الكتب…). All six plural forms are written out. `_zero` is rarely reached, so it gets a short neutral form.

| Key | English | Arabic | Why unsure |
|---|---|---|---|
| home:crisis.call | Call {{number}} | اتصال بالرقم {{number}} | Safety-critical, please confirm. I chose the verbal noun over the imperative «اتصل بـ». Is it clear enough on the main emergency button? |
| home:crisis.callAmbulance | Call {{number}} (ambulance) | اتصال بالرقم {{number}} (الإسعاف) | Safety-critical, please confirm. |
| home:crisis.callLabelAmbulance | Call an ambulance | طلب الإسعاف | Safety-critical, please confirm. This is an accessibility label. «طلب الإسعاف» is idiomatic, but it is not literally "call". |
| home:crisis.callPill | Call | اتصال | Safety-critical, please confirm. Short pill button. |
| home:crisis.nearby | Emergency services nearby | خدمات الطوارئ القريبة | Safety-critical, please confirm. |
| maps:emergency.numberInAmbulance | {{country}} has no single emergency number: this is the ambulance's. | لا يوجد في {{country}} رقم طوارئ موحّد: هذا رقم الإسعاف. | Safety-critical, please confirm. |
| maps:emergency.source | OpenStreetMap data … in an emergency, call {{number}}. | بيانات OpenStreetMap… في حالات الطوارئ، اتصل بالرقم {{number}}. | Safety-critical, please confirm. |
| maps:call.failedBody | If this device can't make calls, dial {{number}} from another phone. | إذا كان هذا الجهاز لا يستطيع إجراء مكالمات، فاطلب الرقم {{number}} من هاتف آخر. | Safety-critical, please confirm. I used «اطلب الرقم» for "dial". |
| maps:emergency.shareMessage | My position: {{coords}} (UTM {{utm}}), accuracy ± {{accuracy}}, at {{time}}. {{url}} | موقعي: {{coords}} (UTM {{utm}})، الدقة ± {{accuracy}}، الساعة {{time}}. {{url}} | Safety-critical, please confirm. This is sent to rescuers. Check that the mixed LTR coordinates read well. |
| assistant:map.forCallIntro | Read it in this order: the town or neighbourhood, the nearby landmark and, if they ask, the coordinates. | اقرأه بهذا الترتيب: البلدة أو الحي، ثم المعلَم القريب، ثم الإحداثيات إذا طُلبت منك. | Safety-critical, please confirm. |
| assistant:map.amlNote | When you call {{number}} from a mobile, the phone usually sends your position … | عند الاتصال بالرقم {{number}} من هاتف جوّال، يرسل الهاتف عادةً موقعك إلى مركز الطوارئ تلقائيًا… | Safety-critical, please confirm. |
| assistant:map.lostAdvice | If you can't safely retrace your steps, stay where you are and call {{number}}… | إذا لم تستطع العودة من حيث أتيت بأمان، فابقَ في مكانك واتصل بالرقم {{number}}… | Safety-critical, please confirm. |
| assistant:map.evacuateNote | Follow the official instructions first: sometimes the safest is to stay inside… | اتبع التعليمات الرسمية أولًا: أحيانًا يكون البقاء في الداخل هو الأكثر أمانًا… | Safety-critical, please confirm. |
| alerts:disclaimer | Offgrid doesn't issue alerts … (cell broadcast) and call {{number}}. | لا يُصدر Offgrid تنبيهات… (البث الخلوي) واتصل بالرقم {{number}}. | Safety-critical, please confirm. Is «البث الخلوي» the term users know for cell broadcast / wireless emergency alerts? |
| alerts:warningTitle | {{level}} warning · {{what}} | تحذير {{level}} · {{what}} | Safety-critical, please confirm. The level is inserted as an adjective (أصفر/برتقالي/أحمر), so it relies on تحذير being masculine. |
| alerts:detail.instruction | What to do | ما يجب فعله | Safety-critical, please confirm. |
| alerts:detail.quakeNote | The earthquake has already happened. There may be aftershocks… | وقع الزلزال بالفعل. قد تحدث هزات ارتدادية… | Safety-critical, please confirm. |
| alerts:hazard.tornado | Tornado | إعصار قمعي | Is «إعصار قمعي» the term used in official warnings, or would «زوبعة» or «تورنادو» be better? |
| alerts:hazard.coastal | Coastal events | ظواهر ساحلية | This is a MeteoAlarm category name. Please check the official Arabic term. |
| alerts:quakeTitle | Earthquake M {{mag}} | زلزال بقوة M {{mag}} | Keeping "M" (magnitude) may look odd. Alternative: «زلزال بقوة {{mag}} درجات». |
| common:health.disclaimer | Reference information, not medical advice. In an emergency, seek professional help. | معلومات مرجعية وليست استشارة طبية. في حالات الطوارئ، اطلب المساعدة المتخصصة. | Safety-critical, please confirm. |
| guide:intro | … They don't replace a call to the emergency number. | … لا تغني عن الاتصال برقم الطوارئ. | Safety-critical, please confirm. |
| guide:vital | Vital | حيوي | This is a badge on life-critical cards. «حيوي» may be weak. Alternatives: «حرج» or «منقذ للحياة». |
| guide:sections.13 | Coping | التعامل مع الضغط النفسي | English is vague (psychological coping). I expanded it. Is it too long for a section title? |
| guide:sections.1 | First aid | الإسعافات الأولية | Safety-critical, please confirm. |
| assistant:suggestions.cpr | How do I do CPR on an adult? | كيف أُجري الإنعاش القلبي الرئوي لشخص بالغ؟ | Safety-critical, please confirm the medical term. |
| assistant:suggestions.waterBleach | How do I disinfect water with bleach? | كيف أعقّم الماء بالمُبيِّض (الكلور)؟ | Is «المُبيِّض» understood everywhere? «الكلور» or brand names are common in speech. |
| assistant:suggestions.call112 | What should I say when I call 112? | ماذا أقول عندما أتصل بالرقم 112؟ | Safety-critical. 112 is kept as in English, although Arab countries use other numbers (e.g. 997, 999, 122). |
| assistant:suggestions.heatStroke | How do I know if it is heatstroke? | كيف أعرف إن كانت ضربة شمس؟ | «ضربة شمس» is everyday usage. The medical term is «ضربة حرارة». Which is preferable? |
| maps:points.kinds.health | Hospitals, health centers, pharmacies, defibrillators and ambulances | المستشفيات والمراكز الصحية والصيدليات وأجهزة إزالة الرجفان (AED) وسيارات الإسعاف | Safety-critical. I added "(AED)" to the defibrillator term. |
| maps:kind.defibrillator | Defibrillator | جهاز إزالة الرجفان (AED) | Safety-critical. Map label length? |
| maps:place.emergencyYes | Emergency room | قسم طوارئ | Safety-critical, please confirm. |
| maps:kind.shelter | Shelter | مأوى | OSM "shelter" includes huts and bus shelters. «مأوى» may suggest an official emergency shelter (ملجأ). Please confirm. |
| maps:police.guardiaCivil | Guardia Civil | Guardia Civil (الحرس المدني) | Spanish proper name kept, with a gloss. Is the gloss useful or clutter? |
| maps:dir.1 | NE | شمال شرق | Compass sectors are written in full. There are no common Arabic abbreviations. Shown after a distance: "200 م شمال شرق". |
| maps:voice.in | In {{distance}}, {{instruction}} | بعد {{distance}}، {{instruction}} | Spoken by TTS. Note: code formats {{value}} with Intl.NumberFormat('ar'), giving Arabic-Indic digits (fine for speech). |
| maps:voice.unit.m_two | {{value}} metres | مترين | The dual uses the genitive (مترين, not متران) because it always follows «بعد». Please confirm. |
| maps:voice.unit.ft_one | {{value}} foot | قدم واحدة | Gender of قدم as a unit (واحد / واحدة)? |
| maps:credit | © OpenStreetMap contributors | © المساهمون في OpenStreetMap | Translated attribution. OSM permits this. Revert to English if preferred. |
| updates:row | {{from}} → {{to}} · {{size}} | {{from}} ← {{to}} · {{size}} | I flipped the arrow for RTL. Please check how it renders with dates. |
| assistant:map.beyondRange | Beyond your range | خارج مداك | Means beyond the car's fuel range. Too terse? |
| assistant:map.routeAlertsUndrawn | {{count}} alert(s) in force have no drawn area (by zone)… | {{count}} من التنبيهات السارية بلا منطقة مرسومة (حسب المنطقة الإدارية)… | This is not a plural key, so I used «{{count}} من…» to stay grammatical for any number. |
| prepare:kit.quantity.food | {{days}} days · {{kcal}} kcal | {{days}} يوم · {{kcal}} سعرة حرارية | This is not a plural key, so «3 يوم» is grammatically loose. Is that acceptable UI shorthand? |
| reader:collectionSearch | Search {{count}} documents | البحث في {{count}} مستند | Same issue: not a plural key. |
| library:membersMore | {{names}} and {{count}} more | {{names}} و{{count}} غيرها | Not a plural key. Does it read naturally? |
| library:searchScope_few | In your {{count}} books · offline | في كتبك الـ{{count}} · دون اتصال | «الـ» attached to a placeholder number. Is this an acceptable construction? |
| prepare:fields.contact.namePlaceholder | E.g. Ana López | مثال: سارة أحمد | Example names localized (also «يوسف» for Lucas). |
| prepare:items.hygiene.hint | And sanitary products | ومستلزمات صحية نسائية | I made "sanitary products" explicit (menstrual). Too explicit? |
| prepare:kit.sources | … as Ready.gov and Spain's Civil Protection advise. | … وفق توصيات Ready.gov والحماية المدنية الإسبانية. | Organisation name translated. Please confirm. |
| home:onboarding.welcomeTitle | Your kit for when the internet is gone | عُدّتك ليوم ينقطع فيه الإنترنت | «عُدّة» for "kit" here, «حقيبة الطوارئ» for the emergency bag. Is the distinction clear? |
| common:downloads.active_many | {{count}} active downloads | {{count}} تنزيلًا نشطًا | Plural check (11–99). |
| alerts:ago.days_few | {{count}} days ago | منذ {{count}} أيام | Plural check (3–10). English used abbreviations (min, h). I used full words. |
| alerts:home.yellow_other | {{count}} warnings in force where you are, none orange or red | {{count}} تحذير ساري في مكانك، وليس أيٌّ منها برتقاليًا أو أحمر | Plural check (100+). Should it be «سارٍ»? The line is long. |
| home:ready.planDone_two | Meeting point and {{count}} contacts | نقطة الالتقاء وجهتا اتصال | Plural check (dual of «جهة اتصال»). |
| library:packConfirmBody_few | {{count}} resources will be downloaded … | ستُنزَّل {{count}} موارد … | Plural check: verb agreement (feminine before broken plural). |
| updates:blocked_other | {{count}} updates don't fit unless … | {{count}} تحديث لا تتسع إلا … | Plural check: agreement after 100+ with a singular noun. |
| maps:voice.unit.yd_many | {{value}} yards | {{value}} ياردة | Plural check (11–99 takes the singular accusative; ياردة has no tanween shown). |

- **Route directions, shown and spoken**: `src/features/maps/directions-ar.ts`. Valhalla's Arabic is two thirds English,
  so these sentences are ours: **safety-critical, please confirm**, above all انعطف يمينًا قليلًا / التزم اليمين (bear
  right / keep right), اسلك المخرج 12B على اليمين (motorway exit), ادخل الدوّار واسلك المخرج الثالث (roundabout),
  اسلك المنحدر (ramp) and اندمج في حركة السير (merge).
