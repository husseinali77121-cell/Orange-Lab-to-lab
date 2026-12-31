'use strict';
const ASSET_V = '20261229a';
const CATALOG_DATE = '2026-12-21';   // when the published prices were last built; a newer catalog.enc says its own date

/* ---------- icons (lucide, inlined) ---------- */
const ICONS = {"flask-conical":[["path",{"d":"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{"d":"M6.453 15h11.094"}],["path",{"d":"M8.5 2h7"}]],"search":[["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"building-complex":[["path",{"d":"M10 12h4"}],["path",{"d":"M10 8h4"}],["path",{"d":"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{"d":"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{"d":"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]],"arrow-left":[["path",{"d":"m12 19-7-7 7-7"}],["path",{"d":"M19 12H5"}]],"heart":[["path",{"d":"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]],"layout-grid":[["rect",{"width":"7","height":"7","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"14","rx":"1"}],["rect",{"width":"7","height":"7","x":"3","y":"14","rx":"1"}]],"list":[["path",{"d":"M3 5h.01"}],["path",{"d":"M3 12h.01"}],["path",{"d":"M3 19h.01"}],["path",{"d":"M8 5h13"}],["path",{"d":"M8 12h13"}],["path",{"d":"M8 19h13"}]],"arrow-down-wide-narrow":[["path",{"d":"m3 16 4 4 4-4"}],["path",{"d":"M7 20V4"}],["path",{"d":"M11 4h10"}],["path",{"d":"M11 8h7"}],["path",{"d":"M11 12h4"}]],"chevron-down":[["path",{"d":"m6 9 6 6 6-6"}]],"chevron-left":[["path",{"d":"m15 18-6-6 6-6"}]],"chevron-right":[["path",{"d":"m9 18 6-6-6-6"}]],"phone":[["path",{"d":"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]],"message-circle":[["path",{"d":"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]],"sliders-horizontal":[["path",{"d":"M10 5H3"}],["path",{"d":"M12 19H3"}],["path",{"d":"M14 3v4"}],["path",{"d":"M16 17v4"}],["path",{"d":"M21 12h-9"}],["path",{"d":"M21 19h-5"}],["path",{"d":"M21 5h-7"}],["path",{"d":"M8 10v4"}],["path",{"d":"M8 12H3"}]],"test-tube-diagonal":[["path",{"d":"M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01 2.83 2.83 0 0 1 0-4L17 3"}],["path",{"d":"m16 2 6 6"}],["path",{"d":"M12 16H4"}]],"droplets":[["path",{"d":"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"}],["path",{"d":"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]],"activity":[["path",{"d":"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]],"dna":[["path",{"d":"m10 16 1.5 1.5"}],["path",{"d":"m14 8-1.5-1.5"}],["path",{"d":"M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"}],["path",{"d":"m16.5 10.5 1 1"}],["path",{"d":"m17 6-2.891-2.891"}],["path",{"d":"M2 15c6.667-6 13.333 0 20-6"}],["path",{"d":"m20 9 .891.891"}],["path",{"d":"M3.109 14.109 4 15"}],["path",{"d":"m6.5 12.5 1 1"}],["path",{"d":"m7 18 2.891 2.891"}],["path",{"d":"M9 22c1.798-1.998 2.518-3.995 2.807-5.993"}]],"sun":[["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],"microscope":[["path",{"d":"M6 18h8"}],["path",{"d":"M3 22h18"}],["path",{"d":"M14 22a7 7 0 1 0 0-14h-1"}],["path",{"d":"M9 14h2"}],["path",{"d":"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"}],["path",{"d":"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"}]],"printer":[["path",{"d":"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{"d":"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{"x":"6","y":"14","width":"12","height":"8","rx":"1"}]],"lock":[["rect",{"width":"18","height":"11","x":"3","y":"11","rx":"2","ry":"2"}],["path",{"d":"M7 11V7a5 5 0 0 1 10 0v4"}]],"ban":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M4.929 4.929 19.07 19.071"}]]};
function svg(name, size, sw){
  const node = ICONS[name];
  if (!node) return '';
  const inner = node.map(function(n){
    const tag = n[0], a = n[1], parts = [];
    for (const k in a) parts.push(k + '="' + a[k] + '"');
    return '<' + tag + ' ' + parts.join(' ') + '/>';
  }).join('');
  const s = size || 20;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
    (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
}

/* ---------- normalization ---------- */
function stripDiacritics(s){
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}
function norm(s){
  s = (s||'').normalize('NFKC');
  s = s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));   // codes typed on an Arabic keyboard
  s = s.replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
       .replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ـ/g,'');
  s = s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g,'');
  s = stripDiacritics(s).toLowerCase();
  s = s.replace(/[^0-9a-z\u0621-\u064A]+/g,' ');
  return s.replace(/\s+/g,' ').trim();
}
function stripAl(s){
  return s.split(' ').map(t => t.length>3 && t.startsWith('ال') ? t.slice(2) : t).join(' ');
}
function grams(s){
  const out = new Set();
  const p = ' ' + s + ' ';
  for (let i=0;i<p.length-2;i++) out.add(p.slice(i,i+3));
  return out;
}
function dice(a,b){
  if(!a.size||!b.size) return 0;
  let n=0;
  const [small,big] = a.size<b.size ? [a,b] : [b,a];
  small.forEach(g => { if(big.has(g)) n++; });
  return (2*n)/(a.size+b.size);
}

/* ---------- state ---------- */
const S = {
  rows:[], labs:[], groups:[], orange:[], byId:new Map(),
  q:'', lab:'', view:'all', sort:'', listMode:false,
  shown:0, page:24, fav:new Set(), open:null, listEdition:{}, near:false, others:false
};
const $ = id => document.getElementById(id);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => {                       // 1234.5 -> 1,234.5 (the commas used to go inside the decimals too)
  const [whole, dec] = String(Math.round(Number(n) * 100) / 100).split('.');
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (dec ? '.' + dec : '');
};
/* A price typed as text ("90", "1,250") is a price; an empty, zero or unreadable one is not. */
function num(v){
  if (v == null || v === '') return null;
  const n = typeof v === 'number' ? v : euroNumber(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}
/* "1.250,00", "1,250.00", "1,250", "45,50" and "45.50" all read right. */
function euroNumber(v){
  let t = String(v).replace(/[^\d.,]/g, '');
  const dot = t.lastIndexOf('.'), com = t.lastIndexOf(',');
  if (dot >= 0 && com >= 0) t = dot > com ? t.replace(/,/g, '') : t.replace(/\./g, '').replace(',', '.');
  else if (com >= 0) t = /^\d{1,3}(,\d{3})+$/.test(t) ? t.replace(/,/g, '') : t.replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  return t ? parseFloat(t) : NaN;
}
function dateAr(iso){
  const d = new Date(iso + (String(iso).length === 10 ? 'T12:00:00' : ''));
  if (isNaN(d)) return '';
  try { return d.toLocaleDateString('ar-EG', {day:'numeric', month:'long', year:'numeric'}); } catch { return iso; }
}

/* ---------- load: unlock, then decrypt in memory ---------- */
const b64 = (value) => Uint8Array.from(atob(value), (c) => c.charCodeAt(0));

async function deriveKey(passphrase, salt, iterations) {
  const base = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, true, ['decrypt']);
}

/* The published file is one AES-GCM ciphertext. Nothing readable is in it: not
   the prices, not the laboratory numbers, not Orange Lab's own list. */
async function decryptCatalogue(envelope, key) {
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: b64(envelope.iv) }, key, b64(envelope.data));
  const stream = new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'));
  return JSON.parse(await new Response(stream).text());
}

/* ---------- lock ----------
   The password is never kept. For this tab only, the opened key is kept with a time, so a reload does not ask
   again; after IDLE minutes without use the page locks itself, and a tab restored later finds an expired key. */
const IDLE = 20 * 60 * 1000, KEEP = 'ol-key';
let lastUse = 0;
async function remember(key){
  try {
    const raw = new Uint8Array(await crypto.subtle.exportKey('raw', key));
    sessionStorage.setItem(KEEP, JSON.stringify({k: btoa(String.fromCharCode(...raw)), t: Date.now()}));
  } catch {}
}
async function recall(){
  sessionStorage.removeItem('ol-pass');                    // older versions kept the password itself
  try {
    const kept = JSON.parse(sessionStorage.getItem(KEEP) || 'null');
    if (!kept || Date.now() - kept.t > IDLE) { sessionStorage.removeItem(KEEP); return null; }
    return await crypto.subtle.importKey('raw', b64(kept.k), 'AES-GCM', false, ['decrypt']);
  } catch { sessionStorage.removeItem(KEEP); return null; }
}
function lockNow(){
  sessionStorage.removeItem(KEEP);
  location.reload();                                       // the only sure way to empty the prices from memory
}
function touch(){
  const now = Date.now();
  if (now - lastUse < 15000) return;
  if (lastUse && now - lastUse > IDLE) return lockNow();
  lastUse = now;
  try {
    const kept = JSON.parse(sessionStorage.getItem(KEEP) || 'null');
    if (kept) { kept.t = now; sessionStorage.setItem(KEEP, JSON.stringify(kept)); }
  } catch {}
}
function watchIdle(){
  lastUse = Date.now();
  ['pointerdown', 'keydown', 'scroll'].forEach(ev => addEventListener(ev, touch, {passive:true}));
  setInterval(() => { if (Date.now() - lastUse > IDLE) lockNow(); }, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastUse > IDLE) lockNow(); });
}

function start({ data: rows, labs, orange, abbreviations: abbr, titles, settings }, built) {
  const table = abbr || {};
  S.built = (settings && settings.built) || built || CATALOG_DATE;
  if (settings && num(settings.eur_rate)) { EUR_RATE = num(settings.eur_rate); EUR_RATE_DATE = settings.eur_date ? dateAr(settings.eur_date) : ''; }
  S.rows = rows.map(r => Object.assign({}, r, {
    price: num(r.price), price_min: num(r.price_min), price_max: num(r.price_max),
    aliases: OLMerge.aliases(r.name, r.aliases, table)
  }));
  S.labs = labs; S.titles = titles || {};
  S.orange = (orange || []).map(e => Object.assign({}, e, {price: num(e.price)}));
  S.abbr = new Map();
  Object.entries(table).forEach(([k, v]) => {
    const ex = [v && v.en, v && v.ar].filter(Boolean).map(norm).filter(Boolean);
    if (ex.length) S.abbr.set(norm(k), ex);
  });
  Object.entries(OLMerge.MEANINGS).forEach(([k, list]) => S.abbr.set(k, [...new Set([...(S.abbr.get(k) || []), ...list.map(norm)])]));
  S.labContact = {};
  labs.forEach(l => { S.labContact[l.name_ar] = l; });
  labs.forEach(l => (l.lists||[]).forEach(li => { S.listEdition[l.name_ar + '|' + li.name] = li.edition || ''; }));
  S.labNote = {};
  labs.forEach(l => { if (l.note) S.labNote[l.name_ar] = l.note; });

  buildGroups();
  loadFavourites();
  buildChips();
  const paid = labs.filter(l => l.rows > 0).length;
  const main = S.groups.filter(g => !g.side).length;
  $('sub').innerHTML = `${fmt(main)} تحليل من ${paid} معمل · <b>الأسعار بتاريخ ${esc(dateAr(S.built))}</b>`;
  $('foot').textContent = `الأسعار اتجمعت من قوائم ${paid} معمل بتاريخ ${dateAr(S.built)}. اللي من غير سعر: يتم التواصل مع المعمل.`;
  $('lockbtn').hidden = false;
  let hash = '';
  try { hash = decodeURIComponent(location.hash || ''); } catch {}   // a cut link must not stop the page
  const m = hash.match(/^#q=(.*)$/);
  if (m){ $('q').value = m[1]; S.q = m[1]; $('clear').hidden = false; }
  render();
  setTimeout(warm, 60);
}

function fatal(message) {
  document.body.classList.remove('locked');
  $('sub').textContent = 'تعذر تحميل البيانات';
  $('status').hidden = false;
  $('status').textContent = message;
  $('results').innerHTML = '';
}

function showUnlock(message) {
  $('unlock').hidden = false;
  document.body.classList.add('locked');
  if (message) { $('unlockerr').textContent = message; $('unlockerr').hidden = false; }
  setTimeout(() => $('pass').focus(), 50);
}

/* Only AES-GCM's own refusal means a wrong password. An old browser (no DecompressionStream) or a page
   opened without https was also told "wrong password", so people kept retyping the right one. */
function unlockError(error) {
  if (!window.crypto || !crypto.subtle) return 'الصفحة لازم تتفتح من رابط https عشان الأسعار تتفك.';
  if (typeof DecompressionStream === 'undefined') return 'المتصفح ده قديم ومش هيقدر يفتح الأسعار. حدّث المتصفح أو افتح الصفحة من Chrome حديث.';
  if (error && error.name === 'OperationError') return 'كلمة المرور غير صحيحة.';
  return 'الأسعار ماتفتحتش بسبب مشكلة في الملف، مش بسبب كلمة المرور. جرّب تحدّث الصفحة.';
}

async function unlock(envelope, key) {
  const payload = await decryptCatalogue(envelope, key);
  await remember(key);
  $('pass').value = '';
  $('unlock').hidden = true;
  document.body.classList.remove('locked');
  // Past this point the password was right: a fault in the data must not be called a wrong password.
  try { start(payload, envelope.built); watchIdle(); }
  catch (error) { console.error(error); fatal('كلمة المرور صحيحة، بس فيه مشكلة في بيانات الأسعار نفسها.'); }
}

/* Favourites used to be stored by position in the list (k12, r40), so the next price update would have
   turned them into other tests. They are stored by the test itself now; the old ones are converted once. */
function loadFavourites(){
  let ids = [], lost = 0;
  try {
    const saved = localStorage.getItem('ol-fav2');
    if (saved) ids = JSON.parse(saved);
    else {
      const byOld = new Map(S.groups.flatMap(g => g.oldIds.map(o => [o, g.id])));
      ids = JSON.parse(localStorage.getItem('ol-fav') || '[]').map(id => byOld.get(id)).filter(Boolean);
    }
  } catch {}
  // a saved card that was joined to another opens the joined card; one that is gone is counted and said once
  S.fav = new Set();
  ids.forEach(id => { const g = S.byId.get(id); if (g) S.fav.add(g.id); else lost++; });
  S.lostFav = lost;
  saveFavourites();
}
function saveFavourites(){
  try { localStorage.setItem('ol-fav2', JSON.stringify([...S.fav])); } catch {}
}

(async function boot() {
  let envelope;
  try {
    const response = await fetch('catalog.enc?v=' + ASSET_V);
    if (!response.ok) throw new Error(response.status);
    envelope = await response.json();
  } catch (error) {
    console.error(error);
    fatal('ملف البيانات المشفّر لم يُقرأ. افتح الصفحة من سيرفر (GitHub Pages يقوم بذلك).');
    return;
  }

  const kept = await recall();
  if (kept) {
    try { await unlock(envelope, kept); return; }
    catch { sessionStorage.removeItem(KEEP); }
  }

  showUnlock('');
  $('unlockform').addEventListener('submit', async (event) => {
    event.preventDefault();
    const passphrase = $('pass').value;
    if (!passphrase) return;
    $('unlockgo').disabled = true;
    $('unlockerr').hidden = true;
    try {
      await unlock(envelope, await deriveKey(passphrase, b64(envelope.salt), envelope.iterations));
    } catch (error) {
      console.error(error);
      sessionStorage.removeItem(KEEP);
      $('unlockgo').disabled = false;
      $('unlockerr').textContent = unlockError(error);
      $('unlockerr').hidden = false;
      $('pass').select();
    }
  });
})();

/* ---------- groups ---------- */
/* 1. rows with one key are one card, as the catalogue says, except where the key holds two samples or two times
      (serum and urine, AM and PM...): those are parted, so one sample's price never shows for another.
   2. cards that are the same test under another name are joined (merge.js). */
const cased = (was, now) => was === was.toUpperCase() ? now.toUpperCase() : was === was.toLowerCase() ? now.toLowerCase() : now;
function buildGroups(){
  const parts = new Map(), used = new Map();
  const uniqueId = id => { const n = (used.get(id) || 0) + 1; used.set(id, n); return n > 1 ? id + '#' + n : id; };
  const cache = new Map();
  const read = n => { if (!cache.has(n)) cache.set(n, Object.assign({kind: OLMerge.kind(n)}, OLMerge.read(n))); return cache.get(n); };
  const oldKeys = new Map();
  S.rows.forEach((row, i) => {
    const info = read(row.name || '');
    row.tag = info.tag; row.kind = info.kind;
    if (row.key && !oldKeys.has(row.key)) oldKeys.set(row.key, 'k' + oldKeys.size);
    const slot = row.key ? 'k:' + row.key + '|' + info.apart + '|' + info.kind : 'r' + i;
    let g = parts.get(slot);
    if (!g) {
      g = {id: row.key ? 'k:' + row.key : uniqueId('r:' + norm([row.lab, row.code, row.name].join(' '))), oldIds: [row.key ? oldKeys.get(row.key) : 'r' + i],
        key: row.key || null, apart: info.apart, kind: info.kind, rows: [], orange: [], names: new Map()};
      parts.set(slot, g);
    }
    g.rows.push(row);
    g.names.set(row.name || '', (g.names.get(row.name || '') || 0) + 1);
  });
  const cards = [...parts.values()];
  const byKey = new Map();
  cards.forEach(g => { if (g.key) { if (!byKey.has(g.key)) byKey.set(g.key, []); byKey.get(g.key).push(g); } });
  byKey.forEach((list, key) => {                 // the largest part keeps the key's own id, for saved favourites
    if (list.length < 2) return;
    list.slice().sort((a, b) => (!!a.kind - !!b.kind) || (a.apart.length ? 1 : 0) - (b.apart.length ? 1 : 0) || b.rows.length - a.rows.length)
      .forEach((g, i) => { if (i) g.id = 'k:' + key + '|' + g.apart + (g.kind ? '|' + g.kind : ''); });
  });
  const bySig = new Map();
  cards.forEach(g => { if (!g.kind) g.names.forEach((c, n) => { const s = read(n).sig; if (s && !bySig.has(s)) bySig.set(s, g); }); });
  S.orange.forEach((e, i) => {
    e.idx = i;
    const info = read(e.name || ''), seen = new Set();
    // "G6PD (Quantitative)" goes beside the labs' quantitative test wherever that is, never on the qualitative card
    const typed = info.type && bySig.get(info.sig);
    if (typed) { seen.add(typed); typed.orange.push(e); }
    else (e.keys || []).forEach(k => {
      // Orange's urine price never lands on the blood card, even when the catalogue tied it to that key
      const other = {qualitative: /\bquantitative\b/, quantitative: /\bqualitative\b/}[info.type] || /\bqu(?:al|ant)itative\b/;
      const list = (byKey.get(k) || []).filter(x => OLMerge.sample(x.apart) === OLMerge.sample(info.apart) && !other.test(x.apart));
      const g = list.find(x => x.apart === info.apart && !x.kind) || list.find(x => x.id === 'k:' + k) || list[0];
      if (g && !seen.has(g)) { seen.add(g); g.orange.push(e); }
    });
    if (!seen.size) cards.push({id: uniqueId('o:' + norm(e.name)), oldIds: ['o' + i], key: null, apart: info.apart, kind: info.kind,
      rows: [], orange: [e], names: new Map([[e.name, 1]])});
  });

  const own = cards.filter(g => !g.kind), others = cards.filter(g => g.kind);
  const joined = list => OLMerge.join(list.map(g => ({names: [...g.names.keys()]}))).map(ix => {
    const m = ix.map(i => list[i]);
    if (m.length === 1) { m[0].ids = [m[0].id]; m[0].keys = m[0].key ? [m[0].key] : []; return m[0]; }
    const size = g => new Set(g.rows.map(r => r.lab)).size * 1000 + g.rows.length;
    const main = m.reduce((a, b) => size(b) > size(a) ? b : a);
    const names = new Map();
    m.forEach(g => g.names.forEach((c, n) => names.set(n, (names.get(n) || 0) + c)));
    return {id: main.id, ids: m.map(g => g.id), oldIds: m.flatMap(g => g.oldIds), key: main.key, keys: m.map(g => g.key).filter(Boolean),
      apart: main.apart, kind: main.kind, rows: m.flatMap(g => g.rows), orange: [...new Set(m.flatMap(g => g.orange))], names};
  });
  const groups = joined(own).concat(...['stain', 'contract', 'vet', 'food'].map(k => joined(others.filter(g => g.kind === k))));

  groups.forEach(g => {
    // the card's name: the plain name most labs use, not one lab's method or "Qualitative"
    const plain = n => !OLMerge.read(n).tag && !/\bqualit|\bquant|\bquali?\b|required|fluid/i.test(n);
    let best = '', bc = -1;
    g.names.forEach((c, n) => {
      const v = c + (plain(n) ? 1000 : 0) + (/serum|level|:/i.test(n) ? 0 : 100);
      if (v > bc || (v === bc && n.length < best.length)) { best = n; bc = v; }
    });
    // a key that was parted keeps its written title only on its main part
    const t = g.key && g.id === 'k:' + g.key && S.titles && S.titles[g.key];
    if (t && t.n && (plain(t.n) || !plain(best))) best = t.n;
    const told = OLMerge.read([...g.names.keys()][0]), clear = OLMerge.NAMES[OLMerge.read(best).sig];
    if (clear) best = clear.n;
    // "Qulitative" and "Quantative" are how some labs write the two words: spelled right, so the kind is not added again
    best = best.replace(/\bqul+itative\b/i, x => cased(x, 'Qualitative')).replace(/\bquant(?:at|it)ive\b/i, x => cased(x, 'Quantitative'));
    g.type = told.type; g.base = told.base;
    if (TYPES[g.type] && !/\bqualit|\bquant|\bquali?\b/i.test(best)) best += g.type === 'quantitative' ? ' (Quantitative)' : ' (Qualitative)';
    g.name = best;
    g.nameN = norm(best);
    g.nameAr = (clear && clear.ar) || (t && t.ar) || '';
    if (!g.nameAr) g.nameAr = (g.rows.find(r => r.name_ar) || {}).name_ar || '';
    g.lab = labLines(g);
    const low = lowestPartner(g);
    g.minPrice = low ? low.price : null;
    g.nLabs = g.lab.length;
    g.nPriced = g.lab.filter(l => l.best).length;
    g.side = !!g.kind && !g.orange.length;            // what Orange Lab itself sells is never put aside
  });
  const kin = new Map();
  groups.forEach(g => { if (g.base && !g.kind) { if (!kin.has(g.base)) kin.set(g.base, []); kin.get(g.base).push(g); } });
  groups.forEach(g => { g.kin = g.kind ? [] : (kin.get(g.base) || []).filter(x => x.type !== g.type); });
  S.groups = groups;
  S.byId = new Map(groups.flatMap(g => g.ids.map(id => [id, g])));
}

/* What the search needs of a card: made once, when it is first needed. The page used to make it for every card
   before showing anything, and that was a large part of the wait after the password. */
function ready(g){
  if (g.search) return g;
  const best = g.name, parts = [best];
  g.rows.forEach(r => {
    if (r.name && r.name !== best) parts.push(r.name);
    if (r.name_ar) parts.push(r.name_ar);
    (r.aliases||[]).forEach(a => parts.push(a));
    if (r.key) parts.push(r.key);
  });
  g.orange.forEach(e => { parts.push(e.name); if (!g.rows.length && e.category) parts.push(e.category); });
  const full = norm(parts.join(' '));
  g.search = full + ' ' + stripAl(full);
  g.abbr = new Set();
  const en = [], arr = [];
  parts.forEach(p => {
    const n = norm(p);
    if (!n) return;
    if (/[\u0621-\u064A]/.test(n)) arr.push(n); else en.push(n);
    if (!/[\u0621-\u064A]/.test(n) && n.length <= 12 && n.split(' ').length <= 2 && !/^\d+$/.test(n)) g.abbr.add(n);
  });
  g.rows.forEach(r => { if (r.code) g.abbr.add(norm(r.code)); });
  g.names.forEach((c, n) => (n.match(/\(([^()]{2,12})\)/g) || []).forEach(m => g.abbr.add(norm(m))));
  g.words = new Set(parts.flatMap(p => { const n = norm(p); return n.split(' ').concat(stripAl(n).split(' ')); }));
  const enS = en.join(' ');
  g.enSearch = enS;
  const arS = arr.join(' ');
  g.arSearch = arS + ' ' + stripAl(arS);
  g.grams = grams(g.search);
  g.nameGrams = grams(g.nameN + ' ' + (g.key||''));
  g.arGrams = [...new Set((g.rows.flatMap(r => r.aliases||[]).filter(a => /[\u0600-\u06FF]/.test(a))))].slice(0,6).map(a => grams(norm(a)));
  g.orange.forEach(e => g.arGrams.push(grams(norm(e.name))));
  return g;
}
/* After the first cards are on the screen the rest is made ready a little at a time, so the first search does not wait. */
function warm(from){
  const until = Date.now() + 12;
  let i = from || 0;
  while (i < S.groups.length && Date.now() < until) ready(S.groups[i++]);
  if (i < S.groups.length) setTimeout(warm, 4, i);
}

/* ---------- yes/no and "how much" ---------- */
const TYPES = {qualitative: 'نوعي', quantitative: 'كمي'};
const typeName = g => TYPES[g.type] || (g.type ? 'نوعي وكمي' : (TYPES[OLMerge.MEANS[g.base]] || 'النوع مش مكتوب'));
/* The other kinds of the same test have cards of their own: this line leads to them. */
function kinLine(g, plainText){
  if (!g.kin || !g.kin.length) return '';
  const open = !g.type && !OLMerge.MEANS[g.base] ? 'المعمل ما كتبش نوعي ولا كمي، اسأله. ' : '';
  const word = x => `${typeName(x)}${x.nLabs ? ` (${labWord(x.nLabs)})` : ''}`;
  return `<p class="kin">${open}له بطاقة تانية: ${g.kin.map(x => plainText ? word(x) : `<button type="button" data-open="${esc(x.id)}" aria-label="${esc(x.name)}">${word(x)}</button>`).join(' ')}</p>`;
}
const labWord = k => k + (k > 2 && k < 11 ? ' معامل' : ' معمل');

/* ---------- chips ---------- */
function buildChips(){
  const nav = $('labs');
  const all = document.createElement('button');
  all.className = 'chip'; all.type = 'button'; all.dataset.lab = '';
  all.innerHTML = `<b>كل المعامل</b><span class="n">${fmt(S.rows.length)}</span>`;
  nav.appendChild(all);
  if (S.orange.length) {
    const ob = document.createElement('button');
    ob.className = 'chip chip-orange'; ob.type = 'button'; ob.dataset.lab = '__orange';
    ob.innerHTML = `<b>قائمة أورنج</b><span class="n">${fmt(S.orange.length)}</span>`;
    nav.appendChild(ob);
  }
  S.labs.filter(l => l.rows > 0 || !l.has_prices).forEach(l => {
    const b = document.createElement('button');
    b.className = 'chip'; b.type = 'button'; b.dataset.lab = l.id;
    b.innerHTML = `<b>${esc(l.name_ar)}</b><span class="n">${l.rows ? fmt(l.rows) : 'تواصل'}</span>`;
    nav.appendChild(b);
  });
  nav.addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    S.lab = b.dataset.lab; S.shown = S.page;
    b.scrollIntoView({block:'nearest', inline:'center'});
    render();
    window.scrollTo({top:0, behavior:'smooth'});
  });
}

/* ---------- search ---------- */
function labById(id){ return (id && id !== '__orange') ? S.labs.find(l => l.id === id) || null : null; }

function poolForView(){
  let pool = S.groups;
  if (S.view === 'own') pool = pool.filter(g => g.orange && g.orange.length);
  else if (S.view === 'fav') pool = pool.filter(g => S.fav.has(g.id));
  const activeLab = labById(S.lab);
  if (S.lab === '__orange') pool = pool.filter(g => g.orange && g.orange.length);
  else if (activeLab) pool = pool.filter(g => g.rows.some(r => r.lab === activeLab.name_ar));
  return pool;
}

function searchGroups(pool, q = S.q){
  const raw = q.trim(), kind = OLMerge.kindAsked(raw);
  if (kind) return ofKind(searchGroups(pool, kind.rest), kind.type);
  // "تحليل SMA" and "SMA test" ask for SMA
  const qn = norm(raw).replace(/^(?:تحليل|تحاليل|اختبار|فحص) (?=.)| tests?$/g, '');
  if (!qn) {
    const list = pool.slice().sort((a,b) => (b.nPriced - a.nPriced) || (b.nLabs - a.nLabs) || a.name.localeCompare(b.name));
    const all = S.view === 'fav';
    return {list: list.filter(g => all || !g.side).map(g => ({g, score:0})), near: [], others: all ? [] : list.filter(g => g.side).map(g => ({g, score:0})), fuzzy:false};
  }
  const qv = [qn, stripAl(qn)];
  (S.abbr.get(qn) || []).forEach(x => { if (!qv.includes(x)) qv.push(x); });
  const qg = new Set();
  qv.forEach(v => grams(v).forEach(x => qg.add(x)));
  const qtoks = qn.split(' ').filter(t => t.length >= 3);
  // what was asked for, against what only looks like it: every word of the search must be a word of the test
  // (or the start of one, from 4 letters up). "SMA" is not "ASMA", and "anti ccp" is not "Anti TPO".
  const phrases = qv.map(v => v.split(' '));
  const wanted = g => phrases.some(ws => ws.every(w => {
    if (g.words.has(w)) return true;
    if (w.length < 4) return false;
    for (const x of g.words) if (x.startsWith(w)) return true;
    return false;
  }));
  // a name written as a lab writes it is read as the cards were: "HBsAg" is also "HBs Ag Quantitative" and the rapid one
  const asked = /[a-z]/i.test(raw) ? OLMerge.read(raw) : {}, same = b => (b || '').replace(/ ?\brapid\b/, '').trim();
  const isAsked = g => !!asked.base && (!asked.type || asked.type === g.type) && !g.kind && (g.base === asked.base || same(g.base) === asked.base);
  const hits = [], loose = [];
  for (let i=0;i<pool.length;i++){
    const g = ready(pool[i]);
    const ok = wanted(g) || isAsked(g);
    let s = 0;
    for (const v of qv){ if (g.abbr.has(v)) { s = (g.nameN.split(' ').length > 6 ? 500 : 1000) + (g.nameN.indexOf(v) >= 0 ? 30 : 0) + g.nLabs; break; } }
    if (!s) for (const [hay, base] of [[g.enSearch, 400], [g.arSearch, 0]]){
      for (const v of qv){
        const at = hay.indexOf(v);
        if (at >= 0){
          s = base + 100 - Math.min(at,40)*0.5;
          if (at === 0 || hay[at-1] === ' ') s += 25;
          if ((' ' + hay + ' ').indexOf(' ' + v + ' ') >= 0) s += 70;
          if (g.nameN === v) s += 120;
          else if (g.nameN.startsWith(v)) s += 45;
          else if (g.nameN.indexOf(v) >= 0) s += 20;
          const qt = v.split(' ').filter(t => t.length > 2);
          if (qt.length > 1) s += 60 * qt.filter(t => g.nameN.indexOf(t) >= 0).length / qt.length;
          break;
        }
      }
      if (s) break;
    }
    if (!s){ for (const v of qv){ const at = g.search.indexOf(v); if (at >= 0){ s = 60; break; } } }
    if (!s){
      let d = Math.max(dice(qg, g.nameGrams), dice(qg, g.grams)*0.5);
      for (const st of g.arGrams) { const dd = dice(qg, st); if (dd > d) d = dd; }
      const e = d >= 0.12 ? typoSim(qtoks, g) : 0;
      if (e >= 0.75) s = 50 + 40*e + Math.min(g.nLabs, 10);
      else if (d >= 0.26) s = 55*Math.max(d, e);
      else if (d >= 0.12 && !ok) { loose.push({g, score:d}); continue; }
    }
    if (ok) {
      if (!s) s = 60;
      const flat = x => x.replace(/ /g, '');
      if (flat(g.nameN) === flat(qn) || qv.includes(g.nameN)) s += 2000;                // the name itself comes first
      else if ([...g.names.keys()].some(n => qv.includes(norm(n)))) s += 1500;
      if ((' ' + g.nameN + ' ').includes(' ' + qn + ' ')) s += 400;
      s += Math.min(g.nPriced, 12) * 25;
    }
    if (s > 0) hits.push({g, score:s, ok});
  }
  // everyday words ("مخزون الحديد", "Ca++"): the tests they mean come first, then what holds the words themselves
  const exact = OLMerge.said(raw), to = exact || (hits.some(x => x.ok && !x.g.side) ? null : OLMerge.said(raw, true));
  const meant = to ? meaning(to, pool) : [];
  if (meant.length) {
    const first = new Set(meant);
    const rest = hits.filter(x => x.ok && !first.has(x.g) && !/[+-]\s*$/.test(raw));
    hits.length = 0;
    meant.forEach((g, i) => hits.push({g, score: 1e6 - i, ok: true}));
    hits.push(...rest);
  }
  hits.sort((a,b) => (b.score - a.score) ||
      ((a.g.minPrice==null)-(b.g.minPrice==null)) ||
      ((a.g.minPrice||0) - (b.g.minPrice||0)) ||
      a.g.name.length - b.g.name.length);
  if (!hits.length){
    loose.sort((a,b) => b.score - a.score);
    return {list: loose.filter(x => !x.g.side).slice(0,6), near: [], others: [], fuzzy:true};
  }
  const said = meant.length ? {n: meant.length, many: new Set(meant.map(g => g.base)).size > 1, name: meant[0].name, bases: meant.map(g => g.base)} : null;
  const own = hits.filter(x => !x.g.side);
  let list = own.filter(x => x.ok), near = own.filter(x => !x.ok), others = hits.filter(x => x.g.side && x.ok);
  if (list.length || others.length) {
    if (!list.length) { list = others; others = []; }
    return {list, near: near.slice(0, 30), others, said, fuzzy:false};
  }
  return {list: near.slice(0, 12), near: [], others: [], fuzzy:true};
}

/* "hbsag كمي": the quantitative cards of what was found. With none, the cards that do not say their kind stay; the other kind never does. */
function ofKind(r, type){
  const typed = g => g.type || OLMerge.MEANS[g.base] || '';
  // behind an everyday word ("سكر كمي") only the tests it means count, not every name that holds the word
  const is = x => typed(x.g).includes(type) && (!r.said || r.said.bases.includes(x.g.base)), open = x => !typed(x.g);
  if (r.fuzzy || !r.list.some(x => is(x) || open(x))) return r;
  const list = r.list.some(is) ? r.list.filter(is) : r.list.filter(open), left = new Set(list);
  return {...r, list, near: [...r.list.filter(x => !left.has(x) && open(x)), ...r.near.filter(x => is(x) || open(x))].slice(0, 30), others: r.others.filter(x => is(x) || open(x)),
    said: r.said && {...r.said, n: list.length, many: new Set(list.map(x => x.g.base)).size > 1, name: list[0].g.name}};
}

/* The cards of the tests an everyday word means, in the order of the list; one test's cards by how many labs do it. */
function meaning(to, pool){
  const out = [];
  to.forEach(t => {
    const ws = t.endsWith('*') ? t.slice(0, -1).split(' ') : null;
    const hit = g => !g.kind && g.base && !out.includes(g) && (ws ? ws.every(w => (' ' + g.base + ' ').includes(' ' + w + ' ')) : g.base === t);
    out.push(...pool.filter(hit).sort((a, b) => (b.nPriced - a.nPriced) || (b.nLabs - a.nLabs)));
  });
  return out;
}

/* typo similarity: each query word vs the closest word of the test's names (edit distance with swaps) */
function osa(a, b){
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 3) return 99;
  let p2 = null, p1 = Array.from({length:n+1}, (_, j) => j);
  for (let i = 1; i <= m; i++){
    const c = [i];
    for (let j = 1; j <= n; j++){
      let v = Math.min(p1[j] + 1, c[j-1] + 1, p1[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      if (p2 && i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) v = Math.min(v, p2[j-2] + 1);
      c.push(v);
    }
    p2 = p1; p1 = c;
  }
  return p1[n];
}
function typoSim(qtoks, g){
  if (!qtoks.length) return 0;
  if (!g.fw) g.fw = [...new Set((g.enSearch + ' ' + g.arSearch).split(' ').filter(w => w.length >= 3))];
  let tot = 0;
  for (const q of qtoks){
    let best = 0;
    for (const w of g.fw){
      if (Math.abs(w.length - q.length) > 3) continue;
      const sim = 1 - osa(q, w) / Math.max(q.length, w.length);
      if (sim > best) best = sim;
    }
    tot += best;
  }
  return tot / qtoks.length;
}

/* ---------- prices ---------- */
/* euro public prices (Spanish lab): converted at the Central Bank of Egypt rate below, rounded to 10 EGP */
let EUR_RATE = 58.52, EUR_RATE_DATE = '15 ديسمبر 2026';   // a newer catalog.enc carries its own rate
function eurToEgp(str){
  return String(str).split(/\s*[–-]\s*/).map(v => fmt(Math.round(euroNumber(v) * EUR_RATE / 10) * 10)).join(' – ');
}
function priceText(e){
  const tags = (e.old ? ' <small class="oldtag">سعر قديم</small>' : '') + (e.site ? ' <small class="oldtag">سعر موقع البرج</small>' : '');
  if (e.status === 'موقوف') return 'موقوف' + (e.price != null ? ` <s class="old">كان ${fmt(e.price)} ج.م</s>` : '');
  if (e.price != null) return fmt(e.price) + ' ج.م' + tags;
  if (e.pmin != null && e.pmax != null && e.pmin !== e.pmax) return fmt(e.pmin) + ' - ' + fmt(e.pmax) + ' ج.م' + tags;
  if (e.value != null) return fmt(e.value) + ' ج.م' + tags;
  if (e.eur) return `<span dir="ltr">${esc(e.eur)} €</span> / ${eurToEgp(e.eur)} ج.م <small class="oldtag">سعر قديم</small>`;
  return 'يتم التواصل مع المعمل';
}
function money(n){
  return n == null ? '—' : fmt(n) + ' <small>ج.م</small>';
}
function orangeView(g){
  const priced = (g.orange || []).filter(e => e.price != null);
  if (priced.length) {
    const all = priced.map(e => e.price), low = Math.min(...all), high = Math.max(...all);
    return {
      label: 'سعر أورنج لاب' + ((g.orange || []).some(e => e.match === 'check') ? ' (راجع المطابقة)' : ''),
      value: low, high: high > low ? high : null, kind: 'own'
    };
  }
  const sp = suggestPrice(g);
  if (sp) return {label: 'سعر مقترح لأورنج', value: sp.price, kind: 'suggested', base: sp.base, mult: sp.mult};
  return {label: 'سعر أورنج لاب', value: null, kind: 'none'};
}
/* The cheapest price that can really be used: never from a lab that stopped the test (the details show it as
   "موقوف"), and lab-to-lab prices before the prices some labs publish for the public. */
function lowestPartner(g, lab){
  let best = null;
  (g.lab || []).forEach(l => {
    if (lab && l.lab !== lab) return;
    const e = l.best;
    if (!e) return;
    if (!best || (best.pub && !l.pub) || (best.pub === l.pub && e.value < best.price))
      best = {price: e.value, from: e.price == null, pub: l.pub, lab: l.lab, code: e.code, name: e.name, tag: e.tag, ed: e.ed, old: e.old, site: e.site};
  });
  return best;
}
const listYear = ed => Math.max(0, ...(String(ed || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/\b20\d\d\b/g) || []).map(Number));
const oldList = ed => { const y = listYear(ed); return y && y <= Number(String(S.built).slice(0, 4)) - 2 ? 'قائمة ' + y : ''; };
const priceNote = b => !b ? '' : b.pub ? 'سعر جمهور' : b.old ? 'سعر قديم' : b.site ? 'سعر موقع' : oldList(b.ed);

/* One block for each lab, and inside it one line for each thing the lab really lists: a price keeps its own code,
   sample and time. Two rows are the same line only when the lab gave them one code, or one name and one of them no
   code (the same test in the priced list and in the full list). */
function labLines(g){
  const byLab = new Map();
  g.rows.forEach(r => { if (!byLab.has(r.lab)) byLab.set(r.lab, []); byLab.get(r.lab).push(r); });
  const out = [];
  byLab.forEach((rows, lab) => {
    const lines = [];
    const worth = r => r.price != null || r.price_min != null ? 0 : r.price_eur ? 1 : 2;
    rows.slice().sort((a, b) => worth(a) - worth(b) || (b.code ? 1 : 0) - (a.code ? 1 : 0)).forEach(r => {
      const nm = norm(r.name), code = String(r.code || '').trim();
      const twin = lines.find(l => (code && l.code ? code === l.code : nm === l.nm) && (r.price == null || l.price == null || r.price === l.price)
        && (r.price_min == null || r.price_min === l.pmin) && ((r.status === 'موقوف') === (l.status === 'موقوف') || r.price == null));
      if (twin) {
        twin.code = twin.code || code; twin.sample = twin.sample || r.sample || ''; twin.tat = twin.tat || r.tat || '';
        twin.eur = twin.eur || r.price_eur || '';
        if (r.status === 'موقوف') twin.status = r.status;
        return;
      }
      lines.push({lab, nm, name: r.name || '', code, sample: r.sample || '', tat: r.tat || '', tag: r.tag || '', page: r.page,
        ed: S.listEdition[lab + '|' + r.list] || '', status: r.status || null, desc: r.desc || '', price: r.price, pmin: r.price_min, pmax: r.price_max,
        pnote: r.price_note || '', old: !!r.price_old, site: !!r.price_site, eur: r.price_eur || ''});
    });
    lines.forEach(l => { l.value = l.status === 'موقوف' ? null : l.price != null ? l.price : l.pmin != null ? l.pmin : l.pmax; });
    lines.sort((a, b) => ((a.value == null) - (b.value == null)) || ((a.value || 0) - (b.value || 0)));
    const best = lines[0].value != null ? lines[0] : null;
    out.push({lab, pub: CONSUMER_LABS.has(lab), lines, best, stopped: !best && lines.every(l => l.status === 'موقوف')});
  });
  // lab-to-lab prices from the cheapest, then prices for the public, then labs to call, then stopped
  const rank = l => l.best ? (l.pub ? 1 : 0) : l.stopped ? 3 : 2;
  return out.sort((a, b) => rank(a) - rank(b) || ((a.best ? a.best.value : 0) - (b.best ? b.best.value : 0)) || a.lab.localeCompare(b.lab));
}

/* ---------- contact ---------- */
const KIND = {whatsapp:'واتساب', hotline:'خط ساخن', mobile:'موبايل'};
function telHref(num, kind){
  let d = String(num).replace(/[^\d+]/g, '');
  if (kind === 'whatsapp') {
    d = d.replace(/^\+/, '');
    if (d.startsWith('0')) d = '2' + d;
    return 'https://wa.me/' + d;
  }
  return 'tel:' + d;
}
function numLinks(str, kind){
  return String(str).split('/').map(x => x.trim()).filter(Boolean).map(n =>
    `<a class="tel" dir="ltr" href="${esc(telHref(n, kind))}"${kind==='whatsapp'?' target="_blank" rel="noopener"':''}>${esc(n)}</a>`).join(' · ');
}
/* labs that get the WhatsApp ask-price button; add a lab's id here to turn it on */
const WA_ASK_LABS = new Set(['spain', 'alborg', 'mass']);
function waNumber(lab){
  if (!lab || !WA_ASK_LABS.has(lab.id)) return '';
  if (!lab.contact || !['whatsapp','mobile'].includes(lab.contact_kind)) return '';
  let d = String(lab.contact).split('/')[0].replace(/[^\d+]/g, '').replace(/^\+/, '');
  if (d.startsWith('0')) d = '2' + d;
  return /^20\d{10}$/.test(d) ? d : '';
}
function waButton(lab, e){
  const d = waNumber(lab);
  if (!d) return '';
  const msg = `السلام عليكم، معاكم معمل أورنج لاب. بنستفسر عن سعر تحليل ${e.name}${e.code ? ` (كود ${e.code})` : ''}، وهل متاح عندكم؟`;
  return `<a class="wabtn" href="https://wa.me/${d}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${svg('message-circle',15)} اسأل عن السعر على واتساب</a>`;
}
function contactHtml(lab){
  if (!lab) return '';
  const out = [];
  if (lab.contact) out.push(`<span class="ck">${KIND[lab.contact_kind] || 'تواصل'}:</span> ${numLinks(lab.contact, lab.contact_kind)}`);
  if (lab.hotline) out.push(`<span class="ck">خط ساخن:</span> ${numLinks(lab.hotline, 'hotline')}`);
  return out.join(' <span class="sep">|</span> ');
}

/* ---------- orange reference ---------- */
/* suggested Orange price: cheapest partner lab-to-lab price x multiplier, rounded to 50 EGP */
const CONSUMER_LABS = new Set(['Generations Genetics', 'معمل مصر', 'Hassan Health']);
function suggestPrice(g){
  if ((g.orange || []).some(e => e.price != null)) return null;
  const best = lowestPartner(g);
  if (!best || best.pub) return null;
  const b = best.price, m = b < 500 ? 3 : (b <= 2000 ? 2.5 : 2);
  return {price: Math.max(50, Math.round(b * m / 50) * 50), base: b, mult: m, lab: best.lab, code: best.code, name: best.name, old: best.old, site: best.site};
}
function pair(k, v){
  return `<span class="pair"><i class="k">${k}</i><b dir="ltr">${esc(v)}</b></span>`;
}
function suggestBlock(g){
  const sp = suggestPrice(g);
  if (!sp) return '';
  const det = [pair('على أساس', sp.lab + ' ' + fmt(sp.base) + ' ج.م' + (sp.old ? ' (سعر قديم)' : '') + (sp.site ? ' (سعر موقع البرج)' : '') + ' × ' + sp.mult)];
  if (norm(sp.name) !== g.nameN) det.push(`<span class="oname" dir="ltr">${esc(sp.name)}</span>`);
  if (sp.code) det.push(pair('كود', sp.code));
  return `<div class="oref sugg"><div class="orow">
      <div class="olabel">سعر مقترح لأورنج (بدون خصم)</div>
      <div class="oprice">${fmt(sp.price)} ج.م</div>
      <div class="det">${det.join('')}</div>
    </div></div>`;
}
function orangeBlock(g){
  if (!g.orange || !g.orange.length) return suggestBlock(g);
  const lines = g.orange.map(e => {
    const det = [];
    if (norm(e.name) !== g.nameN) det.push(`<span class="oname" dir="ltr">${esc(e.name)}</span>`);
    if (e.sample) det.push(pair('عينة', e.sample));
    if (e.tat) det.push(pair('مدة', e.tat));
    if (e.match === 'check') det.push('<span class="badge warnb">مطابقة تقريبية – راجعها</span>');
    return `<div class="orow">
      <div class="olabel">سعر أورنج لاب</div>
      <div class="oprice${e.price==null?' none':''}">${e.price != null ? fmt(e.price) + ' ج.م' : 'من غير سعر في قائمتك'}</div>
      ${det.length ? `<div class="det">${det.join('')}</div>` : ''}
    </div>`;
  }).join('');
  return `<div class="oref">${lines}</div>` + suggestBlock(g);
}

/* ---------- card visuals ---------- */
const ICON_RULES = [
  [/cbc|hemogram|platelet|hemoglobin|hgb|esr|دم|صورة دم|ferritin|iron|حديد/i, 'droplets'],
  [/hormone|هرمون|tsh|t3|t4|testosteron|prolactin|\bfsh\b|\blh\b|estradiol|cortisol|insulin|hba1c|سكر/i, 'activity'],
  [/pcr|dna|genetic|جين|جيني|فيروس|virus|hpv|hbv|hcv|hiv/i, 'dna'],
  [/vitamin|فيتامين|\bd3\b|b12|calcium|كالسيوم/i, 'sun'],
  [/urine|stool|بول|براز/i, 'test-tube-diagonal']
];
function iconName(g){
  const hay = (g.name + ' ' + (g.nameAr || '') + ' ' + g.rows.map(r => (r.category || '') + ' ' + (r.name_ar || '')).join(' '));
  for (const rule of ICON_RULES) if (rule[0].test(hay)) return rule[1];
  return 'microscope';
}
function iconIdx(g){
  let h = 0;
  for (let i = 0; i < g.id.length; i++) h = (h * 31 + g.id.charCodeAt(i)) >>> 0;
  return h % 6;
}
function labCountText(g){
  const n = g.nPriced, rest = g.nLabs - n, word = k => k + (k > 2 && k < 11 ? ' معامل' : ' معمل');
  if (!g.nLabs) return 'أورنج فقط';
  if (!n) return word(g.nLabs) + ' من غير سعر';
  return word(n) + ' بسعر' + (rest ? ` · ${rest} تواصل` : '');
}
const KIND_LABEL = {stain: 'باثولوجي', vet: 'بيطري', food: 'أغذية ومياه', contract: 'كود تعاقد'};
function todayAr(){
  try { return new Date().toLocaleDateString('ar-EG', {day:'numeric', month:'long', year:'numeric'}); }
  catch { return ''; }
}

/* ---------- cards ---------- */
/* The card answers the question by itself: every lab that does the test and its price, the cheapest first. */
const CARD_LABS = 5;
function card(g){
  const p = orangeView(g);
  const only = labById(S.lab);
  const labs = only ? g.lab.filter(l => l.lab === only.name_ar) : g.lab;
  const cheapest = lowestPartner(g, only && only.name_ar);
  const arName = (g.nameAr && norm(g.nameAr) !== norm(g.name)) ? g.nameAr : '';
  const saved = S.fav.has(g.id);
  const priced = labs.filter(l => l.best), rest = labs.filter(l => !l.best && !l.stopped);
  const rows = priced.slice(0, priced.length === CARD_LABS + 1 ? CARD_LABS + 1 : CARD_LABS).map(l => {
    const top = cheapest && l.lab === cheapest.lab, more = l.lines.filter(x => x.value != null).length - 1;
    const note = priceNote({pub: l.pub, old: l.best.old, site: l.best.site, ed: l.best.ed});
    return `<li${top ? ' class="top"' : ''}><span>${esc(l.lab)}${top && priced.length > 1 ? '<i class="low">الأقل</i>' : ''}${note ? `<i class="nt">${note}</i>` : ''}</span>
      <b>${more > 0 || l.best.price == null ? 'من ' : ''}${fmt(l.best.value)}</b></li>`;
  }).join('');
  const hidden = priced.length - (rows.match(/<li/g) || []).length;
  const foot = [hidden > 0 ? `+${hidden} معامل بسعر` : '', rest.length ? `${rest.length} بالتواصل` : ''].filter(Boolean).join(' · ');
  return `<article class="card" data-gid="${esc(g.id)}" tabindex="0" role="button" aria-label="${esc(g.name)}">
    <div class="head">
      <span class="badge color${iconIdx(g)}">${svg(iconName(g), 24, 1.85)}</span>
      <div class="names">
        <h3 dir="auto" title="${esc(g.name)}">${esc(g.name)}${g.kind ? `<span class="badge kind">${KIND_LABEL[g.kind]}</span>` : ''}${g.type || g.kin.length ? `<span class="badge kind">${typeName(g)}</span>` : ''}${g.lab.length && g.lab.every(l => l.stopped) ? '<span class="badge susp">موقوف</span>' : ''}</h3>
        <p title="${esc(arName)}">${esc(arName) || '&nbsp;'}</p>
      </div>
      <button class="heart${saved ? ' saved' : ''}" data-fav="${esc(g.id)}" aria-pressed="${saved}"
              aria-label="المفضلة ${esc(g.name)}">${svg('heart', 21)}</button>
    </div>
    <div class="own"><span>${p.label}</span><strong>${p.high ? fmt(p.value) + ' - ' : ''}${money(p.high || p.value)}</strong></div>
    ${rows ? `<ul class="labs">${rows}</ul>` : `<p class="nolabs">${labs.length ? 'مفيش سعر منشور. يتم التواصل مع المعمل.' : 'مفيش معمل شريك بيعمله في القوائم.'}</p>`}
    ${kinLine(g)}
    <div class="bottom">
      <span>${foot || svg('building-complex', 17) + labCountText(g)}</span>
      <button data-open="${esc(g.id)}">الأكواد والعينة ${svg('arrow-left', 18)}</button>
    </div>
  </article>`;
}

/* ---------- details / print sheet ---------- */
function lineHtml(g, l, e, head){
  const det = [];
  if (e.tag) det.push(`<span class="mtag">${esc(e.tag)}</span>`);
  if (e.desc) det.push(`<span class="pnote">${esc(e.desc)}</span>`);
  if (e.code) det.push(pair('كود', e.code));
  if (e.sample) det.push(pair('عينة', e.sample));
  if (e.tat) det.push(pair('مدة', e.tat));
  if (e.page) det.push(pair('ص', e.page));
  if (e.pnote) det.push(`<span class="pnote">${esc(e.pnote)}</span>`);
  if (e.eur && e.price == null && e.status !== 'موقوف') det.push(`<span class="pnote">سعر للجمهور في إسبانيا باليورو (شامل الضريبة)، مش سعر لاب تو لاب. اليورو = ${EUR_RATE} ج${EUR_RATE_DATE ? ' بتاريخ ' + EUR_RATE_DATE : ''} (البنك المركزي)</span>`);
  if (e.value == null && !e.eur && e.status !== 'موقوف') { const w = waButton(S.labContact[l.lab], e); if (w) det.push(w); }
  return `<div class="line">
      ${head || `<div class="lname" dir="auto">${esc(e.name)}</div>`}
      <div class="price${e.value == null && !e.eur ? ' none' : ''}${e.status === 'موقوف' ? ' susp' : ''}">${priceText(e)}</div>
      ${det.length ? `<div class="det">${det.join('')}</div>` : ''}
    </div>`;
}

function detailsHtml(g){
  const p = orangeView(g);
  const only = labById(S.lab);
  const low = lowestPartner(g, only && only.name_ar);
  const labs = only ? g.lab.filter(l => l.lab === only.name_ar) : g.lab;
  const body = labs.map(l => {
    // when the lab has a price, its other names without a price are only codes: keep them on one small line
    const main = l.best ? l.lines.filter(e => e.value != null || e.eur || e.status === 'موقوف') : l.lines;
    const extra = l.lines.filter(e => !main.includes(e));
    const ed = [...new Set(main.map(e => e.ed).filter(Boolean))];
    const c = !l.best && !l.stopped ? contactHtml(S.labContact[l.lab]) : '';
    const top = low && l.lab === low.lab && labs.filter(x => x.best).length > 1;
    const title = `<div class="labname">${esc(l.lab)}${top ? '<i class="low">الأقل</i>' : ''}${l.pub ? '<i class="nt">سعر جمهور، مش لاب تو لاب</i>' : ''}${ed.length ? `<span class="ed">قائمة ${esc(ed.join('، '))}</span>` : ''}${l.stopped ? '<span class="badge susp">موقوف</span>' : ''}</div>`;
    // one line under the card's own name: the lab and its price sit on one row
    const plain = main.length === 1 && norm(main[0].name) === g.nameN;
    return `<div class="labrow${top ? ' top' : ''}">
      ${plain ? '' : title}
      ${main.map(e => lineHtml(g, l, e, plain ? title : '')).join('')}
      ${extra.length ? `<p class="xcodes">من غير سعر في القائمة: ${extra.map(e => `<bdi dir="ltr">${esc(e.name)}${e.code ? ' (' + esc(e.code) + ')' : ''}</bdi>`).join('، ')}</p>` : ''}
      ${S.labNote[l.lab] ? `<p class="xcodes">${esc(S.labNote[l.lab])}</p>` : ''}
      ${c ? `<div class="det"><span class="contact">${c}</span></div>` : ''}
    </div>`;
  }).join('');

  const ar = (g.nameAr && norm(g.nameAr) !== norm(g.name)) ? `<p class="sheetAr">${esc(g.nameAr)}</p>` : '';
  const main = p.kind === 'suggested' ? 'السعر المقترح' : 'سعر أورنج';
  let diff = '';
  if (p.value && low && !p.high) {
    const pct = Math.round(Math.abs(low.price / p.value - 1) * 100);
    diff = !pct ? `أقل سعر معمل زي ${main}` : low.price < p.value ? `أقل سعر معمل أقل من ${main} بـ ${pct}%` : `أقل سعر معمل أعلى من ${main} بـ ${pct}%`;
  }
  const priced = labs.filter(l => l.best).length, call = labs.length - priced;
  return `<div class="sheet-brand">
      <span class="logo sm">${svg('flask-conical', 22, 2.2)}</span>
      <div class="sb-text"><b>أورنج لاب</b><small>بطاقة تحليل وأسعار المعامل · Lab to Lab</small></div>
      <div class="sb-date">الأسعار بتاريخ ${esc(dateAr(S.built))}<small>بالجنيه المصري</small></div>
    </div>
    <div class="sheet-title">
      <h2 dir="auto">${esc(g.name)}</h2>
      ${ar}
      ${g.kind ? `<p class="kindnote">${{stain:'صبغة باثولوجي على عينة نسيج، مش تحليل دم.', vet:'تحليل بيطري، مش للمرضى.', food:'تحليل أغذية أو مياه، مش للمرضى.', contract:'كود خاص بتعاقد أو بحث عند المعمل. راجع المعمل قبل ما تستخدمه.'}[g.kind]}</p>` : ''}
      ${kinLine(g, true)}
    </div>
    <div class="sheet-hero">
      <div class="sh-main">
        <span>${p.label}</span>
        <strong>${p.high ? fmt(p.value) + ' - ' : ''}${money(p.high || p.value)}</strong>
        ${diff ? `<small>${diff}</small>` : ''}
      </div>
      <div class="sh-min"><span>أقل سعر معمل${low ? ': ' + esc(low.lab) : ''}${priceNote(low) ? ` (${priceNote(low)})` : ''}</span><strong>${low && low.from ? 'من ' : ''}${money(low ? low.price : null)}</strong>${low && norm(low.name) !== g.nameN ? `<small dir="auto">${esc(low.name)}</small>` : ''}</div>
    </div>
    ${orangeBlock(g)}
    <h3 class="rowshead">${labs.length ? `أسعار المعامل: ${priced} بسعر${call ? ` و${call} من غير سعر` : ''}${only && g.nLabs > labs.length ? ` (من ${g.nLabs} معامل، ومختار ${esc(only.name_ar)} بس)` : ''}` : 'لا توجد أسعار للمعامل الشريكة'}</h3>
    ${body || '<p class="muted">لا توجد أسعار منشورة لهذا التحليل.</p>'}
    <p class="sheet-foot">الأسعار من قوائم المعامل بتاريخ ${esc(dateAr(S.built))} · اتطبعت ${todayAr()} · للاستخدام الداخلي</p>`;
}

function openModal(g){
  if (!g) return;
  S.open = g;
  $('mslot').innerHTML = `<span class="badge color${iconIdx(g)}">${svg(iconName(g), 26, 1.85)}</span>
    <div class="names"><h2 dir="auto">${esc(g.name)}</h2><p>${esc(g.nameAr || '')}</p></div>`;
  $('sheet').innerHTML = detailsHtml(g);
  $('favbtn2').textContent = S.fav.has(g.id) ? 'إزالة من المفضلة' : 'حفظ في المفضلة';
  $('favbtn2').classList.toggle('saved', S.fav.has(g.id));
  const dlg = $('modal');
  if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); }
  else dlg.setAttribute('open', '');
}
function closeModal(){
  const dlg = $('modal');
  if (typeof dlg.close === 'function') dlg.close();
  else dlg.removeAttribute('open');
  S.open = null;
}

/* ---------- render ---------- */
function titleFor(){
  if (S.view === 'own') return 'قائمة أورنج';
  if (S.view === 'fav') return 'المفضلة';
  if (S.q.trim()) return 'نتائج البحث';
  const l = labById(S.lab);
  return l ? l.name_ar : 'جميع التحاليل';
}
function emptyHtml(text, withButton){
  return `<div class="empty">${svg('sliders-horizontal', 26)}<p>${esc(text)}</p>
    ${withButton ? '<button type="button" data-reset="1">عرض جميع التحاليل</button>' : ''}</div>`;
}

function render(){
  // one place for the lab buttons: going home cleared the filter but left the old lab marked
  [...$('labs').children].forEach(c => c.setAttribute('aria-pressed', String((c.dataset.lab || '') === S.lab)));
  const isLabs = S.view === 'labs';
  const paid = S.labs.filter(l => l.rows > 0).length;
  [...document.querySelectorAll('#nav button')].forEach(b => b.classList.toggle('active', b.dataset.view === S.view));
  $('favn').textContent = fmt(S.fav.size);
  $('favbtn').classList.toggle('chosen', S.view === 'fav');
  $('labs').hidden = isLabs;
  $('quick').hidden = isLabs;
  document.querySelector('.controls').hidden = isLabs;
  $('h1').innerHTML = isLabs ? 'دليل <span>المعامل</span>' : 'دليل أسعار <span>التحاليل</span>';
  $('herop').textContent = isLabs
    ? 'بيانات التواصل وقوائم التحاليل للمعامل الشريكة'
    : `ابحث عن أي تحليل وقارن الأسعار بين ${paid} معمل في مكان واحد`;
  $('q').placeholder = isLabs ? 'ابحث باسم المعمل...' : 'ابحث باسم التحليل، الاختصار أو الكود...';
  $('labinfo').hidden = true;
  if (isLabs) return renderLabs();

  const activeLab = labById(S.lab);
  if (activeLab && !activeLab.rows){
    $('results').innerHTML = '';
    $('more').hidden = true;
    $('status').hidden = true;
    $('viewtitle').textContent = activeLab.name_ar;
    $('viewcount').textContent = 'تواصل';
    $('labinfo').hidden = false;
    $('labinfo').innerHTML = `<h3>${esc(activeLab.name_ar)}</h3>
      ${activeLab.note ? `<p>${esc(activeLab.note)}</p>` : ''}
      <p>لا توجد قائمة أسعار لاب تو لاب لهذا المعمل — يتم التواصل مع المعمل.</p>
      ${contactHtml(activeLab) ? `<p>${contactHtml(activeLab)}</p>` : '<p>لا يوجد رقم منشور.</p>'}`;
    return;
  }

  document.body.classList.toggle('searching', !!S.q.trim());
  const pool = poolForView();
  const {list, near, others, said, fuzzy} = searchGroups(pool);
  const sorted = S.sort ? sortList(list) : list;
  S.lastList = sorted;
  const total = sorted.length;
  const page = sorted.slice(0, S.shown || S.page);
  $('viewtitle').textContent = titleFor();
  $('viewcount').textContent = fmt(total);
  const asked = norm(S.q).replace(/^(?:تحليل|تحاليل|اختبار|فحص) (?=.)| tests?$/g, '');
  let note = (fuzzy && total) ? 'مفيش تحليل بالاسم ده بالظبط في القوائم. دي أقرب أسماء، راجعها قبل ما تختار:'
    : (total === 0 ? (S.view === 'fav' && !S.fav.size ? 'لسه مفيش تحاليل في المفضلة.' : 'لا نتائج مطابقة.') : '');
  if (!note && OLMerge.NOTES[asked]) note = OLMerge.NOTES[asked];
  if (!note && said) note = said.many && !/[+-]\s*$/.test(S.q) ? `"${S.q.trim()}" اسم دارج، ودي التحاليل اللي بتتطلب بيه. راجع المطلوب قبل ما تختار.` : `"${S.q.trim()}" يعني ${said.name}.`;
  if (S.view === 'fav' && S.lostFav) note = (note ? note + ' ' : '') + `${S.lostFav} من المفضلة اتغير اسمه في آخر تحديث للأسعار، دوّر عليه واحفظه تاني.`;
  $('status').hidden = !note;
  $('status').textContent = note;
  $('results').className = 'grid' + (S.listMode ? ' list' : '');
  const fold = (key, items, open, closed) => !items.length ? '' :
    `<div class="fold"><button type="button" data-fold="${key}" aria-expanded="${S[key]}">${S[key] ? open : closed} ${svg('chevron-down', 16)}</button></div>` +
    (S[key] ? items.slice(0, 60).map(x => card(x.g)).join('') : '');
  const tail = total <= page.length && !fuzzy && S.view !== 'fav' ?
    (asked ? fold('near', near, 'إخفاء الأسماء القريبة', `أسماء قريبة من "${esc(S.q.trim())}"`) : '') +
    fold('others', asked || S.lab ? others : [], 'إخفاء الباثولوجي والبيطري والأغذية والتعاقدات', `باثولوجي وبيطري وأغذية وأكواد تعاقد (${others.length})`) : '';
  $('results').innerHTML = page.map(x => card(x.g)).join('') + tail ||
    emptyHtml(S.view === 'fav' ? 'لسه مفيش تحاليل مفضلة. اضغط على القلب لحفظ تحليل.' : 'جرّب كلمة أقصر، أو جزء من الاسم بالعربي أو الإنجليزي.', true);
  $('more').hidden = fuzzy || total <= page.length;
}

function sortList(list){
  const arr = list.slice();
  if (S.sort === 'az') arr.sort((a,b) => a.g.name.localeCompare(b.g.name));
  else if (S.sort === 'low' || S.sort === 'lab') arr.sort((a,b) => {
    const val = g => S.sort === 'lab' ? g.minPrice : (o => o.kind === 'own' ? o.value : null)(orangeView(g));
    const pa = val(a.g), pb = val(b.g);
    if (pa == null && pb == null) return a.g.name.localeCompare(b.g.name);
    if (pa == null) return 1;
    if (pb == null) return -1;
    return pa - pb;
  });
  return arr;
}

function renderLabs(){
  const term = norm(S.q);
  const list = S.labs.filter(l => l.rows > 0 || !l.has_prices);
  const partners = list.filter(l => !term || norm(l.name_ar + ' ' + (l.name_en || '')).indexOf(term) >= 0);
  $('viewtitle').textContent = 'المعامل الشريكة';
  $('viewcount').textContent = fmt(partners.length);
  $('status').hidden = true;
  $('more').hidden = true;
  $('results').className = 'grid';
  $('results').innerHTML = partners.map(l => `<article class="labCard">
      <h3>${esc(l.name_ar)}</h3>
      <p>${l.rows ? fmt(l.rows) + ' سعر منشور' : 'لا توجد قائمة أسعار منشورة'}</p>
      ${contactHtml(l) ? `<div class="contacts">${contactHtml(l)}</div>` : '<div class="contacts muted">لا يوجد رقم منشور</div>'}
      ${l.note ? `<p class="note">${esc(l.note)}</p>` : ''}
      <button type="button" data-lab-open="${esc(l.id)}">${l.rows ? 'عرض التحاليل' : 'بيانات التواصل'} ${svg('arrow-left', 17)}</button>
    </article>`).join('') || emptyHtml('لا توجد معامل مطابقة', false);
}

/* ---------- events ---------- */
let tmr = null;
$('q').addEventListener('input', e => {
  const v = e.target.value;
  $('clear').hidden = v.length === 0;
  clearTimeout(tmr);
  tmr = setTimeout(() => { S.q = v; S.shown = S.page; S.near = S.others = false; render(); }, 130);
});
$('clear').addEventListener('click', () => {
  $('q').value = ''; S.q = ''; S.shown = S.page;
  $('clear').hidden = true; render(); $('q').focus();
});
$('searchform').addEventListener('submit', e => {
  e.preventDefault();
  S.q = $('q').value; S.shown = S.page; render();
});
$('morebtn').addEventListener('click', () => { S.shown = (S.shown || S.page) + S.page; render(); });
$('sort').addEventListener('change', e => { S.sort = e.target.value; S.shown = S.page; render(); });
$('gridbtn').addEventListener('click', () => { S.listMode = false; $('gridbtn').classList.add('on'); $('listbtn').classList.remove('on'); render(); });
$('listbtn').addEventListener('click', () => { S.listMode = true; $('listbtn').classList.add('on'); $('gridbtn').classList.remove('on'); render(); });

$('nav').addEventListener('click', e => {
  const b = e.target.closest('button[data-view]');
  if (!b) return;
  S.view = b.dataset.view; S.q = ''; S.lab = ''; S.sort = ''; S.shown = S.page;
  $('q').value = ''; $('clear').hidden = true; $('sort').value = '';
  render();
  window.scrollTo({top:0, behavior:'smooth'});
});
$('brand').addEventListener('click', () => { S.view = 'all'; S.q = ''; S.lab = ''; S.shown = S.page; $('q').value = ''; $('clear').hidden = true; render(); });
$('favbtn').addEventListener('click', () => {
  S.view = S.view === 'fav' ? 'all' : 'fav'; S.lab = ''; S.q = ''; S.shown = S.page; $('q').value = ''; $('clear').hidden = true; render();
});

function toggleFav(id){
  if (S.fav.has(id)) S.fav.delete(id); else S.fav.add(id);
  saveFavourites();
  if (S.open && S.open.id === id) {
    $('favbtn2').textContent = S.fav.has(id) ? 'إزالة من المفضلة' : 'حفظ في المفضلة';
    $('favbtn2').classList.toggle('saved', S.fav.has(id));
  }
  render();
  if (S.open && S.open.id === id) $('mslot').scrollTop = 0;
}

$('lockbtn').addEventListener('click', lockNow);
$('results').addEventListener('click', e => {
  const fold = e.target.closest('[data-fold]');
  if (fold){ S[fold.dataset.fold] = !S[fold.dataset.fold]; render(); return; }
  const fav = e.target.closest('[data-fav]');
  if (fav){ e.stopPropagation(); toggleFav(fav.dataset.fav); return; }
  const labOpen = e.target.closest('[data-lab-open]');
  if (labOpen){
    // the lab's name was typed to find the lab, not a test
    S.lab = labOpen.dataset.labOpen; S.view = 'all'; S.shown = S.page; S.q = ''; $('q').value = ''; $('clear').hidden = true;
    render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if (e.target.closest('[data-reset]')){
    S.view = 'all'; S.q = ''; S.lab = ''; S.shown = S.page; $('q').value = ''; $('clear').hidden = true; render(); return;
  }
  const openBtn = e.target.closest('[data-open]');
  const cardEl = e.target.closest('.card');
  if (openBtn) return openModal(S.byId.get(openBtn.dataset.open));
  if (cardEl) return openModal(S.byId.get(cardEl.dataset.gid));
});
$('results').addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const cardEl = e.target.closest('.card');
  if (!cardEl || e.target.closest('button')) return;
  e.preventDefault();
  openModal(S.byId.get(cardEl.dataset.gid));
});
$('closebtn').addEventListener('click', closeModal);
$('printbtn').addEventListener('click', () => window.print());
$('favbtn2').addEventListener('click', () => { if (S.open) toggleFav(S.open.id); });
$('modal').addEventListener('click', e => { if (e.target === $('modal')) closeModal(); });
$('modal').addEventListener('cancel', e => { e.preventDefault(); closeModal(); });

/* ---------- static slots ---------- */
(function fillIcons(){
  const set = (id, name, size, sw) => { const el = $(id); if (el) el.innerHTML = svg(name, size || 20, sw); };
  set('ni-all', 'layout-grid', 19);
  set('ni-own', 'list', 19);
  set('ni-labs', 'building-complex', 19);
  set('ni-fav', 'heart', 19);
  set('lockbtn', 'lock', 18);
  set('si-search', 'search', 23);
  set('ci-sort', 'arrow-down-wide-narrow', 18);
  set('cd-sort', 'chevron-down', 15);
  set('gridbtn', 'layout-grid', 19);
  set('listbtn', 'list', 21);
  set('closebtn', 'x', 20);
  set('clear', 'x', 18);
  const brand = $('brandlogo'); if (brand) brand.innerHTML = svg('flask-conical', 30, 2.4) + '<i></i>';
  const ul = $('unlocklogo'); if (ul) ul.innerHTML = svg('flask-conical', 26, 2.2);
  const pb = $('printbtn'); if (pb) pb.innerHTML = svg('printer', 17) + ' طباعة البطاقة';
  const quick = $('quick');
  if (quick) ['CBC', 'HbA1c', 'TSH', 'Vitamin D', 'Ferritin'].forEach(term => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = term;
    b.addEventListener('click', () => {
      $('q').value = term; S.q = term; S.shown = S.page; $('clear').hidden = false;
      render(); $('q').focus();
    });
    quick.appendChild(b);
  });
})();
