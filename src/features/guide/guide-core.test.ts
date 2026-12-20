/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

import { cardBody, cardLang, cardNotes, cardText, extraPassages, extraSourceCards, findCards, GuideIndex, provenance, sourceCards, visibleCards, cardAnswer, vitalCard, type GuideCard, type GuideLang, type GuideText } from './guide-core.ts';

const text = (title: string, keywords: string[], body: string, extra: Partial<GuideText> = {}): GuideText => ({
  title,
  kind: 'excerpt',
  sources: [{ agency: 'CDC', title: 'Page', url: 'https://www.cdc.gov/x', date: '2026' }],
  licence: 'Public domain',
  keywords,
  body,
  ...extra,
});

const NUMBERS: Record<string, string> = { 'cpr-adult': '1.1', choking: '1.3', 'choking-infant': '1.4', 'recovery-position': '1.7', 'water-bleach': '3.2', 'toilets-no-water': '11.5' };

const card = (id: string, vital: boolean, health: boolean, es: GuideText, en: GuideText, see: string[] = []): GuideCard => ({
  id,
  number: NUMBERS[id],
  section: 1,
  vital,
  health,
  see,
  es,
  en,
});

const CARDS = [
  card(
    'cpr-adult',
    true,
    true,
    text('RCP en adultos', ['rcp', 'no respira', 'parada cardiaca', 'inconsciente', 'se ha desmayado', 'masaje cardiaco'], 'Llame al 911. Empuje fuerte y rápido en el centro del pecho.'),
    text('CPR for adults', ['cpr', 'not breathing', 'cardiac arrest', 'unconscious'], 'Call 911. Push hard and fast in the center of the chest.'),
  ),
  card(
    'choking',
    true,
    true,
    text('Atragantamiento en adultos y niños', ['atragantamiento', 'atragantado', 'se ahoga con comida', 'no puede respirar'], 'Dé cinco golpes en la espalda.'),
    text('Choking in adults and children', ['choking', 'food stuck'], 'Give five back blows.'),
    ['choking-infant'],
  ),
  card(
    'choking-infant',
    true,
    true,
    text('Atragantamiento en bebés (menores de 1 año)', ['bebé atragantado', 'bebé se atraganta', 'atragantamiento bebé', 'lactante'], 'Pon al bebé boca abajo sobre tu antebrazo.', {
      kind: 'own',
      basis: 'ERC 2025',
    }),
    text('Choking in babies', ['baby choking', 'infant choking'], 'Lay the baby face down along your forearm.', { kind: 'own', basis: 'ERC 2025' }),
  ),
  card(
    'recovery-position',
    true,
    true,
    text('Posición lateral de seguridad', ['posición lateral', 'inconsciente pero respira', 'desmayado', 'se ha desmayado'], 'Si la persona respira, póngala de lado.'),
    text('Recovery position', ['recovery position', 'passed out', 'unconscious but breathing'], 'If the person is breathing, roll them onto their side.'),
  ),
  card(
    'water-bleach',
    true,
    false,
    text('Desinfectar agua con lejía', ['lejía', 'potabilizar agua', 'cloro', 'agua potable'], 'Añada 8 gotas por galón.', { note: 'En España la lejía va del 3,5 al 6 %.' }),
    text('Disinfecting water with bleach', ['bleach', 'drinking water', 'chlorine'], 'Add 8 drops per gallon.'),
  ),
  card(
    'toilets-no-water',
    false,
    false,
    text('Váter sin agua', ['cisterna', 'inodoro', 'cubo', 'aseo sin agua'], 'Usa un cubo con una bolsa.'),
    text('Toilets without water', ['toilet', 'bucket'], 'Use a bucket with a bag.'),
  ),
];

