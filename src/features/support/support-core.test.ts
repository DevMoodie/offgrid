import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isEmail, MAX_MESSAGE, supportBody } from './support-core.ts';

const report = {
  topic: 'problem',
  message: '  The map is blank\n',
  email: ' me@example.com ',
  version: '1.1.0',
  platform: 'iOS',
  device: 'Apple iPhone 14 Pro, iOS 27.2',
  elapsedMs: 8123.6,
} as const;

test('supportBody sends the inbox exactly the fields it takes', () => {
  assert.deepEqual(JSON.parse(supportBody(report)), {
    form: 'support',
    elapsedMs: 8124,
    answers: {
      app: 'offgrid',
      topic: 'Bug',
      message: 'The map is blank',
      email: 'me@example.com',
      version: '1.1.0',
      platform: 'iOS',
      device: 'Apple iPhone 14 Pro, iOS 27.2',
    },
  });
});

test('supportBody leaves an empty email out and keeps to the limits', () => {
  const body = JSON.parse(supportBody({ ...report, topic: 'idea', email: ' ', message: 'x'.repeat(5000), device: 'd'.repeat(200), elapsedMs: 1e12 }));
  assert.equal(body.answers.topic, 'Feedback');
  assert.equal('email' in body.answers, false);
  assert.equal(body.answers.message.length, MAX_MESSAGE);
  assert.equal(body.answers.device.length, 150);
  assert.equal(body.elapsedMs, 86_400_000);
});

test('isEmail refuses what the inbox would', () => {
  for (const ok of ['me@example.com', 'a.b+c@mail.example.co']) assert.equal(isEmail(ok), true, ok);
  for (const bad of ['', 'me', 'me@example', 'me @example.com', 'a..b@example.com', 'me@example.c']) assert.equal(isEmail(bad), false, bad);
});
