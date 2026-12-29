'use strict';
/* Opens the real page (index.html + merge.js + app.js) in jsdom with an invented catalogue. No real price is here. */
const fs = require('fs'), path = require('path'), {webcrypto} = require('crypto');
const {JSDOM} = require('jsdom');
const {lockCatalogue} = require('../update.js');
const opened = [];
require('node:test').after(() => opened.forEach(w => w.close()));      // the page's own lock timer would keep the run alive
const root = path.join(__dirname, '..');
const src = f => fs.readFileSync(path.join(root, f), 'utf8');

const LABS = [
  {id:'alfa', name_ar:'ألفا', rows:9, has_prices:true, contact:'01000000001', contact_kind:'whatsapp', lists:[{name:'L2L', edition:'2023'}, {name:'full', edition:''}]},
  {id:'beta', name_ar:'بيتا', rows:9, has_prices:true, contact:'01000000002', contact_kind:'mobile', lists:[{name:'L2L', edition:'2026'}]},
  {id:'gama', name_ar:'جاما', rows:9, has_prices:true, contact:'19000', contact_kind:'hotline', lists:[{name:'L2L', edition:'2026'}]},
  {id:'misrlab', name_ar:'معمل مصر', rows:2, has_prices:true, lists:[{name:'public', edition:'2026'}]},
];
const ABBR = {
  SMA: {en:'Spinal Muscular Atrophy', ar:'ضمور العضلات الشوكي'}, TG: {en:'Thyroglobulin', ar:'ثيروجلوبيولين'},
  CK: {en:'Creatine Kinase', ar:'كرياتين كيناز'}, MCV: {en:'Mean Corpuscular Volume', ar:'متوسط حجم الكرية'},
};
let n = 0;
const row = (lab, name, price, more) => Object.assign({lab, list:'L2L', code:'', name, name_ar:'', sample:'', tat:'', price, category:'', page:1, status:null,
  aliases:[name], key: name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + (more && more.nokey ? n++ : '')}, more);

async function open(data, opt = {}){
  const payload = Object.assign({data, labs: LABS, orange: opt.orange || [], abbreviations: ABBR, titles: opt.titles || {}}, opt.payload);
  const env = await lockCatalogue(payload, 'invented-pass', opt.built, 1000);
  if (opt.breakFile) env.data = env.data.slice(0, 40);
  const dom = new JSDOM(src('index.html').replace(/<script src[^>]*><\/script>/g, ''), {url: 'https://example.test/' + (opt.hash || ''), runScripts: 'outside-only', pretendToBeVisual: true});
  const w = dom.window;
  opened.push(w);
  Object.defineProperty(w, 'crypto', {value: webcrypto});
  Object.assign(w, {TextEncoder, Blob, Response, DecompressionStream, scrollTo(){}, fetch: async () => ({ok: true, json: async () => env})});
  w.console.error = () => {};
  w.Element.prototype.scrollIntoView = function(){};
  Object.entries(opt.session || {}).forEach(([k, v]) => w.sessionStorage.setItem(k, v));
  Object.entries(opt.local || {}).forEach(([k, v]) => w.localStorage.setItem(k, v));
  w.eval(src('merge.js') + '\n' + src('app.js') + '\nwindow.app = {S, render, detailsHtml, openModal, lowestPartner, suggestPrice, orangeView, num, euroNumber, fmt, eurToEgp, recall, IDLE};');
  const $ = id => w.document.getElementById(id), wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(30);
  if (!opt.session || opt.type) {
    $('pass').value = opt.pass || 'invented-pass';
    $('unlockform').dispatchEvent(new w.Event('submit', {cancelable: true}));
  }
  for (let i = 0; i < 100 && !$('sub').textContent.includes('تحليل') && !$('sub').textContent.includes('تعذر') && $('unlockerr').hidden; i++) await wait(20);
  const cards = () => [...w.document.querySelectorAll('#results .card')];
  return {
    w, $, app: w.app, wait, cards,
    names: () => cards().map(c => c.querySelector('h3').textContent),
    search(q){ w.app.S.q = q; $('q').value = q; w.app.S.near = w.app.S.others = false; w.app.S.shown = 24; w.app.render(); return cards().map(c => c.querySelector('h3').textContent); },
    text: el => el.textContent.replace(/\s+/g, ' ').trim(),
    details(name){
      const g = w.app.S.groups.find(x => x.name === name || x.names.has(name));
      const d = w.document.createElement('div'); d.innerHTML = w.app.detailsHtml(g); return {g, d, text: d.textContent.replace(/\s+/g, ' ').trim()};
    },
  };
}
module.exports = {open, row, LABS, ABBR, src, root};
