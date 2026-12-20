import assert from 'node:assert/strict';
import test from 'node:test';
import { POST } from '../api/contact.js';

const origin = 'https://portfolio.example';
const details = {
  name: 'Guest', email: 'visitor@example.com', phone: '+1 555 0100',
  reason: 'Freelance project', message: 'Can we discuss a project?',
};

function submit(fields = {}, headers = {}) {
  return POST(new Request(`${origin}/api/contact`, {
    method: 'POST',
    headers: { origin, 'content-type': 'application/json', ...headers },
    body: JSON.stringify({ ...details, ...fields }),
  }));
}

test('rejects invalid input and cross-site submissions before contacting the provider', async (t) => {
  const send = t.mock.method(globalThis, 'fetch', () => assert.fail('unexpected request'));
  for (const fields of [
    { name: '  ' }, { email: 'bad' }, { message: '' }, { message: 'a'.repeat(3001) },
    { email: 'visitor@example.com\r\nBCC:other@example.com' }, { website: 'spam' }, { reason: 'unknown' },
  ]) {
    assert.equal((await submit(fields)).status, 400);
  }
  assert.equal((await submit({}, { origin: 'https://elsewhere.example' })).status, 403);
  assert.equal((await submit({}, { 'content-type': 'text/plain' })).status, 415);
  assert.equal(send.mock.callCount(), 0);
});

test('sends all five fields to the fixed inbox without accepting visitor overrides', async (t) => {
  const send = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: 'true' }));
  const result = await submit({ _cc: 'other@example.com', _subject: 'spoofed' });
  assert.deepEqual(await result.json(), { sent: true });
  const [url, options] = send.mock.calls[0].arguments;
  assert.equal(url, 'https://formsubmit.co/ajax/vivekgowdabn444@gmail.com');
  assert.equal(options.method, 'POST');
  assert.deepEqual(JSON.parse(options.body), {
    ...details, _template: 'table', _subject: 'Portfolio: Freelance project',
  });
});

test('never claims success for activation, provider errors, or timeouts', async (t) => {
  const send = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: 'false' }));
  assert.equal((await submit()).status, 502);
  send.mock.mockImplementation(async () => Response.json({ success: true, message: 'Activate your form' }));
  assert.equal((await submit()).status, 503);
  send.mock.mockImplementation(async () => new Response('unavailable', { status: 500 }));
  assert.equal((await submit()).status, 502);
  send.mock.mockImplementation(async () => { throw new DOMException('Timeout', 'TimeoutError'); });
  assert.equal((await submit()).status, 504);
});
