const assert = require('node:assert/strict');
const test = require('node:test');
const aslibery = require('aslibery');
const { cutShakeGently } = aslibery;

test('returns a shuffled copy without mutating the input', () => {
  const input = ['a', 'b', 'c', 'd'];
  const result = cutShakeGently(input, () => 0);

  assert.deepEqual(result, ['b', 'c', 'd', 'a']);
  assert.deepEqual(input, ['a', 'b', 'c', 'd']);
  assert.notStrictEqual(result, input);
});

test('returns empty and single-item arrays unchanged', () => {
  assert.deepEqual(cutShakeGently([]), []);
  assert.deepEqual(cutShakeGently(['only']), ['only']);
});

test('produces a permutation of the input', () => {
  const input = ['one', 'two', 'three', 'four'];
  const result = cutShakeGently(input);

  assert.equal(result.length, input.length);
  assert.deepEqual([...result].sort(), [...input].sort());
});

test('preserves repeated values without changing the input', () => {
  const input = ['red', 'blue', 'red', 'blue', 'red'];
  const original = [...input];
  const result = cutShakeGently(input);

  assert.deepEqual(input, original);
  assert.deepEqual(result.toSorted(), original.toSorted());
});

test('rejects a non-array input', () => {
  assert.throws(() => cutShakeGently('not an array'), {
    name: 'TypeError',
    message: 'cutShakeGently expects an array'
  });
});

test('rejects a non-function random generator', () => {
  assert.throws(() => cutShakeGently([], 42), {
    name: 'TypeError',
    message: 'cutShakeGently expects a random function'
  });
});
