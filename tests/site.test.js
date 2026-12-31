'use strict';
const test = require('node:test'), assert = require('node:assert');
const {open, row, src, root} = require('./page.js');
const fs = require('fs'), path = require('path');
const SMA_AR = 'ضمور العضلات الشوكي';
const sma = () => [
  row('ألفا', 'Spinal Muscular Atropy (SMA)', 4500, {sample:'EDTA 5 ml', aliases:['Spinal Muscular Atrophy', SMA_AR]}),
  row('بيتا', 'Spinal Muscular Atrophy (SMN1/SMN2) MLPA, total blood', null, {code:'B-1', aliases:['SMA', SMA_AR]}),
  row('بيتا', 'Spinal Muscular Atrophy Focus Panel (SMN1,SMN2)', null, {code:'B-2', sample:'buccal swab', aliases:['SMA', SMA_AR]}),
  row('جاما', 'SMA gene by PCR', 3900),
  row('ألفا', 'ASMA', 600), row('بيتا', 'Anti Smooth muscle Ab (ASMA)', 245, {code:'B-9'}), row('جاما', 'ASMA ( IF )', 130),
  row('بيتا', 'Monoclonal Antibody: SMA (Actin)', 2300, {aliases:['Spinal Muscular Atrophy', SMA_AR]}),
];

test('SMA gives one card that holds every lab with its price', async () => {
  const p = await open(sma());
  assert.deepEqual(p.search('SMA'), ['Spinal Muscular Atrophy (SMA)']);
  assert.deepEqual(p.search('تحليل sma'), ['Spinal Muscular Atrophy (SMA)']);
  const card = p.text(p.cards()[0]);
  assert.match(card, /جاماالأقل 3,900/); assert.match(card, /ألفا.* 4,500/); assert.match(card, /1 بالتواصل/);
  assert.match(p.$('status').textContent, /ASMA/);                       // says that ASMA is another test
  const d = p.details('Spinal Muscular Atrophy (SMA)').text;
  ['MLPA', 'B-1', 'B-2', 'buccal swab', 'Focus panel'].forEach(x => assert.ok(d.includes(x), x));
});

test('ASMA is its own card, and the pathology stain is never offered as the genetic test', async () => {
  const p = await open(sma());
  assert.deepEqual(p.search('ASMA'), ['ASMA (Anti-Smooth Muscle Antibody)']);
  assert.deepEqual(p.search(SMA_AR), ['Spinal Muscular Atrophy (SMA)']);
  p.search('SMA'); p.app.S.others = true; p.app.render();
  const stain = p.cards().find(c => /stain/.test(c.textContent));
  assert.match(stain.textContent, /باثولوجي/);
});

test('a price keeps its own code, sample and time; the other line is shown too', async () => {
  const p = await open([row('ألفا', 'HCV PCR Quantitative', 900, {key:'hcv', code:'Q-900', sample:'EDTA', tat:'7 days'}), row('ألفا', 'HCV PCR Qualitative', 300, {key:'hcv'}),
    row('ألفا', 'Zinc', 100, {key:'zn', code:'7'}), row('ألفا', 'Zinc', null, {key:'zn', code:'7', sample:'Serum', list:'full'}), row('ألفا', 'Zinc special', 400, {key:'zn', code:'8', sample:'Frozen'})]);
  const cheap = p.details('HCV PCR Qualitative');
  assert.ok(!cheap.text.includes('Q-900')); assert.ok(cheap.text.includes('300'));
  assert.match(p.details('HCV PCR Quantitative').text, /900 ج\.م.*Q-900/);
  const z = p.details('Zinc').g.lab[0].lines.map(l => [l.value, l.code, l.sample]);
  assert.deepEqual(z, [[100, '7', 'Serum'], [400, '8', 'Frozen']]);      // the same code in two lists is one line; another code is not
});

test('serum and urine under one catalogue key are parted', async () => {
  const p = await open([row('ألفا', 'Glucose', 30, {key:'glucose'}), row('بيتا', 'Glucose in urine', 10, {key:'glucose'}), row('جاما', 'Fasting Blood Glucose', 25, {key:'glucose'})]);
  assert.equal(p.details('Glucose').g.minPrice, 25);
  assert.equal(p.details('Glucose in urine').g.minPrice, 10);
});

test('an Orange urine price does not land on the blood card', async () => {
  const p = await open([row('ألفا', 'Albumin', 30), row('بيتا', 'Albumin in urine', 50)], {orange:[{name:'Albumin (ALB)', price:100, keys:['albumin']}, {name:'Albumin (Urine)', price:120, keys:['albumin']}]});
  assert.equal(p.app.orangeView(p.details('Albumin').g).value, 100); assert.equal(p.app.orangeView(p.details('Albumin').g).high, null);
  assert.equal(p.app.orangeView(p.details('Albumin in urine').g).value, 120);
});

