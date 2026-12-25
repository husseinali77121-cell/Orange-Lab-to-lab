'use strict';
const ASSET_V = '20261225a';

/* ---------- icons (lucide, inlined) ---------- */
const ICONS = {"flask-conical":[["path",{"d":"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{"d":"M6.453 15h11.094"}],["path",{"d":"M8.5 2h7"}]],"search":[["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"building-complex":[["path",{"d":"M10 12h4"}],["path",{"d":"M10 8h4"}],["path",{"d":"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{"d":"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{"d":"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]],"arrow-left":[["path",{"d":"m12 19-7-7 7-7"}],["path",{"d":"M19 12H5"}]],"heart":[["path",{"d":"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]],"layout-grid":[["rect",{"width":"7","height":"7","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"14","rx":"1"}],["rect",{"width":"7","height":"7","x":"3","y":"14","rx":"1"}]],"list":[["path",{"d":"M3 5h.01"}],["path",{"d":"M3 12h.01"}],["path",{"d":"M3 19h.01"}],["path",{"d":"M8 5h13"}],["path",{"d":"M8 12h13"}],["path",{"d":"M8 19h13"}]],"arrow-down-wide-narrow":[["path",{"d":"m3 16 4 4 4-4"}],["path",{"d":"M7 20V4"}],["path",{"d":"M11 4h10"}],["path",{"d":"M11 8h7"}],["path",{"d":"M11 12h4"}]],"chevron-down":[["path",{"d":"m6 9 6 6 6-6"}]],"chevron-left":[["path",{"d":"m15 18-6-6 6-6"}]],"chevron-right":[["path",{"d":"m9 18 6-6-6-6"}]],"phone":[["path",{"d":"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]],"message-circle":[["path",{"d":"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]],"sliders-horizontal":[["path",{"d":"M10 5H3"}],["path",{"d":"M12 19H3"}],["path",{"d":"M14 3v4"}],["path",{"d":"M16 17v4"}],["path",{"d":"M21 12h-9"}],["path",{"d":"M21 19h-5"}],["path",{"d":"M21 5h-7"}],["path",{"d":"M8 10v4"}],["path",{"d":"M8 12H3"}]],"test-tube-diagonal":[["path",{"d":"M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01 2.83 2.83 0 0 1 0-4L17 3"}],["path",{"d":"m16 2 6 6"}],["path",{"d":"M12 16H4"}]],"droplets":[["path",{"d":"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"}],["path",{"d":"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]],"activity":[["path",{"d":"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]],"dna":[["path",{"d":"m10 16 1.5 1.5"}],["path",{"d":"m14 8-1.5-1.5"}],["path",{"d":"M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"}],["path",{"d":"m16.5 10.5 1 1"}],["path",{"d":"m17 6-2.891-2.891"}],["path",{"d":"M2 15c6.667-6 13.333 0 20-6"}],["path",{"d":"m20 9 .891.891"}],["path",{"d":"M3.109 14.109 4 15"}],["path",{"d":"m6.5 12.5 1 1"}],["path",{"d":"m7 18 2.891 2.891"}],["path",{"d":"M9 22c1.798-1.998 2.518-3.995 2.807-5.993"}]],"sun":[["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]],"microscope":[["path",{"d":"M6 18h8"}],["path",{"d":"M3 22h18"}],["path",{"d":"M14 22a7 7 0 1 0 0-14h-1"}],["path",{"d":"M9 14h2"}],["path",{"d":"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"}],["path",{"d":"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"}]],"printer":[["path",{"d":"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{"d":"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{"x":"6","y":"14","width":"12","height":"8","rx":"1"}]],"ban":[["circle",{"cx":"12","cy":"12","r":"10"}],["path",{"d":"M4.929 4.929 19.07 19.071"}]]};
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
  shown:0, page:24, fav:new Set(), open:null, listEdition:{}
};
const $ = id => document.getElementById(id);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/* ---------- load: unlock, then decrypt in memory ---------- */
const b64 = (value) => Uint8Array.from(atob(value), (c) => c.charCodeAt(0));

async function deriveKey(passphrase, salt, iterations) {
  const base = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
}

/* The published file is one AES-GCM ciphertext. Nothing readable is in it: not
   the prices, not the laboratory numbers, not Orange Lab's own list. */
async function decryptCatalogue(envelope, passphrase) {
  const key = await deriveKey(passphrase, b64(envelope.salt), envelope.iterations);
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: b64(envelope.iv) }, key, b64(envelope.data));
  const stream = new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'));
  return JSON.parse(await new Response(stream).text());
}

function start({ data: rows, labs, orange, abbreviations: abbr, titles }) {
  S.rows = rows; S.labs = labs; S.orange = orange || []; S.titles = titles || {};
  S.abbr = new Map();
  Object.entries(abbr || {}).forEach(([k, v]) => {
    const ex = [v && v.en, v && v.ar].filter(Boolean).map(norm).filter(Boolean);
    if (ex.length) S.abbr.set(norm(k), ex);
  });
  S.labContact = {};
  labs.forEach(l => { S.labContact[l.name_ar] = l; });
  labs.forEach(l => (l.lists||[]).forEach(li => { S.listEdition[l.name_ar + '|' + li.name] = li.edition || ''; }));
  S.labNote = {};
  labs.forEach(l => { if (l.note) S.labNote[l.name_ar] = l.note; });

  buildGroups();
  loadFavourites();
  buildChips();
  const paid = labs.filter(l => l.rows > 0).length;
  $('sub').textContent = `${fmt(rows.length)} سطر سعر · ${fmt(S.groups.length)} تحليل · ${paid} معمل` +
    (S.orange.length ? ` · قائمة أورنج ${fmt(S.orange.length)} تحليل` : '');
  $('foot').textContent = 'تم بناء الملف من قوائم ' + paid + ' معمل. اللي من غير سعر: يتم التواصل مع المعمل.';
  let hash = '';
  try { hash = decodeURIComponent(location.hash || ''); } catch {}   // a cut link must not stop the page
  const m = hash.match(/^#q=(.*)$/);
  if (m){ $('q').value = m[1]; S.q = m[1]; $('clear').hidden = false; }
  render();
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

async function unlock(envelope, passphrase) {
  const payload = await decryptCatalogue(envelope, passphrase);
  sessionStorage.setItem('ol-pass', passphrase);
  $('unlock').hidden = true;
  document.body.classList.remove('locked');
  // Past this point the password was right: a fault in the data must not be called a wrong password.
  try { start(payload); }
  catch (error) { console.error(error); fatal('كلمة المرور صحيحة، بس فيه مشكلة في بيانات الأسعار نفسها.'); }
}

/* Favourites used to be stored by position in the list (k12, r40), so the next price update would have
   turned them into other tests. They are stored by the test itself now; the old ones are converted once. */
function loadFavourites(){
  try {
    const saved = localStorage.getItem('ol-fav2');
    if (saved) { S.fav = new Set(JSON.parse(saved)); return; }
    const byOld = new Map(S.groups.map(g => [g.oldId, g.id]));
    S.fav = new Set(JSON.parse(localStorage.getItem('ol-fav') || '[]').map(id => byOld.get(id)).filter(Boolean));
    saveFavourites();
  } catch { S.fav = new Set(); }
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

  const remembered = sessionStorage.getItem('ol-pass');
  if (remembered) {
    try { await unlock(envelope, remembered); return; }
    catch { sessionStorage.removeItem('ol-pass'); }
  }

  showUnlock('');
  $('unlockform').addEventListener('submit', async (event) => {
    event.preventDefault();
    const passphrase = $('pass').value;
    if (!passphrase) return;
    $('unlockgo').disabled = true;
    $('unlockerr').hidden = true;
    try {
      await unlock(envelope, passphrase);
    } catch (error) {
      console.error(error);
      sessionStorage.removeItem('ol-pass');
      $('unlockgo').disabled = false;
      $('unlockerr').textContent = unlockError(error);
      $('unlockerr').hidden = false;
      $('pass').select();
    }
  });
})();

/* ---------- groups ---------- */
function buildGroups(){
  const byKey = new Map();
  const groups = [], used = new Map();
  const uniqueId = id => { const n = (used.get(id) || 0) + 1; used.set(id, n); return n > 1 ? id + '#' + n : id; };
  S.rows.forEach((row, i) => {
    const k = row.key;
    let g;
    if (k) {
      g = byKey.get(k);
      if (!g) { g = {oldId:'k'+byKey.size, id:'k:'+k, key:k, rows:[], names:new Map()}; byKey.set(k,g); groups.push(g); }
    } else {
      g = {oldId:'r'+i, id:uniqueId('r:'+norm([row.lab, row.code, row.name].join(' '))), key:null, rows:[], names:new Map()};
      groups.push(g);
    }
    g.rows.push(row);
    const nm = row.name || '';
    g.names.set(nm, (g.names.get(nm)||0) + 1);
  });

  const orangeByKey = new Map();
  S.orange.forEach((e, i) => {
    e.idx = i;
    if (e.keys && e.keys.length) {
      e.keys.forEach(k => { if (!orangeByKey.has(k)) orangeByKey.set(k, []); orangeByKey.get(k).push(e); });
    } else {
      groups.push({oldId:'o'+i, id:uniqueId('o:'+norm(e.name)), key:null, rows:[], names:new Map([[e.name,1]]), orangeOnly:true, entry:e});
    }
  });
  groups.forEach(g => {
    g.orange = g.orangeOnly ? [g.entry]
      : (g.key && orangeByKey.has(g.key) ? orangeByKey.get(g.key) : []);
  });

  groups.forEach(g => {
    let best = '', bc = -1;
    g.names.forEach((c, n) => {
      if (c > bc || (c === bc && n.length < best.length)) { best = n; bc = c; }
    });
    const t = g.key && S.titles && S.titles[g.key];
    if (t && t.n) best = t.n;
    g.name = best;
    g.nameN = norm(best);
    g.nameAr = (t && t.ar) || '';
    const parts = [best];
    const codes = [];
    g.rows.forEach(r => {
      if (!g.nameAr && r.name_ar) g.nameAr = r.name_ar;
      if (r.name && r.name !== best) parts.push(r.name);
      if (r.name_ar) parts.push(r.name_ar);
      if (r.code) codes.push(r.code);
      (r.aliases||[]).forEach(a => parts.push(a));
      if (r.key) parts.push(r.key);
    });
    g.orange.forEach(e => { parts.push(e.name); if (g.orangeOnly && e.category) parts.push(e.category); });
    const low = lowestPartner(g);
    g.minPrice = low ? low.price : null;
    g.nLabs = new Set(g.rows.map(r => r.lab)).size;
    g.codes = codes;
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
    (g.name.match(/\(([^()]{2,12})\)/g) || []).forEach(m => g.abbr.add(norm(m)));
    const enS = en.join(' ');
    g.enSearch = enS;
    const arS = arr.join(' ');
    g.arSearch = arS + ' ' + stripAl(arS);
    g.grams = grams(g.search);
    g.nameGrams = grams(g.nameN + ' ' + (g.key||''));
    g.arGrams = [...new Set((g.rows.flatMap(r => r.aliases||[]).filter(a => /[\u0600-\u06FF]/.test(a))))].slice(0,6).map(a => grams(norm(a)));
    g.orange.forEach(e => g.arGrams.push(grams(norm(e.name))));
  });
  S.groups = groups;
  S.byId = new Map(groups.map(g => [g.id, g]));
}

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

function searchGroups(pool){
  const raw = S.q.trim();
  const qn = norm(raw);
  if (!qn) {
    const list = pool.slice().sort((a,b) => (b.nLabs - a.nLabs) || a.name.localeCompare(b.name));
    return {list: list.map(g => ({g, score:0})), fuzzy:false};
  }
  const qv = [qn, stripAl(qn)];
  (S.abbr.get(qn) || []).forEach(x => { if (!qv.includes(x)) qv.push(x); });
  const qg = new Set();
  qv.forEach(v => grams(v).forEach(x => qg.add(x)));
  const qtoks = qn.split(' ').filter(t => t.length >= 3);
  const hits = [], loose = [];
  for (let i=0;i<pool.length;i++){
    const g = pool[i];
    let s = 0;
    for (const v of qv){ if (g.abbr.has(v)) { s = 1000 + (g.nameN.indexOf(v) >= 0 ? 30 : 0) + g.nLabs; break; } }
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
      else if (d >= 0.12) { loose.push({g, score:d}); continue; }
    }
    if (s > 0) hits.push({g, score:s});
  }
  hits.sort((a,b) => (b.score - a.score) ||
      ((a.g.minPrice==null)-(b.g.minPrice==null)) ||
      ((a.g.minPrice||0) - (b.g.minPrice||0)) ||
      a.g.name.length - b.g.name.length);
  if (!hits.length){
    loose.sort((a,b) => b.score - a.score);
    return {list: loose.slice(0,6), fuzzy:true};
  }
  return {list: hits, fuzzy:false};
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
const EUR_RATE = 58.52, EUR_RATE_DATE = '15 ديسمبر 2026';
function eurToEgp(str){
  return String(str).split(/\s*[–-]\s*/).map(v => fmt(Math.round(parseFloat(v) * EUR_RATE / 10) * 10)).join(' – ');
}
function priceText(e){
  if (e.price != null) return fmt(e.price) + ' ج.م' + (e.pold ? ' <small class="oldtag">سعر قديم</small>' : '') + (e.psite ? ' <small class="oldtag">سعر موقع البرج</small>' : '');
  if (e.pmin != null && e.pmax != null && e.pmin !== e.pmax) return fmt(e.pmin) + ' - ' + fmt(e.pmax) + ' ج.م';
  if (e.pmin != null) return fmt(e.pmin) + ' ج.م';
  if (e.eur && e.status !== 'موقوف') return `<span dir="ltr">${esc(e.eur)} €</span> / ${eurToEgp(e.eur)} ج.م <small class="oldtag">سعر قديم</small>`;
  if (e.status === 'موقوف') return 'موقوف' + (e.oldPrice != null ? ` <s class="old">كان ${fmt(e.oldPrice)} ج.م</s>` : '');
  return 'يتم التواصل مع المعمل';
}
function money(n){
  return n == null ? '—' : fmt(n) + ' <small>ج.م</small>';
}
function orangeView(g){
  const priced = (g.orange || []).filter(e => e.price != null);
  if (priced.length) return {
    label: 'سعر أورنج لاب' + ((g.orange || []).some(e => e.match === 'check') ? ' (راجع المطابقة)' : ''),
    value: Math.min.apply(null, priced.map(e => e.price)), kind: 'own'
  };
  const sp = suggestPrice(g);
  if (sp) return {label: 'سعر مقترح لأورنج', value: sp.price, kind: 'suggested', base: sp.base, mult: sp.mult};
  return {label: 'سعر أورنج لاب', value: null, kind: 'none'};
}
/* The cheapest price that can really be used: never from a lab that stopped the test (the details show it as
   "موقوف"), and lab-to-lab prices before the prices some labs publish for the public. */
function lowestPartner(g){
  const stopped = new Set(g.rows.filter(r => r.status === 'موقوف').map(r => r.lab));
  let best = null;
  g.rows.forEach(r => {
    if (stopped.has(r.lab) || typeof r.price !== 'number' || !(r.price > 0)) return;
    const pub = CONSUMER_LABS.has(r.lab);
    if (!best || (best.pub && !pub) || (best.pub === pub && r.price < best.price))
      best = {price: r.price, pub, lab: r.lab, code: r.code, old: !!r.price_old, site: !!r.price_site};
  });
  return best;
}
function minPartner(g){ const b = lowestPartner(g); return b ? b.price : null; }
function minLabel(g){
  const b = lowestPartner(g);
  return 'أقل سعر معمل' + (!b ? '' : b.pub ? ' (سعر جمهور)' : b.old ? ' (سعر قديم)' : b.site ? ' (سعر موقع)' : '');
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
  const msg = `السلام عليكم، معاكم معمل أورنج لاب. بنستفسر عن سعر تحليل ${e.tname}${e.code ? ` (كود ${e.code})` : ''}، وهل متاح عندكم؟`;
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
  return {price: Math.max(50, Math.round(b * m / 50) * 50), base: b, mult: m, lab: best.lab, code: best.code, old: best.old, site: best.site};
}
function pair(k, v){
  return `<span class="pair"><i class="k">${k}</i><b dir="ltr">${esc(v)}</b></span>`;
}
function suggestBlock(g){
  const sp = suggestPrice(g);
  if (!sp) return '';
  const det = [pair('على أساس', sp.lab + ' ' + fmt(sp.base) + ' ج.م' + (sp.old ? ' (سعر قديم)' : '') + (sp.site ? ' (سعر موقع البرج)' : '') + ' × ' + sp.mult)];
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
function labCountText(n, rows){
  if (n) return n + ((n > 2 && n < 11) ? ' معامل' : ' معمل');
  return rows ? 'غير متاح بالمعامل' : 'أورنج فقط';
}
function todayAr(){
  try { return new Date().toLocaleDateString('ar-EG', {day:'numeric', month:'long', year:'numeric'}); }
  catch { return ''; }
}

/* ---------- cards ---------- */
function card(g){
  const p = orangeView(g);
  const min = minPartner(g);
  const sus = g.rows.some(r => r.status === 'موقوف');
  const arName = (g.nameAr && norm(g.nameAr) !== norm(g.name)) ? g.nameAr : '';
  const saved = S.fav.has(g.id);
  return `<article class="card" data-gid="${esc(g.id)}" tabindex="0" role="button" aria-label="${esc(g.name)}">
    <div class="head">
      <span class="badge color${iconIdx(g)}">${svg(iconName(g), 26, 1.85)}</span>
      <div class="names">
        <h3 dir="auto" title="${esc(g.name)}">${esc(g.name)}${sus ? '<span class="badge susp">موقوف</span>' : ''}</h3>
        <p title="${esc(arName)}">${esc(arName) || '&nbsp;'}</p>
      </div>
      <button class="heart${saved ? ' saved' : ''}" data-fav="${esc(g.id)}" aria-pressed="${saved}"
              aria-label="المفضلة ${esc(g.name)}">${svg('heart', 21)}</button>
    </div>
    <div class="prices">
      <div><span>${p.label}</span><strong>${money(p.value)}</strong></div>
      <div><span>${minLabel(g)}</span><strong>${money(min)}</strong></div>
    </div>
    <div class="bottom">
      <span>${svg('building-complex', 17)}${labCountText(g.nLabs, g.rows.length)}</span>
      <button data-open="${esc(g.id)}">عرض التفاصيل ${svg('arrow-left', 18)}</button>
    </div>
  </article>`;
}

/* ---------- details / print sheet ---------- */
function entriesFor(g){
  const fl = labById(S.lab);
  const rows = fl ? g.rows.filter(r => r.lab === fl.name_ar) : g.rows;
  const byLab = new Map();
  rows.forEach(r => {
    if (!byLab.has(r.lab)) byLab.set(r.lab, []);
    byLab.get(r.lab).push(r);
  });
  const entries = [];
  const mk = (best, rs, extra) => {
    const code = best.code || rs.map(r=>r.code).find(Boolean) || '';
    const sample = best.sample || rs.map(r=>r.sample).find(Boolean) || '';
    const tat = best.tat || rs.map(r=>r.tat).find(Boolean) || '';
    const ed = S.listEdition[best.lab + '|' + best.list] || '';
    return Object.assign({lab: best.lab, price: best.price > 0 ? best.price : null, code, sample, tat, page: best.page,
      ed, cat: best.category||'', status: best.status||null, desc: best.desc||'',
      pmin: best.price_min, pmax: best.price_max, pnote: best.price_note||'', pold: !!best.price_old, psite: !!best.price_site,
      tname: best.name||'', eur: best.price_eur || rs.map(r=>r.price_eur).find(Boolean) || '',
      labnote: (S.labNote||{})[best.lab]||''}, extra||{});
  };
  byLab.forEach((rs, lab) => {
    // suspended test: one line, badge only, no price; an available priced row wins
    const priced = rs.filter(r => r.price > 0).sort((a,b) => a.price - b.price);
    if (rs.some(r => r.status === 'موقوف'))
      entries.push(mk(rs.find(r => r.status === 'موقوف'), rs, {status:'موقوف', price:null, pmin:null, pmax:null, pnote:'', ed:'',
        oldPrice: priced.length ? priced[0].price : null}));
    else entries.push(mk(priced[0] || rs[0], rs));
  });
  entries.sort((a,b) => ((a.price==null)-(b.price==null)) || ((a.price||0)-(b.price||0)) || a.lab.localeCompare(b.lab));
  return entries;
}

function detailsHtml(g){
  const p = orangeView(g);
  const min = minPartner(g);
  const entries = entriesFor(g);
  const body = entries.map(e => {
    const det = [];
    if (e.desc) det.push(`<span class="pnote">${esc(e.desc)}</span>`);
    if (e.code) det.push(pair('كود', e.code));
    if (e.sample) det.push(pair('عينة', e.sample));
    if (e.tat) det.push(pair('مدة', e.tat));
    if (e.page) det.push(pair('ص', e.page));
    if (e.pnote) det.push(`<span class="pnote">${esc(e.pnote)}</span>`);
    if (e.labnote) det.push(`<span class="pnote">${esc(e.labnote)}</span>`);
    if (e.eur && e.price == null) det.push(`<span class="pnote">سعر للجمهور في إسبانيا باليورو (شامل الضريبة)، مش سعر لاب تو لاب. اليورو = ${EUR_RATE} ج بتاريخ ${EUR_RATE_DATE} (البنك المركزي)</span>`);
    if (e.price == null && e.pmin == null && e.status !== 'موقوف') {
      const c = contactHtml(S.labContact[e.lab]);
      if (c) det.push(`<span class="contact">${c}</span>`);
      const w = waButton(S.labContact[e.lab], e);
      if (w) det.push(w);
    }
    return `<div class="labrow">
      <div class="labname">${esc(e.lab)}${e.ed?`<span class="ed">${esc(e.ed)}</span>`:''}${e.status==='موقوف'?'<span class="badge susp">موقوف</span>':''}</div>
      <div class="price${(e.price==null&&e.pmin==null&&!e.eur)?' none':''}${e.status==='موقوف'&&e.price==null?' susp':''}">${priceText(e)}</div>
      ${det.length?`<div class="det">${det.join('')}</div>`:''}
    </div>`;
  }).join('');

  const codes = [...new Set(g.codes || [])].filter(Boolean).slice(0, 6);
  const ar = (g.nameAr && norm(g.nameAr) !== norm(g.name)) ? `<p class="sheetAr">${esc(g.nameAr)}</p>` : '';
  let diff = '';
  if (p.value && min) diff = min <= p.value
    ? `أقل سعر عند معمل شريك ${fmt(min)} ج.م — أقل ${Math.round((1 - min / p.value) * 100)}% من سعر أورنج`
    : `أقل سعر عند معمل شريك ${fmt(min)} ج.م — أعلى ${Math.round((min / p.value - 1) * 100)}% من سعر أورنج`;

  return `<div class="sheet-brand">
      <span class="logo sm">${svg('flask-conical', 22, 2.2)}</span>
      <div class="sb-text"><b>أورنج لاب</b><small>بطاقة تحليل وأسعار المعامل · Lab to Lab</small></div>
      <div class="sb-date">${todayAr()}<small>الأسعار بالجنيه المصري</small></div>
    </div>
    <div class="sheet-title">
      <h2 dir="auto">${esc(g.name)}</h2>
      ${ar}
      ${codes.length ? `<p class="codes" dir="ltr">أكواد المعامل: ${esc(codes.join(' · '))}</p>` : ''}
    </div>
    <div class="sheet-hero">
      <div class="sh-main">
        <span>${p.label}</span>
        <strong>${money(p.value)}</strong>
        ${diff ? `<small>${diff}</small>` : ''}
      </div>
      <div class="sh-min"><span>${minLabel(g)}</span><strong>${money(min)}</strong></div>
    </div>
    ${orangeBlock(g)}
    <h3 class="rowshead">${g.rows.length ? `أسعار المعامل (${entries.length}${entries.length < g.nLabs ? ' من ' + g.nLabs : ''})` : 'لا توجد أسعار للمعامل الشريكة'}</h3>
    ${body || '<p class="muted">لا توجد أسعار منشورة لهذا التحليل.</p>'}
    <p class="sheet-foot">الأسعار كما وردت في قوائم المعامل الرسمية · ${todayAr()} · للاستخدام الداخلي</p>`;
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

  const pool = poolForView();
  const {list, fuzzy} = searchGroups(pool);
  const sorted = S.sort ? sortList(list) : list;
  S.lastList = sorted;
  const total = sorted.length;
  const page = sorted.slice(0, S.shown || S.page);
  $('viewtitle').textContent = titleFor();
  $('viewcount').textContent = fmt(total);
  const note = (fuzzy && total) ? 'لا نتائج مطابقة. أقرب ما وجدناه:'
    : (total === 0 ? (S.view === 'fav' && !S.fav.size ? 'لسه مفيش تحاليل في المفضلة.' : 'لا نتائج مطابقة.') : '');
  $('status').hidden = !note;
  $('status').textContent = note;
  $('results').className = 'grid' + (S.listMode ? ' list' : '');
  $('results').innerHTML = page.map(x => card(x.g)).join('') ||
    emptyHtml(S.view === 'fav' ? 'لسه مفيش تحاليل مفضلة. اضغط على القلب لحفظ تحليل.' : 'جرّب كلمة أقصر، أو جزء من الاسم بالعربي أو الإنجليزي.', true);
  $('more').hidden = fuzzy || total <= page.length;
}

function sortList(list){
  const arr = list.slice();
  if (S.sort === 'az') arr.sort((a,b) => a.g.name.localeCompare(b.g.name));
  else if (S.sort === 'labs') arr.sort((a,b) => (b.g.nLabs - a.g.nLabs) || a.g.name.localeCompare(b.g.name));
  else if (S.sort === 'low') arr.sort((a,b) => {
    const pa = orangeView(a.g).value, pb = orangeView(b.g).value;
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
  tmr = setTimeout(() => { S.q = v; S.shown = S.page; render(); }, 130);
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
  S.view = S.view === 'fav' ? 'all' : 'fav'; S.q = ''; S.shown = S.page; $('q').value = ''; $('clear').hidden = true; render();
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

$('results').addEventListener('click', e => {
  const fav = e.target.closest('[data-fav]');
  if (fav){ e.stopPropagation(); toggleFav(fav.dataset.fav); return; }
  const labOpen = e.target.closest('[data-lab-open]');
  if (labOpen){
    S.lab = labOpen.dataset.labOpen; S.view = 'all'; S.shown = S.page;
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
