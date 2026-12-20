// Which vital card answers a question on its own in the guide's other languages (docs/GUIDE_SOURCES.md). The search
// index of guide-core.ts stems and weighs Spanish and English words only, and the cards' keywords there include loose
// symptoms ("headache" under carbon monoxide): fine for a list to pick from, not for showing one card as the answer.
// So here a question must name the emergency itself. Anything less goes to the model, as before. Pure (no `@/` imports).
import { cardText, type GuideCard, type GuideExtraLang, type GuideLang } from './guide-core.ts';

/**
 * Per language, card id → regular expression source, tried in this order. Each starts at the start of a word (Arabic:
 * after its attached particles; Japanese has no word spaces) and may stop inside one, since most of these languages inflect.
 */
const TERMS: Record<GuideExtraLang, Record<string, string>> = {
  ar: {
    'carbon-monoxide': 'أول أكسيد الكربون',
    'heat-stroke': 'ضربة (?:ال)?(?:شمس|حر)|[إا]جهاد (?:ال)?حراري|[إا]نهاك (?:ال)?حراري',
    'house-fire': 'حريق (?:في )?(?:ال)?(?:منزل|بيت|شقة|مبنى)|(?:منزلي|بيتي|بيت|منزل) يحترق',
    earthquake: 'زلزال|زلازل|هزة (?:ال)?أرضية|(?:أرض|مبنى) [تي]هتز',
    'nuclear-explosion': '(?:انفجار|هجوم|قنبلة|حرب|ضربة|حادث|غبار|إشعاع) (?:ال)?نووي|(?:تسرب|تلوث) (?:ال)?إشعاعي',
    'chemical-release': '(?:تسرب|هجوم|حادث) (?:ال)?(?:مواد )?(?:ال)?كيميائي|غاز (?:ال)?سام|سحابة (?:ال)?سامة|تسرب (?:ال)?(?:كلور|أمونيا)',
    'biological-attack': '(?:هجوم|سلاح|تلوث) (?:ال)?بيولوجي|جمرة (?:ال)?خبيثة',
    'cooking-without-power': '(?:طبخ|طهي|أطبخ|أطهو) (?:بدون|بلا|من دون) (?:ال)?كهرباء',
    generators: 'تشغيل (?:ال)?مولد|مولد(?:ات|ا)? (?:(?:ال)?كهرب|داخل)',
  },
  de: {
    'mushroom-poisoning': 'pilzvergiftung|(?:gift)?pilze? gegessen',
    'calling-112': '(?:was (?:sage|soll ich sagen|muss ich sagen)|wann).{0,30}(?:112|notruf)|notruf (?:absetzen|wählen)',
  },
  fr: {
    stroke: 'avc(?!\\p{L})|accident vasculaire|attaque cérébrale',
    'carbon-monoxide': 'monoxyde de carbone|(?:intoxication au|détecteur de) co(?!\\p{L})',
    'nuclear-explosion': '(?:explosion|bombe|attaque|guerre|accident|frappe|alerte)s? nucléaire|bombe atomique|retombées radioactives|nuage radioactif',
    'biological-attack': '(?:attaque|arme)s? biologique|bioterrorisme|anthrax',
    generators: 'groupes? électrogène|générateurs? électrique',
  },
  hi: {
    'carbon-monoxide': 'कार्बन मोनो|कमरे में अंगीठी',
    'heat-stroke': 'लू लग|लू के लक्षण|हीट\\s?स्ट्रोक',
    earthquake: 'भूकंप|भूकम्प|भूचाल|(?:धरती|इमारत) हिल',
    'chemical-release': 'रासायनिक (?:रिसाव|हमल|आपात)|केमिकल लीक|(?:ज़|ज)हरीली गैस',
  },
  ja: {
    'cpr-adult':
      '心肺蘇生|心臓マッサージ|胸骨圧迫|人工呼吸|心停止|心臓が止ま|息をして(?:い)?(?:ない|ません)|呼吸が(?:ない|ありません|止ま)|呼吸(?:を)?して(?:い)?(?:ない|ません)|aedの使い方',
    'heat-stroke': '熱中症|熱射病|日射病',
    'kitchen-oil-fire': '(?:油|天ぷら|フライパン|鍋).{0,6}(?:火事|火災|火がつ|火が付|燃え|発火)',
    'nuclear-explosion': '核爆発|核攻撃|核ミサイル|死の灰|放射性降下物|原発事故',
    'biological-attack': '生物剤|生物兵器|バイオテロ|生物テロ|炭疽',
    'chemical-release': '化学剤|化学兵器|化学テロ|毒ガス|サリン|化学物質.{0,4}(?:漏|放出|流出)',
    'air-raid': 'ミサイル|jアラート|空襲|空爆',
    earthquake: '地震',
    generators: '発電機',
    'calling-112': '119.{0,10}(?:何を|伝え|かけ方)|救急車の呼び方',
  },
  ko: {
    'cpr-adult': '심폐소생술|cpr|가슴\\s?압박|흉부\\s?압박|심정지|심장이 멈|숨을 (?:안 쉬|안 쉼|쉬지 않)|호흡이 없',
    stroke: '뇌졸중|중풍|뇌경색|뇌출혈',
    'heart-attack': '심근경색|심장마비|심장 발작',
    'heat-stroke': '열사병|일사병|열\\s?탈진|더위를? 먹',
    'carbon-monoxide': '일산화탄소|연탄가스',
    'radiation-decontamination': '방사[능성선].{0,12}(?:제거|씻)|제염',
    'nuclear-explosion': '핵\\s?(?:폭발|공격|폭탄|전쟁)|원자폭탄|방사능|낙진|방사선 (?:비상|누출|사고)',
    'chemical-release': '화학\\s?물질.{0,4}[유누]출|화학 사고|유독\\s?가스|독가스',
    'biological-attack': '생물학적 공격|생물\\s?테러|탄저균|세균 공격',
    // Not "불이 나갔어요" (the lights went out) nor "불이 안 켜져요".
    'house-fire': '(?:집|아파트|건물|방|주방)(?:에|이|에서)?\\s?불이?\\s?(?:났|나면|나서|난|붙)|(?:주택|아파트) 화재',
    earthquake: '지진|(?:땅|건물)이 흔들',
    'flash-flood-camping': '(?:캠핑|계곡|야영).{0,12}(?:급류|폭우|집중호우|물이 불)',
    'cooking-without-power': '(?:전기 없이|정전).{0,10}(?:요리|조리)',
    generators: '발전기',
  },
  ru: {
    'house-fire':
      'пожар\\p{L}* (?:в|во) (?:доме|квартире|здании)|пожар\\p{L}* дома|дома пожар|горит (?:дом|квартира)|(?:дом|квартира) горит|дым в (?:квартире|доме)',
    earthquake: 'землетряс|подземны\\p{L}* толч',
    'nuclear-explosion': 'ядерн\\p{L}* (?:взрыв|удар|атак|войн|бомб)|атомн\\p{L}* бомб|радиационн\\p{L}* (?:авари|угроз)|радиоактивн\\p{L}* осадк',
    'chemical-release': 'химическ\\p{L}* (?:авари|атак|выброс|оружи)|утечк\\p{L}* (?:хлор|аммиак|химикат)|ядовит\\p{L}* (?:газ|облак)',
    'biological-attack': 'биологическ\\p{L}* (?:атак|угроз|оружи)|сибирск\\p{L}* язв',
    generators: '(?:бензо|электро)?генератор',
    'calling-112': '(?:что (?:говорить|сказать)|когда (?:звонить|вызывать)).{0,20}112',
  },
  tr: { 'calling-112': '112.{0,20}(?:ne söyle|ne zaman)|(?:ne söyle|ne zaman).{0,20}112' },
  ur: { 'heat-stroke': 'ہیٹ ا?سٹروک|لو لگ' },
};

