/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { SUGGESTIONS } from '../assistant/suggestions.ts';
import { cardAnswer, type GuideCard, type GuideExtraLang } from './guide-core.ts';
import { englishVitalCard, extraVitalCard } from './vital-terms.ts';

const read = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const cards: GuideCard[] = read('../../data/guide.json').cards;
const LANGS: GuideExtraLang[] = ['ar', 'de', 'fr', 'hi', 'ja', 'ko', 'ru', 'tr', 'ur', 'zh'];
const find = (lang: GuideExtraLang, q: string) => extraVitalCard(cards, q, lang)?.id ?? null;

test('a suggested question lands on its card where the language has it, and on no other', () => {
  for (const lang of LANGS) {
    const texts = read(`../../i18n/locales/${lang}/assistant.json`).suggestions;
    for (const s of SUGGESTIONS) {
      // Japan's card is about 119, the question about 112.
      const has = s.vital && cards.find((c) => c.id === s.card)![lang] && !(lang === 'ja' && s.key === 'call112');
      assert.equal(find(lang, texts[s.key]), has ? s.card : null, `${lang} ${s.key}: ${texts[s.key]}`);
    }
  }
});

test('other ways to ask', () => {
  const asks: [GuideExtraLang, string, string][] = [
    ['ja', '父が倒れて息をしていません', 'cpr-adult'],
    ['ja', '友達が呼吸してない、119番した', 'cpr-adult'],
    ['ja', 'てんぷら鍋の油が燃えてる', 'kitchen-oil-fire'],
    ['ja', 'ミサイルが飛んできたら？', 'air-raid'],
    ['ko', '아버지가 쓰러져서 숨을 안 쉬어요', 'cpr-adult'],
    ['ko', '아파트에 불이 났어요', 'house-fire'],
    ['ko', '심장마비가 온 것 같아요', 'heart-attack'],
    ['ko', '방사능을 씻어내는 방법', 'radiation-decontamination'],
    ['ar', 'هناك زلزال الآن', 'earthquake'],
    ['ar', 'وقع انفجار نووي، أين أختبئ؟', 'nuclear-explosion'],
    ['ar', 'بيتي يحترق', 'house-fire'],
    ['fr', 'Ma mère fait un AVC', 'stroke'],
    ['fr', 'explosion nucleaire que faire', 'nuclear-explosion'],
    ['ru', 'у нас горит квартира!', 'house-fire'],
    ['ru', 'утечка аммиака на заводе', 'chemical-release'],
    ['hi', 'फ़ैक्टरी से ज़हरीली गैस निकल रही है', 'chemical-release'],
    ['de', 'Mein Mann hat Pilze gegessen und ihm ist schlecht', 'mushroom-poisoning'],
    ['ur', 'ابو کو لو لگ گئی ہے', 'heat-stroke'],
  ];
  for (const [lang, q, id] of asks) assert.equal(find(lang, q), id, `${lang}: ${q}`);
});

test('the answer is the card in that language, with the local number', () => {
  const fire = cards.find((c) => c.id === 'house-fire')!;
  const answer = cardAnswer(fire, 'ko', '119');
  assert.ok(answer.startsWith(`**${fire.ko!.title}**`));
  assert.ok(answer.includes('119') && answer.endsWith('* [1]'));
  assert.ok(!/9-?1-?1/.test(answer.split('\n> ')[0]));
});

test('a question that only brushes a card goes to the model', () => {
  const asks: [GuideExtraLang, string][] = [
    // The adult card, for a baby or a child.
    ['ja', '赤ちゃんが息をしていません'],
    ['ko', '아기가 숨을 안 쉬어요'],
    // A symptom alone.
    ['ko', '두통이 있어요'],
    ['ja', 'めまいがする'],
    ['fr', 'j’ai mal à la tête'],
    // The lights, not a fire.
    ['ko', '집에 불이 안 켜져요'],
    ['ko', '집에 불이 나갔어요'],
    // "Potato" ends in the word for heat stroke; "birthday" starts like "generator".
    ['hi', 'आलू कैसे उगाएं?'],
    ['ar', 'متى المولد النبوي؟'],
    // Getting ready, or history.
    ['ko', '지진 대비는 어떻게 하나요?'],
    ['ar', 'كيف أستعد للزلزال قبل حدوثه؟'],
    ['ru', 'Как подготовиться к землетрясению?'],
    ['ja', '1995年の地震の被害は？'],
    // Someone who isn't breathing and a call already made: no CPR card in German, never the one about calling.
    ['de', 'Mein Vater atmet nicht, 112 ist schon gerufen'],
    ['fr', 'Comment planter des tomates ?'],
  ];
  for (const [lang, q] of asks) assert.equal(find(lang, q), null, `${lang}: ${q}`);
});

const english = (lang: GuideExtraLang, q: string) => (extraVitalCard(cards, q, lang) ?? englishVitalCard(cards, q, lang))?.id ?? null;

