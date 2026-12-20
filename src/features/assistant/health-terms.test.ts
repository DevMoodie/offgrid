/// <reference types="node" />
// The questions in fixtures/health-questions.json were written by a model that hadn't seen the terms: 80 about health
// and 100 ordinary ones per language, near misses included. The terms were fixed on them since, so this keeps what they
// catch; to measure them again, write new questions.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import type { GuideCard, GuideExtraLang } from '../guide/guide-core.ts';
import { isHealthQuestion } from './rag-core.ts';
import { SUGGESTIONS } from './suggestions.ts';

const read = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const cards: GuideCard[] = read('../../data/guide.json').cards;
const asked: Record<GuideExtraLang, { health: string[]; ordinary: string[] }> = read('./fixtures/health-questions.json');
const LANGS = Object.keys(asked) as GuideExtraLang[];

test('health questions are caught in the ten other languages', () => {
  assert.equal(LANGS.length, 10);
  for (const lang of LANGS) {
    const missed = asked[lang].health.filter((q) => !isHealthQuestion(q, lang));
    assert.deepEqual(missed, [], lang);
  }
});

test('ordinary questions are not, but for a crossword clue', () => {
  const taken = LANGS.flatMap((lang) => asked[lang].ordinary.filter((q) => isHealthQuestion(q, lang)));
  assert.deepEqual(taken, ['Kreuzworträtsel Mediziner mit 4 Buchstaben']);
});

test("suggested questions and card titles follow the card's health flag", () => {
  const health = new Set(cards.filter((c) => c.health).map((c) => c.id));
  for (const lang of LANGS) {
    const texts = read(`../../i18n/locales/${lang}/assistant.json`).suggestions;
    for (const s of SUGGESTIONS) assert.equal(isHealthQuestion(texts[s.key], lang), health.has(s.card), `${lang}: ${texts[s.key]}`);
    for (const c of cards) if (!health.has(c.id) && c[lang]) assert.equal(isHealthQuestion(c[lang].title, lang), false, `${lang}: ${c[lang].title}`);
  }
});

test('a language the app is not in is read too, and Spanish and English words are not taken from French', () => {
  assert.equal(isHealthQuestion('Mein Sohn atmet nicht', 'en'), true);
  assert.equal(isHealthQuestion('CPR', 'hi'), true);
  assert.equal(isHealthQuestion('I have back pain', 'fr'), true);
  for (const q of ['Comment conserver le pain ?', 'Je suis enfermé dans l’ascenseur']) assert.equal(isHealthQuestion(q, 'fr'), false, q);
  for (const q of ['¿Cuánto mide el Teide?', '¿Por dónde pasa el trópico de Cáncer?']) assert.equal(isHealthQuestion(q, 'es'), false, q);
});
