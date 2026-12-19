# Urdu (ur) — strings for a native speaker to check
Register and conventions chosen: everyday Pakistani Urdu as in Android/iOS Urdu UI, polite "آپ" with imperative "-یں" forms (کریں، دیکھیں); buttons are short verb phrases (حذف کریں، دوبارہ کوشش کریں). Common loanwords in Urdu script where people actually say them (ڈاؤن لوڈ، ایپ، ایمرجنسی، نیویگیشن، فارمیسی، الرٹ، وارننگ، نوٹیفکیشن)، Wi‑Fi/GPS/SMS/PDF kept in Latin. Key terms: emergency points ایمرجنسی مقامات; meeting point ملنے کی جگہ; family plan فیملی پلان; emergency kit/bag ایمرجنسی کٹ / ایمرجنسی بیگ; first aid ابتدائی طبی امداد (first-aid kit فرسٹ ایڈ کٹ); shelter پناہ گاہ; assistant معاون; routing pack روٹنگ پیک. Western digits, Urdu punctuation (، ؟ ۔ ؛), curly quotes “ ”. The assistant speaks in the masculine (کر سکتا ہوں، تلاش کروں گا); user-side example questions avoid gendered verbs where possible.

| Key | English | Urdu | Why unsure |
|---|---|---|---|
| home:crisis.call | Call {{number}} | {{number}} پر کال کریں | Safety-critical, please confirm. Word order puts the number first; check it reads naturally on the big emergency button. |
| home:crisis.callAmbulance | Call {{number}} (ambulance) | {{number}} پر کال کریں (ایمبولینس) | Safety-critical, please confirm. |
| home:crisis.callLabelAmbulance | Call an ambulance | ایمبولینس بلائیں | Safety-critical, please confirm. Used "summon an ambulance" rather than a literal "call to the ambulance". |
| home:crisis.callPill | Call | کال کریں | Safety-critical, please confirm. Short pill label; could be just "کال" if space is tight. |
| home:crisis.nearby | Emergency services nearby | قریبی ایمرجنسی سروسز | Safety-critical, please confirm. |
| maps:emergency.numberInAmbulance | {{country}} has no single emergency number: this is the ambulance's. | {{country}} میں کوئی ایک مشترکہ ایمرجنسی نمبر نہیں: یہ ایمبولینس کا نمبر ہے۔ | Safety-critical, please confirm. Pakistan itself has separate numbers (1122/115/15), so this string will often show there. |
| maps:emergency.source | OpenStreetMap data … in an emergency, call {{number}}. | … ایمرجنسی میں {{number}} پر کال کریں۔ | Safety-critical, please confirm. |
| maps:call.failedBody | If this device can't make calls, dial {{number}} from another phone. | اگر یہ ڈیوائس کال نہیں کر سکتی تو کسی اور فون سے {{number}} ملائیں۔ | Safety-critical, please confirm. "ملائیں" for "dial". |
| maps:place.emergencyYes | Emergency room | ایمرجنسی وارڈ | Safety-critical, please confirm. Pakistani hospitals say "ایمرجنسی" or "شعبہ حادثات"; unsure which is clearest on a map card. |
| maps:emergency.shareMessage | My position: {{coords}} (UTM {{utm}}), accuracy ± {{accuracy}}, at {{time}}. {{url}} | میرا مقام: {{coords}} (UTM {{utm}})، درستگی ± {{accuracy}}، وقت {{time}}۔ {{url}} | Safety-critical, please confirm. Sent by SMS to rescuers; check the mixed LTR/RTL order stays readable. |
| assistant:map.forCallIntro | Read it in this order: the town or neighbourhood, the nearby landmark and, if they ask, the coordinates. | اسے اس ترتیب سے پڑھیں: شہر یا محلہ، قریبی نشانی اور، اگر وہ پوچھیں، تو کوآرڈینیٹس۔ | Safety-critical, please confirm. Read aloud to a 1122/112 operator. |
| assistant:map.amlNote | When you call {{number}} from a mobile, the phone usually sends your position … | جب آپ موبائل سے {{number}} پر کال کرتے ہیں تو فون عموماً خود ہی آپ کا مقام ایمرجنسی مرکز کو بھیج دیتا ہے۔ … | Safety-critical, please confirm. |
| assistant:map.lostAdvice | If you can't safely retrace your steps, stay where you are and call {{number}}: moving makes you harder to find. | اگر آپ محفوظ طریقے سے اپنے راستے پر واپس نہیں جا سکتے تو جہاں ہیں وہیں رہیں اور {{number}} پر کال کریں: چلتے رہنے سے آپ کو ڈھونڈنا مشکل ہو جاتا ہے۔ | Safety-critical, please confirm. |
| assistant:map.evacuateNote | Follow the official instructions first: sometimes the safest is to stay inside. … | پہلے سرکاری ہدایات پر عمل کریں: کبھی کبھی اندر رہنا ہی سب سے محفوظ ہوتا ہے۔ … | Safety-critical, please confirm. |
| assistant:suggestions.choking | Someone is choking, what do I do? | کسی کے گلے میں کچھ پھنس گیا ہے، کیا کروں؟ | Safety-critical, please confirm. Avoided "گلا گھٹنا" (can mean strangling). |
| assistant:suggestions.heatStroke | How do I know if it is heatstroke? | کیسے پتا چلے کہ یہ ہیٹ اسٹروک (لو لگنا) ہے؟ | Safety-critical, please confirm. Gave both the loanword and the everyday term. |
| assistant:suggestions.cpr | How do I do CPR on an adult? | کسی بالغ کو CPR کیسے دیں؟ | Safety-critical, please confirm. Is "CPR" understood, or should it be "سی پی آر" or explained? |
| assistant:suggestions.call112 | What should I say when I call 112? | 112 پر کال کرتے وقت کیا کہنا چاہیے؟ | Safety-critical. Kept 112 as in the English; Pakistani users know 1122/15. Product decision. |
| assistant:empty.bodyNoModel | Without an AI model I answer vital emergencies with the guide's cards … | AI ماڈل کے بغیر میں جان لیوا ایمرجنسی کے سوالات کا جواب گائیڈ کے کارڈز سے دیتا ہوں … | "Vital emergencies" rendered as "life-threatening emergencies". Also in modelBanner.body. |
| assistant:empty.disclaimer | AI can make mistakes. … for health questions, consult a professional. | AI غلطی کر سکتا ہے۔ … صحت کے سوالات کے لیے کسی ماہر سے مشورہ کریں۔ | Safety-critical, please confirm. |
| common:health.disclaimer | Reference information, not medical advice. In an emergency, seek professional help. | یہ حوالہ جاتی معلومات ہیں، طبی مشورہ نہیں۔ ایمرجنسی میں ماہر طبی مدد حاصل کریں۔ | Safety-critical, please confirm. |
| guide:intro | … They don't replace a call to the emergency number. | … یہ ایمرجنسی نمبر پر کال کا متبادل نہیں ہیں۔ | Safety-critical, please confirm. |
| guide:sections.1 | First aid | ابتدائی طبی امداد | Safety-critical, please confirm. Long for a tile; "فرسٹ ایڈ" is shorter if needed. |
| guide:vital | Vital | انتہائی اہم | Badge on life-critical cards. Meaning is "life-saving"; maybe "جان بچانے والا" is clearer but longer. |
| guide:sections.13 | Coping | حالات کا سامنا | Section on mental/emotional coping. Unsure; alternatives: "ذہنی دباؤ سے نمٹنا". |
| guide:sections.12 | Outdoor survival | کھلی فضا میں بقا | Unsure of the most natural term (wilderness survival). |
| alerts:disclaimer | Offgrid doesn't issue alerts … always follow the authorities' alerts on your phone (cell broadcast) and call {{number}}. | Offgrid الرٹس جاری نہیں کرتا … ہمیشہ اپنے فون پر حکام کے الرٹس (سیل براڈکاسٹ) پر عمل کریں اور {{number}} پر کال کریں۔ | Safety-critical, please confirm. Is "سیل براڈکاسٹ" understood? |
| alerts:levelName.yellow | yellow (used in "{{level}} warning") | پیلی | Feminine to agree with "وارننگ" in warningTitle ("پیلی وارننگ"); the chip (levelChip.yellow) uses "پیلا". Check both. Orange/red don't inflect (نارنجی، سرخ). |
| alerts:warningTitle | {{level}} warning · {{what}} | {{level}} وارننگ · {{what}} | Safety-critical, please confirm. PMD/NDMA sometimes say "اورنج الرٹ" instead of "نارنجی وارننگ". |
| alerts:when.tomorrow | tomorrow {{time}} | آنے والے کل {{time}} | Urdu "کل" means both yesterday and tomorrow; used "آنے والے کل" / "گزشتہ کل" to disambiguate. Safety-critical (alert validity), please confirm it reads naturally. |
| alerts:when.yesterday | yesterday {{time}} | گزشتہ کل {{time}} | See above. |
| alerts:home.yellow_one | {{count}} warning in force where you are, none orange or red | آپ کے علاقے میں {{count}} وارننگ نافذ ہے، کوئی نارنجی یا سرخ نہیں | "In force" as "نافذ"; also used in list.empty, detail.gone. Maybe "جاری" is more natural for weather warnings. |
| alerts:detail.valid | In force | مدت | Label above the validity window; used "period" rather than a literal "in force". |
| alerts:detail.quakeNote | The earthquake has already happened. There may be aftershocks … | زلزلہ آ چکا ہے۔ آنے والے گھنٹوں اور دنوں میں آفٹر شاکس آ سکتے ہیں۔ | Safety-critical, please confirm. "آفٹر شاکس" vs "بعد کے جھٹکے". |
| alerts:detail.instruction | What to do | کیا کریں | Safety-critical, please confirm. |
| alerts:hazard.storm | Thunderstorms | گرج چمک کے طوفان | Check against PMD wording ("گرج چمک کے ساتھ بارش"). |
| alerts:hazard.cyclone | Tropical cyclone | سمندری طوفان | Safety-critical, please confirm (NDMA term). |
| alerts:detail.meteoalarmDelay | Time delays between this website and www.meteoalarm.org … | اس ویب سائٹ اور www.meteoalarm.org ویب سائٹ کے درمیان وقت کا فرق ممکن ہے۔ … | Required MeteoAlarm notice; check whether a translation is acceptable or the English must be shown. |
| maps:credit | © OpenStreetMap contributors | © OpenStreetMap contributors | Left in English on purpose (licence attribution). Could be "© OpenStreetMap کے معاونین" if translated attribution is acceptable. |
| maps:dir.0 | N | شمال | Full words instead of letters (N/NE…); code puts them after a distance ("2 km شمال مشرق") and in "{{dir}} کی طرف". Check length on the guidance panel. |
| maps:voice.in | In {{distance}}, {{instruction}} | {{distance}} بعد، {{instruction}} | Spoken by TTS; {{instruction}} comes from the routing engine and may not be in Urdu. |
| maps:kind.macrohood | District | حلقہ | Unsure; "ضلع" would suggest an administrative district. |
| maps:kind.nursing_home | Care home | اولڈ ہوم | Common in Pakistan but may not cover all care homes. |
| maps:guidance.straightLine | As the crow flies: it doesn't follow roads or paths | سیدھی لکیر میں: یہ سڑکوں یا راستوں کے ساتھ نہیں چلتا | Safety-relevant (user may walk straight into hazards); please confirm it's clear. |
| assistant:map.missing.noSaved | … Next time tell me “save where I am as the car”. | … اگلی بار مجھ سے کہیں “میری موجودہ جگہ کو گاڑی کے طور پر محفوظ کرو”۔ | Example voice/text command. If the assistant's parser only understands English/Spanish phrasing, the Urdu example may not work. |
| assistant:map.missing.noRoute | … e.g. “petrol stations on the way to Valencia”. | … مثلاً “ویلنسیا کے راستے میں پیٹرول پمپ”۔ | Same parser concern as above. |
| assistant:map.dusk | Usable light until {{time}} (end of civil twilight) | {{time}} تک کام کی روشنی (شہری شفق کا اختتام) | "Civil twilight" as "شہری شفق" is a technical term most people won't know. |
| assistant:map.routeAlertsUndrawn | {{count}} alert(s) in force have no drawn area … | {{count}} نافذ الرٹ (الرٹس) کا علاقہ نقشے پر نہیں بنا … | Non-plural key with "(s)"; mirrored with "الرٹ (الرٹس)". Awkward. |
| assistant:empty.title | How can I help? | میں کیسے مدد کر سکتا ہوں؟ | The assistant is masculine throughout (سکتا، کروں گا، سوچ رہا ہے). Product choice; confirm. |
| home:onboarding.pointPlan | Your family plan and your emergency bag | آپ کا فیملی پلان اور ایمرجنسی بیگ | "خاندانی منصوبہ" avoided because "خاندانی منصوبہ بندی" means birth control; "فیملی پلان" can carry a similar echo. Is there a better term? Used throughout (plan, prepare). |
| home:ready.planDone_one | Meeting point and {{count}} contact | ملنے کی جگہ اور {{count}} رابطہ | "ملنے کی جگہ" for meeting point; NDMA material may use "ملاقات کی جگہ". |
| home:crisis.firstAid | First aid | ابتدائی طبی امداد | Safety-critical, please confirm. Tile label; long in Nastaliq. |
| prepare:fields.contact.namePlaceholder | E.g. Ana López | مثلاً عائشہ خان | Example names localised (also person.namePlaceholder: Lucas → علی); phone/policy numbers kept as in English per the rules, so they look Spanish. |
| prepare:fields.person.medicationsPlaceholder | E.g. Ventolin, 2 puffs in an attack | مثلاً وینٹولین، دورے میں 2 پف | "Attack" (asthma) as "دورہ"; maybe "دمے کے دورے میں". |
| prepare:kit.items.stove.hint | Outdoors or with good ventilation only | صرف باہر یا اچھی ہوا دار جگہ پر | Safety-critical (carbon monoxide), please confirm. |
| prepare:kit.items.candles.hint | Never leave a candle unattended | جلتی موم بتی کبھی اکیلی نہ چھوڑیں | Safety-critical, please confirm. |
| prepare:doc.fileName | Emergency plan | ایمرجنسی پلان | Used as the exported PDF filename; check Urdu characters are OK in filenames on share targets. |
| updates:row | {{from}} → {{to}} · {{size}} | {{from}} ← {{to}} · {{size}} | Arrow flipped to ← so it points from old to new in RTL. Check how it renders with LTR dates. |
| settings:aboutName | Offgrid: Offline Survival Kit | Offgrid: Offline Survival Kit | Kept as the product name; translate the subtitle if the store listing does. |
| settings:creditsIntro | Offgrid is free software … GNU General Public License … | Offgrid آزاد سافٹ ویئر ہے … | Legal text; "free" as freedom (آزاد), not price. Lawyers may prefer English. Same for creditsWarranty. |
| settings:advanced | Advanced | ایڈوانسڈ | Loanword; "اعلیٰ ترتیبات" is the formal alternative. |
| common:tabs.assistant | Assistant | معاون | Tab label; "اسسٹنٹ" is what people say for Google Assistant. Pick one. |
| common:actions.pause | Pause | موقوف کریں | Android Urdu term; "روکیں" is plainer but collides with "Stop". |
| reader:history | History | ہسٹری | Chrome Urdu uses "سرگزشت"; chose the everyday loanword. |
| system:ios.NSMicrophoneUsageDescription | Offgrid uses the microphone only when you tap the dictate button … | Offgrid مائیکروفون صرف تب استعمال کرتا ہے جب آپ معاون میں بول کر لکھنے کے بٹن پر ٹیپ کریں … | "Dictate" rendered as "بول کر لکھیں" (assistant:dictation.start too). Check it's the natural iOS term. |
| catalog:resources.canadian-prepper_en_bugoutroll.title | Canadian Prepper: Bug Out Roll | Canadian Prepper: Bug Out Roll | Video series name left in English; "bug-out bag" translated as "انخلا کا بیگ" in descriptions. |
| catalog:resources.zimgit-food-preparation_en.title | Food for Preppers | تیاری کرنے والوں کے لیے خوراک | "Preppers" has no settled Urdu term. |
| catalog:categories.4.tiers.2.description | Self-sufficiency: homesteading videos and classic agricultural texts. | خود کفالت: دیہی خود انحصاری کی ویڈیوز اور زراعت کے کلاسیکی متون۔ | "Homesteading" approximated. |
