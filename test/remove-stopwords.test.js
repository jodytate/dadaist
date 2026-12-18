const assert = require('node:assert/strict');
const test = require('node:test');
const { removeStopwords } = require('aslibery');

test('removes English stop words while preserving order, spelling and repetitions', () => {
  const words = Object.freeze(['The', 'red', 'Blue', 'and', 'red', 'the,']);
  assert.deepEqual(removeStopwords(words), ['red', 'Blue', 'red', 'the,']);
});

test('returns a fresh array even when no words are removed', () => {
  const words = ['red', 'blue'];
  const result = removeStopwords(words);
  assert.deepEqual(result, words);
  assert.notStrictEqual(result, words);
});

test('returns an empty array for empty input or only stop words', () => {
  assert.deepEqual(removeStopwords([]), []);
  assert.deepEqual(removeStopwords(['the', 'and']), []);
});

test('rejects inputs other than arrays of strings', () => {
  for (const input of ['the', null, ['red', 42], new Array(1)]) {
    assert.throws(() => removeStopwords(input), TypeError);
  }
});
