// The emergency guide (src/data/guide.json, built from src/data/guide/*.md; docs/EMERGENCY_GUIDE_PLAN.md):
// short official texts, bilingual, searched by the assistant before the library. Vital cards (CPR, choking,
// bleeding, bleach doses…) answer a question on their own, word for word: the 4B model garbled them when it
// paraphrased (CPR on the side, too little bleach). Pure (no `@/` imports) so `node --test` can load it.
import { BM25, chunkText, followUpTopic, rankChunks, tokenize, type AnswerLang, type Chunk, type Lang, type Scored, type Turn } from '../assistant/rag-core.ts';
import { extraTerms } from './extra-terms.ts';

export type GuideSource = { agency: string; title: string; url: string; date: string };
export type GuideKind = 'copy' | 'excerpt' | 'translation' | 'own';

/** A card in one language. */
export type GuideText = {
  title: string;
  kind: GuideKind;
  sources: GuideSource[];
  licence: string;
  keywords: string[];
  /** `translation`: the language of the card it translates. */
  translatedFrom?: Lang;
  /** `own`: the guidelines our wording follows. */
  basis?: string;
  /** One sentence of ours shown outside the text. */
  note?: string;
  body: string;
};

export type GuideCard = {
  id: string;
  /** "1.1": the order of the guide; its first part is the section. */
  number: string;
  section: number;
  vital: boolean;
  health: boolean;
  see: string[];
  es: GuideText;
  en: GuideText;
} & Partial<Record<GuideExtraLang, GuideText>>;

/** Languages a card may also have: official texts published in them (docs/GUIDE_SOURCES.md); else English. */
export type GuideExtraLang = Exclude<AnswerLang, Lang>;
export type GuideLang = AnswerLang;

/** The language a card shows in for someone using the app in `lang`: theirs when the card has it, else English. */
export function cardLang(card: GuideCard, lang: GuideLang): GuideLang {
  return card[lang] ? lang : 'en';
}

/** The card's text in `lang`, or its English one. */
export function cardText(card: GuideCard, lang: GuideLang): GuideText {
  return card[lang] ?? card.en;
}

/**
 * Cards containing every word of `query`, those that say it in their title or keywords first. For the languages the
 * index below doesn't know (its stems and stop words are Spanish and English, and Japanese and Chinese have no word spaces).
 */
export function findCards(cards: GuideCard[], query: string, lang: GuideLang): GuideCard[] {
  const fold = (s: string) => s.normalize('NFKC').toLocaleLowerCase(lang);
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const has = (text: string) => words.every((w) => text.includes(w));
  const found = cards.map((card) => {
    const t = cardText(card, lang);
    const head = fold([t.title, ...t.keywords].join('\n'));
    return { card, rank: has(head) ? 2 : has(`${head}\n${fold(t.body)}`) ? 1 : 0 };
  });
  return [...found.filter((f) => f.rank === 2), ...found.filter((f) => f.rank === 1)].map((f) => f.card);
}

/** Source id of a guide card in the assistant's sources (the path is the card id). */
export const GUIDE_SOURCE = 'guide';

/** Sections in the order of docs/emergency-guide/cards.md; their names are in the `guide` i18n namespace. */
export const GUIDE_SECTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

/** The cards this build may show: none about health without health features (Android, src/lib/health.ts). */
export function visibleCards(cards: GuideCard[], health: boolean): GuideCard[] {
  return health ? cards : cards.filter((c) => !c.health);
}

export type GuideMatch = {
  card: GuideCard;
  score: number;
  /** Share of the question's topic terms found in the card's title and keywords, weighted by rarity: "agua" in
   * a dozen cards' keywords counts less than "suministro" in none. */
  coverage: number;
  /** Share of the question's topic terms found anywhere in the card. */
  reach: number;
  /** Words of the card's title the question doesn't say ("bebés" in "RCP en niños y bebés" for "¿qué es la RCP?"). */
  titleMiss: number;
};