describe('guide search', () => {
  const es = new GuideIndex(CARDS, 'es');
  const en = new GuideIndex(CARDS, 'en');

  test('a vital question gets its card', () => {
    assert.equal(vitalCard(es, '¿Cómo se hace la RCP?')?.id, 'cpr-adult');
    assert.equal(vitalCard(es, 'Mi padre está inconsciente y no respira, ¿qué hago?')?.id, 'cpr-adult');
    assert.equal(vitalCard(en, 'my friend is choking on food')?.id, 'choking');
    assert.equal(vitalCard(es, '¿Cuánta lejía para potabilizar agua?')?.id, 'water-bleach');
  });

  test('a negation stays with its word: not breathing is CPR, not the recovery position', () => {
    assert.equal(vitalCard(es, 'Mi padre se ha desmayado y no respira')?.id, 'cpr-adult');
    assert.equal(vitalCard(es, 'Se ha desmayado pero respira')?.id, 'recovery-position');
  });

  test('the general card goes before a specific one the question does not name', () => {
    assert.equal(vitalCard(es, 'atragantamiento')?.id, 'choking');
    assert.equal(vitalCard(es, 'mi bebé se atraganta')?.id, 'choking-infant');
  });

  test('who it happens to and how people ask are not the topic', () => {
    assert.equal(vitalCard(es, 'Primeros auxilios: mi amiga no respira y no llega la ambulancia')?.id, 'cpr-adult');
  });

  test('a question that only touches a vital card answers with the model', () => {
    assert.equal(vitalCard(es, 'Estamos sin luz, la nevera no enfría y tengo fiebre: ¿qué hago con la comida y el agua?'), null);
    assert.equal(vitalCard(es, '¿Cómo hago fuego sin mechero?'), null);
    // "potabilizar" is a keyword, but the card never says "filtro".
    assert.equal(vitalCard(es, '¿Cómo fabrico un filtro para potabilizar agua?'), null);
  });

  test('a non-vital card never answers alone', () => {
    assert.equal(vitalCard(es, 'no tengo agua en la cisterna del inodoro'), null);
    assert.equal(sourceCards(es, 'no tengo agua en la cisterna del inodoro')[0]?.id, 'toilets-no-water');
  });

  test('a follow-up is matched with the earlier question', () => {
    const history = [
      { role: 'user' as const, content: 'Se está atragantando con comida' },
      { role: 'assistant' as const, content: '…' },
    ];
    assert.equal(vitalCard(es, '¿Y si es un bebé?', history)?.id, 'choking-infant');
  });

  test('health cards are hidden without health features', () => {
    const ids = visibleCards(CARDS, false).map((c) => c.id);
    assert.deepEqual(ids, ['water-bleach', 'toilets-no-water']);
    assert.equal(vitalCard(new GuideIndex(visibleCards(CARDS, false), 'es'), '¿Cómo se hace la RCP?'), null);
  });
});

