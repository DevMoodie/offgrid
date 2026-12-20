// Which vital card answers a question on its own in the guide's other languages (docs/GUIDE_SOURCES.md). The search
// index of guide-core.ts stems and weighs Spanish and English words only, and the cards' keywords there include loose
// symptoms ("headache" under carbon monoxide): fine for a list to pick from, not for showing one card as the answer.
// So here a question must name the emergency itself. Anything less goes to the model, as before. Pure (no `@/` imports).
import { ENGLISH_TERMS } from './english-terms.ts';
import { cardText, type GuideCard, type GuideExtraLang, type GuideLang } from './guide-core.ts';

/**
 * Per language, card id → regular expression source, tried in this order. Each starts at the start of a word (Arabic:
 * after its attached particles; Japanese and Chinese have no word spaces) and may stop inside one, since most of these languages inflect.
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
  zh: {
    'carbon-monoxide': '一氧化碳|(?:煤气|煤烟|瓦斯|co)中毒',
    'radiation-decontamination': '(?:辐射|放射性).{0,10}(?:洗|去除|清除)|(?:洗|去除|清除).{0,4}(?:辐射|放射性)',
    'nuclear-explosion': '核(?:爆|弹|攻击|打击|泄漏|泄露|事故|辐射)|原子弹.{0,6}(?:爆|袭|怎么办)|放射性(?:尘|沉降)|辐射泄[漏露]',
    'biological-attack': '生物(?:武器|恐怖|袭击|攻击|战剂)|炭疽',
    'chemical-release': '(?:化学品|危化品|化学物质|氯气|氨气|液氨).{0,4}泄[漏露]|化学(?:武器|袭击|攻击|事故)|(?:毒气|有毒气体)(?!.{0,12}(?:往哪|哪个方向|上风|下风|逆风))|沙林',
    'air-raid': '空袭|防空警报|轰炸|导弹.{0,6}(?:来|袭|打|落|飞)',
    choking: '哽(?:塞|住|到)|噎(?:住|到|着|了)|(?:喉咙|嗓子|气管).{0,6}(?:卡|堵)|卡(?:在|住)了?.{0,3}(?:喉咙|嗓子|气管)|海姆立克|气道异物|(?<!令人)窒息',
    'cpr-adult': '心肺复苏|cpr|人工呼吸|胸外按压|心脏按压|心(?:脏|跳)(?:骤停|停)|没有?呼吸|没了呼吸|停止了?呼吸|呼吸(?:已经)?(?:停|没了)|不呼吸|[没不]喘气|[人他她爸妈].{0,4}没气了|除颤|(?<![a-z])aed(?![a-z])',
    stroke: '脑卒中|脑梗|脑出血|脑溢血|(?<![其空集当途之])中风(?![险格筝景味力向光])|口眼歪斜|嘴歪|半[边侧]身[子体].{0,4}(?:麻|动不了|没力)',
    'heart-attack': '心梗|心肌梗|心脏病(?:发作|犯)|心绞痛|胸口.{0,4}(?:剧痛|压榨|很痛|好痛|疼得)',
    seizures: '癫痫|羊癫疯|羊角风|惊厥|(?<![腿脚皮肉指])抽搐|口吐白沫',
    bleeding: '大出血|大量.{0,3}(?:出血|流血|失血)|(?:出血|流血).{0,8}(?:不止|止不住|很多|严重|停不下)|止血(?!带)|血.{0,3}(?:止不住|喷)|动脉.{0,4}(?:破|断|出血)',
    'babies-heat': '(?:宝宝|婴儿|新生儿).{0,10}(?:太热|很热|高温|脱水|中暑)|(?:太热|很热|高温|脱水|中暑|热浪).{0,10}(?:宝宝|婴儿|新生儿)',
    'heat-stroke': '中暑(?!假)|热射病|热衰竭|日射病',
    'high-rise-fire': '(?:高层|高楼|大楼|写字楼|办公楼|公司|楼下|[0-9]楼).{0,6}(?:(?<!不)着火|起火(?!锅)|失火|火灾)|(?:(?<!不)着火|起火(?!锅)|失火|火灾).{0,10}(?:电梯|高层|高楼)|电梯.{0,10}(?:(?<!不)着火|起火(?!锅)|失火|火灾)|火警(?:铃|响|警报)',
    'kitchen-oil-fire': '(?:(?<![汽煤柴])油|锅).{0,6}(?:烧起来|冒火|(?:(?<!不)着火|起火(?!锅)|失火|火灾))',
    'gas-leak': '(?:燃气|煤气|天然气|瓦斯|液化气).{0,4}(?:味|泄[漏露]|漏|没关)|闻到.{0,6}(?:燃气|煤气|天然气|瓦斯|液化气)|漏(?:燃气|煤气|瓦斯)',
    'house-fire': '(?:(?:家|房子|屋|房间|公寓|(?<!高|大|写字|办公|[0-9])楼|厨房|卧室|住宅|宿舍).{0,3}(?:(?<!不)着火|起火(?!锅)|失火|火灾)|^(?:救命.{0,2})?(?:着火|起火|失火)了|(?<!(?:楼|高层|公司|地铁|车|隧道).{0,3})火灾.{0,6}(?:逃|怎么办))(?!.{0,10}(?:电梯|高层|高楼))',
    earthquake: '地震|(?:房子|楼|地面|大地).{0,2}(?:在晃|晃动|摇晃)',
    burns: '烧伤|烫伤|灼伤|烫到|(?:手(?!机)|脚|脸|胳膊|腿).{0,3}烫了|开水.{0,4}[烫泼]',
    'cooking-without-power': '(?:停电|没电|没有电).{0,10}(?:做饭|煮|做菜|烹饪|取暖|热饭)|(?:烧烤|木?炭|卡式炉|露营炉).{0,8}(?:室内|屋里|房间)|(?:室内|屋里|房间里?).{0,8}(?:烧烤|烧炭|炭火|卡式炉|露营炉)',
    generators: '发电机',
    'flood-return-home': '(?:洪水|水灾|被淹|淹水|内涝).{0,5}后.{0,10}(?:回家|房子|进屋|电|家)|(?:配电箱|电箱|电闸).{0,6}(?:湿|水|淹)',
    'altitude-sickness': '高原反应|高反(?![光射应])|高原病|高山病|高原(?:肺|脑)水肿',
    shock: '休克',
    'calling-112': '(?:120|11[29]|999|急救电话|报警电话|报警).{0,14}(?:说什么|怎么说|怎么打|什么时候打)|(?:怎么|什么时候|如何).{0,4}(?:打|拨打?)(?:急救电话|120|11[29]|999)|怎么叫救护车',
  },
};

/** Longer messages tell a story with several problems in it: the model's. */
const MAX_WORDS = 20;
const MAX_CHARS: Partial<Record<GuideExtraLang, number>> = { ja: 60, zh: 40 };

