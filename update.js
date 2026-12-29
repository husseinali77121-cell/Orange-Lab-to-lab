'use strict';
/* Price update, on this device only: open catalog.enc, take a readable copy, check the edited copy, lock it again. */
const el = id => document.getElementById(id);
const toB64 = a => { let s = ''; for (let i = 0; i < a.length; i += 32768) s += String.fromCharCode(...a.subarray(i, i + 32768)); return btoa(s); };
const fromB64 = v => Uint8Array.from(atob(v), c => c.charCodeAt(0));
const ITER = 310000;

async function keyOf(pass, salt, iterations){
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2', salt, iterations, hash:'SHA-256'}, base, {name:'AES-GCM', length:256}, false, ['encrypt', 'decrypt']);
}
const through = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
async function openCatalogue(env, pass){
  const key = await keyOf(pass, fromB64(env.salt), env.iterations);
  const zipped = new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM', iv: fromB64(env.iv)}, key, fromB64(env.data)));
  return JSON.parse(new TextDecoder().decode(await through(zipped, new DecompressionStream('gzip'))));
}
async function lockCatalogue(payload, pass, built, iterations = ITER){
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await keyOf(pass, salt, iterations);
  const zipped = await through(new TextEncoder().encode(JSON.stringify(payload)), new CompressionStream('gzip'));
  const data = new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, zipped));
  return {v:1, alg:'AES-GCM-256', kdf:'PBKDF2-SHA256', compression:'gzip', iterations, built, salt: toB64(salt), iv: toB64(iv), data: toB64(data)};
}

/* What would make the site show a wrong or missing price. Errors stop the update; warnings are for a look. */
function checkCatalogue(next, prev){
  const errors = [], warnings = [], info = [];
  if (!next || !Array.isArray(next.data) || !Array.isArray(next.labs)) return {errors: ['ده مش ملف الأسعار: مافيهوش قائمة التحاليل أو المعامل.'], warnings, info};
  if (!next.data.length) errors.push('الملف مفيهوش ولا سطر سعر.');
  const labs = new Set(next.labs.map(l => l.name_ar));
  const unread = v => v != null && v !== '' && !(Number(String(v).replace(/,/g, '')) >= 0);
  const some = (list, text) => { if (list.length) return `${text}: ${list.length}. مثال: ${list.slice(0, 3).join('، ')}`; };
  const push = (to, list, text) => { const t = some(list, text); if (t) to.push(t); };
  const label = r => `${r.lab || '؟'} / ${r.name || '؟'}`;
  push(errors, next.data.filter(r => !r.name || !r.lab).map(label), 'سطور من غير اسم تحليل أو معمل');
  push(errors, next.data.filter(r => r.lab && !labs.has(r.lab)).map(label), 'سطور لمعمل مش موجود في قائمة المعامل');
  push(errors, next.data.concat((next.orange || []).map(o => Object.assign({lab: 'أورنج'}, o))).filter(r => unread(r.price)).map(r => `${label(r)} = ${r.price}`), 'أسعار مكتوبة بشكل مش مفهوم');
  if (prev) {
    const id = r => [r.lab, r.list, r.code, r.name].join('|');
    const was = new Map(prev.data.map(r => [id(r), r])), now = new Map(next.data.map(r => [id(r), r]));
    const added = [...now.keys()].filter(k => !was.has(k)), gone = [...was.keys()].filter(k => !now.has(k));
    const changed = [...now].filter(([k, r]) => was.has(k) && Number(was.get(k).price || 0) !== Number(r.price || 0));
    info.push(`السطور: ${next.data.length} (كانت ${prev.data.length})`, `أسعار اتغيرت: ${changed.length}`, `سطور جديدة: ${added.length}`, `سطور اتشالت: ${gone.length}`);
    if (gone.length > prev.data.length * 0.1) warnings.push('اتشال أكتر من 10% من السطور. راجع إن الملف كامل.');
    push(warnings, changed.filter(([k, r]) => { const a = Number(was.get(k).price || 0), b = Number(r.price || 0); return a && b && (b / a >= 3 || a / b >= 3); })
      .map(([k, r]) => `${label(r)}: ${was.get(k).price} بقى ${r.price}`), 'أسعار اتغيرت 3 أضعاف أو أكتر');
    push(warnings, changed.filter(([k, r]) => was.get(k).price && !r.price).map(([, r]) => label(r)), 'تحاليل كان ليها سعر وبقت من غير سعر');
    // the same list sent back is not a newer list: the date on the site must not move for nothing
    info.same = !changed.length && !added.length && !gone.length && JSON.stringify(next) === JSON.stringify(prev);
  }
  return {errors, warnings, info};
}