describe('guide answers', () => {
  test('provenance says what kind of text it is', () => {
    assert.equal(provenance(CARDS[0].es, 'es'), 'Fragmento de CDC, «Page» (2026).');
    assert.equal(provenance(CARDS[0].en, 'en'), 'Excerpt from CDC, “Page” (2026).');
    assert.equal(provenance(CARDS[2].es, 'es'), 'Redactado por Nomad Pocket según ERC 2025.');
  });

  test('the text shows the local number where a US source says 911', () => {
    assert.equal(cardBody(CARDS[0], 'es', '112'), 'Llame al 112. Empuje fuerte y rápido en el centro del pecho.');
    assert.equal(cardBody(CARDS[0], 'en', '911'), 'Call 911. Push hard and fast in the center of the chest.');
    assert.equal(cardBody(CARDS[0], 'en', '999'), 'Call 999. Push hard and fast in the center of the chest.');
    const own: GuideCard = { ...CARDS[0], es: { ...CARDS[0].es, kind: 'own', basis: 'ERC 2025' } };
    assert.equal(cardBody(own, 'es', '112'), CARDS[0].es.body);
  });

  test('notes point 911 to the local number and add the card note', () => {
    assert.deepEqual(cardNotes(CARDS[0], 'es', '112'), ['El texto original es de EE. UU. y dice 911; aquí aparece tu número de emergencias, el 112.']);
    assert.deepEqual(cardNotes(CARDS[0], 'en', '911'), ['Emergency number: 911.']);
    assert.deepEqual(cardNotes(CARDS[4], 'es', '112'), ['Número de emergencias: 112.', 'En España la lejía va del 3,5 al 6 %.']);
    assert.deepEqual(cardNotes(CARDS[5], 'es', '112'), []);
  });

  test('a US poison line points to one that works where the person is', () => {
    const poison = (body: string, kind: GuideText['kind'] = 'excerpt') =>
      card('co', false, false, text('CO', ['co'], body, { kind }), text('CO', ['co'], body, { kind }));
    const us = poison('Call 911 or your local Poison Control Center at 1-800-222-1222.');
    assert.deepEqual(cardNotes(us, 'es', '112', 'es'), [
      'El texto original es de EE. UU. y dice 911; aquí aparece tu número de emergencias, el 112.',
      'En España, el Servicio de Información Toxicológica atiende las 24 horas en el 91 562 04 20.',
    ]);
    assert.deepEqual(cardNotes(us, 'en', '112', 'fr').slice(1), ['1-800-222-1222 is the US poison line and only works there.']);
    assert.deepEqual(cardNotes(us, 'en', '911', 'us'), []);
    assert.deepEqual(cardNotes(us, 'en', '112', null), [cardNotes(us, 'en', '112')[0]]);
    // No number in the text: only Spain's line is worth adding.
    const center = poison('Contact a qualified health care provider or poison control center.');
    assert.deepEqual(cardNotes(center, 'es', '112', 'es'), ['En España, el Servicio de Información Toxicológica atiende las 24 horas en el 91 562 04 20.']);
    assert.deepEqual(cardNotes(center, 'es', '112', 'fr'), []);
    assert.deepEqual(cardNotes(poison('Call Poison Control.', 'own'), 'es', '112', 'es'), []);
    assert.deepEqual(cardNotes(poison('Call your veterinarian or a pet poison control center.'), 'en', '112', 'es'), []);
  });

  test('a vital answer is the card (local number aside), cited as source 1', () => {
    const a = cardAnswer(CARDS[0], 'es', '112');
    assert.ok(a.startsWith('**Guía de emergencias: RCP en adultos**\n\n'));
    assert.ok(a.includes('\n\nLlame al 112. Empuje fuerte y rápido en el centro del pecho.\n\n'));
    assert.ok(a.includes('> El texto original es de EE. UU. y dice 911; aquí aparece tu número de emergencias, el 112.'));
    assert.ok(a.endsWith('*Fragmento de CDC, «Page» (2026).* [1]'));
  });
});

// The bundled guide: the commonest vital questions, whoever they happen to (a "madre" in the question once
// picked childbirth, "no respira" drowning).
describe('the bundled guide', () => {
  const cards: GuideCard[] = JSON.parse(readFileSync(new URL('../../data/guide.json', import.meta.url), 'utf8')).cards;
  const pick = (q: string, lang: 'es' | 'en') => vitalCard(new GuideIndex(cards, lang), q)?.id;

  test('answers vital questions with the right card', () => {
    const es: [string, string][] = [
      ['no respira', 'cpr-adult'],
      ['Mi padre no respira, qué hago', 'cpr-adult'],
      ['mi madre no respira', 'cpr-adult'],
      ['mi mamá se está atragantando', 'choking'],
      ['mi madre sangra mucho', 'bleeding'],
      ['lo hemos sacado del agua y no respira', 'drowning'],
      ['mi bebé no respira', 'cpr-child'],
    ];
    for (const [q, id] of es) assert.equal(pick(q, 'es'), id, q);
    const en: [string, string][] = [
      ["my dad isn't breathing", 'cpr-adult'],
      ['my mother is bleeding a lot', 'bleeding'],
      ["we pulled him out of the water and he's not breathing", 'drowning'],
    ];
    for (const [q, id] of en) assert.equal(pick(q, 'en'), id, q);
  });
});

test('a card with Spain-only numbers gets a note outside Spain only', () => {
  const base = CARDS[5];
  const text = (body: string): GuideText => ({ ...base.en, kind: 'own', basis: 'Línea 024', body });
  const crisis: GuideCard = { ...base, es: text('En España, llama al 024.'), en: text('In Spain, call 024.') };
  assert.deepEqual(cardNotes(crisis, 'en', '911', 'us'), [
    "The phone numbers on this card are Spain's. In another country, call your emergency number, 911.",
  ]);
  assert.deepEqual(cardNotes(crisis, 'es', '911', 'mx'), [
    'Los teléfonos de esta ficha son de España. Si estás en otro país, llama a tu número de emergencias, el 911.',
  ]);
  assert.deepEqual(cardNotes(crisis, 'es', '112', 'es'), []);
  assert.deepEqual(cardNotes(crisis, 'en', '911', null), []);
  // 112 and years are not Spain-only numbers.
  const plain: GuideCard = { ...base, en: text('Call 112. Since 2024, also by text.') };
  assert.deepEqual(cardNotes(plain, 'en', '911', 'us'), []);
});