/** The characters of the Chinese terms that Traditional script writes another way: those phones use the app in Simplified, and still type in Traditional. */
const TRADITIONAL =
  '丟嚴個臨麼習買雲產價傷體側儲兒關內寫農衝凍淨擊剛劑劇辦動臥壓廁廚發後聽嗆嚨響啞噴聲壺備復夠頭婦媽嬰學寶宮對尋導塵層島帳帶乾應廢開異彈強當徵懷驚戰護報撥擠撿換搖敵斷時暈機殺條來槍樓氣沈沒洩瀉潑潔灑澇漲溫濕濺靈災爐煙燒燙熱現電瘋癇癲鹽著礫礙鹼禍離箏緊紅線練經結絞綜縮聾膚腫脹脈髒腦腳脫臉捨蘇藥營慮蟲蝕補襲見視覺觸識話誤說諾貨質蹤車軋輪轟輕輻邊過這進鋼錢鐵鈴鍋間閘聞險難霧預顫風飛飪飯飲驟魚甦';
const SIMPLIFIED =
  '丢严个临么习买云产价伤体侧储儿关内写农冲冻净击刚剂剧办动卧压厕厨发后听呛咙响哑喷声壶备复够头妇妈婴学宝宫对寻导尘层岛帐带干应废开异弹强当征怀惊战护报拨挤捡换摇敌断时晕机杀条来枪楼气沉没泄泻泼洁洒涝涨温湿溅灵灾炉烟烧烫热现电疯痫癫盐着砾碍碱祸离筝紧红线练经结绞综缩聋肤肿胀脉脏脑脚脱脸舍苏药营虑虫蚀补袭见视觉触识话误说诺货质踪车轧轮轰轻辐边过这进钢钱铁铃锅间闸闻险难雾预颤风飞饪饭饮骤鱼苏';
const simplified = (q: string) => q.replace(/\p{Script=Han}/gu, (c) => SIMPLIFIED[TRADITIONAL.indexOf(c)] ?? c);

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
const BABY_WORDS = 'baby|säugling|neugeboren|bébé|nourrisson|nouveau-né|bebe[kğ]|yenidoğan|младен|новорожд|грудничк|رضيع|مولود|शिशु|नवजात|شیر خوار|نومولود|赤ちゃん|乳児|新生児|아기|영아|신생아|宝宝|婴儿|新生儿|婴幼儿';
const BABY = words(BABY_WORDS);
const CHILD = words(`${BABY_WORDS}|kind|enfant|çocu[kğ]|реб[её]н|малыш|дет[ия]|طفل|أطفال|बच्च|بچ[ہےی]|幼児|小児|子ども|子供|こども|아이|유아|어린이|소아|孩子|小孩|儿童|幼儿|娃`);