// Not the topic: who it happens to ("mi padre no respira" is still the CPR card) and how people ask
// ("primeros auxilios para…", "síntomas de…", "¿cómo se usa…?").
const NOT_TOPIC_WORDS = tokenize(
  'padre madre papá mamá hijo hija marido mujer esposo esposa novio novia abuelo abuela amigo amiga hermano hermana vecino vecina compañero compañera pareja persona alguien gente ' +
    'primeros auxilios sintomas síntomas signos señales usar usa uso utilizar seguro segura tratar trato tratamiento curar curo cura actuar pasos ayuda urgente ' +
    'tengo tiene tienes tenemos estoy está estamos llega llegar viene ambulancia creo parece ' +
    'ahora mismo ya ahí aquí rápido pronto sí normal grave peligroso puedo puede debo hay sirve vale pasa pasando hago hacemos hacer ' +
    'father mother dad mum mom son daughter husband wife boyfriend girlfriend friend brother sister neighbour neighbor partner person someone people grandfather grandmother ' +
    'first aid symptoms signs use used safe treat treatment cure steps help urgent got get gets getting has have having ambulance ' +
    'now right away quick quickly normal serious dangerous can could should must ok okay happening happen do does think',
);
// "no llega la ambulancia" is no more about the topic than "llega".
const NOT_TOPIC = new Set([...NOT_TOPIC_WORDS, ...NOT_TOPIC_WORDS.map((t) => `no${t}`)]);
// The default audience: a title naming it is no more specific than the question ("no respira" is CPR for adults,
// not drowning, whose one title word the question doesn't say either).
const DEFAULT_AUDIENCE = new Set(tokenize('adulto adultos adult adults'));

/**
 * Terms for the guide: a negation stays with its word, so "no respira" (CPR) is not "respira" (the recovery
 * position is for someone who breathes). The cards' keywords and texts go through the same.
 */
