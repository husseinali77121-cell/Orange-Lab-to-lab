'use strict';
const test = require('node:test'), assert = require('node:assert');
globalThis.OLMerge = require('../merge.js');
const U = require('../update.js');
const labs = [{name_ar:'ألفا'}], r = (name, price, more) => Object.assign({lab:'ألفا', list:'L', code:'', name, price}, more);

test('a locked file opens back identical, and only with its password', async () => {
  const p = {data:[r('Copper', 350, {name_ar:'نحاس'})], labs};
  const env = await U.lockCatalogue(p, 'a-long-password', '2026-12-29', 1000);
  assert.deepEqual(await U.openCatalogue(env, 'a-long-password'), p);
  assert.equal(env.built, '2026-12-29'); assert.ok(!JSON.stringify(env).includes('Copper'));
  await assert.rejects(U.openCatalogue(env, 'wrong'));
});

test('a damaged file is refused, a strange change is pointed at', () => {
  const prev = {data: [r('A', 100), r('B', 50), r('C', 10)], labs};
  assert.ok(U.checkCatalogue({x:1}, prev).errors.length);
  assert.ok(U.checkCatalogue({data:[r('', 5)], labs}, prev).errors.length);
  assert.ok(U.checkCatalogue({data:[r('A', 'abc')], labs}, prev).errors.length);
  assert.ok(U.checkCatalogue({data:[r('A', 5, {lab:'مين'})], labs}, prev).errors.length);
  const c = U.checkCatalogue({data:[r('A', 1000), r('B', null), r('C', 10)], labs}, prev);
  assert.equal(c.errors.length, 0); assert.equal(c.warnings.length, 2); assert.ok(!c.info.same);
  assert.ok(U.checkCatalogue(prev, prev).info.same);
});

test('the card report holds names only', () => {
  const t = U.cardReport({data:[r('ASMA', 123456), r('ASMA ( IF )', 654321), r('Copper', 777777)]});
  assert.equal(t.split('\n').length, 2); assert.ok(!/123456|654321|777777|ألفا/.test(t));
});