/**
 * The same for cards the guide has only in English in that language (the language's own card wins when there is one).
 * Just the emergencies people are most likely to type: with no model ready, the English card beats no answer at all.
 */
const ENGLISH_TERMS: Record<GuideExtraLang, Record<string, string>> = {
  ar: {
    choking: '[يتا]ختنق|(?:عالق|علق)\\p{L}* .{0,10}حلق|هيمليك',
    'cpr-adult':
      'إنعاش (?:ال)?(?:قلب|رئوي)|cpr|تدليك (?:ال)?قلب|(?:لا|لم يعد) [يت]تنفس(?! جيد| بشكل)|توقف(?:ت)? (?:عن )?(?:ال)?(?:قلب|تنفس)|(?:قلبه|قلبها|قلب) توقف|تنفس (?:ال)?(?:صناعي|اصطناعي)|سكتة (?:ال)?قلبية',
    stroke: '(?:سكتة|جلطة) (?:(?:في )?(?:ال)?)?دماغ',
    'heart-attack': '(?:نوبة|أزمة|جلطة) (?:ال)?قلبية|احتشاء',
    bleeding: '[يت]نزف|(?:وقف|إيقاف|أوقف) (?:ال)?نزيف|(?:نزيف|نزف) (?:ال)?(?:شديد|حاد|غزير)',
    'kitchen-oil-fire':
      '(?:اشتعل|احترق|يحترق|يشتعل|حريق)\\p{L}* (?:في )?(?:ال)?(?:زيت|مقلاة)|(?:زيت|مقلاة)(?: \\S+){0,3} (?:يحترق|تحترق|يشتعل|تشتعل|اشتعل|مشتعل)',
    'gas-leak': 'رائحة (?:ال)?غاز|تسرب (?:ال)?غاز|غاز يتسرب',
    burns: 'حالة (?:ال)?حرق|حروق|(?:إسعاف|علاج) (?:ال)?حرق|(?:أ?حرقت|احترقت) (?:يد|إصبع|ذراع|رجل|جلد)|(?:يد|إصبع|ذراع|رجل)\\p{L}* (?:\\S+ )?احترقت|حرق (?:في )?(?:ال)?(?:يد|جلد|ماء)',
    'water-bleach': '(?:ماء|مياه).{0,25}(?:مبيض|كلور)|(?:مبيض|كلور).{0,25}(?:ماء|مياه)',
    'lost-child': '(?:طفلي|ابني|ابنتي|طفل) (?:تائه|ضائع|ضاع|مفقود|تاه)|(?:ضاع|تاه) (?:طفلي|ابني|طفل)',
  },
  de: {
    choking: 'sich (?:.{0,30} )?verschluckt|erstickt(?!\\p{L})|(?:hals|luftröhre|kehle) (?:stecken|steckt|fest)|heimlich-?(?:griff|manöver)',
    'cpr-adult':
      'herzdruckmassage|herzmassage|wiederbeleb|reanimi|cpr|atmet (?:\\S+ ){0,2}nicht(?! (?:gut|richtig))|keine atmung|herzstillstand|keinen puls',
    stroke: 'schlaganfall|hirnschlag',
    'heart-attack': 'herzinfarkt|herzanfall',
    bleeding: 'blutet (?:\\S+ )?(?:stark|viel|heftig)|star\\p{L}+ blut|blutung\\p{L}* .{0,12}(?:stoppe|stillen)|(?:stoppe|stille) .{0,8}blutung|verblut',
    'heat-stroke': 'hitzschlag|hitzeerschöpfung|sonnenstich',
    'carbon-monoxide': 'kohlen(?:stoff)?mono|co-?(?:vergiftung|melder|warner)',
    'kitchen-oil-fire': '(?:öl|fett|pfanne|fritteuse)(?: \\S+){0,3} (?:brennt|feuer gefangen|in flammen)|fettbrand|brennendes (?:öl|fett)',
    'gas-leak': '(?:riecht|stinkt) (?:.{0,20} )?nach gas|gasgeruch|gasleck|gasaustritt|gas (?:tritt|strömt) aus',
    'house-fire':
      'es brennt (?:in|im|bei) (?:\\S+ )?(?:wohnung|haus|zimmer|küche|treppenhaus)|(?:wohnungs?|haus|zimmer)brand|(?:wohnung|haus|zimmer|küche) brennt|feuer (?:in|im) (?:\\S+ )?(?:wohnung|haus|zimmer|küche|treppenhaus)',
    earthquake: 'erdbeben|erde bebt',
    burns: 'verbrennung(?!smotor)|verbrüh|brandwunde|(?:hand|finger|arm|bein|haut|mich|sich|mir) (?:.{0,25} )?verbrannt',
    'water-bleach': '(?:trink)?wasser .{0,25}(?:chlor|bleich)|(?:chlor|bleich)\\p{L}* (?:\\S+ ){0,3}(?:trink)?wasser(?!\\p{L})',
    generators: 'generator|stromerzeuger|stromaggregat|notstrom',
    'lost-child': 'kind (?:ist|wird) (?:\\S+ )?(?:verschwunden|weg|vermisst)(?!\\p{L})|finde (?:mein|unser) kind',
  },
  fr: {
    choking: "[smt]'étouff|fausse route|(?:coincé|bloqué)\\p{L}* dans (?:la|sa) gorge|heimlich",
    'cpr-adult': 'massage cardiaque|réanim|cpr|rcp|arrêt cardiaque|respire (?:plus|pas)(?! bien)|bouche[- ]à[- ]bouche',
    'heart-attack': 'crise cardiaque|infarctus',
    bleeding: "saigne(?:nt)? (?:beaucoup|énormément|abondamment|fort|trop)|hémorragie(?! (?:cérébrale|interne))|(?:arrêter|stopper) (?:le |un |l')saignement|perd beaucoup de sang",
    'heat-stroke': 'coup de chaleur|insolation|épuisement (?:dû à la chaleur|thermique)',
    'kitchen-oil-fire': "(?:huile|poêle(?! à (?:bois|granul))|friteuse|graisse)(?: (?!sans )\\S+){0,3} (?:feu|brûle|enflamm|flammes)|feu (?:d'huile|de frit)",
    'gas-leak': 'fuite de gaz|(?:odeur|sens|sent|senti) (?:de |le |du )?gaz',
    'house-fire':
      "(?:incendie|feu) (?:à la maison|chez (?:moi|nous)|dans (?:la |ma |l'|mon |notre )(?:maison|appartement|immeuble|chambre|cuisine))|(?:maison|appartement|immeuble|chambre|cuisine) (?:brûle|est en feu|en feu|prend feu|a pris feu)",
    earthquake: 'séisme|tremblement de terre|terre tremble|secousse sismique',
    burns: "brûlure(?!s? (?:d'estomac|en urin|urinaire|gastr))|(?:me suis|s'est|m'est) (?:\\S+ )?brûlé|ébouillant",
    'water-bleach': "(?:désinfect|purifi|trait)\\p{L}* (?:de )?(?:l')?eau .{0,30}(?:javel|chlore)|eau potable .{0,20}javel|javel .{0,30}eau (?:potable|à boire)",
    'lost-child': "enfant (?:s'est |est )?(?:perdu|disparu)|(?:trouve|retrouve) plus (?:mon|notre|ma) (?:enfant|fils|fille)",
  },
  hi: {
    choking: 'गला (?:रुंध|रुँध|घुट)|गले में .{0,15}(?:फंस|फँस|अटक)',
    'cpr-adult': 'cpr|सीपीआर|स(?:ां|ाँ)स नहीं ले रह|स(?:ां|ाँ)स (?:रुक|बंद)|(?:दिल|हृदय|धड़कन) .{0,6}(?:रुक|बंद)|छाती दबा',
    stroke: 'ब्रेन स्ट्रोक|लकवा|पक्षाघात',
    'heart-attack': 'दिल का दौरा|हार्ट ?अटैक|हृदयाघात',
    bleeding: 'ख़?ून .{0,8}(?:बह|निकल|रोक|बंद नहीं)|रक्तस्राव',
    'kitchen-oil-fire': 'तेल में .{0,4}आग|(?:कड़ाही|कढ़ाई|पैन|तवे) .{0,10}आग',
    'gas-leak': '(?<!पेट में )गैस .{0,4}(?:गंध|बदबू|महक|बू|रिसाव|लीक)',
    'house-fire': '(?:घर|मकान|बिल्डिंग|इमारत|कमरे|फ्लैट|रसोई) में .{0,4}आग',
    burns: 'जलने (?:पर|का|से|के)|(?:हाथ|पैर|उंगली|उँगली|त्वचा) .{0,6}जल ग',
    'water-bleach': 'पानी .{0,25}(?:ब्लीच|क्लोरीन)|(?:ब्लीच|क्लोरीन) .{0,25}पानी',
    generators: 'जनरेटर|जेनरेटर|जेनेरेटर',
    'lost-child': '(?:बच्चा|बच्ची|बेटा|बेटी) .{0,8}(?:खो ग|गुम|लापता|नहीं मिल)',
  },
  ja: {
    choking: '窒息|(?:のど|喉|ノド).{0,8}(?:詰ま|つま|詰め|つかえ)|ハイムリック',
    stroke: '脳卒中|脳梗塞|脳出血',
    'heart-attack': '心筋梗塞|心臓発作',
    bleeding: '(?:大量|ひど|激し|多量).{0,4}(?:出血|血)|出血.{0,8}(?:止め|止ま|ひど|多)|止血|血が止まら',
    'carbon-monoxide': '一酸化炭素|co中毒',
    'gas-leak': 'ガス.{0,3}(?:におい|臭|匂|ニオイ|漏れ|もれ)',
    'house-fire': '(?:家|自宅|部屋|アパート|マンション|建物|住宅)[がでのに]?(?:火事|火災|燃え)|家に火が',
    burns: 'やけど|ヤケド|火傷|熱傷',
    'water-bleach': '(?:飲み水|飲料水).{0,12}(?:漂白剤|塩素|ハイター)|(?:漂白剤|塩素|ハイター).{0,6}水.{0,6}(?:消毒|殺菌)',
    'lost-child': '(?:子ども|子供|こども|息子|娘).{0,6}(?:迷子|いなくな|はぐれ|行方不明|見つから)',
  },
  ko: {
    choking: '(?:목|기도)에 .{0,10}(?:걸|막)|질식|하임리',
    bleeding: '피[를가] .{0,8}(?:많이|안 멈|멈추지)|지혈|출혈.{0,6}(?:심|많|멈)|과다\\s?출혈',
    'kitchen-oil-fire': '(?:기름|프라이팬|후라이팬|냄비|튀김).{0,8}불[이길]?\\s?(?:붙|났|나서|번)',
    'gas-leak': '가스.{0,3}(?:냄새|누출|새|유출)',
    // Not a video call ("화상 회의").
    burns: '화상(?!\\s?(?:회의|통화|채팅|면접|수업|강의))|데었|데였',
    'water-bleach': '(?:락스|표백제|염소).{0,12}물.{0,8}(?:소독|정수|살균)|(?:물|식수).{0,10}(?:락스|표백제).{0,8}소독',
    'lost-child': '아이[를가] .{0,6}(?:잃어버|없어졌|안 보|실종|사라)',
  },
  ru: {
    choking: 'подав(?:ил|ит)|поперхну|застрял\\p{L}* в горл|горле застрял|геймлих',
    'cpr-adult':
      'слр(?!\\p{L})|сердечно-л[её]гочн|массаж\\p{L}* сердца|искусственн\\p{L}* дыхани|не дышит|остановк\\p{L}* сердца|сердце (?:остановилось|не бь[её]тся)|нет (?:дыхания|пульса)',
    stroke: 'инсульт',
    'heart-attack': 'инфаркт|сердечн\\p{L}* приступ',
    bleeding: '(?:сильн|обильн)\\p{L}* (?:\\S+ )?кров|остан[ао]в\\p{L}* кров|кровь (?:не останавл|хлещет)|истекает кровью',
    'heat-stroke': '(?:теплов|солнечн)\\p{L}* удар',
    'carbon-monoxide': 'угарн\\p{L}* газ|угорел',
    'kitchen-oil-fire': 'масло (?:\\S+ ){0,3}(?:загорел|горит|вспыхн)|(?:загорел|горит|вспыхн)\\p{L}* (?:\\S+ ){0,2}(?:масло|жир|сковород)',
    'gas-leak': 'запах\\p{L}* газа|пахнет газом|утечк\\p{L}* газа',
    burns: 'ожог|обж[её]г|обожг|ошпар',
    'water-bleach': 'вод[ыу] (?:\\S+ ){0,3}(?:хлор|отбелив|белизн)|(?:хлор|белизн|отбеливател)\\p{L}* .{0,25}вод[ыу]',
    'lost-child': 'реб[её]нок (?:\\S+ )?(?:потерял|пропал)|(?:потерялся|пропал) (?:мой |наш )?реб[её]нок',
  },
  tr: {
    choking: 'boğaz\\p{L}* (?:\\S+ ){0,2}(?:kaç|takıl)|heimlich',
    'cpr-adult':
      'kalp masaj|kpr|cpr|suni (?:solunum|teneffüs)|nefes al(?:mıyor|madı)|(?:nefesi?|solunumu?) (?:yok|durdu)|kalbi (?:durdu|atmıyor)|kalp durmas',
    stroke: 'felç (?:geçir|belirti)|inme (?:geçir|belirti)|beyin (?:krizi|kanaması)',
    'heart-attack': 'kalp krizi|enfarktüs',
    bleeding: 'çok (?:fazla )?kan(?:ıyor|aması| kaybed)|kanama\\p{L}* (?:\\S+ )?dur|(?:şiddetli|ağır|aşırı) kanama',
    'heat-stroke': '(?:sıcak|güneş) çarp|ısı bitkinli',
    'carbon-monoxide': 'karbon ?monoksit|soba zehirlen',
    'kitchen-oil-fire': '(?:yağ|tava)\\p{L}* (?:\\S+ ){0,2}(?:alev|tutuş|yanıyor|yangın)',
    'gas-leak': '(?:doğal ?)?gaz (?:kok|kaça|sız)',
    'house-fire': '(?:ev(?!et)|bina|apartman|oda|mutfak|daire)\\p{L}* (?:yangın|yanıyor|alev aldı|tutuştu)',
    earthquake: 'deprem|zelzele|(?:yer|bina) sallan',
    burns: 'yanık(?! (?:koku|kal))|(?:el|kol|bacağ|parma)\\p{L}* (?:\\S+ ){0,2}(?:yandı|yaktı|haşla)',
    'water-bleach': 'su(?:y\\p{L}*)? (?:\\S+ ){0,3}(?:çamaşır suyu|klor)\\p{L}* .{0,20}(?:dezenf|arıt|içil)',
    generators: 'jeneratör',
    'lost-child': 'çocu\\p{L}* (?:kayboldu|kayıp|bulam)',
  },
  ur: {
    choking: 'گلے میں .{0,15}(?:پھنس|اٹک)|گلا گھٹ',
    'cpr-adult': 'cpr|سی پی آر|سانس نہیں لے رہ|سانس (?:رک|بند)|دل (?:کی دھڑکن )?(?:رک|بند)|مصنوعی سانس',
    stroke: 'فالج|برین (?:ا?سٹروک|ہیمرج)',
    'heart-attack': 'دل کا دورہ|ہارٹ ?اٹیک',
    bleeding: 'خون .{0,8}(?:بہہ|بہ رہ|نکل|روک|بند نہیں)',
    'carbon-monoxide': 'کاربن ?مونو',
    'kitchen-oil-fire': 'تیل میں .{0,4}آگ|(?:کڑاہی|پین) .{0,12}آگ',
    'gas-leak': 'گیس .{0,4}(?:بو|بدبو|لیک|خارج|رس)',
    'house-fire': '(?:گھر|مکان|عمارت|کمرے|فلیٹ|باورچی خانے) میں .{0,4}آگ',
    earthquake: 'زلزل|(?:زمین|عمارت) ہل',
    burns: 'جل جان|جلنے (?:پر|کا|سے|کے)|(?:ہاتھ|پاؤں|انگلی|جلد) .{0,6}جل گ',
    'water-bleach': 'پانی .{0,25}(?:بلیچ|کلورین)|(?:بلیچ|کلورین) .{0,25}پانی',
    generators: 'جنریٹر|جینریٹر',
    'lost-child': '(?:بچہ|بچی|بیٹا|بیٹی) .{0,8}(?:گم|کھو گ|لاپتہ|نہیں مل)',
  },
};

