const ASSET_V = '20261215g';  /* bump on every push (also in index.html) so browsers load the new files */
'use strict';

/* ---------- normalization ---------- */
const NOISE_EN = new Set(['serum','plasma','blood','urine','fasting','random','quantitative','qualitative','total','fluid']);

function stripDiacritics(s){
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}
function norm(s){
  s = (s||'').normalize('NFKC');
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
const S = { rows:[], labs:[], groups:[], q:'', lab:'', shown:0, page:40, listEdition:{} };
const $ = id => document.getElementById(id);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- load ---------- */
Promise.all([
  fetch('data.json?v=' + ASSET_V).then(r => { if(!r.ok) throw new Error(r.status); return r.json(); }),
  fetch('labs.json?v=' + ASSET_V).then(r => { if(!r.ok) throw new Error(r.status); return r.json(); }),
  fetch('orange.json?v=' + ASSET_V).then(r => r.ok ? r.json() : []).catch(() => []),
  fetch('abbreviations.json?v=' + ASSET_V).then(r => r.ok ? r.json() : {}).catch(() => ({})),
  fetch('titles.json?v=' + ASSET_V).then(r => r.ok ? r.json() : {}).catch(() => ({}))
]).then(([rows, labs, orange, abbr, titles]) => {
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
  buildChips();
  $('sub').textContent = `${fmt(rows.length)} سطر سعر · ${fmt(S.groups.length)} تحليل · ${labs.filter(l=>l.rows>0).length} معمل` +
    (S.orange.length ? ` · قائمة أورنج ${fmt(S.orange.length)} تحليل` : '');
  $('foot').textContent = 'تم بناء الملف من قوائم ' + labs.filter(l=>l.rows>0).length + ' معمل. اللي من غير سعر: يتم التواصل مع المعمل.';
  const m = decodeURIComponent(location.hash||'').match(/^#q=(.*)$/);
  if (m){ $('q').value = m[1]; S.q = m[1]; $('clear').classList.add('on'); }
  render();
}).catch(err => {
  $('sub').textContent = 'تعذر تحميل البيانات';
  $('status').hidden = false;
  $('status').textContent = 'الملف data.json لم يُقرأ. إن فتحت الصفحة من الجهاز مباشرة فشغّلها من سيرفر (GitHub Pages يقوم بذلك)، أو ارفع الملفات كما هي.';
  console.error(err);
});

function fmt(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

/* ---------- groups ---------- */
function buildGroups(){
  const byKey = new Map();
  const groups = [];
  S.rows.forEach((row, i) => {
    const k = row.key;
    let g;
    if (k) {
      g = byKey.get(k);
      if (!g) { g = {id:'k'+byKey.size, key:k, rows:[], names:new Map()}; byKey.set(k,g); groups.push(g); }
    } else {
      g = {id:'r'+i, key:null, rows:[], names:new Map()};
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
      groups.push({id:'o'+i, key:null, rows:[], names:new Map([[e.name,1]]), orangeOnly:true});
    }
  });
  groups.forEach(g => {
    g.orange = g.orangeOnly ? [S.orange[+g.id.slice(1)]]
      : (g.key && orangeByKey.has(g.key) ? orangeByKey.get(g.key) : []);
  });

  groups.forEach(g => {
    // canonical name: most repeated, then shortest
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
    let minPrice = Infinity, priced = 0;
    g.rows.forEach(r => {
      if (!g.nameAr && r.name_ar) g.nameAr = r.name_ar;
      if (r.name && r.name !== best) parts.push(r.name);
      if (r.name_ar) parts.push(r.name_ar);
      if (r.code) codes.push(r.code);
      (r.aliases||[]).forEach(a => parts.push(a));
      if (r.key) parts.push(r.key);
      if (r.price != null) { priced++; if (r.price < minPrice) minPrice = r.price; }
    });
    g.orange.forEach(e => { parts.push(e.name); if (g.orangeOnly && e.category) parts.push(e.category); });
    g.minPrice = priced ? minPrice : null;
    g.nLabs = new Set(g.rows.map(r => r.lab)).size;
    const full = norm(parts.join(' '));
    g.search = full + ' ' + stripAl(full);
    // search tiers: abbreviation/code (1st), English (2nd), Arabic (3rd)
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
    [...nav.children].forEach(c => c.setAttribute('aria-pressed', String(c === b)));
    b.scrollIntoView({block:'nearest', inline:'center'});
    render();
    window.scrollTo({top:0, behavior:'smooth'});
  });
  nav.children[0].setAttribute('aria-pressed','true');
}

/* ---------- search ---------- */
function searchGroups(){
  const raw = S.q.trim();
  const qn = norm(raw);
  const activeLab = labById(S.lab);
  let pool = S.groups;
  if (S.lab === '__orange') pool = pool.filter(g => g.orange.length);
  else if (activeLab) pool = pool.filter(g => g.rows.some(r => r.lab === activeLab.name_ar));

  if (!qn) {
    const list = pool.slice().sort((a,b) =>
      (b.nLabs - a.nLabs) || a.name.localeCompare(b.name));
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
    // 1) abbreviation / code exact hit
    for (const v of qv){ if (g.abbr.has(v)) { s = 1000 + (g.nameN.indexOf(v) >= 0 ? 30 : 0) + g.nLabs; break; } }
    // 2) English name (full or partial), 3) Arabic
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

/* ---------- render ---------- */
function labById(id){ return (id && id !== '__orange') ? S.labs.find(l => l.id === id) || null : null; }

function render(){
  const labinfo = $('labinfo');
  const activeLab = labById(S.lab);
  if (activeLab && !activeLab.rows){
    $('results').innerHTML = '';
    $('near').hidden = true; $('more').hidden = true;
    $('status').hidden = true;
    labinfo.hidden = false;
    labinfo.innerHTML = `<h3>${esc(activeLab.name_ar)}</h3>
      ${activeLab.note ? `<p>${esc(activeLab.note)}</p>` : ''}
      <p>لا توجد قائمة أسعار لاب تو لاب لهذا المعمل — يتم التواصل مع المعمل.</p>
      ${contactHtml(activeLab) ? `<p>${contactHtml(activeLab)}</p>` : '<p>لا يوجد رقم منشور.</p>'}`;
    return;
  }
  labinfo.hidden = true;

  if (!S.q.trim() && !S.lab){
    S.lastList = [];
    $('status').hidden = true; $('near').hidden = true; $('more').hidden = true;
    $('results').innerHTML = `<div class="empty">اكتب اسم التحليل أو الاختصار أو الكود عشان يظهر لك كل المعامل اللي بتعمله.<br>أو اختار معمل من فوق عشان تشوف قايمته.</div>`;
    return;
  }
  const {list, fuzzy} = searchGroups();
  S.lastList = list;
  const total = list.length;
  const page = list.slice(0, S.shown || S.page);
  const st = $('status');
  st.hidden = false;
  st.textContent = (fuzzy && total)
    ? 'لا نتائج مطابقة. أقرب ما وجدناه:'
    : (total === 0 ? 'لا نتائج.' : `${fmt(total)} تحليل${activeLab ? ' في ' + activeLab.name_ar : (S.lab === '__orange' ? ' في قائمة أورنج' : '')}`);
  $('near').hidden = true;
  $('results').innerHTML = page.map(x => card(x.g)).join('') ||
    '<div class="empty">جرّب كلمة أقصر، أو جزء من الاسم بالعربي أو الإنجليزي.</div>';
  $('more').hidden = fuzzy || total <= page.length;
}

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
/* WhatsApp button with a ready price question about this exact test */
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
  return `<a class="wabtn" href="https://wa.me/${d}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">اسأل عن السعر على واتساب</a>`;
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
  let best = null;
  const stopped = new Set(g.rows.filter(r => r.status === 'موقوف').map(r => r.lab));
  g.rows.forEach(r => {
    if (stopped.has(r.lab)) return;
    if (r.price == null || typeof r.price !== 'number' || r.price <= 0) return;
    if (CONSUMER_LABS.has(r.lab) || r.status === 'موقوف') return;
    if (!best || r.price < best.price) best = r;
  });
  if (!best) return null;
  const b = best.price, m = b < 500 ? 3 : (b <= 2000 ? 2.5 : 2);
  return {price: Math.max(50, Math.round(b * m / 50) * 50), base: b, mult: m, lab: best.lab, code: best.code, old: !!best.price_old, site: !!best.price_site};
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

function pair(k, v){
  return `<span class="pair"><i class="k">${k}</i><b dir="ltr">${esc(v)}</b></span>`;
}

function card(g){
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
    return Object.assign({lab: best.lab, price: best.price, code, sample, tat, page: best.page,
      ed, cat: best.category||'', status: best.status||null, desc: best.desc||'',
      pmin: best.price_min, pmax: best.price_max, pnote: best.price_note||'', pold: !!best.price_old, psite: !!best.price_site, tname: best.name||'', eur: best.price_eur || rs.map(r=>r.price_eur).find(Boolean) || '',
      labnote: (S.labNote||{})[best.lab]||''}, extra||{});
  };
  byLab.forEach((rs, lab) => {
    // suspended test: one line, badge only, no price; an available priced row wins
    const priced = rs.filter(r => r.price != null).sort((a,b) => a.price - b.price);
    if (rs.some(r => r.status === 'موقوف'))
      entries.push(mk(rs.find(r => r.status === 'موقوف'), rs, {status:'موقوف', price:null, pmin:null, pmax:null, pnote:'', ed:'',
        oldPrice: priced.length ? priced[0].price : null}));
    else entries.push(mk(priced[0] || rs[0], rs));
  });
  entries.sort((a,b) => ((a.price==null)-(b.price==null)) || ((a.price||0)-(b.price||0)) || a.lab.localeCompare(b.lab));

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
      <div class="labname">${esc(e.lab)}${e.ed?`<span class="ed">${esc(e.ed)}</span>`:''}${e.status==='موقوف'?'<span class="badge">موقوف</span>':''}</div>
      <div class="price${(e.price==null&&e.pmin==null&&!e.eur)?' none':''}${e.status==='موقوف'&&e.price==null?' susp':''}">${priceText(e)}</div>
      ${det.length?`<div class="det">${det.join('')}</div>`:''}
    </div>`;
  }).join('');

  const ar = (g.nameAr && norm(g.nameAr) !== norm(g.name)) ? `<p class="ar">${esc(g.nameAr)}</p>` : '';
  const meta = g.nLabs>1 ? `<p class="meta">${g.nLabs} معامل</p>`
    : (g.orangeOnly ? '<p class="meta">موجود في قائمة أورنج بس، مش لاقيينه في قوايم المعامل التانية</p>' : '');
  const sus = entries.some(e => e.status === 'موقوف') ? '<span class="badge card-badge">موقوف</span>' : '';
  return `<article class="card"><h3><span dir="ltr">${esc(g.name)}</span>${sus}</h3>${ar}${orangeBlock(g)}${body}${meta}</article>`;
}

/* ---------- input ---------- */
let tmr = null;
$('q').addEventListener('input', e => {
  const v = e.target.value;
  $('clear').classList.toggle('on', v.length > 0);
  clearTimeout(tmr);
  tmr = setTimeout(() => { S.q = v; S.shown = S.page; render(); }, 110);
});
$('clear').addEventListener('click', () => {
  $('q').value = ''; S.q = ''; S.shown = S.page;
  $('clear').classList.remove('on'); render(); $('q').focus();
});
$('morebtn').addEventListener('click', () => { S.shown = (S.shown||S.page) + S.page; render(); });
