'use strict';
/* What people type, and what must come first. The catalogue is invented. */
const test = require('node:test'), assert = require('node:assert');
const {open, row} = require('./page.js');
const M = require('../merge.js');
const T = ['HIV Ab', 'HIV RNA by PCR (Quantitative)', 'Ferritin', 'Iron', 'TIBC', 'G6PD', 'G6PD Qualitative', 'Semen Analysis', 'Semen C/S', 'Anti Sperm Ab', 'Prothrombin Time (PT)', 'PTT', 'D-dimer', 'Fibrinogen',
  'Calcium', 'Calcium (ionized)', 'CA 19.9', 'CA 125', 'Sodium', 'Potassium', 'Uric acid', 'Amylase', 'Folic acid', 'Prolactin', 'B-HCG', 'Pregnancy test in urine', 'AMH', 'Haemoglobin A1C', 'Glucose', 'Rice الارز', 'Hydatid Antibody'];
// the names of the cards found, in their order (a card's title also holds the label of its kind)
const find = (p, q) => { p.search(q); return p.app.S.lastList.map(x => x.g.name); };
const shop = () => T.map((t, i) => row(['ألفا', 'بيتا', 'جاما'][i % 3], t, 100 + i));

test('everyday words bring the test they mean, first and without unlike names', async () => {
  const p = await open(shop());
  const first = {'ايدز': 'HIV Ab', 'الإيدز': 'HIV Ab', 'تحليل الايدز': 'HIV Ab', 'AIDS': 'HIV Ab', 'مخزون الحديد': 'Ferritin', 'مخزون حديد': 'Ferritin', 'انيميا الفول': 'G6PD', 'أنيميا الفول': 'G6PD',
    'حيوانات منوية': 'Semen Analysis', 'الحيوانات المنويه': 'Semen Analysis', 'تجلط': 'Prothrombin Time (PT)', 'سيولة الدم': 'Prothrombin Time (PT)', 'ca++': 'Calcium', 'Ca ++': 'Calcium', 'Ca2+': 'Calcium', 'CA': 'Calcium',
    'Na+': 'Sodium', 'k+': 'Potassium (K)', 'كالسيوم متأين': 'Calcium (ionized)', 'نقرس': 'Uric acid', 'حمل رقمي': 'B-HCG', 'حمل في البول': 'Pregnancy test in urine', 'مخزون المبيض': 'AMH (Anti Mullerian Hormone)',
    'سكر تراكمي': 'Haemoglobin A1C', 'هرمون الحليب': 'Prolactin', 'مخذون الحديد': 'Ferritin'};
  for (const [q, want] of Object.entries(first)) {
    const got = find(p, q);
    assert.ok(got[0] === want || want.startsWith(got[0]), `${q}: ${got.slice(0, 3)}`);
    assert.ok(!got.includes('Rice الارز'), q);
    assert.ok(!/بالاسم ده بالظبط/.test(p.$('status').textContent), q);
  }
  assert.deepEqual(find(p, 'مخزون الحديد'), ['Ferritin']); assert.match(p.$('status').textContent, /يعني Ferritin/);
  assert.deepEqual(find(p, 'تجلط'), ['Prothrombin Time (PT)', 'PTT', 'Fibrinogen', 'D-dimer']); assert.match(p.$('status').textContent, /راجع المطلوب/);
  assert.ok(!find(p, 'ca++').some(n => /CA 1/.test(n)));                 // a salt with its charge is never a tumour marker
  assert.ok(find(p, 'ca').includes('CA 125'));                           // "CA" alone still shows them, after calcium
  assert.deepEqual(find(p, 'ca 125'), ['CA 125']);
});

test('a name the labs write is searched as before, and an unknown word is still said to be unknown', async () => {
  const p = await open(shop());
  assert.deepEqual(find(p, 'ferritin'), ['Ferritin']);
  p.search('كلمة مش موجودة'); assert.ok(p.$('status').textContent.length > 0);
  assert.equal(M.said('ferritin'), null); assert.equal(M.said('جوز الهند', true), null);
});

