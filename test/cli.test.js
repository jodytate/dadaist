const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const cli = require.resolve('../dist/bin/dadaist.js');

function workspace(t) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'dadaist-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  return cwd;
}

function run(cwd, ...args) {
  const result = spawnSync(process.execPath, [cli, ...args], { cwd, encoding: 'utf8' });
  if (result.error) throw result.error;
  return result;
}

function generate(cwd, input) {
  fs.writeFileSync(path.join(cwd, 'input.txt'), input);
  const { status, stderr } = run(cwd, '--file', 'input.txt');
  assert.equal(status, 0, stderr);
  const outputs = path.join(cwd, 'outputs');
  return fs.readdirSync(outputs).map(name => path.join(outputs, name));
}

function readOutputWords(file) {
  const [timestamp, ...lines] = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  assert.ok(timestamp.trim() && lines.length, 'expected a timestamp line');
  return lines.join(' ').match(/\S+/g) || [];
}

for (const [description, input, expected] of [
  ['removes stop words and preserves repeated words',
    'red the red blue and red', ['blue', 'red', 'red', 'red']],
  ['handles input containing only stop words', 'the and', []],
  ['handles empty input', '', []]
]) {
  test(description, t => {
    const files = generate(workspace(t), input);
    assert.equal(files.length, 1);
    assert.deepEqual(readOutputWords(files[0]).sort(), expected);
  });
}

test('a second run preserves the first file and writes a new one', t => {
  const cwd = workspace(t);
  const [first] = generate(cwd, 'red');
  const original = fs.readFileSync(first, 'utf8');
  const files = generate(cwd, 'blue');

  assert.equal(files.length, 2);
  assert.equal(fs.readFileSync(first, 'utf8'), original);
  const second = files.find(file => file !== first);
  assert.deepEqual(readOutputWords(second), ['blue']);
});

for (const [description, args] of [
  ['missing --file', []],
  ['nonexistent input file', ['--file', 'missing.txt']]
]) {
  test(`${description} causes a nonzero exit and no output`, t => {
    const cwd = workspace(t);
    const { status } = run(cwd, ...args);
    assert.ok(status > 0);
    assert.deepEqual(fs.readdirSync(cwd), []);
  });
}