/** Getting ready beforehand, or asking what something costs: the vital cards are for while it happens. */
const PREPARING = words('استعد|vorbereit|prepar|तैयार|備え|対策|準備|대비|준비|подготов|hazırl|تیاری|(?<!\\p{L})(?:preise?|prix|цен[аы]|سعر|أسعار)(?!\\p{L})|fiyat|कीमत|قیمت|値段|価格|가격|准备|防备|预防|演练|演习|储备|多少钱|价格');

/** What names the emergency but is another matter, with its own card or a doctor's: a nosebleed, a period, pregnancy; a chemical burn. */
const NOT: Record<string, RegExp> = {
  bleeding: words(
    'nase|schwanger|periode|menstru|(?<!\\p{L})nez(?!\\p{L})|enceinte|grossesse|règles|из носа|беремен|месячн|burn[ua]|hamile|(?<!\\p{L})adet|أنف|حامل|حمل|(?:ال)?دورة|नाक|गर्भ|माहवारी|ناک|حاملہ|حیض|ماہواری|鼻|妊娠|生理|코피|코에서|임신|생리|怀孕|孕妇|月经|例假|经期|大姨妈',
  ),
  // A knitting pattern.
  tourniquet: words('(?<!\\p{L})вяза'),
  burns: words('chemi|säure|chimi|acide|химич|кислот|kimyas|asit|كيميا|حمض|रसाय|रासाय|तेज़ाब|کیمی|تیزاب|化学|薬品|화학|산성|强酸|强碱|硫酸|盐酸|腐蚀'),
  // A fish bone in the throat blocks no airway.
  choking: words('鱼刺|鱼骨'),
};

const compiled = new Map<GuideExtraLang, Record<'own' | 'english', [string, RegExp][]>>();

/** `lang`'s terms ready to run: for the cards it has (`own`), and for those it only has in English. */
function termsOf(lang: GuideExtraLang) {
  let lists = compiled.get(lang);
  if (!lists) {
    // Spelled out: \p{L} and its like in every pattern made the first question take ten times as long to compile.
    const start = lang === 'ja' || lang === 'zh' ? '' : `(?<=^|[\\s.!?؟।…'"«»“”„()¿¡/-])${lang === 'ar' ? '(?:[وف]?(?:[بك]?ال|لل|[بكل])?)' : ''}`;
    const compile = (terms: [string, string][]) => terms.map(([id, source]): [string, RegExp] => [id, new RegExp(`${start}(?:${plain(source)})`, 'u')]);
    const english = Object.entries(ENGLISH_TERMS).flatMap(([id, by]): [string, string][] => (by[lang] ? [[id, by[lang]]] : []));
    lists = { own: compile(Object.entries(TERMS[lang])), english: compile(english) };
    compiled.set(lang, lists);
  }
  return lists;
}

/** The question folded, or null when it is too long, about getting ready, or about history (a year: "the 1995 earthquake"). */
function asked(question: string, lang: GuideExtraLang): string | null {
  const folded = fold(question.replace(/[,،、;:]/g, ' '));
  const q = lang === 'zh' ? simplified(folded) : folded;
  const maxChars = MAX_CHARS[lang];
  if (maxChars ? q.length > maxChars : q.split(' ').length > MAX_WORDS) return null;
  return /(?<!\d)(?:1[89]|20)\d\d(?!\d)/.test(q) || PREPARING.test(q) ? null : q;
}

/** The vital card in `lang` that answers `question` on its own, if the question names its emergency. */
export function extraVitalCard(cards: GuideCard[], question: string, lang: GuideLang): GuideCard | null {
  if (lang === 'es' || lang === 'en' || !TERMS[lang]) return null;
  const q = asked(question, lang);
  if (!q) return null;
  for (const [id, re] of termsOf(lang).own) {
    const said = re.exec(q)?.[0];
    // A baby is never given the adults' card: theirs, or the English one, answers.
    if (!said || NOT[id]?.test(q) || (id === 'cpr-adult' && CHILD.test(q)) || (id === 'choking' && BABY.test(q))) continue;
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
  for (const [term, re] of [...termsOf(lang).english, ...termsOf(lang).own]) {
    if (!re.test(q) || NOT[term]?.test(q)) continue;
    const id = term === 'cpr-adult' && CHILD.test(q) ? 'cpr-child' : term === 'choking' && BABY.test(q) ? 'choking-infant' : term;
    const card = cards.find((c) => c.id === id && c.vital && !c[lang]);
    if (card) return card;
  }
  return null;
}