test('with no model, every suggested emergency gets its card, in English where the language has none', () => {
  for (const lang of LANGS) {
    const texts = read(`../../i18n/locales/${lang}/assistant.json`).suggestions;
    for (const s of SUGGESTIONS) {
      if (s.key === 'call112') continue;
      assert.equal(english(lang, texts[s.key]), s.vital ? s.card : null, `${lang} ${s.key}: ${texts[s.key]}`);
    }
  }
});

test('the English card, asked other ways', () => {
  const asks: [GuideExtraLang, string, string | null][] = [
    ['de', 'wie geht wiederbelebung', 'cpr-adult'],
    ['de', 'Mein Vater atmet nicht, 112 ist schon gerufen', 'cpr-adult'],
    ['fr', 'il ne respire plus', 'cpr-adult'],
    ['ru', 'Он не дышит!', 'cpr-adult'],
    ['tr', 'babam nefes almıyor', 'cpr-adult'],
    ['ar', 'أبي لا يتنفس', 'cpr-adult'],
    ['hi', 'पापा सांस नहीं ले रहे', 'cpr-adult'],
    ['ur', 'ابو سانس نہیں لے رہے', 'cpr-adult'],
    ['de', 'Das Baby atmet nicht', 'cpr-child'],
    ['fr', 'mon bébé ne respire plus', 'cpr-child'],
    ['ru', 'ребёнок не дышит', 'cpr-child'],
    ['tr', 'bebeğim nefes almıyor', 'cpr-child'],
    ['ar', 'طفلي لا يتنفس', 'cpr-child'],
    ['hi', 'बच्चा सांस नहीं ले रहा', 'cpr-child'],
    ['ur', 'بچہ سانس نہیں لے رہا', 'cpr-child'],
    ['ja', '赤ちゃんが息をしていません', 'cpr-child'],
    ['ko', '아기가 숨을 안 쉬어요', 'cpr-child'],
    ['fr', 'mon bébé s’étouffe', 'choking-infant'],
    ['de', 'Meine Frau hat einen Schlaganfall', 'stroke'],
    ['tr', 'SICAK ÇARPMASI', 'heat-stroke'],
    ['ru', 'у мужа инфаркт', 'heart-attack'],
    // Another matter, or no emergency at all.
    ['de', 'Meine Nase blutet stark', null],
    ['de', 'Er hat Putzmittel verschluckt', 'poisoning'],
    ['de', 'Wie ersticke ich ein Lagerfeuer?', null],
    ['de', 'Wie funktioniert ein Verbrennungsmotor?', null],
    ['de', 'Es brennt beim Wasserlassen', null],
    ['fr', 'brûlures d’estomac', null],
    ['fr', 'mélanger eau de Javel et vinaigre', null],
    ['fr', 'enceinte et je saigne beaucoup', 'pregnancy-early-emergencies'],
    ['ko', '화상 회의는 어떻게 하나요?', null],
    ['ko', '냄비를 불에 올려요', null],
    ['ru', 'загорелась лампочка масла', null],
    ['ru', 'химический ожог глаза', 'chemical-burns'],
    ['tr', 'yanık kokusu geliyor', null],
    ['tr', 'Depreme nasıl hazırlanırım?', null],
    ['de', 'Chlorreiniger mit Essigwasser mischen', null],
    ['fr', 'recette à la poêle sans feu', null],
    ['tr', 'evet yanıyor ışık', null],
    ['hi', 'पेट में गैस की बू', null],
    ['ar', 'يدي احترقت', 'burns'],
    ['ja', '鼻血が止まらない', null],
    ['zh', '我爸爸没有呼吸了！', 'cpr-adult'],
    ['zh', '孩子没呼吸了', 'cpr-child'],
    ['zh', '宝宝噎住了', 'choking-infant'],
    ['zh', '快！家里着火了', 'house-fire'],
    ['zh', '流鼻血止不住', null],
    ['zh', '手上沾了硫酸，烧伤了', 'chemical-burns'],
    ['zh', '怀孕了，大出血', 'pregnancy-early-emergencies'],
    // Typed in Traditional.
    ['zh', '爸爸倒在地上沒有呼吸', 'cpr-adult'],
    ['zh', '心肺復甦術怎麼做', 'cpr-adult'],
    ['zh', '廚房有瓦斯味', 'gas-leak'],
    ['zh', '媽媽好像中風了', 'stroke'],
    ['zh', '怎么预防中风', null],
    ['zh', '1976年唐山地震', null],
    ['de', 'Wie pflanze ich Tomaten?', null],
  ];
  for (const [lang, q, id] of asks) assert.equal(english(lang, q), id, `${lang}: ${q}`);
});

test('no own card is ever passed over for the English one', () => {
  for (const lang of LANGS) {
    const texts = read(`../../i18n/locales/${lang}/assistant.json`).suggestions;
    for (const s of SUGGESTIONS) assert.ok(!englishVitalCard(cards, texts[s.key], lang)?.[lang], `${lang} ${s.key}`);
  }
});