export function guideTerms(text: string): string[] {
  return tokenize(text.replace(/\b(no|not|ni|nor|isn['’]?t|doesn['’]?t|don['’]?t|can['’]?t|cannot|won['’]?t)\s+(\p{L}+)/giu, (_, neg: string, w: string) => ` no${w} `));
}

/** Same root: the stems share all but their last two letters, five at least ("atragantand" ~ "atragantad"). */
function sameRoot(a: string, b: string): boolean {
  if (a === b) return true;
  const n = Math.min(a.length, b.length);
  let i = 0;
  while (i < n && a[i] === b[i]) i++;
  return i >= 5 && i >= n - 2;
}

/** Whether a card's terms include `t` or a word of the same root. */
const hasTerm = (terms: Set<string>, t: string) => terms.has(t) || [...terms].some((x) => sameRoot(t, x));

/** Title terms weigh three times, keywords twice, the text once. Holds the cards that exist in `lang`. */
export class GuideIndex {
  private bm25 = new BM25<GuideCard>();
  private heads = new Map<string, Set<string>>();
  private titles = new Map<string, string[]>();
  private terms = new Map<string, Set<string>>();
  private vocabulary = new Set<string>();
  readonly lang: GuideLang;
  private termsOf: (text: string) => string[];

  constructor(cards: GuideCard[], lang: GuideLang) {
    this.lang = lang;
    this.termsOf = isExtra(lang) ? (text) => extraTerms(text, lang) : guideTerms;
    for (const c of cards) {
      const t = c[lang];
      if (!t) continue;
      const title = this.termsOf(t.title);
      const keywords = this.termsOf(t.keywords.join(' '));
      const body = this.termsOf(t.body);
      // People and asking words score from the keywords only, which use them as people ask ("se me ha perdido mi
      // hijo" is the lost child card): "mi madre sangra mucho" landed on childbirth, whose text says "madre" again
      // and again, and on the after-birth card, whose title names "la madre".
      const topicOnly = (terms: string[]) => terms.filter((t) => !NOT_TOPIC.has(t));
      this.bm25.add(c, [...topicOnly(title), ...topicOnly(title), ...topicOnly(title), ...keywords, ...keywords, ...topicOnly(body)]);
      this.heads.set(c.id, new Set([...title, ...keywords]));
      this.titles.set(c.id, [...new Set(title.filter((t) => !NOT_TOPIC.has(t) && !DEFAULT_AUDIENCE.has(t)))]);
      this.terms.set(c.id, new Set([...title, ...keywords, ...body]));
      for (const t of [...title, ...keywords, ...body]) this.vocabulary.add(t);
    }
  }

  /** The question's terms, plus the guide's words of the same root for those it never uses ("inunda" → "inundac"). */
  private expand(q: string[]): string[] {
    const out = [...q];
    for (const t of q) if (!this.vocabulary.has(t)) out.push(...[...this.vocabulary].filter((v) => sameRoot(t, v)).slice(0, 3));
    return out;
  }

  match(text: string, limit = 4): GuideMatch[] {
    const q = [...new Set(this.termsOf(text))];
    if (!q.length) return [];
    const topic = q.filter((t) => !NOT_TOPIC.has(t));
    const weight = topic.map((t) => this.bm25.idf(t));
    const total = weight.reduce((a, b) => a + b, 0);
    return this.bm25.search(this.expand(q), limit).map(({ item, score }) => {
      const head = this.heads.get(item.id)!;
      const all = this.terms.get(item.id)!;
      return {
        card: item,
        score,
        coverage: total ? topic.reduce((sum, t, i) => sum + (hasTerm(head, t) ? weight[i] : 0), 0) / total : 0,
        reach: topic.length ? topic.filter((t) => hasTerm(all, t)).length / topic.length : 0,
        titleMiss: this.titles.get(item.id)!.filter((x) => !q.some((t) => sameRoot(t, x))).length,
      };
    });
  }
}

/**
 * To answer a question alone, a vital card's title and keywords must cover half of its terms, and the card
 * must say nearly all of them somewhere: "¿cómo sé si una seta es venenosa?" shares "venenosa" with the snake
 * bite card's keywords, but the card never says "seta".
 */
const VITAL_COVERAGE = 0.5;
const VITAL_REACH = 0.75;

/** Which cards may answer alone: the vital ones only, or any card that fits the question as well. */
export type CardAnswers = 'vital' | 'all';

const answerOf = (m: GuideMatch | undefined, which: CardAnswers) =>
  m && (which === 'all' || m.card.vital) && m.reach >= VITAL_REACH ? m.card : null;

/**
 * The best card among those whose title and keywords cover the question ("primeros auxilios para una quemadura"
 * is the burns card, though the first-aid kit's title shares two of its words), the general one before a
 * specific one the question doesn't name ("¿qué es la RCP?": adults, not children and babies).
 */
function bestCovering(matches: GuideMatch[]): GuideMatch | undefined {
  const fit = (m: GuideMatch) => m.score / (1 + 0.25 * m.titleMiss);
  // About as good: the earlier card in the guide, which is the general one ("choking": adults before babies).
  const order = (m: GuideMatch) => m.card.number.split('.').reduce((n, x) => n * 1000 + Number(x), 0);
  return matches
    .filter((m) => m.coverage >= VITAL_COVERAGE)
    .sort((a, b) => (Math.abs(fit(a) - fit(b)) <= 0.15 * Math.max(fit(a), fit(b)) ? order(a) - order(b) : fit(b) - fit(a)))[0];
}

/**
 * The card that answers `question` on its own, if any: a vital one, or with `which: 'all'` any card. Two cards
 * that fit about as well ("atragantamiento": adults or babies) still give the better one, whose related cards
 * name the other: a model's paraphrase is the risk this avoids.
 */
export function answerCard(index: GuideIndex, question: string, history: Turn[] = [], which: CardAnswers = 'vital'): GuideCard | null {
  const own = index.match(question, 20);
  const topic = history.length ? followUpTopic(question, history) : [];
  if (!topic.length) return answerOf(bestCovering(own), which);
  // A follow-up ("¿y si es un bebé?") is matched with the earlier question's topic, so it doesn't land on
  // whichever card says "bebé" most; the card must still cover what this question asks.
  const best = bestCovering(index.match(`${question} ${topic.join(' ')}`, 20));
  const mine = best && own.find((m) => m.card.id === best.card.id);
  return mine && mine.coverage >= VITAL_COVERAGE ? answerOf(mine, which) : null;
}

/** The vital card that answers `question` on its own, if any. */
export function vitalCard(index: GuideIndex, question: string, history: Turn[] = []): GuideCard | null {
  return answerCard(index, question, history, 'vital');
}

/** Guide cards worth offering the model as sources: some of the question's terms in their title or keywords (0.34 found the right card for 63 % of 65 unseen questions, 0.2 for 75 %). */
export function sourceCards(index: GuideIndex, question: string, max = 2): GuideCard[] {
  return index
    .match(question)
    .filter((m) => m.coverage >= 0.2)
    .slice(0, max)
    .map((m) => m.card);
}

/**
 * Whether the model may answer from `card` in `lang`: not from a vital one it would have to translate too (small models
 * already garbled those in the card's own language). With no model ready the English card shows as it is (vital-terms.ts).
 */
export const mayBeSource = (card: GuideCard, lang: GuideLang) => !card.vital || !!card[lang];

/**
 * The same for someone asking in one of the other languages: that language's cards, then the English ones. Words in
 * another language find nothing in the English cards, so those are searched with the model's English keywords when it
 * gave some (`queryEn`), each language's best first; a card found in English still shows in theirs if it has it.
 */
export function extraSourceCards(index: (lang: GuideLang) => GuideIndex, lang: GuideLang, question: string, query?: string, queryEn?: string, max = 2): GuideCard[] {
  let own = sourceCards(index(lang), question, max);
  if (!own.length && query) own = sourceCards(index(lang), query, max);
  const inEnglish = queryEn ?? (own.length ? '' : question);
  const english = sourceCards(index('en'), inEnglish, max).filter((c) => mayBeSource(c, lang));
  const both = Array.from({ length: max }, (_, i) => [own[i], english[i]]).flat();
  return [...new Set(both.filter((c) => !!c))].slice(0, max);
}

/** Passages of the guide given to the model: two from each of two cards, or four from one. */
const GUIDE_PASSAGES = 4;

/**
 * The passages of `cards` to give the model for a question in another language, the first card's leading. Each card is
 * ranked in the language it is in (`sourceKey` is the card's id); one that shares no word with the question
 * (an English card without `queryEn`) gives its first passages.
 */
export function extraPassages(cards: GuideCard[], lang: GuideLang, question: string, queryEn: string | undefined, size: number, overlap: number): Scored<Chunk>[] {
  return cards.flatMap((card, hitRank) => {
    const text = cardText(card, lang);
    const shown = cardLang(card, lang);
    const chunks = chunkText(text.body, size, overlap).map((t, index): Chunk => ({ sourceKey: card.id, title: text.title, text: t, index, hitRank }));
    const max = Math.floor(GUIDE_PASSAGES / cards.length);
    const ranked = isExtra(shown) ? rankChunks(question, chunks, max, (t) => extraTerms(t, shown)) : rankChunks(queryEn ?? question, chunks, max);
    const list = ranked.length ? ranked : chunks.slice(0, max).map((item, i) => ({ item, score: 1 / (i + 1) }));
    // Scores of different languages don't compare: each card's best is 1, the second card's a bit less.
    return list.map(({ item, score }) => ({ item, score: (score / list[0].score) * 0.9 ** hitRank }));
  });
}

const PROVENANCE: Record<Lang, Record<Exclude<GuideKind, 'own'>, string>> = {
  es: { copy: 'Texto de', excerpt: 'Fragmento de', translation: 'Traducción fiel de' },
  en: { copy: 'Text from', excerpt: 'Excerpt from', translation: 'Faithful translation of' },
};

/** Our few words around a card in the other languages ({n}: the person's emergency number); its text is the source's. */
const EXTRA: Record<GuideExtraLang, { source: string; number: string; us911: string; uk999?: string; tw119?: string; au000?: string }> = {
  fr: { source: 'Extrait de :', number: 'Numéro d’urgence : {n}.', us911: 'Le texte original vient des États-Unis et indique le 911 ; votre numéro d’urgence, le {n}, est affiché à sa place.' },
  de: { source: 'Auszug aus:', number: 'Notrufnummer: {n}.', us911: 'Der Originaltext stammt aus den USA und nennt 911; hier steht stattdessen Ihre Notrufnummer {n}.' },
  tr: { source: 'Alıntı:', number: 'Acil durum numarası: {n}.', us911: 'Özgün metin ABD kaynaklıdır ve 911 der; burada sizin acil durum numaranız {n} gösterilir.' },
  ru: { source: 'Фрагмент из:', number: 'Номер экстренной помощи: {n}.', us911: 'Исходный текст — из США, в нём указан номер 911; здесь вместо него показан ваш номер экстренной помощи: {n}.' },
  ar: { source: 'مقتطف من:', number: 'رقم الطوارئ: {n}.', us911: 'النص الأصلي من الولايات المتحدة ويذكر الرقم 911؛ يظهر هنا رقم الطوارئ لديك: {n}.', uk999: 'النص الأصلي من المملكة المتحدة ويذكر الرقم 999؛ يظهر هنا رقم الطوارئ لديك: {n}.' },
  ur: { source: 'اقتباس از:', number: 'ہنگامی نمبر: {n}۔', us911: 'اصل متن امریکہ کا ہے اور اس میں 911 لکھا ہے؛ یہاں اس کی جگہ آپ کا ہنگامی نمبر {n} دکھایا گیا ہے۔', uk999: 'اصل متن برطانیہ کا ہے اور اس میں 999 لکھا ہے؛ یہاں اس کی جگہ آپ کا ہنگامی نمبر {n} دکھایا گیا ہے۔' },
  hi: { source: 'अंश, स्रोत:', number: 'आपातकालीन नंबर: {n}।', us911: 'मूल पाठ अमेरिका का है और उसमें 911 लिखा है; यहाँ उसकी जगह आपका आपातकालीन नंबर {n} दिखाया गया है।', uk999: 'मूल पाठ यूनाइटेड किंगडम का है और उसमें 999 लिखा है; यहाँ उसकी जगह आपका आपातकालीन नंबर {n} दिखाया गया है।' },
  ja: { source: '抜粋元：', number: '緊急通報番号：{n}', us911: '原文は米国のもので「911」と書かれています。ここではお使いの地域の緊急通報番号 {n} を表示しています。' },
  zh: {
    source: '摘自：',
    number: '紧急电话：{n}。',
    us911: '原文来自美国，写的是 911；这里已换成您所在地的紧急电话：{n}。',
    uk999: '原文写的是 999；这里已换成您所在地的紧急电话：{n}。',
    tw119: '原文来自台湾，写的是 119；这里已换成您所在地的紧急电话：{n}。',
    au000: '原文来自澳大利亚，写的是 000；这里已换成您所在地的紧急电话：{n}。',
  },
  ko: { source: '발췌 출처:', number: '긴급 전화번호: {n}', us911: '원문은 미국 자료로 911이라고 되어 있으며, 여기에는 사용자의 긴급 전화번호 {n}을(를) 표시합니다.' },
};

const isExtra = (lang: GuideLang): lang is GuideExtraLang => lang !== 'es' && lang !== 'en';

/** Where the text comes from, e.g. "Fragmento de MedlinePlus, «Reanimación cardiopulmonar» (28/07/2026)." */
export function provenance(text: GuideText, lang: GuideLang): string {
  if (text.kind === 'own') return lang === 'es' ? `Redactado por Nomad Pocket según ${text.basis}.` : `Written by Nomad Pocket following ${text.basis}.`;
  const [open, close] = lang === 'es' ? ['«', '»'] : ['“', '”'];
  const list = text.sources.map((s) => `${s.agency}, ${open}${s.title}${close} (${s.date})`).join('; ');
  return isExtra(lang) ? `${EXTRA[lang].source} ${list}` : `${PROVENANCE[lang][text.kind]} ${list}.`;
}

const US_EMERGENCY_RE = /\b(?:9-?1-?1|1-1-9)\b/;
/** Ready.gov's Arabic pages store 9-1-1 backwards, so that right-to-left text shows it the right way round. */
const REVERSED_911_RE = /\b1-1-9\b/g;

const UK_EMERGENCY_RE = /\b999\b/;

/** Taiwan's number for fire and ambulance, in Chinese cards (Japan's is the same, and its cards are for Japan). */
const TW_EMERGENCY_RE = /\b119\b/;

/** Australia's number, as the Chinese text from New South Wales gives it: “三个零”（000）. */
const AU_EMERGENCY_RE = /“三个零” ?[（(]000[）)]|(?<![\d,.，])000\b/;

/** The number a US (911), UK or Hong Kong (999), Taiwanese (119) or Australian (000) source tells the reader to call, when theirs is another one. */
function swapsNumber(text: GuideText, lang: GuideLang, emergencyNumber: string): '911' | '999' | '119' | '000' | null {
  if (text.kind === 'own') return null;
  const said = US_EMERGENCY_RE.test(text.body)
    ? '911'
    : UK_EMERGENCY_RE.test(text.body)
      ? '999'
      : lang !== 'zh'
        ? null
        : TW_EMERGENCY_RE.test(text.body)
          ? '119'
          : AU_EMERGENCY_RE.test(text.body)
            ? '000'
            : null;
  return said === emergencyNumber ? null : said;
}

/** Mainland China has one number per service, and 120 (the app's) only sends ambulances. */
const CHINA_NUMBERS: Partial<Record<GuideLang, string>> = {
  zh: '119（火警）、120（急救）或 110（报警）',
  en: '119 (fire), 120 (ambulance) or 110 (police)',
};

/** What a card tells the reader to call: their emergency number, and in China all three unless the card is about health. */
const toCall = (card: GuideCard, lang: GuideLang, emergencyNumber: string) =>
  (emergencyNumber === '120' && !card.health && CHINA_NUMBERS[cardLang(card, lang)]) || emergencyNumber;

/**
 * The card's text as the app shows it: the source's, except that "911" (or a UK source's "999") becomes the person's
 * own emergency number when it is another one (a vital card read in a hurry must not send someone in Spain to dial
 * 911). A note outside the text says what the original says. Our own cards never name either, so they stay as written.
 */
export function cardBody(card: GuideCard, lang: GuideLang, emergencyNumber: string): string {
  const t = cardText(card, lang);
  const body = t.kind === 'own' ? t.body : t.body.replace(REVERSED_911_RE, '911');
  const said = swapsNumber(t, cardLang(card, lang), emergencyNumber);
  return said ? body.replace(said === '911' ? /\b9-?1-?1\b/g : said === '000' ? new RegExp(AU_EMERGENCY_RE, 'g') : new RegExp(`\\b${said}\\b`, 'g'), toCall(card, lang, emergencyNumber)) : body;
}

/** A US source that sends the reader to US Poison Control (its number, or just "poison control center"). */
const US_POISON_RE = /poison control|poison help|control de intoxicaciones|1-800-222-1222/i;
/** Countries Poison Help (1-800-222-1222) answers: the US and its territories in regions.json. */
const POISON_HELP_COUNTRIES = new Set(['us', 'pr']);

/** The note that points a US source's poison line to one that works where the person is, if any. */
function poisonNote(text: GuideText, lang: Lang, country: string | null): string | null {
  // A pet poison line is the vet's business, not a human one's.
  const human = text.body.replace(/pet poison control/gi, '');
  if (text.kind === 'own' || !country || POISON_HELP_COUNTRIES.has(country) || !US_POISON_RE.test(human)) return null;
  // Spain's Servicio de Información Toxicológica (INTCF), 24 h; the only national poison line the guide has a source for.
  if (country === 'es') {
    return lang === 'es'
      ? 'En España, el Servicio de Información Toxicológica atiende las 24 horas en el 91 562 04 20.'
      : 'In Spain, the Toxicology Information Service (Servicio de Información Toxicológica) answers 24 hours a day on 91 562 04 20.';
  }
  if (!text.body.includes('1-800-222-1222')) return null;
  return lang === 'es'
    ? 'El 1-800-222-1222 es el teléfono de toxicología de EE. UU. y solo funciona allí.'
    : '1-800-222-1222 is the US poison line and only works there.';
}

/** Spain-only lines the cards give: 024, 016, 091, 062, Teléfono de la Esperanza, Toxicología, 900 numbers. */
const SPAIN_NUMBER_RE = /(?<!\d)(?:024|016|091|062|717 ?003 ?717|91 562 04 20|900 ?\d{3} ?\d{3})(?![\d])/;

/** The note for someone outside Spain reading a card whose phone numbers are Spain's (null when not needed). */
function spainNumbersNote(text: GuideText, lang: Lang, emergencyNumber: string, country: string | null): string | null {
  if (!country || country === 'es' || !SPAIN_NUMBER_RE.test(`${text.body}\n${text.note ?? ''}`)) return null;
  return lang === 'es'
    ? `Los teléfonos de esta ficha son de España. Si estás en otro país, llama a tu número de emergencias, el ${emergencyNumber}.`
    : `The phone numbers on this card are Spain's. In another country, call your emergency number, ${emergencyNumber}.`;
}

/**
 * Notes shown outside the card's text: the local emergency number (or that it stands for the source's 911), a poison
 * line that works where the person is, and the card's own note. `country` is the one the number is for (null: unknown).
 */
export function cardNotes(card: GuideCard, appLang: GuideLang, emergencyNumber: string, country: string | null = null): string[] {
  const lang = cardLang(card, appLang);
  const t = cardText(card, lang);
  const out: string[] = [];
  const number = toCall(card, lang, emergencyNumber);
  if (isExtra(lang)) {
    const swapped = swapsNumber(t, lang, emergencyNumber);
    const { number: plain, ...swaps } = EXTRA[lang];
    const label = (swapped && { '911': swaps.us911, '999': swaps.uk999, '119': swaps.tw119, '000': swaps.au000 }[swapped]) || plain;
    if (swapped || card.health || card.vital) out.push(label.replace('{n}', number));
    if (t.note) out.push(t.note);
    return out;
  }
  if (swapsNumber(t, lang, emergencyNumber)) {
    out.push(
      lang === 'es'
        ? `El texto original es de EE. UU. y dice 911; aquí aparece tu número de emergencias, el ${emergencyNumber}.`
        : `The original text is from the US and says 911; here it shows your emergency number, ${number}.`,
    );
  } else if (card.health || card.vital) {
    out.push(lang === 'es' ? `Número de emergencias: ${emergencyNumber}.` : `Emergency number: ${number}.`);
  }
  const poison = poisonNote(t, lang, country);
  if (poison) out.push(poison);
  const spain = spainNumbersNote(t, lang, emergencyNumber, country);
  if (spain) out.push(spain);
  if (t.note) out.push(t.note);
  return out;
}

const HEADER: Record<Lang, string> = { es: 'Guía de emergencias', en: 'Emergency guide' };

/**
 * The answer a card gives on its own: its title, its text (the local number aside, unchanged), the notes outside it and where it comes
 * from, cited as source [1] so the chip opens the card.
 */
export function cardAnswer(card: GuideCard, lang: GuideLang, emergencyNumber: string, country: string | null = null): string {
  const t = cardText(card, lang);
  const notes = cardNotes(card, lang, emergencyNumber, country).map((n) => `> ${n}`);
  return [`**${isExtra(lang) ? '' : `${HEADER[lang]}: `}${t.title}**`, cardBody(card, lang, emergencyNumber), ...notes, `*${provenance(t, lang)}* [1]`].join('\n\n');
}