test('HBsAg brings the yes/no, the quantitative and the rapid cards, however it is written', async () => {
  const p = await open([row('ألفا', 'HBs Ag', 70), row('بيتا', 'HBsAg (Qualitative)', 80), row('جاما', 'HBs Ag Quantitative', 660), row('ألفا', 'HBs Ag Rapid test', 40), row('ألفا', 'HBs Ab', 90)]);
  for (const q of ['HBsAg', 'hbs ag', 'HBs-Ag', 'hepatitis b surface antigen']) {
    const got = find(p, q);
    assert.equal(got.length, 3, q + ': ' + got); assert.match(got.join(), /Quant/); assert.match(got.join(), /Rapid/);
    assert.ok(!/Quant|Rapid/.test(got[0]), got[0]);
  }
  assert.equal(find(p, 'HBsAg quantitative').length, 1);
});

test('the kind is written once, also where a lab misspells it', async () => {
  const p = await open([row('ألفا', 'HIV RNA PCR (Qulitative)', 100), row('بيتا', 'HCV RNA PCR (Quantative)', 100)]);
  assert.deepEqual(p.app.S.groups.map(g => g.name).sort(), ['HCV RNA PCR (Quantitative)', 'HIV RNA PCR (Qualitative)']);
  assert.match(p.details('HIV RNA PCR (Qulitative)').text, /\(Qulitative\)/);      // the lab's own line keeps the lab's spelling
});

test('a salt written by its symbol is on the card of the salt', async () => {
  const p = await open([row('ألفا', 'K+', 20), row('بيتا', 'Potassium', 30), row('ألفا', 'MG', 40), row('بيتا', 'Magnesium', 50), row('جاما', 'Vitamin K', 300)]);
  assert.equal(p.app.S.groups.length, 3);
  assert.deepEqual([p.details('Potassium').g.nLabs, p.details('Magnesium').g.nLabs, p.details('Vitamin K').g.nLabs], [2, 2, 1]);
});

test('the search words are made after the cards are shown, not before', async () => {
  const many = Array.from({length: 1500}, (_, i) => row(['ألفا', 'بيتا', 'جاما'][i % 3], 'Invented marker ' + i, 50 + i));
  const p = await open(many);
  assert.ok(p.cards().length > 0);
  assert.equal(p.app.S.groups.length, 1500);
  assert.deepEqual(find(p, 'invented marker 1499')[0], 'Invented marker 1499');
  for (let i = 0; i < 100 && p.app.S.groups.some(g => !g.search); i++) await p.wait(20);
  assert.ok(p.app.S.groups.every(g => g.search));
});