/** Longer messages tell a story with several problems in it: the model's. */
const MAX_WORDS = 20;
const MAX_JA_CHARS = 60;

/** Without accents or Arabic vowel signs, as people type ("أول" ~ "اول", "séisme" ~ "seisme"). */
const plain = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f\u064b-\u0655]/g, '')
    .replace(/’/g, "'")
    .replace(/ı/g, 'i')
    .normalize('NFC');
const fold = (s: string) => plain(s).toLowerCase().replace(/\s+/g, ' ').trim();

const words = (source: string) => new RegExp(plain(source), 'u');

/** A baby (under a year) or a child: the adult CPR card is not for them. */
const BABY_WORDS = 'baby|säugling|neugeboren|bébé|nourrisson|nouveau-né|bebe[kğ]|yenidoğan|младен|новорожд|грудничк|رضيع|مولود|शिशु|नवजात|شیر خوار|نومولود|赤ちゃん|乳児|新生児|아기|영아|신생아';
const BABY = words(BABY_WORDS);
const CHILD = words(`${BABY_WORDS}|kind|enfant|çocu[kğ]|реб[её]н|малыш|дет[ия]|طفل|أطفال|बच्च|بچ[ہےی]|幼児|小児|子ども|子供|こども|아이|유아|어린이|소아`);

