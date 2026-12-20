import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { parseMarkdown, type Block } from '../assistant/markdown.ts';
import type { GuideCard } from './guide-core.ts';
import { cardSteps, plain } from './steps-core.ts';

const cards = JSON.parse(readFileSync(new URL('../../data/guide.json', import.meta.url), 'utf8')) as GuideCard[] | { cards: GuideCard[] };
const all = Array.isArray(cards) ? cards : cards.cards;

test('CPR: one thing per step, its list under the line that opens it', () => {
  const cpr = cardSteps((all.find((c) => c.id === 'cpr-adult') as unknown as { en: { body: string } }).en.body);
  assert.match(plain(cpr[0].text), /^Before starting CPR, check the person/);
  assert.match(plain(cpr[1].text), /^Call 911/);
  const push = cpr.find((s) => plain(s.text).startsWith('Push straight down'));
  assert.equal(plain(push!.lead[0]), 'Start chest compressions:');
  const breaths = cpr.find((s) => plain(s.text).startsWith('Pinch'));
  assert.match(plain(breaths!.lead[0]), /After every 30 compressions:$/);
});

function lines(blocks: Block[]): string[] {
  return blocks.flatMap((b) => {
    if (b.type === 'list') return b.items.flatMap((i) => [plain(i.children), ...lines(i.nested)]);
    if (b.type === 'code') return [b.text];
    return b.type === 'rule' ? [] : [plain(b.children)];
  });
}

test('no card loses a word', () => {
  for (const card of all) {
    for (const [lang, text] of Object.entries(card) as [string, { body?: string }][]) {
      if (!text || typeof text !== 'object' || typeof text.body !== 'string') continue;
      const shown = new Set(cardSteps(text.body).flatMap((s) => [plain(s.text), ...s.lead.map(plain)]));
      for (const line of lines(parseMarkdown(text.body))) assert.ok(shown.has(line), `${card.id} ${lang}: ${line}`);
    }
  }
});