describe('cards in the other app languages', () => {
  const official: GuideText = {
    title: '地震',
    kind: 'excerpt',
    sources: [{ agency: 'FEMA', title: '地震', url: 'https://example.com/ja', date: '2026' }],
    licence: 'x',
    keywords: ['揺れ'],
    body: '9-1-1に電話してください。',
  };
  const base: GuideText = { ...official, title: 'Earthquake', keywords: ['tremor'], body: 'Drop, cover and hold on.' };
  const make = (id: string, extra: object): GuideCard => ({ id, number: '9.1', section: 9, vital: true, health: false, see: [], es: base, en: base, ...extra });
  const quake = make('earthquake', { ja: official });
  const flood = make('flood', { en: { ...base, title: 'Flood', body: 'Move to higher ground.' } });

  test('a card without the language shows in English', () => {
    assert.equal(cardLang(quake, 'ja'), 'ja');
    assert.equal(cardLang(flood, 'ja'), 'en');
    assert.equal(cardText(flood, 'ja').title, 'Flood');
    assert.ok(cardNotes(flood, 'ja', '119')[0].startsWith('Emergency number'));
  });

  test('911 becomes the local number, with the note in the card’s language', () => {
    assert.equal(cardBody(quake, 'ja', '119'), '119に電話してください。');
    assert.ok(cardNotes(quake, 'ja', '119')[0].includes('119'));
    assert.ok(provenance(official, 'ja').startsWith('抜粋元'));
  });

  test('Chinese cards: Taiwan’s 119 is swapped, and in mainland China a fire is not for the ambulance’s 120', () => {
    const zh = (body: string) => ({ zh: { ...official, body } });
    const cpr = make('cpr-adult', { health: true, ...zh('请拨打119。') });
    assert.equal(cardBody(cpr, 'zh', '120'), '请拨打120。');
    assert.match(cardNotes(cpr, 'zh', '120')[0], /119.*120/);
    assert.equal(cardBody(cpr, 'zh', '119'), '请拨打119。');
    const fire = make('house-fire', { en: { ...base, body: 'Call 911.' }, ...zh('拨打 9-1-1。') });
    assert.equal(cardBody(fire, 'zh', '120'), '拨打 119（火警）、120（急救）或 110（报警）。');
    assert.equal(cardBody(fire, 'zh', '999'), '拨打 999。');
    assert.equal(cardBody(make('house-fire', { en: { ...base, body: 'Call 911.' } }), 'zh', '120'), 'Call 119 (fire), 120 (ambulance) or 110 (police).');
    const heat = make('babies-heat', { health: true, ...zh('应拨打“三个零”（000）呼叫紧急救护。') });
    assert.equal(cardBody(heat, 'zh', '120'), '应拨打120呼叫紧急救护。');
    assert.match(cardNotes(heat, 'zh', '120')[0], /000.*120/);
    assert.equal(cardBody(make('babies-heat', { health: true, ...zh('须立即致电“三个零”(000) 求助。') }), 'zh', '120'), '须立即致电120 求助。');
    assert.equal(cardBody(make('pain', { health: true, ...zh('每日超过4,000毫克') }), 'zh', '120'), '每日超过4,000毫克');
    // Japan's own cards keep their 119.
    assert.equal(cardBody(make('x', { ja: { ...official, body: '119番' } }), 'ja', '112'), '119番');
  });

  test('the backwards 9-1-1 of the Arabic source never shows as 1-1-9', () => {
    const fire = make('house-fire', { ar: { ...official, body: 'اتصل بالرقم 1-1-9 أو إدارة الحرائق.' } });
    assert.equal(cardBody(fire, 'ar', '997'), 'اتصل بالرقم 997 أو إدارة الحرائق.');
    assert.equal(cardBody(fire, 'ar', '911'), 'اتصل بالرقم 911 أو إدارة الحرائق.');
    assert.ok(cardNotes(fire, 'ar', '997')[0].includes('997'));
  });

  test('search finds words inside Japanese text, and the English of a missing card', () => {
    assert.deepEqual(findCards([flood, quake], '揺れ', 'ja').map((c) => c.id), ['earthquake']);
    assert.deepEqual(findCards([flood, quake], 'HIGHER ground', 'ja').map((c) => c.id), ['flood']);
    assert.deepEqual(findCards([flood, quake], '  ', 'ja'), []);
  });
});