/** Getting ready beforehand: the vital cards are for while it happens. */
const PREPARING = words('استعد|vorbereit|prepar|तैयार|備え|対策|準備|대비|준비|подготов|hazırl|تیاری');

/** What names the emergency but is another matter, with its own card or a doctor's: a nosebleed, a period, pregnancy; a chemical burn. */
const NOT: Record<string, RegExp> = {
  bleeding: words(
    'nase|schwanger|periode|menstru|(?<!\\p{L})nez(?!\\p{L})|enceinte|grossesse|règles|из носа|беремен|месячн|burn[ua]|hamile|(?<!\\p{L})adet|أنف|حامل|حمل|(?:ال)?دورة|नाक|गर्भ|माहवारी|ناک|حاملہ|حیض|ماہواری|鼻|妊娠|生理|코피|코에서|임신|생리',
  ),
  burns: words('chemi|säure|chimi|acide|химич|кислот|kimyas|asit|كيميا|حمض|रसाय|रासाय|तेज़ाब|کیمی|تیزاب|化学|薬品|화학|산성'),
};

const compiled = new Map<Record<string, string>, [string, RegExp][]>();

function termsOf(lang: GuideExtraLang, table = TERMS): [string, RegExp][] {
  let list = compiled.get(table[lang]);
  if (!list) {
    const start = lang === 'ja' ? '' : `(?<![\\p{L}\\p{M}\\p{N}])${lang === 'ar' ? '(?:[وف]?(?:[بك]?ال|لل|[بكل])?)' : ''}`;
    list = Object.entries(table[lang]).map(([id, source]) => [id, new RegExp(`${start}(?:${plain(source)})`, 'u')]);
    compiled.set(table[lang], list);
  }
  return list;
}

