const test = require('node:test');
const assert = require('node:assert/strict');
const run = require('./calculator.js');
test('all included examples return a complete table', () => {
  for (const sample of ['2026-12-25', '1970-01-01', '1969-12-30']) {
    const result = run(sample);
    assert.ok(result.value && result.caption && result.rows.length);
    assert.ok(result.rows.every((row) => row.length === result.columns.length));
    assert.deepEqual(JSON.parse(JSON.stringify(result)), result);
  }
});
test('invalid input cannot reuse a previous result', () => {
  for (const sample of ['', null, '   ', '1'.repeat(501), '2026-13-31'])
    assert.throws(() => run(sample));
});
test('Daily card calendar boundaries', () => {
  assert.equal(run('1970-01-01').value, 'The Fool');
  assert.equal(run('1969-12-31').value, 'King of Pentacles');
  assert.equal(run('1970-03-20').value, 'The Fool');
});