describe('cards for the model in the other languages', () => {
  const cards: GuideCard[] = JSON.parse(readFileSync(new URL('../../data/guide.json', import.meta.url), 'utf8')).cards;
  const indexes = new Map<GuideLang, GuideIndex>();
  const index = (lang: GuideLang) => indexes.get(lang) ?? indexes.set(lang, new GuideIndex(cards, lang)).get(lang)!;
  const ids = (lang: GuideLang, q: string, query?: string, queryEn?: string) => extraSourceCards(index, lang, q, query, queryEn).map((c) => c.id);

  test('a question finds the card in its own language, however it is worded', () => {
    const asks: [GuideLang, string, string][] = [
      ['ar', 'كم لتر ماء يجب أن أخزن؟', 'water-storage'],
      ['de', 'Was tun bei Stromausfall?', 'power-outage'],
      ['fr', 'Que faire de mon chien pendant une évacuation ?', 'pets'],
      ['hi', 'बाढ़ आने पर क्या करें?', 'flood'],
      ['ja', '津波警報が出たらどうする', 'tsunami'],
      ['ko', '물을 끓여서 소독하는 방법', 'boiling-water'],
      ['ru', 'Как согреться без отопления?', 'heating-without-power'],
      ['tr', 'Aile afet planı nasıl yapılır?', 'family-plan'],
      ['ur', 'سیلاب کے بعد صفائی کیسے کریں؟', 'flood-cleanup-health'],
      ['zh', '怎么储存饮用水？', 'water-storage'],
    ];
    for (const [lang, q, id] of asks) assert.equal(ids(lang, q)[0], id, q);
    for (const [lang, q] of [['zh', '谁是塞万提斯？'], ['fr', 'Qui était Cervantès ?'], ['ar', 'ما هي عاصمة فرنسا؟']] as const) assert.deepEqual(ids(lang, q), [], q);
  });

  test('then the English ones, by the model’s English keywords, but no vital card it would have to translate', () => {
    assert.ok(ids('zh', '哪种绳结最能承重？', undefined, 'strongest knots').includes('knots'));
    assert.ok(cards.find((c) => c.id === 'tourniquet')!.vital);
    assert.ok(!ids('zh', '怎么用止血带？', undefined, 'how to apply a tourniquet').includes('tourniquet'));
    // The model's own words help a question that names nothing.
    assert.equal(ids('zh', '那它们呢？', '宠物 撤离')[0], 'pets');
  });

  test('each card is cut in the language it shows in, the first one leading', () => {
    const pick = (id: string) => cards.find((c) => c.id === id)!;
    const passages = extraPassages([pick('water-storage'), pick('knots')], 'zh', '怎么储存饮用水？', 'storing water', 650, 120);
    assert.equal(passages[0].item.title, pick('water-storage').zh!.title);
    assert.ok(passages.some((p) => p.item.title === pick('knots').en.title));
    assert.ok(passages.length <= 4 && passages.every((p) => p.score <= 1 && p.score > 0));
  });
});

test('a UK source’s 999 becomes the local number too, and the card says so', () => {
  const cards: GuideCard[] = JSON.parse(readFileSync(new URL('../../data/guide.json', import.meta.url), 'utf8')).cards;
  for (const c of cards) {
    for (const lang of ['ar', 'de', 'es', 'en', 'fr', 'hi', 'ja', 'ko', 'ru', 'tr', 'ur', 'zh'] as const) {
      const t = c[lang];
      if (!t || t.kind === 'own' || !/\b999\b/.test(t.body)) continue;
      assert.ok(!/\b999\b/.test(cardBody(c, lang, '112')), `${c.id}.${lang}`);
      assert.match(cardNotes(c, lang, '112')[0], /999.*112/, `${c.id}.${lang}`);
      assert.equal(cardBody(c, lang, '999'), t.body);
    }
  }
});