/* Names only: which names share a card. For checking the grouping without showing a single price. */
function cardReport(p){
  const cards = new Map();
  p.data.forEach(r => { const k = (r.key || r.name) + '|' + OLMerge.read(r.name || '').apart; if (!cards.has(k)) cards.set(k, new Set()); cards.get(k).add(r.name || ''); });
  const list = [...cards.values()].map(s => ({names: [...s]}));
  return OLMerge.join(list).map(ix => [...new Set(ix.flatMap(i => list[i].names))].join(' | ')).sort().join('\n');
}

const U = {env: null, now: null, next: null, pass: ''};
function say(id, text, kind){ el(id).hidden = false; el(id).className = 'say' + (kind ? ' ' + kind : ''); el(id).textContent = text; }
function download(name, text, type){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type}));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
if (typeof document !== 'undefined' && el('openform')) {
  el('openform').addEventListener('submit', async e => {
    e.preventDefault();
    say('s1', 'جارٍ الفتح…');
    try {
      const r = await fetch('catalog.enc?t=' + Date.now());
      if (!r.ok) throw new Error('fetch');
      U.env = await r.json();
      U.now = await openCatalogue(U.env, el('pass').value);
      U.pass = el('pass').value; el('pass').value = '';
      say('s1', `اتفتحت: ${U.now.data.length} سطر من ${U.now.labs.length} معمل.`, 'good');
      ['down', 'report', 'file'].forEach(i => { el(i).disabled = false; });
    } catch (err) {
      say('s1', err && err.name === 'OperationError' ? 'كلمة المرور غير صحيحة.' : 'ملف الأسعار ماتقراش. افتح الصفحة من الموقع نفسه وجرّب تاني.', 'bad');
    }
  });
  el('down').addEventListener('click', () => download('orange-prices-PRIVATE.json', JSON.stringify(U.now, null, 1), 'application/json'));
  el('report').addEventListener('click', () => download('cards-names-only.txt', cardReport(U.now), 'text/plain'));
  el('file').addEventListener('change', async () => {
    U.next = null; el('save').disabled = true; el('s4').hidden = true;
    const f = el('file').files[0];
    if (!f) return;
    let next;
    try { next = JSON.parse(await f.text()); } catch { return say('s3', 'الملف مش سليم (JSON). غالبًا فاصلة أو علامة تنصيص ناقصة.', 'bad'); }
    const c = checkCatalogue(next, U.now);
    if (c.errors.length) return say('s3', 'الملف محتاج تصليح قبل ما يترفع:\n- ' + c.errors.join('\n- '), 'bad');
    U.next = next; U.same = c.info.same; el('save').disabled = false;
    say('s3', c.info.join('\n') + (c.warnings.length ? '\n\nراجع دول:\n- ' + c.warnings.join('\n- ') : '\n\nمفيش أخطاء.'), c.warnings.length ? '' : 'good');
  });
  el('save').addEventListener('click', async () => {
    const a = el('new1').value, b = el('new2').value;
    if (a !== b) return say('s4', 'الباسورد الجديد مكتوب مختلف في الخانتين.', 'bad');
    if (a && a.length < 10) return say('s4', 'خلّي الباسورد 10 حروف على الأقل، لأن الملف منشور للكل.', 'bad');
    el('save').disabled = true; say('s4', 'جارٍ القفل…');
    try {
      const pass = a || U.pass, d = new Date();
      const today = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
      const built = U.same ? (U.env.built || '2026-12-21') : today;
      const env = await lockCatalogue(U.next, pass, built);
      // open it again before giving it: a file that does not come back identical must never be uploaded
      if (JSON.stringify(await openCatalogue(env, pass)) !== JSON.stringify(U.next)) throw new Error('mismatch');
      download('catalog.enc', JSON.stringify(env), 'application/json');
      say('s4', `الملف جاهز ومتجرّب. تاريخ الأسعار فيه ${built}.${a ? '\nالباسورد اتغيّر: عرّف الفرع بالجديد.' : ''}`, 'good');
    } catch { say('s4', 'القفل ماكملش. الملف القديم زي ما هو، جرّب تاني.', 'bad'); }
    el('save').disabled = false;
  });
}
if (typeof module !== 'undefined') module.exports = {openCatalogue, lockCatalogue, checkCatalogue, cardReport};
