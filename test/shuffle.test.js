const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { cutShakeGently } = require('aslibery');

test('shuffles individual words and standalone punctuation, keeping attached punctuation', t => {
  t.mock.method(Math, 'random', () => 0);
  assert.equal(cutShakeGently('  years\tago  --\nnever '), 'ago -- never years');
  assert.equal(cutShakeGently('Call me Ishmael.'), 'me Ishmael. Call');
});

test('handles empty text, whitespace and single words', () => {
  assert.equal(cutShakeGently(''), '');
  assert.equal(cutShakeGently(' \t\r\n'), '');
  assert.equal(cutShakeGently('  Ishmael.\n'), 'Ishmael.');
});

test('preserves every occurrence from input.txt and joins with single spaces', () => {
  const text = fs.readFileSync(path.join(__dirname, '../input.txt'), 'utf8');
  const result = cutShakeGently(text);
  assert.equal(typeof result, 'string');
  assert.deepEqual(result.split(' ').sort(), text.match(/\S+/g).sort());
});

test('rejects non-string input, including arrays of words', () => {
  for (const input of [null, undefined, 42, ['Call', 'me', 'Ishmael.']]) {
    assert.throws(() => cutShakeGently(input), {
      name: 'TypeError',
      message: 'cutShakeGently expects a string'
    });
  }
});
