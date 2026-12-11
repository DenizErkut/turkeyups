import test from 'node:test';
import assert from 'node:assert/strict';
import { buildAll } from './build.mjs';
import { runChecks } from './check.mjs';

test('site üretilir ve tüm denetimlerden geçer', () => {
  const pages = buildAll();
  assert.ok(pages.length > 100);
  const errors = runChecks();
  assert.deepEqual(errors, []);
});