test('several Orange prices show as a range, and Orange lands on the right card', async () => {
  const p = await open([row('ألفا', 'CRP', 40, {key:'crp'}), row('بيتا', 'ASMA ( IF )', 100)], {orange:[
    {name:'CRP Latex', price:200, keys:['crp']}, {name:'CRP Quantitative', price:500, keys:['crp']}, {name:'Anti-Smooth muscle Abs (ASMA)', price:800, keys:[]}, {name:'Free one', price:0, keys:[]}]});
  p.search('CRP'); assert.match(p.text(p.cards()[0]), /200 - 500 ج\.م/);
  p.search('ASMA'); assert.equal(p.cards().length, 1); assert.match(p.text(p.cards()[0]), /800 ج\.م/);
  assert.equal(p.app.S.orange[3].price, null);                            // zero is not a price
});

test('lowest price: ranges count, stopped lines do not, public prices come after', async () => {
  const p = await open([
    row('ألفا', 'Copper', null, {price_min:1000, price_max:1500}), row('بيتا', 'Copper', 3000),
    row('ألفا', 'Zinc', 100, {code:'1'}), row('ألفا', 'Zinc whole blood', null, {key:'zinc', code:'2', status:'موقوف'}), row('بيتا', 'Zinc', 250),
    row('معمل مصر', 'Iron', 50), row('بيتا', 'Iron', 90), row('ألفا', 'Lead', 70, {status:'موقوف'})]);
  assert.deepEqual([p.details('Copper').g.minPrice, p.details('Zinc').g.minPrice, p.details('Iron').g.minPrice, p.details('Lead').g.minPrice], [1000, 100, 90, null]);
  assert.equal(p.app.suggestPrice(p.details('Copper').g).price, 2500);
  assert.match(p.details('Iron').text, /معمل مصرسعر جمهور/);
  p.search('zinc'); assert.ok(!p.cards()[0].querySelector('h3').textContent.includes('موقوف'));
  p.search('lead'); assert.ok(p.cards()[0].querySelector('h3').textContent.includes('موقوف'));
});

test('with a lab chosen the card shows that lab only', async () => {
  const p = await open([row('ألفا', 'Copper', 350), row('بيتا', 'Copper', 500)]);
  p.app.S.lab = 'beta'; p.app.render();
  const t = p.text(p.cards()[0]); assert.ok(t.includes('500') && !t.includes('350'), t);
});

test('near names are never mixed with the answer', async () => {
  const p = await open([row('ألفا', 'Anti TPO', 100), row('ألفا', 'Anti TTG IgA', 100), row('ألفا', 'CA 125', 90), row('ألفا', 'CA 19.9', 90), row('بيتا', 'CBC', 40), row('بيتا', 'CBC (VET)', 20)]);
  p.search('anti ccp'); assert.match(p.$('status').textContent, /مفيش تحليل بالاسم ده بالظبط/);
  assert.deepEqual(p.search('ca 19.9'), ['CA 19.9']);
  assert.deepEqual(p.search('cbc'), ['CBC']);
  p.w.document.querySelector('[data-fold="others"]').click(); assert.equal(p.cards().length, 2);
  assert.deepEqual(p.search('tpo'), ['Anti TPO']); assert.deepEqual(p.search('ca'), ['CA 125', 'CA 19.9']);   // short words match whole words only
  p.search('tt'); assert.match(p.$('status').textContent, /بالاسم ده بالظبط/);
});

test('what Orange Lab sells is never put aside, whatever it is', async () => {
  const p = await open([row('ألفا', 'Monoclonal Antibody: CD20', 700), row('ألفا', 'Monoclonal Antibody: CD30', 700)], {orange:[{name:'Monoclonal Antibody: CD20', price:900, keys:['monoclonal antibody cd20']}]});
  p.app.render(); assert.deepEqual(p.names().length, 1);
  assert.match(p.search('cd20')[0], /CD20/);
});

test('the date of the prices is on the page, the card sheet and beside an old list', async () => {
  const p = await open([row('ألفا', 'Copper', 350), row('بيتا', 'Copper', 500)], {built:'2027-03-05'});
  assert.match(p.$('sub').textContent, /مارس/);
  assert.match(p.details('Copper').text, /الأسعار بتاريخ .*مارس/);
  p.search('copper'); assert.match(p.text(p.cards()[0]), /قائمة 2023/);
  const old = await open([row('ألفا', 'Copper', 350)]); assert.match(old.$('sub').textContent, /ديسمبر/);
});

test('numbers: decimals, text prices, European euros, injection', async () => {
  const p = await open([row('ألفا', 'Copper', '90'), row('بيتا', 'Copper', 150), row('جاما', 'Iron', null, {price_min:'<img src=x onerror=1>', price_max:5})]), a = p.app;
  assert.equal(a.fmt(1234.5678), '1,234.57'); assert.equal(a.fmt(1234567), '1,234,567');
  assert.equal(a.euroNumber('1.250,00'), 1250); assert.equal(a.euroNumber('45,50'), 45.5); assert.equal(a.euroNumber('45.50'), 45.5); assert.equal(a.euroNumber('1,250'), 1250);
  assert.equal(p.details('Copper').g.minPrice, 90);
  assert.ok(!p.details('Iron').d.querySelector('img'));
});