/** The question folded, or null when it is too long, about getting ready, or about history (a year: "the 1995 earthquake"). */
function asked(question: string, lang: GuideExtraLang): string | null {
  const q = fold(question);
  if (lang === 'ja' ? q.length > MAX_JA_CHARS : q.split(' ').length > MAX_WORDS) return null;
  return /(?<!\d)(?:1[89]|20)\d\d(?!\d)/.test(q) || PREPARING.test(q) ? null : q;
}

/** The vital card in `lang` that answers `question` on its own, if the question names its emergency. */
export function extraVitalCard(cards: GuideCard[], question: string, lang: GuideLang): GuideCard | null {
  if (lang === 'es' || lang === 'en' || !TERMS[lang]) return null;
  const q = asked(question, lang);
  if (!q) return null;
  for (const [id, re] of termsOf(lang)) {
    const said = re.exec(q)?.[0];
    if (!said || (id === 'cpr-adult' && CHILD.test(q))) continue;
    const card = cards.find((c) => c.id === id && c.vital && c[lang]);
    if (!card) continue;
    // Another card says more of the question ("preparing for an earthquake"): not this one's.
    const closer = cards.some((c) => {
      if (c.vital || !c[lang]) return false;
      const t = cardText(c, lang);
      return [t.title, ...t.keywords].some((k) => fold(k).length > said.trim().length && q.includes(fold(k)));
    });
    return closer ? null : card;
  }
  return null;
}

/**
 * The vital card that answers `question` where the guide has it only in English, not in `lang`: for when no model is
 * ready to answer in the person's language. A child who isn't breathing gets the children's CPR card.
 */
export function englishVitalCard(cards: GuideCard[], question: string, lang: GuideLang): GuideCard | null {
  if (lang === 'es' || lang === 'en' || !TERMS[lang]) return null;
  const q = asked(question, lang);
  if (!q) return null;
  for (const [term, re] of [...termsOf(lang, ENGLISH_TERMS), ...termsOf(lang)]) {
    if (!re.test(q) || NOT[term]?.test(q)) continue;
    const id = term === 'cpr-adult' && CHILD.test(q) ? 'cpr-child' : term === 'choking' && BABY.test(q) ? 'choking-infant' : term;
    const card = cards.find((c) => c.id === id && c.vital && !c[lang]);
    if (card) return card;
  }
  return null;
}