test('a culture is found by its sample, and a heart, hormone or protein test by its Arabic name', async () => {
  const names = ['Urine C/S', 'Stool C/S', 'Sputum C/S', 'Sputum Examination', 'Throat Swab Culture', 'Throat Swab Culture For Staphylococcus Aureus', 'CSF C/S', 'Ascitic fluid C/S', 'Blood Culture', 'Wound Culture and Sensitivity', 'Semen C/S', 'Semen Analysis', 'Stool Analysis',
    'Vaginal Discharge Culture and sensitivity', 'Fungus Culture', 'T.B Culture', 'Troponin I', 'Troponin I Rapid Test (Qualitative)', 'Troponin T (hs)', 'E2 (Estradiol)', 'Estrogen ( Er receptors )', 'Renin', 'BUN', 'Myoglobin', 'Haemoglobin A1C', 'Progesterone', 'Ammonia', 'Blood Urea', 'Procalcitonin', 'Protein', 'Calcium'];
  const p = await open(names.map((t, i) => row(['ألفا', 'بيتا', 'جاما'][i % 3], t, 100 + i)));
  const first = {'مزرعة براز': 'Stool C/S', 'مزرعه البراز': 'Stool C/S', 'مزرعة بول': 'Urine C/S', 'مزرعة وحساسية بول': 'Urine C/S', 'مزرعة بول وحساسية': 'Urine C/S', 'مزرعة حلق': 'Throat Swab Culture', 'مسحة من الحلق': 'Throat Swab Culture',
    'مزرعة بلغم': 'Sputum C/S', 'مزرعة دم': 'Blood Culture', 'مزرعة جرح': 'Wound Culture and Sensitivity', 'مزرعة سائل منوي': 'Semen C/S', 'مزرعة سائل النخاع': 'CSF C/S', 'مزرعة استسقاء': 'Ascitic fluid C/S', 'مزرعة مهبلية': 'Vaginal Discharge Culture and sensitivity',
    'مزرعة فطريات': 'Fungus Culture', 'مزرعة درن': 'T.B Culture', 'بلغم': 'Sputum Examination', 'تروبونين': 'Troponin I', 'التروبونين': 'Troponin I', 'استروجين': 'E2 (Estradiol)', 'هرمون الاستروجين': 'E2 (Estradiol)', 'ميوجلوبين': 'Myoglobin',
    'هرمون البروجسترون': 'Progesterone', 'أمونيا': 'Ammonia', 'بروكالسيتونين': 'Procalcitonin', 'براز': 'Stool Analysis', 'سائل منوي': 'Semen Analysis'};
  for (const [q, want] of Object.entries(first)) assert.equal(find(p, q)[0], want, `${q}: ${find(p, q).slice(0, 3)}`);
  assert.deepEqual(find(p, 'مزرعة براز'), ['Stool C/S']);                                 // not every other culture with it
  assert.equal(find(p, 'مزرعة حلق').length, 2);
  assert.deepEqual(find(p, 'تروبونين').sort(), ['Troponin I', 'Troponin I Rapid Test (Qualitative)', 'Troponin T (hs)']); assert.match(p.$('status').textContent, /راجع المطلوب/);
  assert.ok(!find(p, 'استروجين').some(n => /receptor/.test(n)));                          // a tissue stain, not the hormone
});

test('"كمي" and "نوعي" after a name bring that kind, and never the other one', async () => {
  const p = await open([row('ألفا', 'HBs Ag', 70), row('جاما', 'HBs Ag Quantitative', 660), row('ألفا', 'CRP', 60), row('بيتا', 'CRP (Qualitative)', 40), row('ألفا', 'Troponin I', 200), row('بيتا', 'Troponin I (Qualitative)', 150),
    row('ألفا', 'B-HCG', 120), row('ألفا', 'Glucose', 20), row('بيتا', 'Urine glucose quantitative', 50)]);
  assert.deepEqual(find(p, 'hbsag كمي'), ['HBs Ag Quantitative']); assert.deepEqual(find(p, 'HBsAg الكمي'), ['HBs Ag Quantitative']);
  assert.deepEqual(find(p, 'hbsag نوعي'), ['HBs Ag']);                                      // the plain name is the yes / no test
  assert.deepEqual(find(p, 'crp كمي'), ['CRP']); assert.deepEqual(find(p, 'crp نوعي'), ['CRP (Qualitative)']);     // no quantitative card: the one that does not say
  assert.deepEqual(find(p, 'تروبونين كمي'), ['Troponin I']); assert.match(p.$('status').textContent, /يعني Troponin I/);
  assert.equal(find(p, 'سكر كمي')[0], 'Glucose'); assert.equal(find(p, 'حمل رقمي')[0], 'B-HCG');
  assert.equal(M.kindAsked('حمل رقمي'), null); assert.equal(M.kindAsked('كمي'), null); assert.deepEqual(M.kindAsked('hbsag كمى'), {type: 'quantitative', rest: 'hbsag'});
});