test('the password is not kept, the lock empties the tab, and an old key is refused', async () => {
  const p = await open([row('ألفا', 'Copper', 350)]);
  const kept = JSON.stringify({...p.w.sessionStorage});
  assert.ok(!kept.includes('invented-pass')); assert.equal(p.$('pass').value, ''); assert.equal(p.$('lockbtn').hidden, false);
  const key = p.w.sessionStorage.getItem('ol-key');
  assert.ok(await p.app.recall());
  p.w.sessionStorage.setItem('ol-key', JSON.stringify({...JSON.parse(key), t: Date.now() - p.app.IDLE - 1000}));
  assert.equal(await p.app.recall(), null); assert.equal(p.w.sessionStorage.getItem('ol-key'), null);
  const wrong = await open([row('ألفا', 'Copper', 350)], {pass:'other-pass'}); assert.match(wrong.$('unlockerr').textContent, /غير صحيحة/);
  const cut = await open([row('ألفا', 'Copper', 350)], {pass:'invented-pass', session:{'ol-pass':'x'}, type:true}); assert.equal(cut.w.sessionStorage.getItem('ol-pass'), null);
});

test('favourites follow a joined card, and a lost one is said', async () => {
  const data = [row('ألفا', 'ASMA', 600), row('جاما', 'ASMA ( IF )', 130), row('ألفا', 'Copper', 350)];
  const p = await open(data, {local:{'ol-fav2': JSON.stringify(['k:asma if', 'k:asma', 'k:gone'])}});
  assert.equal(p.app.S.fav.size, 1);
  p.app.S.lab = 'beta'; p.$('favbtn').click();
  assert.deepEqual(p.names(), ['ASMA (Anti-Smooth Muscle Antibody)']); assert.match(p.$('status').textContent, /1 من المفضلة/);
});

test('opening a lab from the labs page shows its tests', async () => {
  const p = await open([row('ألفا', 'Copper', 350), row('بيتا', 'Zinc', 50)]);
  p.app.S.view = 'labs'; p.app.S.q = 'بيتا'; p.$('q').value = 'بيتا'; p.app.render();
  p.w.document.querySelector('[data-lab-open="beta"]').click();
  assert.deepEqual(p.names(), ['Zinc']);
});

test('no readable catalogue is in the repository', () => {
  const files = fs.readdirSync(root);
  ['data.json', 'orange.json', 'labs.json', 'titles.json'].forEach(f => assert.ok(!files.includes(f), f));
  const env = JSON.parse(src('catalog.enc'));
  assert.deepEqual(Object.keys(env).filter(k => !['v', 'alg', 'kdf', 'compression', 'iterations', 'salt', 'iv', 'data', 'built'].includes(k)), []);
  assert.ok(env.iterations >= 310000);
});

test('a cheap yes/no test never sets the price of the quantitative one', async () => {
  const k = {key: 'g6pd'}, h = {key: 'hbs ag'};
  const p = await open([row('ألفا', 'G6PD', 111, k), row('بيتا', 'G6PD Qualitative', 60, k), row('بيتا', 'G6PD Quantitative', 290, k), row('جاما', 'G6PD (Quantitative)', 310, k),
    row('ألفا', 'HBs Ag', 70, h), row('بيتا', 'HBsAg (Qualitative)', 80, {key: 'hbsag'}), row('جاما', 'HBs Ag Quantitative', 660, h)],
  {orange: [{name: 'G6PD (Qualitative)', price: 400, keys: ['g6pd'], category: ''}]});
  const G = n => p.app.S.groups.find(g => g.names.has(n));
  assert.equal(p.app.S.groups.length, 5);
  const qt = G('G6PD Quantitative'), ql = G('G6PD Qualitative'), plain = G('G6PD');
  assert.deepEqual([qt.minPrice, qt.nLabs, ql.minPrice, plain.minPrice], [290, 2, 60, 111]);
  assert.equal(p.app.suggestPrice(qt).base, 290);
  assert.deepEqual([ql.orange.length, qt.orange.length, plain.orange.length], [1, 0, 0]);
  assert.match(qt.name, /Quant/); assert.match(ql.name, /Qual/);
  assert.deepEqual([G('HBs Ag').nLabs, G('HBs Ag').minPrice, G('HBs Ag Quantitative').minPrice], [2, 70, 660]);
  // the card says which kind it is, and leads to the others
  p.search('g6pd');
  const c = p.cards().find(x => x.dataset.gid === plain.id), said = p.text(c);
  assert.match(said, /النوع مش مكتوب/); assert.match(said, /ما كتبش نوعي ولا كمي/);
  assert.deepEqual([...c.querySelectorAll('.kin button')].map(b => p.w.app.S.byId.get(b.dataset.open)).sort((a, b) => a.minPrice - b.minPrice), [ql, qt]);
  c.querySelector('.kin button').click();
  assert.ok([ql, qt].includes(p.app.S.open));
  assert.match(p.details('G6PD').text, /له بطاقة تانية/);
});

test('a test that comes in one kind only has no note about kinds', async () => {
  const p = await open([row('ألفا', 'Uric acid', 30), row('بيتا', 'Uric acid', 35)]);
  assert.equal(p.search('uric acid').length, 1);
  assert.equal(p.w.document.querySelector('.kin'), null);
});
