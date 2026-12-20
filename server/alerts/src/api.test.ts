import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { Request } from 'firebase-functions/https';

import { callerIp, handle } from './api.ts';

test('the caller is the last forwarded address, never the one they claim', () => {
  assert.equal(callerIp('1.2.3.4,203.0.113.7', '1.2.3.4'), '203.0.113.7');
  assert.equal(callerIp('1.2.3.4, 5.6.7.8, 203.0.113.7', '1.2.3.4'), '203.0.113.7');
  assert.equal(callerIp('203.0.113.7', '203.0.113.7'), '203.0.113.7');
  assert.equal(callerIp(undefined, '127.0.0.1'), '127.0.0.1');
  assert.equal(callerIp(undefined, undefined), 'unknown');
});

test('one IPv6 connection is one caller', () => {
  assert.equal(callerIp('2001:db8:1:2:aaaa::1', undefined), callerIp('2001:0db8:1:2:bbbb:cccc:dddd:2', undefined));
  assert.equal(callerIp('2001:db8::1', undefined), '2001:db8:0:0');
  assert.notEqual(callerIp('2001:db8:1:2::1', undefined), callerIp('2001:db8:1:3::1', undefined));
});

test('a new made-up address every time does not get past the limit', async () => {
  const ask = (i: number, real: string) =>
    handle(
      { method: 'POST', path: '/v1/register', body: {}, ip: `10.0.0.${i}`, get: (h: string) => (h === 'x-forwarded-for' ? `10.0.0.${i},${real}` : undefined) } as unknown as Request,
      { testPush: 'x', apns: () => assert.fail() },
    );
  for (let i = 0; i < 60; i++) assert.equal((await ask(i, '203.0.113.7')).status, 400);
  assert.equal((await ask(61, '203.0.113.7')).status, 429);
  assert.equal((await ask(61, '203.0.113.8')).status, 400);
});
