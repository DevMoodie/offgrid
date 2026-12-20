/// <reference types="node" />
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { extraPassages, extraSourceCards, GuideIndex, mayBeSource, sourceCards, vitalCard, type GuideCard, type GuideExtraLang, type GuideLang } from '../guide/guide-core.ts';
import { guessIntent, NOT_FOUND_ANSWER } from './rag-core.ts';
import { availableSuggestions, rotate, shuffled, startRotation, suggestedCard, SUGGESTIONS } from './suggestions.ts';

const read = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const cards: GuideCard[] = read('../../data/guide.json').cards;
const byId = new Map(cards.map((c) => [c.id, c]));

test('every suggestion lands on its card, in both languages', () => {
  for (const lang of ['es', 'en'] as const) {
    const texts = read(`../../i18n/locales/${lang}/assistant.json`).suggestions;
    const index = new GuideIndex(cards, lang);
    for (const s of SUGGESTIONS) {
      const q = texts[s.key];
      assert.ok(q, `${lang}: suggestions.${s.key} missing`);
      assert.equal(byId.get(s.card)?.vital, s.vital, `${s.key}: vital flag differs from the card's`);
      if (s.vital) {
        assert.equal(guessIntent(q, []), 'search', q);
        assert.equal(vitalCard(index, q)?.id, s.card, q);
      } else {
        assert.equal(vitalCard(index, q), null, q);
        assert.ok(sourceCards(index, q).some((c) => c.id === s.card), q);
      }
    }
  }
});

const EXTRA = (Object.keys(NOT_FOUND_ANSWER) as GuideLang[]).filter((l): l is GuideExtraLang => l !== 'es' && l !== 'en');

test('in the other languages a suggested question gives the model its card, in that language when there is one', () => {
  assert.equal(EXTRA.length, 10);
  for (const lang of EXTRA) {
    const texts = read(`../../i18n/locales/${lang}/assistant.json`).suggestions;
    for (const s of SUGGESTIONS.filter((s) => !s.vital)) {
      const q = texts[s.key];
      const card = byId.get(suggestedCard(q, (key) => texts[key]) ?? '')!;
      assert.equal(card?.id, s.card, `${lang}: ${q}`);
      assert.ok(mayBeSource(card, lang));
      const [first] = extraPassages([card], lang, q, undefined, 650, 120);
      assert.equal(first.item.title, (card[lang] ?? card.en).title, `${lang}: ${q}`);
      assert.ok(first.item.text.length > 100);
    }
  }
});

test('the search alone finds that card too, in all but two', () => {
  const missed: string[] = [];
  for (const lang of EXTRA) {
    const texts = read(`../../i18n/locales/${lang}/assistant.json`).suggestions;
    const index = new GuideIndex(cards, lang);
    for (const s of SUGGESTIONS.filter((s) => !s.vital && byId.get(s.card)![lang])) {
      if (!extraSourceCards(() => index, lang, texts[s.key]).some((c) => c.id === s.card)) missed.push(`${lang}:${s.key}`);
    }
  }
  assert.deepEqual(missed.sort(), ['de:kit', 'zh:water']);
});

test('the 112 question only where 112 is the number', () => {
  const keys = (n: string) => availableSuggestions(() => true, true, n).map((s) => s.key);
  assert.ok(keys('112').includes('call112'));
  assert.deepEqual(keys('911'), keys('112').filter((k) => k !== 'call112'));
});

test('without a model only vital suggestions, and none whose card is hidden', () => {
  const all = availableSuggestions(() => true, true, '112');
  assert.equal(all.length, SUGGESTIONS.length);
  assert.ok(availableSuggestions(() => true, false, '112').every((s) => s.vital));
  const noHealth = availableSuggestions((id) => !byId.get(id)?.health, true, '112');
  assert.ok(noHealth.length >= 8, 'enough left on Android');
  assert.ok(noHealth.every((s) => !byId.get(s.card)!.health));
});

test('shuffled keeps every item', () => {
  let n = 0;
  const out = shuffled([1, 2, 3, 4, 5], () => (n++ % 3) / 3);
  assert.deepEqual([...out].sort(), [1, 2, 3, 4, 5]);
});

test('rotation changes one slot at a time, never showing a question twice', () => {
  const pool = ['a', 'b', 'c', 'd', 'e', 'f'];
  let r = startRotation(pool, 4);
  assert.deepEqual(r.shown, ['a', 'b', 'c', 'd']);
  r = rotate(r, pool, [0, 3, 1, 2]);
  assert.deepEqual(r.shown, ['e', 'b', 'c', 'd']);
  r = rotate(r, pool, [0, 3, 1, 2]);
  assert.deepEqual(r.shown, ['e', 'b', 'c', 'f']);
  r = rotate(r, pool, [0, 3, 1, 2]);
  assert.deepEqual(r.shown, ['e', 'a', 'c', 'f']);
  for (let i = 0; i < 20; i++) {
    r = rotate(r, pool, [0, 3, 1, 2]);
    assert.equal(new Set(r.shown).size, 4);
  }
  const small = startRotation(['a', 'b'], 4);
  assert.equal(rotate(small, ['a', 'b'], [0]), small);
});
