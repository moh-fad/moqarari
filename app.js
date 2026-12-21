{
/* ============ بيانات القرآن ============ */
const Q = window.QURAN;
const EMBED = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();
if (EMBED) document.documentElement.classList.add('embed');
const TOTAL = 6236;
const cum = [0];
Q.counts.forEach(c => cum.push(cum[cum.length - 1] + c));
const G = (s, a) => cum[s - 1] + a;
const SA = g => { let lo = 0, hi = 113; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (cum[m] < g) lo = m; else hi = m - 1; } return [lo + 1, g - cum[lo]]; };
const txt = g => { const [s, a] = SA(g); return Q.verses[s - 1][a - 1]; };
const bs = (arr, g) => { let lo = 0, hi = arr.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (arr[m] <= g) lo = m; else hi = m - 1; } return lo + 1; };
const pageOf = g => bs(Q.pageStarts, g);
const juzOf = g => bs(Q.juzStarts, g);
const pageRange = p => [Q.pageStarts[p - 1], (Q.pageStarts[p] || TOTAL + 1) - 1];
const juzRange = j => [Q.juzStarts[j - 1], (Q.juzStarts[j] || TOTAL + 1) - 1];
let LANG = (() => { try { return localStorage.getItem('miqrari.lang') || 'ar'; } catch (e) { return 'ar'; } })();
const isEn = () => LANG === 'en';
const AR = n => isEn() ? String(n) : String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nameOf = s => isEn() ? Q.namesEn[s - 1] : Q.names[s - 1];
const ICONS = {
  flame: '<path d="M12 3c.6 3.2 4.5 5.2 4.5 9.6a4.5 4.5 0 0 1-9 0c0-2.1 1-3.5 2.2-4.6.1 1.7.8 2.8 1.8 3.3.4-2.8-.4-5.6.5-8.3z"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  medal: '<circle cx="12" cy="15" r="5"/><path d="M8.5 11 6 3h4l2 5 2-5h4l-2.5 8"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19 13 11"/>',
  crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  book: '<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z"/><path d="M12 6v13"/>',
  books: '<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="m16 5 3.5-1 3 15.5-3.5 1z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14 6 4 4"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
  repeat: '<path d="M4 11V9a3 3 0 0 1 3-3h12l-3-3M20 13v2a3 3 0 0 1-3 3H5l3 3"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'
};
const dayWord = n => isEn() ? (n === 1 ? 'day' : 'days') : n === 1 ? 'يوم' : n === 2 ? 'يومان' : n >= 3 && n <= 10 ? 'أيام' : 'يومًا';
const ic = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;
window.__ic = ic;

/* تطبيع الكلمات للمقارنة: نشيل التشكيل وعلامات الرسم والألفات */
const MARKS = /[ؐ-ًؚ-ٰٟۖ-ۭـ ‌‍]/g;
const strip = w => w.replace(MARKS, '');
const nz = w => strip(w).replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '').replace(/ا/g, '').replace(/[^ء-ي]/g, '');

/* وزن كل آية = عدد حروفها، عشان التوزيع يكون عادل */
const WT = new Float32Array(TOTAL + 1);
for (let g = 1; g <= TOTAL; g++) WT[g] = strip(txt(g)).replace(/\s/g, '').length;
const AVG_PAGE = WT.reduce((a, b) => a + b, 0) / 604;
const AVG_JUZ = AVG_PAGE * 604 / 30;

/* ============ التواريخ ============ */
const D = (y, m, d) => new Date(y, m, d, 12);
const today = () => { const n = new Date(); return D(n.getFullYear(), n.getMonth(), n.getDate()); };
const add = (d, n) => D(d.getFullYear(), d.getMonth(), d.getDate() + n);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fromIso = s => { const [y, m, d] = s.split('-').map(Number); return D(y, m - 1, d); };
const WD_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const WD_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
let WD = isEn() ? WD_EN : WD_AR;

/* ============ المستخدمين والحالة ============ */
// كل شخص له ملف خاص محفوظ في جهازه، وتقدر تضيف أكثر من شخص على نفس الجوال
const UKEY = 'miqrari.users', OLD = 'miqrari.v1';
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const lsDel = k => { try { localStorage.removeItem(k); } catch (e) {} };
const def = () => ({ cal: null, lesson: [6, 1], rest: [], reciter: 'Husary_128kbps', rep: 1, echo: false, rate: 1, fixAudio: true,
  plans: {}, prior: [], rev: { ptr: 0, pages: 2, log: {} }, errs: {}, errN: {}, act: {}, best: 0, cnt: { d: '', m: {} }, goal: 10, fs: 1, theme: 'cream' });
const newId = () => 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
let U = { cur: null, list: [] };
try { const u = JSON.parse(lsGet(UKEY)); if (u && Array.isArray(u.list)) U = u; } catch (e) {}
if (!U.list.length && lsGet(OLD)) { const id = newId(); U = { cur: id, list: [{ id, name: '' }] }; lsSet('miqrari.u.' + id, lsGet(OLD)); }
const saveU = () => lsSet(UKEY, JSON.stringify(U));
const me = () => U.list.find(u => u.id === U.cur);
let S = def();
const calId = () => S.cal === 'gregory' ? 'gregory' : 'islamic-umalqura';
function loadS() {
  S = def();
  if (U.cur) try { const s = JSON.parse(lsGet('miqrari.u.' + U.cur)); if (s) S = Object.assign(def(), s); } catch (e) {}
  S.rev = Object.assign({ ptr: 0, pages: 2, log: {} }, S.rev);
  // ترقية المقررات القديمة: مفتاح الشهر بدل تاريخ البداية، والتقدم بالترتيب بدل رقم الآية
  for (const k of Object.keys(S.plans)) if (/^\d{4}-\d\d-\d\d$/.test(k)) { const nk = calId() + ':' + mkey(fromIso(k)); if (!S.plans[nk]) S.plans[nk] = S.plans[k]; delete S.plans[k]; }
  for (const p of Object.values(S.plans)) if (!p.v) {
    p.dir = 'fwd'; p.i = Math.max(0, p.prog - p.from);
    for (const k in p.log) p.log[k] = [p.log[k][0] - p.from, p.log[k][1] - p.from];
    delete p.prog; p.v = 2;
  }
  // المراجعة صارت مستقلة عن الحفظ الجديد
  S.rvp = S.rvp || {};
  for (const [k, p] of Object.entries(S.plans)) if (p.rv) { if (!S.rvp[k]) S.rvp[k] = { from: p.rv.from, to: p.rv.to, k: p.rv.k || 'j', i: p.rvi || 0, log: p.rvlog || {} }; delete p.rv; delete p.rvi; delete p.rvlog; }
  applyTheme();
}
const save = () => { if (U.cur) lsSet('miqrari.u.' + U.cur, JSON.stringify(S)); };
const THEMES = [['cream', 'كريمي', '#f4ede7', '#87121b'], ['beige', 'بيج', '#e3ceb9', '#87121b'], ['white', 'أبيض', '#ffffff', '#87121b'], ['dark', 'داكن', '#241618', '#d0485a'], ['black', 'داكن جداً', '#0a0607', '#e3ceb9']];
// ألوان تظليل الورد: [المفتاح، الاسم، فاتح، داكن]
const HLC = [['yellow', 'أصفر', '#ffe27a', '#7a5f12'], ['green', 'أخضر', '#c8ecb0', '#365e1f'], ['blue', 'أزرق', '#bfe0ff', '#1f4a75'], ['pink', 'وردي', '#ffc9d6', '#6e2639'], ['orange', 'برتقالي', '#ffd3a6', '#7a4416']];
function applyTheme() {
  const r = document.documentElement;
  // الوضعيات القديمة: تلقائي ونهاري صاروا كريمي، وليلي صار داكن
  if (!THEMES.some(t => t[0] === S.theme)) S.theme = S.theme === 'dark' ? 'dark' : 'cream';
  r.dataset.th = S.theme;
  if (S.kids) r.dataset.kids = 1; else delete r.dataset.kids;
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = getComputedStyle(r).getPropertyValue('--hero').trim() || '#87121b';
  r.style.setProperty('--fs', S.fs);
  const h = HLC.find(x => x[0] === S.hlc) || HLC[0], dk = S.theme === 'dark' || S.theme === 'black';
  r.style.setProperty('--hln', h[dk ? 3 : 2]);
  // المراجعة بالأخضر، إلا إذا اختير الأخضر للورد فتصير زرقاء
  r.style.setProperty('--hlr', h[0] === 'green' ? (dk ? '#1f4a75' : '#bfe0ff') : (dk ? '#1f4d33' : '#cdebd3'));
}

/* ============ التقويم ============ */
const fmtCache = {};
const fmt = (loc, opt) => { const k = loc + JSON.stringify(opt); return fmtCache[k] || (fmtCache[k] = new Intl.DateTimeFormat(loc, opt)); };
const mkCache = {};
const mkey = d => { const k = calId() + iso(d); if (mkCache[k]) return mkCache[k]; const p = fmt('en-US-u-ca-' + calId(), { year: 'numeric', month: 'numeric' }).formatToParts(d); return mkCache[k] = p.filter(x => x.type === 'year' || x.type === 'month').map(x => x.value).join('-'); };
const loc = c => isEn() ? 'en-US-u-ca-' + c : 'ar-SA-u-ca-' + c + '-nu-arab';
const monthName = d => fmt(loc(calId()), { month: 'long', year: 'numeric' }).format(d);
const dayNum = d => fmt(loc(calId()), { day: 'numeric', month: 'long' }).format(d);
const dayLong = d => isEn() ? `${WD[d.getDay()].slice(0, 3)}, ${dayNum(d)}` : `${WD[d.getDay()]} ${dayNum(d)}`;
const gDay = d => fmt(loc('gregory'), { day: 'numeric', month: 'short' }).format(d);
const hDay = d => fmt(loc('islamic-umalqura'), { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
const isLesson = d => S.lesson.includes(d.getDay());
const isRest = d => S.rest.includes(d.getDay());
const isMemo = d => !isLesson(d) && !isRest(d);

/* المقرر يبدأ من أول يوم درس في الشهر وينتهي بآخر يوم درس فيه */
function cycleIn(d) {
  const k = mkey(d);
  let a = d, b = d;
  while (mkey(add(a, -1)) === k) a = add(a, -1);
  while (mkey(add(b, 1)) === k) b = add(b, 1);
  let start = a, end = b;
  if (S.lesson.length) {
    let x = a; while (x <= b && !isLesson(x)) x = add(x, 1);
    let y = b; while (y >= a && !isLesson(y)) y = add(y, -1);
    if (x <= y) { start = x; end = y; }
  }
  const days = []; for (let x = start; x <= end; x = add(x, 1)) days.push(x);
  return { start, end, mStart: a, mEnd: b, key: calId() + ':' + k, days, name: monthName(a) };
}
function curCycle() { const t = today(), c = cycleIn(t); return t <= c.end ? c : cycleIn(add(c.mEnd, 1)); }
const nextCycle = () => cycleIn(add(curCycle().mEnd, 1));
const planOf = c => S.plans[c.key];
const revOf = c => S.rvp && S.rvp[c.key];

/* ============ ترتيب الحفظ ============ */
// ترتيب آيات المقرر: من الأول إلى الآخر، أو من آخر سورة لأولها (مثل جزء عمّ) والآيات داخل كل سورة بالترتيب
const seqCache = {};
function seqOf(p) {
  const k = p.from + ',' + p.to + ',' + p.dir;
  if (seqCache[k]) return seqCache[k];
  const out = [];
  if (p.dir === 'rev') {
    const [s1, a1] = SA(p.from), [s2, a2] = SA(p.to);
    for (let s = s2; s >= s1; s--) { const lo = s === s1 ? a1 : 1, hi = s === s2 ? a2 : Q.counts[s - 1]; for (let a = lo; a <= hi; a++) out.push(G(s, a)); }
  } else for (let g = p.from; g <= p.to; g++) out.push(g);
  return seqCache[k] = out;
}
const idsOf = (p, r) => seqOf(p).slice(r[0], r[1] + 1);
function segs(ids) {
  const out = [];
  for (const g of ids) { const l = out[out.length - 1]; if (l && g === l[1] + 1) l[1] = g; else out.push([g, g]); }
  return out;
}
function segTxt(r) {
  const [s1, a1] = SA(r[0]), [s2, a2] = SA(r[1]);
  if (s1 === s2) return a1 === 1 && a2 === Q.counts[s1 - 1] ? nameOf(s1) : a1 === a2 ? `${nameOf(s1)} ${AR(a1)}` : `${nameOf(s1)} ${AR(a1)}–${AR(a2)}`;
  return `${nameOf(s1)} ${AR(a1)} – ${nameOf(s2)} ${AR(a2)}`;
}
function idsTxt(ids) {
  const s = segs(ids).map(segTxt);
  const sep = isEn() ? ', ' : '، ';
  return s.length > 4 ? `${s[0]}${sep}${s[1]} … ${s[s.length - 1]}` : s.join(sep);
}
const segIds = r => { const o = []; for (let g = r.from; g <= r.to; g++) o.push(g); return o; };
const wOf = ids => ids.reduce((a, g) => a + WT[g], 0);
function idsMeta(ids) {
  const n = ids.length, pg = wOf(ids) / AVG_PAGE;
  if (isEn()) { let p1 = 604, p2 = 1; for (const g of ids) { const p = pageOf(g); if (p < p1) p1 = p; if (p > p2) p2 = p; } return `${n} ${n === 1 ? 'ayah' : 'ayahs'} · ${p1 === p2 ? 'p. ' + p1 : 'pp. ' + p1 + '–' + p2} · ≈ ${pg.toFixed(1).replace(/\.0$/, '')} pages`; }
  let p1 = 604, p2 = 1; for (const g of ids) { const p = pageOf(g); if (p < p1) p1 = p; if (p > p2) p2 = p; }
  return `${AR(n)} ${n === 1 ? 'آية' : n <= 10 ? 'آيات' : 'آية'}، ${p1 === p2 ? 'ص ' + AR(p1) : 'ص ' + AR(p1) + '–' + AR(p2)}، ≈ ${AR(pg.toFixed(1).replace(/\.0$/, ''))} صفحة`;
}

/* ============ التوزيع ============ */
function split(seq, a, b, n) {
  const out = [];
  if (n <= 0) return out;
  if (a > b) { for (let k = 0; k < n; k++) out.push(null); return out; }
  const tot = []; let s = 0;
  for (let i = a; i <= b; i++) { s += WT[seq[i]]; tot.push(s); }
  let start = a;
  for (let k = 1; k <= n; k++) {
    if (start > b) { out.push(null); continue; }
    let end = b;
    if (k < n) {
      const target = s * k / n;
      let i = start - a;
      while (i < tot.length - 1 && tot[i] < target) i++;
      if (i > start - a && target - tot[i - 1] < tot[i] - target) i--;
      // إذا فيه نهاية سورة قريبة من الهدف، نوقف عندها بدل ما نقسم السورة
      const tol = s / n * 0.35; let best = -1, bd = Infinity;
      for (let j = start - a; j < tot.length - 1 && tot[j] <= target + tol; j++) {
        if (SA(seq[a + j + 1])[1] !== 1) continue;
        const dd = Math.abs(tot[j] - target); if (dd <= tol && dd < bd) { bd = dd; best = j; }
      }
      if (best >= 0) i = best;
      end = Math.max(start, a + i);
    }
    out.push([start, end]);
    start = end + 1;
  }
  return out;
}
function schedule(c, p) {
  const T = iso(today()), seq = seqOf(p), n = seq.length;
  const future = c.days.filter(d => isMemo(d) && (iso(d) > T || (iso(d) === T && !p.log[T])));
  const chunks = split(seq, p.i, n - 1, future.length);
  const sch = c.days.map(d => {
    const k = iso(d);
    const e = { d, k, today: k === T };
    if (p.log[k]) e.type = 'done', e.r = p.log[k];
    else if (isLesson(d)) e.type = 'lesson';
    else if (isRest(d)) e.type = 'rest';
    else if (k < T) e.type = 'miss';
    else { e.type = 'todo'; e.r = chunks[future.findIndex(x => iso(x) === k)] || null; }
    return e;
  });
  // يوم الدرس: تسميع اللي انحفظ من الدرس اللي قبله، وآخر درس للمقرر كامل
  let from = null, to = null;
  for (const e of sch) {
    if (e.type === 'lesson') {
      e.first = e.k === iso(c.start); e.last = e.k === iso(c.end);
      e.r = e.last ? [0, n - 1] : (from !== null ? [from, to] : null);
      from = to = null;
    } else if (e.r) { if (from === null) from = e.r[0]; to = e.r[1]; }
  }
  for (const e of sch) if (e.r) e.ids = idsOf(p, e.r);
  addRev(c, sch);
  return sch;
}
// المراجعة: جزء أو سور سابقة، وما بقي منها يُوزَّع على أيام الحفظ القادمة مثل الحفظ الجديد
function addRev(c, sch) {
  const rp = revOf(c); if (!rp) return sch;
  const T = iso(today()), rs = segIds(rp), lg = rp.log || {};
  const fut = sch.filter(e => isMemo(e.d) && !lg[e.k] && e.k >= T), ch = split(rs, rp.i || 0, rs.length - 1, fut.length);
  for (const e of sch) if (lg[e.k]) { e.rv = rs.slice(lg[e.k][0], lg[e.k][1] + 1); e.rvDone = true; }
  fut.forEach((e, i) => { if (ch[i]) e.rv = rs.slice(ch[i][0], ch[i][1] + 1); e.rvR = ch[i]; });
  return sch;
}
// أيام الشهر عند وجود مراجعة دون حفظ جديد
function daysOf(c) {
  const p = planOf(c); if (p) return schedule(c, p);
  const T = iso(today());
  return addRev(c, c.days.map(d => { const k = iso(d); return { d, k, today: k === T, type: isLesson(d) ? 'lesson' : isRest(d) ? 'rest' : k < T ? 'past' : 'todo' }; }));
}

/* ============ المحفوظات والمراجعة والسلسلة ============ */
function memoSet() {
  const m = new Uint8Array(TOTAL + 1);
  for (const [a, b] of S.prior) for (let g = a; g <= b; g++) m[g] = 1;
  for (const p of Object.values(S.plans)) { const seq = seqOf(p); for (const k in p.log) { const [a, b] = p.log[k]; for (let i = a; i <= b; i++) if (seq[i]) m[seq[i]] = 1; } }
  return m;
}
function oldIds() {
  const m = memoSet(), c = curCycle(), p = planOf(c);
  if (p) for (const g of seqOf(p)) m[g] = 0;
  const out = []; for (let g = 1; g <= TOTAL; g++) if (m[g]) out.push(g);
  return out;
}
function reviewToday() {
  const old = oldIds(); if (!old.length || !S.rev.pages) return null;
  const T = iso(today());
  if (S.rev.log[T]) return { done: true, ids: S.rev.log[T].ids || [] };
  const start = S.rev.ptr % old.length, target = S.rev.pages * AVG_PAGE, ids = [];
  let w = 0;
  for (let i = start; i < old.length && w < target; i++) { if (ids.length && old[i] !== ids[ids.length - 1] + 1 && w > target / 2) break; ids.push(old[i]); w += WT[old[i]]; }
  return { done: false, ids, next: (start + ids.length) % old.length };
}
const active = k => !!(S.act[k] || S.rev.log[k] || Object.values(S.plans).some(p => p.log[k]) || Object.values(S.rvp || {}).some(r => r.log && r.log[k]));
function streak() {
  let d = today(), n = 0;
  if (!active(iso(d))) d = add(d, -1);
  for (let i = 0; i < 1000; i++, d = add(d, -1)) {
    if (active(iso(d))) n++;
    else if (!isMemo(d)) continue;
    else break;
  }
  if (n > (S.best || 0)) { S.best = n; save(); }
  return n;
}
function recordErr(g, i) {
  const T = iso(today()), e = S.errs[g] || (S.errs[g] = { n: 0, w: [] });
  e.n++; e.t = T; if (i != null && !e.w.includes(i)) e.w.push(i);
  S.errN[T] = (S.errN[T] || 0) + 1; save();
}
const weakIds = () => Object.keys(S.errs).map(Number).filter(g => S.errs[g].n > 0).sort((a, b) => S.errs[b].n - S.errs[a].n || a - b);

/* ============ الترجمة ============ */
// النصوص مكتوبة بالعربي، وبالإنكليزي منترجم كل نص بيظهر بالصفحة من القاموس. نص القرآن ما بيترجم.
const DICT = (window.I18N && window.I18N.dict) || {}, PATS = (window.I18N && window.I18N.pats) || [];
const NOTR = '.page,.ayc .t,.qtxt,.opt,.wchip,.placed,.basm,.sura,textarea,script,style,.qr';
function trLine(line) {
  const k = line.trim(); if (!k || !/[\u0600-\u06FF]/.test(k)) return line;
  let v = DICT[k];
  if (v == null) for (const [re, f] of PATS) { const m = k.match(re); if (m) { v = typeof f === 'function' ? f(...m) : k.replace(re, f); break; } }
  return v == null ? line : line.replace(k, v);
}
const trText = t => t.includes('\n') ? t.split('\n').map(trLine).join('\n') : trLine(t);
function trNode(node) {
  if (!isEn() || !node) return;
  if (node.nodeType === 3) { const p = node.parentElement; if (p && !p.closest(NOTR)) { const v = trText(node.nodeValue); if (v !== node.nodeValue) node.nodeValue = v; } return; }
  if (node.nodeType !== 1 || node.closest(NOTR)) return;
  const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && n.parentElement.closest(NOTR) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const list = []; while (w.nextNode()) list.push(w.currentNode);
  for (const n of list) { const v = trText(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  for (const el of [node, ...node.querySelectorAll('[placeholder],[aria-label],[title]')]) for (const at of ['placeholder', 'aria-label', 'title']) { const v = el.getAttribute && el.getAttribute(at); if (v) { const t = trText(v); if (t !== v) el.setAttribute(at, t); } }
}
new MutationObserver(ms => { if (!isEn()) return; for (const m of ms) { if (m.type === 'characterData') trNode(m.target); else m.addedNodes.forEach(trNode); } }).observe(document.body, { childList: true, subtree: true, characterData: true });
function applyLang() {
  const r = document.documentElement; r.lang = LANG; r.dir = isEn() ? 'ltr' : 'rtl';
  WD = isEn() ? WD_EN : WD_AR;
  for (const k in fmtCache) delete fmtCache[k];
  document.title = isEn() ? 'Moqarari — Quran memorization plan' : 'مقرري — جدول حفظ القرآن';
  $('#home').textContent = isEn() ? 'Moqarari' : 'مقرري';
}
function setLang(l) { LANG = l; try { localStorage.setItem('miqrari.lang', l); } catch (e) {} applyLang(); location.reload(); }

/* ============ أدوات الواجهة ============ */
const $ = (s, el = document) => el.querySelector(s);
const view = $('#view');
let toastT;
function toast(m, ms = 2600) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
let TAB = 'today', BACK = 'today';
function go(tab) {
  if (tab !== TAB) BACK = TAB;
  TAB = tab;
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  if (tab !== 'read') stopRecite();
  if (tab !== 'cmp') cmpAbort();
  render(); animIn(); window.scrollTo(0, 0);
}
// حركة دخول الشاشة عند التنقّل فقط، لا عند كل تحديث
let animT = 0;
function animIn() { view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter'); clearTimeout(animT); animT = setTimeout(() => view.classList.remove('enter'), 700); }
function render() {
  queueMicrotask(() => trNode(document.body));
  const t = today(), u = me();
  $('#todayDate').textContent = `${WD[t.getDay()]} ${hDay(t)} — ${gDay(t)}`;
  $('#who').textContent = u && u.name ? u.name : '';
  $('#who').hidden = !(u && u.name); $('#gear').hidden = !(u && u.name);
  if ((!u || !u.name || !S.cal) && TAB !== 'move') return vWelcome();
  ACTS = [];
  if (TAB === 'today' || TAB === 'stats') setTimeout(checkBadges, 300);
  ({ today: vToday, plan: vPlan, read: vRead, stats: vStats, setup: vSetup, users: vUsers, settings: vSettings, quiz: vQuiz, teacher: vTeacher, share: vShare, cert: vCert, move: vMove, cmp: () => vCmp() })[TAB]();
}
const dayChips = (arr, name, skip = []) => [6, 0, 1, 2, 3, 4, 5].filter(i => !skip.includes(i)).map(i => `<button class="chip ${arr.includes(i) ? 'on' : ''}" data-${name}="${i}">${WD[i]}</button>`).join('');
// أزرار تفتح آيات معينة في المصحف
let ACTS = [];
const act = (label, ids, title, opts = {}) => { ACTS.push({ ids, title, recite: !!opts.recite, quiz: !!opts.quiz, cmp: !!opts.cmp }); return `<button class="btn ${opts.cls || ''} ${opts.recite ? 'aud recb' : ''}" data-a="${ACTS.length - 1}">${label}</button>`; };
view.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (b && ACTS[+b.dataset.a]) { const a = ACTS[+b.dataset.a]; if (a.quiz) return startQuiz(a.ids, a.title); if (a.cmp) return pickReciter(a.ids); if (openReader(a.ids, a.title) && a.recite) startRecite(); return; }
  const lb = e.target.closest('[data-lang]'); if (lb) return setLang(lb.dataset.lang);
  const gb = e.target.closest('[data-go]'); if (gb) return go(gb.dataset.go);
  if (e.target.closest('[data-back]')) go(BACK === TAB ? 'today' : BACK);
});

/* ============ أول مرة ============ */
const INTRO = [
  ['book', 'تقسيم المقرّر تلقائيًا', 'أدخل مقرّر الشهر، ويقسّمه التطبيق على أيام الحفظ بين أول درس وآخر درس، ويعيد توزيع ما تبقّى إذا فاتك يوم.'],
  ['pencil', 'اختبر نفسك', 'أسئلة على وردك: الكلمة الناقصة، والآية التالية، وترتيب كلمات الآية، وتُحفظ أخطاؤك للتدرّب عليها.'],
  ['flame', 'تابع تقدّمك', 'سلسلة الأيام، وخريطة المحفوظات بالأجزاء، وتقرير للمعلّم بضغطة واحدة.']
];
let introStep = 0;
function vWelcome() {
  const u = me();
  if (!U.list.some(x => x.name) && introStep < INTRO.length) {
    const [ic, t, d] = INTRO[introStep];
    view.innerHTML = `<div class="langsw"><button class="btn sm" data-lang="${isEn() ? 'ar' : 'en'}">${isEn() ? 'العربية' : 'English'}</button></div><div class="intro">
      <div class="intro-ic">${window.__ic(ic)}</div><h1>${t}</h1><p class="sub">${d}</p>
      <div class="dots">${INTRO.map((_, i) => `<i class="${i === introStep ? 'on' : ''}"></i>`).join('')}</div>
      <button class="btn pri" id="inNext" style="width:100%">${introStep < INTRO.length - 1 ? 'التالي' : 'ابدأ'}</button>
      ${introStep < INTRO.length - 1 ? '<button class="btn" id="inSkip" style="width:100%;margin-top:8px;background:none;border:0">تخطَّ</button>' : ''}</div>`;
    $('#inNext').onclick = () => { introStep++; vWelcome(); };
    const sk = $('#inSkip'); if (sk) sk.onclick = () => { introStep = INTRO.length; vWelcome(); };
    return;
  }
  const W = { name: u ? u.name : '', cal: S.cal || 'islamic', lesson: [...S.lesson] };
  const draw = () => {
    view.innerHTML = `
    <div class="card hero">
      <h1>أهلًا وسهلًا</h1>
      <p class="sub">يرتّب التطبيق مقرّر الحفظ الشهري يومًا بيوم، من أول درس في الشهر إلى آخر درس.</p>
    </div>
    <div class="card">
      <label class="f" for="nm">الاسم</label>
      <input id="nm" type="text" maxlength="40" value="${esc(W.name)}" placeholder="اكتب اسمك" autocomplete="name">
      <label class="f">شهر المقرّر</label>
      <div class="chips"><button class="chip ${W.cal !== 'gregory' ? 'on' : ''}" data-c="islamic">هجري</button><button class="chip ${W.cal === 'gregory' ? 'on' : ''}" data-c="gregory">ميلادي</button></div>
      <label class="f">أيام الدرس</label>
      <div class="chips">${dayChips(W.lesson, 'l')}</div>
      <p class="note">أيام الدرس للتسميع والمراجعة، والحفظ الجديد في الأيام التي بينها.</p>
      <button class="btn pri" id="go" style="margin-top:12px;width:100%">ابدأ</button>
    </div>
    <button class="btn" data-go="move" style="width:100%;margin-bottom:8px">لديّ رمز نقل من جهاز آخر</button>
    ${U.list.filter(x => x.name).length ? `<button class="btn" id="toUsers" style="width:100%">رجوع للمستخدمين</button>` : ''}`;
    const nm = $('#nm'); nm.oninput = () => W.name = nm.value;
    view.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { W.cal = b.dataset.c; draw(); });
    view.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { const i = +b.dataset.l; W.lesson = W.lesson.includes(i) ? W.lesson.filter(x => x !== i) : [...W.lesson, i]; draw(); });
    const tu = $('#toUsers'); if (tu) tu.onclick = () => { if (u && !u.name) { U.list = U.list.filter(x => x !== u); lsDel('miqrari.u.' + u.id); U.cur = U.list[0].id; saveU(); loadS(); } go('users'); };
    $('#go').onclick = () => {
      const name = W.name.trim();
      if (!name) { toast('اكتب اسمك أولًا'); nm.focus(); return; }
      if (!W.lesson.length) { toast('اختر يوم درس واحدًا على الأقل'); return; }
      if (!u) { U.list.push({ id: newId(), name }); U.cur = U.list[U.list.length - 1].id; } else u.name = name;
      saveU();
      S.cal = W.cal; S.lesson = W.lesson; S.rest = S.rest.filter(x => !W.lesson.includes(x));
      save(); loadS(); go('setup');
    };
  };
  draw();
}

/* ============ المستخدمين ============ */
function vUsers() {
  view.innerHTML = `
    <button class="btn sm back" data-back>→ رجوع</button>
    <h1>المستخدمون</h1>
    <p class="sub">لكل مستخدم مقرّره وتقدّمه، والبيانات محفوظة على هذا الجهاز فقط.</p>
    <div class="card"><ul class="days">${U.list.filter(u => u.name).map(u => `
      <li style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(u.name)}</b>${u.id === U.cur ? ' <span class="st now">الحالي</span>' : ''}</div>
      <span class="row">${u.id === U.cur ? '' : `<button class="btn sm pri" data-sw="${esc(u.id)}">دخول</button>`}<button class="btn sm" data-del="${esc(u.id)}">حذف</button></span></li>`).join('')}</ul></div>
    <div class="card">
      <label class="f" for="rn">تغيير الاسم</label>
      <div class="row" style="flex-wrap:nowrap"><input id="rn" type="text" maxlength="40" value="${esc(me().name)}"><button class="btn" id="rnSave">احفظ</button></div>
    </div>
    <button class="btn pri" id="addU" style="width:100%">إضافة مستخدم</button>
    <div class="row" style="margin-top:12px"><button class="btn" data-go="teacher" style="flex:1">وضع المعلّم</button><button class="btn" data-go="share" style="flex:1">مشاركة التطبيق</button></div>
    <button class="btn" data-go="move" style="width:100%;margin-top:8px">نقل البيانات إلى جهاز آخر</button>`;
  view.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => { U.cur = b.dataset.sw; saveU(); loadS(); toast('مرحبًا ' + me().name); go('today'); });
  view.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'هل أنت متأكد؟ ستُحذف جميع بياناته'; return; }
    const id = b.dataset.del; U.list = U.list.filter(u => u.id !== id); lsDel('miqrari.u.' + id);
    if (U.cur === id) U.cur = U.list.length ? U.list[0].id : null;
    saveU(); loadS(); render();
  });
  $('#rnSave').onclick = () => { const v = $('#rn').value.trim(); if (!v) return; me().name = v; saveU(); toast('تم'); render(); };
  $('#addU').onclick = () => { const prev = S; const id = newId(); U.list.push({ id, name: '' }); U.cur = id; saveU(); S = def(); S.cal = prev.cal; S.lesson = [...prev.lesson]; save(); go('today'); };
}

/* ============ اليوم ============ */
function vToday() {
  const c = curCycle(), p = planOf(c);
  const t = today(), T = iso(t);
  const st = streak();
  const top = `<div class="streak"><span>${ic('flame', 'fl')} ${st ? `السلسلة: <b>${AR(st)}</b> ${dayWord(st)}` : 'ابدأ سلسلتك اليوم'}</span>${S.best > st ? `<span class="note">أطول سلسلة: ${AR(S.best)}</span>` : ''}</div>`;
  if (!p) {
    const rt = revOf(c) ? daysOf(c).find(e => e.today) : null;
    view.innerHTML = top + `<div class="card hero"><span class="tag">مقرر ${esc(c.name)}</span><h1>لم يُدخَل مقرّر هذا الشهر</h1>
      <p class="sub">${t < c.start ? 'يبدأ' : 'بدأ'} المقرّر ${dayLong(c.start)} وينتهي ${dayLong(c.end)}.</p>
      <button class="btn big" id="goSetup">إدخال المقرّر</button></div>` + rvCard(rt) + extraCards();
    $('#goSetup').onclick = () => { setupTab = 'new'; go('setup'); };
    bindExtra(); bindRv(c, rt);
    return;
  }
  const seq = seqOf(p), n = seq.length;
  const sch = schedule(c, p), cur = sch.find(e => e.today);
  const pct = Math.round(p.i / n * 100);
  const memoLeft = sch.filter(e => e.type === 'todo').length;
  const left = n - p.i;
  let main = '';
  // في أيام الدرس والراحة لا يوجد حفظ جديد، فنُظهر الورد القادم
  const nx = sch.find(e => e.type === 'todo' && e.k > T && e.ids);
  const nextBox = nx ? `<div class="nextw"><span>الورد القادم ${dayLong(nx.d)}:</span><b>${esc(idsTxt(nx.ids))}</b>${act('عرض الورد القادم', nx.ids, `ورد ${dayLong(nx.d)}: ${idsTxt(nx.ids)}`, { cls: 'sm' })}</div>` : '';
  if (!cur) {
    const first = sch.find(e => e.type === 'todo' && e.r);
    main = `<div class="card hero"><span class="tag">مقرر ${esc(c.name)}</span><h1>يبدأ المقرّر ${dayLong(c.start)}</h1>
      <p class="sub">${first ? `أول ورد ${dayLong(first.d)}: ${idsTxt(first.ids)}` : ''}</p>
      <div class="row">${act('افتح المقرّر', seq, `مقرر ${c.name}`, { cls: 'big' })}</div></div>`;
  } else if (cur.type === 'lesson') {
    main = `<div class="card hero"><span class="tag">${cur.last ? 'آخر درس في المقرّر' : 'يوم الدرس'}</span><h1>${cur.last ? 'تسميع المقرّر كاملًا' : 'مراجعة وتسميع'}</h1>` + (cur.ids ?
      `<p class="sub">${cur.last ? 'تسميع المقرّر كاملًا اليوم:' : 'لا يوجد حفظ جديد في يوم الدرس. سمّع ما حفظته منذ الدرس السابق:'}</p><div class="portion">${idsTxt(cur.ids)}</div><p class="sub">${idsMeta(cur.ids)}</p>
       <div class="row">${act('اختبار', cur.ids, 'تسميع اليوم', { cls: 'big', quiz: true })}${act('تسميع صوتي', cur.ids, 'تسميع اليوم', { recite: true })}${act('قارن مع قارئ', cur.ids, '', { cmp: true })}${act('عرض الآيات', cur.ids, 'تسميع اليوم: ' + idsTxt(cur.ids))}</div>`
      : `<p class="sub">${cur.first ? 'هذا أول درس في المقرّر الجديد، ولا يوجد حفظ جديد في يوم الدرس.' : 'لم يُسجَّل حفظ منذ الدرس السابق، ولا يوجد حفظ جديد في يوم الدرس.'}</p>`) + nextBox + `</div>`;
  } else if (cur.type === 'done') {
    main = `<div class="card hero"><span class="tag">أتممت ورد اليوم</span><h1>بارك الله فيك</h1>
      <div class="portion">${idsTxt(cur.ids)}</div><p class="sub">${idsMeta(cur.ids)}</p>
      <div class="row">${act('عرض الآيات', cur.ids, 'ورد اليوم: ' + idsTxt(cur.ids))}${act('اختبار', cur.ids, 'ورد اليوم', { cls: 'big', quiz: true })}${act('إعادة التسميع', cur.ids, 'ورد اليوم', { recite: true })}<button class="btn" id="undo">تراجع</button></div></div>`;
  } else if (cur.type === 'rest') {
    main = `<div class="card hero"><span class="tag">يوم راحة</span><h1>لا يوجد حفظ اليوم</h1><p class="sub">يمكنك مراجعة ما حفظته.</p>${nextBox}</div>`;
  } else if (cur.type === 'todo' && cur.r) {
    const opts = []; for (let i = cur.r[0]; i <= Math.min(n - 1, cur.r[1] + 15); i++) { const [s, a] = SA(seq[i]); opts.push(`<option value="${i}" ${i === cur.r[1] ? 'selected' : ''}>${esc(nameOf(s))} ${AR(a)}</option>`); }
    main = `<div class="card hero"><span class="tag">ورد اليوم</span><h1>حفظ اليوم</h1>
      <div class="portion">${idsTxt(cur.ids)}</div><p class="sub">${idsMeta(cur.ids)}</p>
      <div class="row">${act('عرض الآيات', cur.ids, 'ورد اليوم: ' + idsTxt(cur.ids))}${act('تسميع صوتي', cur.ids, 'ورد اليوم', { recite: true })}${act('قارن مع قارئ', cur.ids, '', { cmp: true })}${act('اختبار', cur.ids, 'ورد اليوم', { quiz: true })}
      <button class="btn big" id="done">تمّ الحفظ</button></div>
      <details style="margin-top:8px"><summary class="note" style="color:inherit;opacity:.85">حفظت أقل أو أكثر؟</summary>
      <div class="row"><label class="note" style="color:inherit" for="upto">وصلت إلى:</label><select id="upto" style="flex:1;color:var(--ink)">${opts.join('')}</select><button class="btn" id="donePart">سجّل</button></div></details></div>`;
  } else if (left === 0) {
    main = `<div class="card hero"><span class="tag">مقرّر مكتمل</span><h1>أتممت المقرّر</h1><p class="sub">ما شاء الله، تبارك الله. الأيام المتبقية للمراجعة قبل آخر درس (${dayLong(c.end)}).</p></div>`;
  } else {
    const rest = seq.slice(p.i);
    main = `<div class="card hero"><span class="tag">تنبيه</span><h1>تبقّى عليك ${AR(left)} آية</h1><p class="sub">لم تتبقَّ أيام حفظ، وآخر درس ${dayLong(c.end)}. ينبغي إتمامها قبله.</p>
      <div class="row">${act('افتح الباقي', rest, 'الباقي من المقرّر', { cls: 'big' })}</div></div>`;
  }
  const upcoming = sch.filter(e => e.k > T).slice(0, 5);
  const stars = sch.filter(e => e.type === 'done').length;
  const kidStars = S.kids ? `<div class="card kstars"><b>نجومك هذا الشهر</b><div>${stars ? ic('star', 'st2').repeat(Math.min(stars, 30)) : '<span class="note">احفظ وردك لتحصل على أول نجمة</span>'}</div></div>` : '';
  view.innerHTML = top + main + portionText(cur, nx) + rvCard(cur) + kidStars + `
    <div class="card"><div class="row" style="justify-content:space-between"><b>مقرر ${esc(c.name)}</b><span class="note">${esc(idsTxt(seq))}</span></div>
      <div class="bar" style="margin-top:10px"><i style="width:${pct}%"></i></div>
      <div class="stats"><div><b>${AR(pct)}٪</b><span>المنجَز</span></div><div><b>${AR(left)}</b><span>آية متبقية</span></div><div><b>${AR(memoLeft)}</b><span>يوم حفظ متبقٍّ</span></div></div>
      <p class="note" style="margin:10px 0 0">يجب الإتمام قبل آخر درس: ${dayLong(c.end)}</p></div>
    ${S.kids ? '' : extraCards()}
    <div class="row" style="justify-content:space-between;align-items:baseline;margin-top:22px"><h2 style="margin:0">${S.kids ? 'جدولي' : 'الأيام القادمة'}</h2><button class="btn sm pri" data-go="plan">الجدول كاملًا</button></div>
    ${upcoming.length && !S.kids ? `<p class="note">اضغط على أي يوم لعرض آياته.</p><div class="card"><ul class="days">${upcoming.map(dayRow).join('')}</ul></div>` : ''}`;
  bindDays(sch); bindExtra();
  bindRv(c, cur);
  const pt = $('#ptxt'); if (pt) pt.ontoggle = () => { S.ptxtClosed = !pt.open; save(); };
  const done = $('#done'); if (done) done.onclick = () => markDone(p, cur.r[1]);
  const dp = $('#donePart'); if (dp) dp.onclick = () => markDone(p, +$('#upto').value);
  const un = $('#undo'); if (un) un.onclick = () => { p.i = p.log[T][0]; delete p.log[T]; save(); render(); };
}
function bindRv(c, e) {
  const rp = revOf(c), T = iso(today());
  const rvd = $('#rvDone'); if (rvd) rvd.onclick = () => { rp.log = rp.log || {}; rp.log[T] = e.rvR; rp.i = e.rvR[1] + 1; save(); toast('بارك الله فيك'); render(); setTimeout(checkBadges, 2700); };
  const rvu = $('#rvUndo'); if (rvu) rvu.onclick = () => { rp.i = rp.log[T][0]; delete rp.log[T]; save(); render(); };
}
// نص الورد على صفحات المصحف، والورد مظلَّل
function mushafPages(ids, hl, maxPages = 3) {
  const ps = planSet(), set = new Set(ids);
  let lo = TOTAL, hi = 1; for (const g of ids) { if (g < lo) lo = g; if (g > hi) hi = g; }
  const p1 = pageOf(lo), p2 = Math.min(pageOf(hi), p1 + maxPages - 1);
  let out = '';
  for (let pg = p1; pg <= p2; pg++) {
    const [a, z] = pageRange(pg); let h = '';
    for (let g = a; g <= z; g++) {
      if (!ps.has(g) && !set.has(g)) continue;
      const [s, n] = SA(g);
      if (n === 1) h += `<span class="sura">سورة ${esc(Q.names[s - 1])}</span>${s !== 1 && s !== 9 ? `<span class="basm">${BASM}</span>` : ''}`;
      h += `<span class="ay${hl.has(g) ? ' hl-n' : ''}">${words(g)} <span class="num">﴿${AR(n)}﴾</span></span> `;
    }
    out += `<div class="page">${h}<span class="pno">${AR(pg)}</span></div>`;
  }
  return { html: out, more: pageOf(hi) > p2 };
}
function portionText(cur, nx) {
  if (S.hlOff) return '';
  const e = cur && cur.ids && cur.type !== 'miss' ? cur : nx;
  if (!e || !e.ids || !e.ids.length) return '';
  const lab = e === cur ? (cur.type === 'lesson' ? 'نص تسميع اليوم' : 'نص ورد اليوم') : `نص الورد القادم (${WD[e.d.getDay()]})`;
  const m = mushafPages(e.ids, new Set(e.ids));
  return `<details class="card ptxt" ${S.ptxtClosed ? '' : 'open'} id="ptxt"><summary><b>${lab}</b></summary>${m.html}
    <div class="row">${act(m.more ? 'اقرأ الورد كاملًا في المصحف' : 'افتح في المصحف', e.ids, `${e === cur && cur.type === 'lesson' ? 'تسميع' : 'ورد'} ${dayLong(e.d)}: ${idsTxt(e.ids)}`, { cls: 'sm' })}</div></details>`;
}
function rvCard(e) {
  if (!e || !e.rv) return '';
  return e.rvDone
    ? `<div class="card rev"><span class="row" style="justify-content:space-between"><b>${ic('check')} أتممت مراجعة اليوم</b><button class="btn sm" id="rvUndo">تراجع</button></span><p class="note" style="margin:4px 0 0">${esc(idsTxt(e.rv))}</p></div>`
    : `<div class="card rev"><span class="tag">مراجعة اليوم</span><div class="portion-s">${esc(idsTxt(e.rv))}</div><p class="note">${idsMeta(e.rv)}</p>
      <div class="row">${act('عرض الآيات', e.rv, 'مراجعة اليوم: ' + idsTxt(e.rv))}${act('اختبار', e.rv, 'مراجعة اليوم', { quiz: true })}${act('تسميع صوتي', e.rv, 'مراجعة اليوم', { recite: true })}<button class="btn pri" id="rvDone">تمّت المراجعة</button></div></div>`;
}
function extraCards() {
  let h = '';
  const rv = reviewToday();
  if (rv) {
    h += rv.done
      ? `<div class="card rev"><b>أتممت ورد المراجعة</b><p class="note" style="margin:4px 0 0">${esc(idsTxt(rv.ids))}</p></div>`
      : `<div class="card rev"><span class="tag">ورد المراجعة</span><div class="portion-s">${esc(idsTxt(rv.ids))}</div><p class="note">${idsMeta(rv.ids)}</p>
        <div class="row">${act('اختبار', rv.ids, 'المراجعة', { quiz: true })}<button class="btn pri" id="revDone">تمّت المراجعة</button></div></div>`;
  }
  const wk = weakIds();
  if (wk.length) h += `<div class="card weak-c"><div class="row" style="justify-content:space-between"><span><b>${AR(wk.length)}</b> ${wk.length <= 10 ? 'آيات' : 'آية'} تحتاج إلى تدريب</span>${act('تدرّب عليها', wk.slice(0, 40), 'تدريب على أخطائك')}</div></div>`;
  return h;
}
function bindExtra() {
  const rd = $('#revDone');
  if (rd) rd.onclick = () => { const rv = reviewToday(); S.rev.log[iso(today())] = { n: rv.ids.length, ids: rv.ids }; S.rev.ptr = rv.next; save(); toast('بارك الله فيك'); render(); setTimeout(checkBadges, 2700); };
}
function markDone(p, end) {
  const T = iso(today());
  p.log[T] = [p.i, end]; p.i = end + 1; save(); render(); setTimeout(checkBadges, 2700);
  toast(S.kids ? 'أحسنت، حصلت على نجمة جديدة' : 'بارك الله فيك، سُجّل حفظ اليوم');
}
function dayRow(e) {
  const lab = `<div class="d"><b>${WD[e.d.getDay()]}</b>${dayNum(e.d)}</div>`;
  let what = '', st = '';
  if (e.type === 'lesson') what = e.last ? 'آخر درس: تسميع المقرّر كاملًا' : e.ids ? 'درس: تسميع ' + esc(idsTxt(e.ids)) : 'درس: مراجعة وتسميع', st = '<span class="st lesson">درس</span>';
  else if (e.type === 'rest') what = '<span class="note">راحة</span>';
  else if (e.type === 'done') what = esc(idsTxt(e.ids)), st = '<span class="st done">حُفظ</span>';
  else if (e.type === 'past') what = '';
  else if (e.type === 'miss') what = '<span class="note">لم يُسجَّل حفظ</span>', st = '<span class="st miss">فات</span>';
  else what = e.ids ? esc(idsTxt(e.ids)) : '<span class="note">مراجعة</span>', st = e.today ? '<span class="st now">اليوم</span>' : '';
  if (e.rv) what += `<small class="rvl ${e.rvDone ? 'ok' : ''}">${e.rvDone ? ic('check') + ' ' : ''}مراجعة: ${esc(idsTxt(e.rv))}</small>`;
  const has = e.ids || e.rv, open = has ? ` data-day="${e.k}" role="button" tabindex="0"` : '';
  return `<li class="${e.today ? 'today' : ''} ${e.type} ${has ? 'tap' : ''}"${open}>${lab}<div class="what">${what}</div>${st}</li>`;
}
function bindDays(sch) {
  view.querySelectorAll('[data-day]').forEach(li => {
    const e = sch.find(x => x.k === li.dataset.day);
    const openIt = () => e.ids ? openReader(e.ids, `${e.type === 'lesson' ? 'تسميع' : 'ورد'} ${dayLong(e.d)}: ${idsTxt(e.ids)}`) : openReader(e.rv, `مراجعة ${dayLong(e.d)}: ${idsTxt(e.rv)}`);
    li.onclick = openIt;
    li.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openIt(); } };
  });
}

/* ============ الجدول ============ */
let planWhich = 'cur';
function vPlan() {
  const c = planWhich === 'cur' ? curCycle() : nextCycle(), p = planOf(c);
  const rp = revOf(c), sch = p || rp ? daysOf(c) : null;
  const memo = c.days.filter(isMemo).length;
  view.innerHTML = `<button class="btn sm back" data-back>→ رجوع</button>
    <div class="seg" style="margin-bottom:12px"><button data-w="cur" class="${planWhich === 'cur' ? 'on' : ''}">هذا الشهر</button><button data-w="next" class="${planWhich === 'next' ? 'on' : ''}">الشهر القادم</button></div>
    <h1>مقرر ${esc(c.name)}</h1>
    <p class="sub">من ${dayLong(c.start)} (أول درس) إلى ${dayLong(c.end)} (آخر درس)، ${AR(memo)} يوم حفظ${p ? '<br>' + esc(idsTxt(seqOf(p))) + (p.dir === 'rev' ? ' (من الآخر إلى الأول)' : '') : ''}${rp ? `<br>مراجعة: ${esc(idsTxt(segIds(rp)))}` : ''}</p>
    ${sch ? '<p class="note">اضغط على أي يوم لعرض آياته. وإذا فاتك يوم، يُوزَّع الباقي تلقائيًا على الأيام القادمة.</p>' : ''}
    ${sch ? `<div class="card"><ul class="days">${sch.map(dayRow).join('')}</ul></div>` : `<div class="card empty"><p>لا يوجد مقرّر لهذا الشهر.</p><button class="btn pri" id="goSetup">إدخال المقرّر</button></div>`}`;
  view.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { planWhich = b.dataset.w; render(); });
  const gs = $('#goSetup'); if (gs) gs.onclick = () => { setupWhich = planWhich; setupTab = 'new'; go('setup'); };
  if (sch) bindDays(sch);
}

/* ============ إنجازي ============ */
function report() {
  const c = curCycle(), p = planOf(c), u = me(), st = streak();
  const L = [`تقرير الحفظ — ${u.name}`, `${hDay(today())}`];
  if (p) {
    const seq = seqOf(p), n = seq.length, sch = schedule(c, p);
    L.push(`مقرر ${c.name}: ${idsTxt(seq)}`);
    L.push(`نسبة الإنجاز: ${AR(Math.round(p.i / n * 100))}٪ (${AR(p.i)} من ${AR(n)} آية)`);
    if (p.i) { const [s, a] = SA(seq[p.i - 1]); L.push(`آخر ما حُفظ: ${nameOf(s)} ${AR(a)}`); }
    L.push(`المتبقي: ${AR(n - p.i)} آية، و${AR(sch.filter(e => e.type === 'todo').length)} يوم حفظ`);
    const miss = sch.filter(e => e.type === 'miss').length; if (miss) L.push(`أيام فائتة: ${AR(miss)}`);
    const errs = c.days.reduce((a, d) => a + (S.errN[iso(d)] || 0), 0);
    L.push(`أخطاء التسميع هذا الشهر: ${AR(errs)}`);
    L.push(`آخر درس: ${dayLong(c.end)}`);
  } else L.push('لا يوجد مقرّر لهذا الشهر.');
  L.push(`سلسلة الأيام: ${AR(st)}`);
  return L.join('\n');
}
function juzFrom(j, m) {
  const [a, b] = juzRange(j), got = []; for (let g = a; g <= b; g++) if (m[g]) got.push(g);
  return idsTxt(got);
}
function vStats() {
  const st = streak(), m = memoSet();
  let n = 0, w = 0; for (let g = 1; g <= TOTAL; g++) if (m[g]) { n++; w += WT[g]; }
  const juz = []; for (let j = 1; j <= 30; j++) { const [a, b] = juzRange(j); let x = 0, y = 0; for (let g = a; g <= b; g++) { y += WT[g]; if (m[g]) x += WT[g]; } juz.push(x / y); }
  const wk = weakIds();
  view.innerHTML = `
    <h1>إنجازاتي</h1>
    ${achHTML()}

    <h2>تقرير المحفوظات</h2>
    <div class="card">
      <div class="stats" style="margin-top:0"><div><b>${AR(n)}</b><span>آية</span></div><div><b>${AR(Math.round(w / AVG_PAGE))}</b><span>صفحة</span></div><div><b>${AR((w / AVG_JUZ).toFixed(1).replace(/\.0$/, ''))}</b><span>جزء</span></div></div>
      ${juz.some(f => f > 0) ? `<table class="jrep"><thead><tr><th>الجزء</th><th>المحفوظ</th><th>النسبة</th></tr></thead><tbody>${juz.map((f, i) => f > 0 ? `<tr><td>${AR(i + 1)}</td><td>${esc(juzFrom(i + 1, m))}</td><td><div class="pbar2"><i style="width:${Math.round(f * 100)}%"></i></div>${AR(Math.round(f * 100))}٪</td></tr>` : '').join('')}</tbody></table>` : '<p class="note">لا توجد محفوظات مسجّلة بعد.</p>'}
      <details><summary><b>إضافة محفوظات سابقة</b></summary>
        <p class="note">إن كنت تحفظ شيئًا من قبل، فأضفه ليظهر في الخريطة ويدخل في المراجعة.</p>
        <div class="seg" style="margin-bottom:8px"><button data-pm="s" class="on">سور</button><button data-pm="j">أجزاء</button></div>
        <div id="prIn"></div>
        <button class="btn pri sm" id="prAdd" style="margin-top:8px">إضافة</button>
        <ul class="days">${S.prior.map((r, i) => `<li style="grid-template-columns:minmax(0,1fr) auto"><span>${esc(segTxt(r))}</span><button class="btn sm" data-prdel="${i}">حذف</button></li>`).join('')}</ul>
      </details>
    </div>

    <h2>تدريب على أخطائك</h2>
    <div class="card">${wk.length ? `
      <p class="note">الآيات التي أخطأت فيها، ويتناقص عددها كلما سمّعتها صحيحة.</p>
      <div class="row" style="margin-bottom:8px">${act('التدرّب عليها كلها', wk.slice(0, 40), 'تدريب على أخطائك', { cls: 'pri' })}${act('تسميعها', wk.slice(0, 40), 'تدريب على أخطائك', { recite: true })}${act('اختبار عليها', wk.slice(0, 40), 'أخطاؤك', { quiz: true })}</div>
      <ul class="days">${wk.slice(0, 25).map(g => { const [s, a] = SA(g); return `<li style="grid-template-columns:minmax(0,1fr) auto" class="tap" data-g1="${g}" role="button" tabindex="0"><span>${esc(nameOf(s))} ${AR(a)}</span><span class="st miss">${AR(S.errs[g].n)} ${S.errs[g].n === 1 ? 'خطأ' : 'أخطاء'}</span></li>`; }).join('')}</ul>
      <button class="btn sm" id="clrErr">مسح السجل</button>` : '<p class="note">لا توجد أخطاء مسجّلة. تُحفظ الأخطاء هنا عند التسميع أو الاختبار.</p>'}</div>`;
  view.querySelectorAll('[data-g1]').forEach(li => { const g = +li.dataset.g1; li.onclick = () => openReader([g], 'تدريب: ' + idsTxt([g])); });
  const ce = $('#clrErr'); if (ce) ce.onclick = () => { if (!ce.dataset.sure) { ce.dataset.sure = 1; ce.textContent = 'هل أنت متأكد؟'; return; } S.errs = {}; save(); render(); };
  let pm = 's';
  const drawPr = () => {
    $('#prIn').innerHTML = pm === 's'
      ? `<label class="f" for="pa">من سورة</label><select id="pa">${surahOpts(1)}</select><label class="f" for="pb">إلى سورة</label><select id="pb">${surahOpts(1)}</select>`
      : `<label class="f" for="pa">من جزء</label><select id="pa">${juzOpts(30)}</select><label class="f" for="pb">إلى جزء</label><select id="pb">${juzOpts(30)}</select>`;
    view.querySelectorAll('[data-pm]').forEach(b => b.classList.toggle('on', b.dataset.pm === pm));
  };
  view.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => { pm = b.dataset.pm; drawPr(); });
  drawPr();
  $('#prAdd').onclick = () => {
    let x = +$('#pa').value, y = +$('#pb').value; if (x > y) [x, y] = [y, x];
    S.prior.push(pm === 's' ? [G(x, 1), G(y, Q.counts[y - 1])] : [juzRange(x)[0], juzRange(y)[1]]); save(); toast('تمت الإضافة'); render();
  };
  view.querySelectorAll('[data-prdel]').forEach(b => b.onclick = () => { S.prior.splice(+b.dataset.prdel, 1); save(); render(); });
}

/* ============ المقرر والإعدادات ============ */
let setupWhich = 'cur', setupMode = 's', setupTab = 'new';
function surahOpts(sel) { return Q.names.map((n, i) => `<option value="${i + 1}" ${i + 1 === sel ? 'selected' : ''}>${AR(i + 1)}. ${esc(nameOf(i + 1))}</option>`).join(''); }
function juzOpts(sel) { let h = ''; for (let j = 1; j <= 30; j++) h += `<option value="${j}" ${j === sel ? 'selected' : ''}>الجزء ${AR(j)}</option>`; return h; }
function vSetup() {
  const c = setupWhich === 'cur' ? curCycle() : nextCycle(), p = planOf(c);
  const P = p ? { from: p.from, to: p.to, dir: p.dir } : { from: G(78, 1), to: G(80, Q.counts[79]), dir: 'fwd' };
  const rp = revOf(c), RV = rp ? { from: rp.from, to: rp.to, k: rp.k || 'j' } : { from: juzRange(29)[0], to: juzRange(29)[1], k: 'j' };
  view.innerHTML = `
    <div class="seg" style="margin-bottom:12px"><button data-w="cur" class="${setupWhich === 'cur' ? 'on' : ''}">مقرّر هذا الشهر</button><button data-w="next" class="${setupWhich === 'next' ? 'on' : ''}">الشهر القادم</button></div>
    <h1>مقرر ${esc(c.name)}</h1>
    <p class="sub">أول درس ${dayLong(c.start)}، وآخر درس ${dayLong(c.end)}</p>
    <div class="seg stab"><button data-st="new" class="${setupTab === 'new' ? 'on' : ''}">الحفظ الجديد${p ? ' ' + ic('check') : ''}</button><button data-st="rev" class="${setupTab === 'rev' ? 'on' : ''}">المراجعة${rp ? ' ' + ic('check') : ''}</button></div>
    ${setupTab === 'new' ? `<div class="card">
      <h2 style="margin-top:0">الحفظ الجديد</h2>
      <label class="f">أدخل المقرّر حسب</label>
      <div class="seg"><button data-sm="s" class="${setupMode === 's' ? 'on' : ''}">السور</button><button data-sm="p" class="${setupMode === 'p' ? 'on' : ''}">الصفحات</button><button data-sm="j" class="${setupMode === 'j' ? 'on' : ''}">الأجزاء</button></div>
      <div id="inp"></div>
      <label class="f">ترتيب الحفظ</label>
      <div class="seg"><button data-dir="fwd" class="${P.dir !== 'rev' ? 'on' : ''}">من الأول إلى الآخر</button><button data-dir="rev" class="${P.dir === 'rev' ? 'on' : ''}">من الآخر إلى الأول</button></div>
      <p class="note">«من الآخر إلى الأول» مثل جزء عمّ: يبدأ الحفظ بآخر سورة صعودًا.</p>
      <div class="preview" id="pv"></div>
      <div class="row" style="margin-top:12px"><button class="btn pri" id="savePlan">احفظ الحفظ الجديد</button>${p ? '<button class="btn" id="delPlan">حذف</button>' : ''}</div>
    </div>` : `<div class="card">
      <h2 style="margin-top:0">المراجعة</h2>
      <p class="note" style="margin-top:0">جزء أو سور سابقة تراجعها هذا الشهر، تُقسَّم على أيام الحفظ المتبقية، مستقلةً عن الحفظ الجديد.</p>
      <label class="f">أدخل المراجعة حسب</label>
      <div class="seg"><button data-rvk="j" class="${RV.k === 'j' ? 'on' : ''}">الأجزاء</button><button data-rvk="s" class="${RV.k === 's' ? 'on' : ''}">السور</button></div>
      <div id="rvInp"></div>
      <div class="preview" id="rvPv"></div>
      <div class="row" style="margin-top:12px"><button class="btn pri" id="saveRev">احفظ المراجعة</button>${rp ? '<button class="btn" id="delRev">حذف</button>' : ''}</div>
    </div>`}`;
  view.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { setupTab = b.dataset.st; render(); animIn(); });
  view.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { setupWhich = b.dataset.w; render(); });
  if (setupTab === 'rev') return setupRev(c, rp, RV);
  const drawInp = () => {
    const [fs, fa] = SA(P.from), [ts, ta] = SA(P.to);
    $('#inp').innerHTML = setupMode === 's' ? `
      <label class="f" for="fs">من سورة</label>
      <div class="grid2"><select id="fs">${surahOpts(fs)}</select><input id="fa" type="number" inputmode="numeric" min="1" value="${fa}" aria-label="من آية"></div>
      <label class="f" for="ts">إلى سورة</label>
      <div class="grid2"><select id="ts">${surahOpts(ts)}</select><input id="ta" type="number" inputmode="numeric" min="1" value="${ta}" aria-label="إلى آية"></div>
      <p class="note">الخانة الصغيرة لرقم الآية.</p>`
    : setupMode === 'p' ? `
      <div class="grid2" style="grid-template-columns:1fr 1fr"><div><label class="f" for="pa">من صفحة</label><input id="pa" type="number" inputmode="numeric" min="1" max="604" value="${pageOf(P.from)}"></div>
      <div><label class="f" for="pb">إلى صفحة</label><input id="pb" type="number" inputmode="numeric" min="1" max="604" value="${pageOf(P.to)}"></div></div>
      <p class="note">صفحات مصحف المدينة.</p>`
    : `<div class="grid2" style="grid-template-columns:1fr 1fr"><div><label class="f" for="ja">من جزء</label><select id="ja">${juzOpts(juzOf(P.from))}</select></div>
      <div><label class="f" for="jb">إلى جزء</label><select id="jb">${juzOpts(juzOf(P.to))}</select></div></div>`;
    $('#inp').querySelectorAll('input,select').forEach(x => { x.onchange = pv; x.oninput = pv; });
    if (setupMode === 's') {
      $('#fs').onchange = () => { $('#fa').value = 1; pv(); };
      $('#ts').onchange = () => { $('#ta').value = Q.counts[$('#ts').value - 1]; pv(); };
    }
    pv();
  };
  const clamp = (s, v) => Math.min(Q.counts[s - 1], Math.max(1, Math.round(+v || 1)));
  const pgc = v => Math.min(604, Math.max(1, Math.round(+v || 1)));
  const read = () => {
    let a, b;
    if (setupMode === 's') { a = G(+$('#fs').value, clamp(+$('#fs').value, $('#fa').value)); b = G(+$('#ts').value, clamp(+$('#ts').value, $('#ta').value)); }
    else if (setupMode === 'p') { const x = pgc($('#pa').value), y = pgc($('#pb').value); a = pageRange(Math.min(x, y))[0]; b = pageRange(Math.max(x, y))[1]; }
    else { const x = +$('#ja').value, y = +$('#jb').value; a = juzRange(Math.min(x, y))[0]; b = juzRange(Math.max(x, y))[1]; }
    return a <= b ? { from: a, to: b, dir: P.dir } : { from: b, to: a, dir: P.dir };
  };
  const pv = () => {
    const r = read(), seq = seqOf(r), memo = c.days.filter(isMemo).length, pg = wOf(seq) / AVG_PAGE;
    const first = split(seq, 0, seq.length - 1, Math.max(1, memo))[0];
    $('#pv').innerHTML = `<b>${esc(idsTxt(seq))}</b><br>${AR(seq.length)} آية، تقريباً ${AR(pg.toFixed(1))} صفحة<br>${AR(memo)} يوم حفظ ⇐ تقريباً <b>${AR((pg / Math.max(1, memo)).toFixed(2))} صفحة</b> باليوم (${AR((seq.length / Math.max(1, memo)).toFixed(1))} آية)${first ? `<br>أول ورد: ${esc(idsTxt(idsOf(r, first)))}` : ''}`;
  };
  drawInp();
  view.querySelectorAll('[data-sm]').forEach(b => b.onclick = () => { const r = read(); P.from = r.from; P.to = r.to; setupMode = b.dataset.sm; view.querySelectorAll('[data-sm]').forEach(x => x.classList.toggle('on', x === b)); drawInp(); });
  view.querySelectorAll('[data-dir]').forEach(b => b.onclick = () => { P.dir = b.dataset.dir; view.querySelectorAll('[data-dir]').forEach(x => x.classList.toggle('on', x === b)); pv(); });
  $('#savePlan').onclick = () => {
    const r = read();
    const same = p && p.from === r.from && p.to === r.to && p.dir === r.dir;
    if (p && !same && p.dir === 'fwd' && r.dir === 'fwd' && p.from === r.from && p.i <= r.to - r.from + 1) p.to = r.to;
    else if (!same) S.plans[c.key] = { from: r.from, to: r.to, dir: r.dir, i: 0, log: {}, v: 2 };
    save(); toast('حُفظ المقرّر'); go(setupWhich === 'cur' ? 'today' : 'plan');
  };
  const del = $('#delPlan'); if (del) del.onclick = () => { if (del.dataset.sure) { delete S.plans[c.key]; save(); render(); } else { del.dataset.sure = 1; del.textContent = 'هل أنت متأكد؟ اضغط مرة أخرى'; } };
}
function setupRev(c, rp, RV) {
  const rvRead = () => {
    let a, b;
    if (RV.k === 'j') { const x = +$('#rja').value, y = +$('#rjb').value; a = juzRange(Math.min(x, y))[0]; b = juzRange(Math.max(x, y))[1]; }
    else { const x = +$('#rsa').value, y = +$('#rsb').value; a = G(Math.min(x, y), 1); b = G(Math.max(x, y), Q.counts[Math.max(x, y) - 1]); }
    RV.from = a; RV.to = b;
  };
  const rvPv = () => {
    rvRead();
    const ids = []; for (let g = RV.from; g <= RV.to; g++) ids.push(g);
    const Tk = iso(today()), memo = Math.max(1, c.days.filter(d => isMemo(d) && iso(d) >= Tk).length), pg = wOf(ids) / AVG_PAGE;
    $('#rvPv').innerHTML = `<b>${esc(idsTxt(ids))}</b><br>${AR(pg.toFixed(1))} صفحة على ${AR(memo)} يوم حفظ ⇐ تقريبًا <b>${AR((pg / memo).toFixed(2))} صفحة</b> مراجعة يوميًا`;
  };
  const drawRv = () => {
    $('#rvInp').innerHTML = RV.k === 'j'
      ? `<div class="grid2" style="grid-template-columns:1fr 1fr"><div><label class="f" for="rja">من جزء</label><select id="rja">${juzOpts(juzOf(RV.from))}</select></div><div><label class="f" for="rjb">إلى جزء</label><select id="rjb">${juzOpts(juzOf(RV.to))}</select></div></div>`
      : `<div class="grid2" style="grid-template-columns:1fr 1fr"><div><label class="f" for="rsa">من سورة</label><select id="rsa">${surahOpts(SA(RV.from)[0])}</select></div><div><label class="f" for="rsb">إلى سورة</label><select id="rsb">${surahOpts(SA(RV.to)[0])}</select></div></div>`;
    $('#rvInp').querySelectorAll('select').forEach(x => x.onchange = rvPv);
    rvPv();
  };
  drawRv();
  view.querySelectorAll('[data-rvk]').forEach(b => b.onclick = () => { rvRead(); RV.k = b.dataset.rvk; view.querySelectorAll('[data-rvk]').forEach(x => x.classList.toggle('on', x === b)); drawRv(); });
  $('#saveRev').onclick = () => {
    rvRead();
    S.rvp = S.rvp || {};
    const o = S.rvp[c.key];
    if (!o || o.from !== RV.from || o.to !== RV.to) S.rvp[c.key] = { from: RV.from, to: RV.to, k: RV.k, i: 0, log: {} };
    else o.k = RV.k;
    save(); toast('حُفظت المراجعة'); go(setupWhich === 'cur' ? 'today' : 'plan');
  };
  const dr = $('#delRev'); if (dr) dr.onclick = () => { if (dr.dataset.sure) { delete S.rvp[c.key]; save(); render(); } else { dr.dataset.sure = 1; dr.textContent = 'هل أنت متأكد؟ اضغط مرة أخرى'; } };
}

/* ============ الإعدادات ============ */
function vSettings() {
  view.innerHTML = `<button class="btn sm back" data-back>→ رجوع</button>
    <h1>الإعدادات</h1>
    <h2>اللغة</h2>
    <div class="card"><div class="chips"><button class="chip ${!isEn() ? 'on' : ''}" data-lang="ar">العربية</button><button class="chip ${isEn() ? 'on' : ''}" data-lang="en">English</button></div></div>
    <h2>الحساب</h2>
    <div class="card setlist">
      <button class="sl" data-go="users"><span>${ic('user')}</span><b>المستخدمون</b><small>${esc(me().name)}، ${AR(U.list.filter(u => u.name).length)} ${U.list.filter(u => u.name).length === 1 ? 'شخص' : 'أشخاص'}</small></button>
      <button class="sl" data-go="teacher"><span>${ic('users')}</span><b>وضع المعلّم</b><small>حضور وتقييم الحلقة</small></button>
      <button class="sl" data-go="move"><span>${ic('phone')}</span><b>النقل إلى جهاز آخر</b><small>رمز يحوي بياناتك</small></button>
      <button class="sl" data-go="share"><span>${ic('share')}</span><b>مشاركة التطبيق</b><small>رمز QR ورابط</small></button>
    </div>
    <h2>الحلقة</h2>
    <div class="card">
      <label class="f" style="margin-top:0">الشهر</label>
      <div class="chips"><button class="chip ${S.cal !== 'gregory' ? 'on' : ''}" data-cal="islamic">هجري (أم القرى)</button><button class="chip ${S.cal === 'gregory' ? 'on' : ''}" data-cal="gregory">ميلادي</button></div>
      <label class="f">أيام الدرس</label>
      <div class="chips">${dayChips(S.lesson, 'les')}</div>
      <label class="f">أيام الراحة</label>
      <div class="chips">${dayChips(S.rest, 'rst', S.lesson)}</div>
    </div>
    <h2>الحفظ</h2>
    <div class="card">
      <label class="f" for="revp" style="margin-top:0">ورد المراجعة اليومي</label>
      <select id="revp">${[[0, 'بدون'], [0.5, 'نصف صفحة'], [1, 'صفحة'], [2, 'صفحتين'], [3, '٣ صفحات'], [5, '٥ صفحات'], [10, '١٠ صفحات'], [20, 'جزء']].map(([v, l]) => `<option value="${v}" ${S.rev.pages === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
    </div>
    <h2>الشكل</h2>
    <div class="card">
      <label class="f" style="margin-top:0">الألوان</label>
      <div class="chips">${THEMES.map(([k, l, bg, bt]) => `<button class="chip thc ${S.theme === k ? 'on' : ''}" data-th="${k}"><i style="background:${bg};box-shadow:inset 0 0 0 7px ${bg},inset 0 0 0 20px ${bt}"></i>${l}</button>`).join('')}</div>
      <label class="f">لون تظليل الورد</label>
      <div class="chips">${HLC.map(([k, l, c1, c2]) => `<button class="chip thc ${(S.hlc || 'yellow') === k ? 'on' : ''}" data-hlc="${k}"><i style="background:${S.theme === 'dark' || S.theme === 'black' ? c2 : c1}"></i>${l}</button>`).join('')}</div>
      <label class="f"><input type="checkbox" id="kidsT" ${S.kids ? 'checked' : ''}> وضع الأطفال: خط أكبر وواجهة أبسط</label>
      <label class="f">حجم خط المصحف</label>
      <div class="row"><button class="btn sm" data-fs="-1" aria-label="تصغير الخط">أ−</button><span id="fsv">${AR(Math.round(S.fs * 100))}٪</span><button class="btn sm" data-fs="1" aria-label="تكبير الخط">أ+</button></div>
    </div>
    <div class="aud"><h2>الصوت</h2>
    <div class="card"><label class="f" for="rec" style="margin-top:0">القارئ</label>
      <select id="rec"><option value="Husary_128kbps">الحصري — مرتّل</option><option value="Husary_Muallim_128kbps">الحصري — المعلّم (مع ترديد الأطفال)</option><option value="Husary_64kbps">الحصري — جودة أقل (أخفّ على الشبكة)</option></select>
      <label class="f"><input type="checkbox" id="fix" ${S.fixAudio ? 'checked' : ''}> عند الخطأ في التسميع، يقرأ الحصري الآية</label>
      <label class="f" for="errLim">إيقاف التسميع عند كثرة الأخطاء</label>
      <select id="errLim"><option value="2">بعد خطأين</option><option value="3">بعد ثلاثة أخطاء</option><option value="5">بعد خمسة أخطاء</option><option value="0">دون إيقاف</option></select></div></div>
    <details class="card"><summary><b>نسخة احتياطية</b></summary>
      <p class="note">انسخ النص واحتفظ به، أو الصق نسخة سابقة واضغط «استرجاع».</p>
      <textarea id="bk"></textarea>
      <div class="row"><button class="btn sm" id="bkCopy">انسخ</button><button class="btn sm" id="bkLoad">استرجاع</button></div>
    </details>`;
  view.querySelectorAll('[data-cal]').forEach(b => b.onclick = () => { S.cal = b.dataset.cal; save(); render(); });
  view.querySelectorAll('[data-les]').forEach(b => b.onclick = () => { const i = +b.dataset.les; const nl = S.lesson.includes(i) ? S.lesson.filter(x => x !== i) : [...S.lesson, i]; if (!nl.length) { toast('يجب اختيار يوم درس واحد على الأقل'); return; } S.lesson = nl; S.rest = S.rest.filter(x => x !== i); save(); render(); });
  view.querySelectorAll('[data-rst]').forEach(b => b.onclick = () => { const i = +b.dataset.rst; S.rest = S.rest.includes(i) ? S.rest.filter(x => x !== i) : [...S.rest, i]; save(); render(); });
  view.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { S.theme = b.dataset.th; save(); applyTheme(); render(); });
  view.querySelectorAll('[data-hlc]').forEach(b => b.onclick = () => { S.hlc = b.dataset.hlc; save(); applyTheme(); render(); });
  view.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => { S.fs = Math.min(1.8, Math.max(0.7, Math.round((S.fs + b.dataset.fs * 0.1) * 10) / 10)); save(); applyTheme(); $('#fsv').textContent = AR(Math.round(S.fs * 100)) + '٪'; });
  $('#revp').onchange = e => { S.rev.pages = +e.target.value; save(); };
  $('#kidsT').onchange = e => { S.kids = e.target.checked; save(); applyTheme(); toast(S.kids ? 'تم تفعيل وضع الأطفال' : 'تم إيقاف وضع الأطفال'); };
  const rec = $('#rec'); rec.value = S.reciter; rec.onchange = () => { S.reciter = rec.value; save(); };
  $('#fix').onchange = e => { S.fixAudio = e.target.checked; save(); };
  const el = $('#errLim'); el.value = String(errLimit()); el.onchange = () => { S.errLimit = +el.value; save(); };
  const bk = $('#bk'); bk.value = JSON.stringify(S);
  $('#bkCopy').onclick = () => { navigator.clipboard?.writeText(bk.value).then(() => toast('تم النسخ'), () => { bk.select(); toast('حدّد النص وانسخه'); }); };
  $('#bkLoad').onclick = () => { try { const s = JSON.parse(bk.value); if (!s || typeof s.plans !== 'object') throw 0; lsSet('miqrari.u.' + U.cur, JSON.stringify(s)); loadS(); save(); toast('تمت استعادة البيانات'); render(); } catch (e) { toast('النص غير صحيح'); } };
}

/* ============ الإنجازات (متل دولينجو) ============ */
function metrics() {
  const m = memoSet(); let total = 0; for (let g = 1; g <= TOTAL; g++) if (m[g]) total++;
  let fullJuz = 0; for (let j = 1; j <= 30; j++) { const [a, b] = juzRange(j); let ok = true; for (let g = a; g <= b; g++) if (!m[g]) { ok = false; break; } if (ok) fullJuz++; }
  let memoDays = 0, logged = 0;
  for (const p of Object.values(S.plans)) for (const k in p.log) { memoDays++; logged += p.log[k][1] - p.log[k][0] + 1; }
  const st = streak();
  return { total, fullJuz, memoDays, logged, st, best: Math.max(S.best || 0, st), done: doneList().length, qn: S.qn || 0, qp: S.qperfect || 0, rec: S.cleanRec || 0, rev: Object.keys(S.rev.log).length };
}
const BADGES = [
  ['first', 'leaf', 'أول خطوة', 'احفظ أول ورد', M => [M.memoDays, 1]],
  ['s3', 'flame', '٣ أيام متتالية', 'سلسلة ٣ أيام', M => [M.best, 3]],
  ['s7', 'bolt', 'أسبوع كامل', 'سلسلة ٧ أيام', M => [M.best, 7]],
  ['s30', 'crown', 'شهر بلا انقطاع', 'سلسلة ٣٠ يوم', M => [M.best, 30]],
  ['a100', 'book', '١٠٠ آية', 'احفظ ١٠٠ آية', M => [M.total, 100]],
  ['a500', 'books', '٥٠٠ آية', 'احفظ ٥٠٠ آية', M => [M.total, 500]],
  ['juz', 'grid', 'جزء كامل', 'أتمّ حفظ جزء', M => [M.fullJuz, 1]],
  ['plan1', 'medal', 'أول مقرّر', 'أتمّ مقرّرًا شهريًا', M => [M.done, 1]],
  ['plan3', 'trophy', '٣ مقرّرات', 'أتمّ ٣ مقرّرات', M => [M.done, 3]],
  ['q1', 'pencil', 'أول اختبار', 'أدِّ اختبارًا واحدًا', M => [M.qn, 1]],
  ['q10', 'list', '١٠ اختبارات', 'أدِّ ١٠ اختبارات', M => [M.qn, 10]],
  ['qp', 'target', 'علامة كاملة', 'أجب عن جميع أسئلة اختبار إجابة صحيحة', M => [M.qp, 1]],
  ['rev7', 'repeat', 'مراجع مثابر', 'راجع ٧ أيام', M => [M.rev, 7]],
  ['rec', 'mic', 'تسميع متقن', 'سمّع صوتيًا بلا أخطاء', M => [M.rec, 1]]
];
const LEVELS = [[0, 'مبتدئ'], [50, 'مجتهد'], [150, 'مثابر'], [300, 'حافظ ناشئ'], [500, 'حافظ'], [800, 'متقن'], [1200, 'متميّز'], [1700, 'قدوة'], [2300, 'نجم الحلقة'], [3000, 'صاحب الهمّة']];
const xpOf = M => M.logged * 2 + M.rev * 10 + (S.qxp || 0) + M.rec * 15 + M.done * 100;
function levelOf(xp) {
  let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
  const cur = LEVELS[i][0], nx = LEVELS[i + 1] ? LEVELS[i + 1][0] : cur;
  return { n: i + 1, name: LEVELS[i][1], cur, nx, pct: nx > cur ? (xp - cur) / (nx - cur) : 1 };
}
// إذا انفتح إنجاز جديد منبيّن رسالة احتفال
function checkBadges() {
  if (!me() || !me().name) return;
  const M = metrics(), had = new Set(S.badges || []), now = BADGES.filter(b => { const [v, t] = b[4](M); return v >= t; }).map(b => b[0]);
  const fresh = now.filter(id => !had.has(id));
  if (!S.badges) { S.badges = now; save(); return; } // أول مرة: منسجّل يلّي موجود بلا احتفال
  if (fresh.length) { S.badges = [...had, ...fresh]; save(); const b = BADGES.find(x => x[0] === fresh[0]); celebrate(b[1], b[2]); }
}
function celebrate(icon, title) {
  const el = document.createElement('div'); el.className = 'cele'; el.setAttribute('role', 'status');
  el.innerHTML = `<div class="cele-b"><div class="cele-i">${ic(icon)}</div><small>وسام جديد</small><b>${esc(title)}</b></div>`;
  document.body.appendChild(el); el.onclick = () => el.remove(); setTimeout(() => el.remove(), 3200);
}
const WDS_AR = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'], WDS_EN = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
function weekStrip() {
  const t = today(), out = [];
  for (let i = 6; i >= 0; i--) {
    const d = add(t, -i), k = iso(d), a = active(k);
    const cls = a ? 'on' : i === 0 ? 'now' : isMemo(d) ? 'miss' : 'rest';
    out.push(`<div class="wd ${cls}"><span>${a ? ic('flame') : i === 0 ? '•' : isMemo(d) ? '' : '–'}</span><small>${(isEn() ? WDS_EN : WDS_AR)[d.getDay()]}</small></div>`);
  }
  return out.join('');
}
function achHTML() {
  const M = metrics(), xp = xpOf(M), L = levelOf(xp), got = BADGES.filter(b => { const [v, t] = b[4](M); return v >= t; }).length;
  return `
    <div class="pills"><span class="pill2">${ic('flame', 'fl')} <b>${AR(M.st)}</b> ${dayWord(M.st)}</span><span class="pill2">${ic('bolt')} <b>${AR(xp)}</b> نقطة</span><span class="pill2">${ic('medal')} <b>${AR(got)}</b> من ${AR(BADGES.length)} وسامًا</span></div>
    <div class="card strk2"><div class="flame ${M.st ? '' : 'off'}">${ic('flame')}</div>
      <div><b class="big2">${AR(M.st)}</b> <span>${dayWord(M.st)} متتالية</span>
      <p class="note" style="margin:2px 0 0">${M.st ? (active(iso(today())) ? 'أتممت نشاط اليوم.' : 'احفظ أو راجع أو اختبر نفسك اليوم لتستمر السلسلة.') : 'ابدأ سلسلتك اليوم.'}</p></div>
      <div class="week">${weekStrip()}</div>
      <p class="note" style="margin:6px 0 0">أطول سلسلة: ${AR(M.best)}. لا تنقطع السلسلة في أيام الدرس والراحة.</p></div>
    <div class="card lvl"><div class="row" style="justify-content:space-between"><b>المستوى ${AR(L.n)}: ${L.name}</b><span class="note">${AR(xp)}${L.nx > L.cur ? ` / ${AR(L.nx)}` : ''} نقطة</span></div>
      <div class="bar" style="margin-top:8px"><i style="width:${Math.round(L.pct * 100)}%"></i></div>
      <p class="note" style="margin:6px 0 0">النقاط: الآية المحفوظة ٢، والمراجعة ١٠، والإجابة الصحيحة في الاختبار ٣، وإتمام المقرّر ١٠٠.</p></div>
    <h2>الأوسمة</h2>
    <div class="badges">${BADGES.map(([id, ic, t, d, f]) => { const [v, tg] = f(M), ok = v >= tg; return `<div class="bdg ${ok ? 'ok' : ''} ${id === 'rec' ? 'aud recb' : ''}"><div class="bi">${window.__ic(ic)}</div><b>${t}</b><small>${ok ? 'مُنح' : d}</small>${ok ? '' : `<div class="bar sm"><i style="width:${Math.min(100, v / tg * 100)}%"></i></div><small>${AR(Math.min(v, tg))} / ${AR(tg)}</small>`}</div>`; }).join('')}</div>`;
}

/* ============ الاختبار ============ */
// أسئلة على آيات الورد: الكلمة الناقصة، الآية الجاية، وترتيب الكلمات
let QZ = null;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
function poolAround(ids) {
  const set = new Set(ids); let lo = TOTAL, hi = 1;
  for (const g of ids) { if (g < lo) lo = g; if (g > hi) hi = g; }
  for (let g = Math.max(1, lo - 12); g <= Math.min(TOTAL, hi + 12); g++) set.add(g);
  return [...set];
}
function qMiss(g, pool) {
  const ws = txt(g).split(' ');
  const cand = ws.map((w, i) => i).filter(i => nz(ws[i]).length >= 3);
  if (!cand.length) return null;
  const i = pick(cand), right = ws[i], rn = nz(right), all = [], seen = new Set([rn]);
  for (const h of pool) for (const w of txt(h).split(' ')) { const n = nz(w); if (n.length >= 2 && !seen.has(n)) { seen.add(n); all.push(w); } }
  all.sort((a, b) => Math.abs(nz(a).length - rn.length) - Math.abs(nz(b).length - rn.length));
  const ds = shuffle(all.slice(0, 12)).slice(0, 3);
  if (ds.length < 2) return null;
  return { type: 'miss', g, i, words: ws, opts: shuffle([right, ...ds]), right };
}
const cut = h => { const w = txt(h).split(' '); return w.slice(0, 7).join(' ') + (w.length > 7 ? ' …' : ''); };
function qNext(ids, k, pool) {
  const g = ids[k], nx = ids[k + 1], rt = cut(nx), seen = new Set([rt]);
  const others = shuffle(pool.filter(h => h !== nx && h !== g)).filter(h => { const c = cut(h); if (seen.has(c)) return false; seen.add(c); return true; }).slice(0, 3);
  if (others.length < 2) return null;
  return { type: 'next', g, opts: shuffle([nx, ...others]).map(h => cut(h)), right: rt, nx };
}
function qOrder(g) {
  const ws = txt(g).split(' ').filter(w => nz(w));
  if (ws.length < 3) return null;
  const seg = ws.slice(0, Math.min(7, ws.length));
  let sh; do sh = shuffle(seg.map((w, i) => ({ w, i, used: false }))); while (sh.every((x, j) => x.i === j));
  return { type: 'order', g, seg, chips: sh, placed: 0, mist: 0 };
}
function makeQuiz(ids, title) {
  ids = [...ids];
  const pool = poolAround(ids), n = Math.max(4, Math.min(10, ids.length + 2)), types = ['miss', 'next', 'order'], qs = [];
  let order = [], t = 0, guard = 0;
  while (qs.length < n && guard++ < 80) {
    if (!order.length) order = shuffle(ids.map((g, k) => k));
    const k = order.pop(), g = ids[k], ty = types[t++ % 3];
    let q = ty === 'next' ? (k < ids.length - 1 ? qNext(ids, k, pool) : null) : ty === 'order' ? qOrder(g) : qMiss(g, pool);
    if (!q) q = qMiss(g, pool) || qOrder(g);
    if (q) qs.push(q);
  }
  return { ids, title, qs, i: 0, score: 0, wrongs: [], ans: null };
}
function startQuiz(ids, title) { if (!ids.length) return; QZ = makeQuiz(ids, title); go('quiz'); }
function vQuiz() {
  const z = QZ;
  if (!z || !z.qs.length) { view.innerHTML = '<div class="card empty"><p>لا توجد آيات كافية للاختبار.</p><button class="btn" data-back>→ رجوع</button></div>'; return; }
  if (z.i >= z.qs.length) return vQuizEnd();
  const q = z.qs[z.i], [s, a] = SA(q.g), done = z.ans !== null;
  const ref = `<span class="note">${esc(nameOf(s))} ${AR(a)}</span>`;
  const optCls = (o, j) => !done ? '' : o === q.right ? 'ok' : j === z.ans ? 'bad' : 'dim';
  let body = '';
  if (q.type === 'miss') {
    body = `<div class="qlab">ما الكلمة الناقصة؟ ${ref}</div>
      <div class="qtxt">${q.words.map((w, i) => i === q.i ? `<span class="blank ${done ? 'fill' : ''}">${done ? esc(q.right) : '⋯'}</span>` : esc(w)).join(' ')} <span class="num">﴿${AR(a)}﴾</span></div>
      <div class="opts">${q.opts.map((o, j) => `<button class="opt ${optCls(o, j)}" data-o="${j}" ${done ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
  } else if (q.type === 'next') {
    body = `<div class="qlab">ما الآية التالية؟ ${ref}</div>
      <div class="qtxt">${esc(txt(q.g))} <span class="num">﴿${AR(a)}﴾</span></div>
      <div class="opts">${q.opts.map((o, j) => `<button class="opt long ${optCls(o, j)}" data-o="${j}" ${done ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
  } else {
    body = `<div class="qlab">رتّب كلمات الآية ${ref}</div>
      <div class="qtxt placed">${q.seg.slice(0, q.placed).map(esc).join(' ') || '<span class="note" style="font-family:var(--ui);font-size:15px">اضغط على الكلمات بالترتيب</span>'}</div>
      <div class="wchips">${q.chips.map((c, j) => `<button class="wchip ${c.used ? 'used' : ''} ${q.flash === j ? 'shake' : ''}" data-c="${j}" ${c.used || q.done ? 'disabled' : ''}>${esc(c.w)}</button>`).join('')}</div>`;
  }
  let fb = '';
  if (done) {
    const ok = q.type === 'order' ? q.mist === 0 : q.opts[z.ans] === q.right;
    fb = `<div class="fb ${ok ? 'ok' : 'bad'}">${ok ? 'إجابة صحيحة' : q.type === 'order' ? `أخطاء الترتيب: ${AR(q.mist)}` : 'إجابة خاطئة، والصحيحة باللون الأخضر'}</div>
      <button class="btn pri" id="qNext" style="width:100%">${z.i + 1 < z.qs.length ? 'السؤال التالي' : 'عرض النتيجة'}</button>`;
  }
  view.innerHTML = `<button class="btn sm back" data-back>→ رجوع</button>
    <div class="row" style="justify-content:space-between"><b>اختبار: ${esc(z.title)}</b><span class="note">${AR(z.i + 1)} من ${AR(z.qs.length)}</span></div>
    <div class="bar" style="margin:8px 0 14px"><i style="width:${z.i / z.qs.length * 100}%"></i></div>
    <div class="card qcard">${body}</div>${fb}`;
  view.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
    if (z.ans !== null) return;
    z.ans = +b.dataset.o;
    if (q.opts[z.ans] === q.right) { z.score++; if (S.errs[q.g] && q.type === 'miss') { S.errs[q.g].n--; if (S.errs[q.g].n <= 0) delete S.errs[q.g]; save(); } }
    else { z.wrongs.push(q.type === 'next' ? q.nx : q.g); recordErr(q.type === 'next' ? q.nx : q.g, q.type === 'miss' ? q.i : 0); }
    vQuiz();
  });
  view.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
    const j = +b.dataset.c, c = q.chips[j];
    if (c.used || q.done) return;
    if (nz(c.w) === nz(q.seg[q.placed])) {
      c.used = true; q.placed++; q.flash = null;
      if (q.placed === q.seg.length) { q.done = true; z.ans = 0; if (q.mist === 0) z.score++; else z.wrongs.push(q.g); }
    } else {
      if (!q.mist) recordErr(q.g, q.placed);
      q.mist++; q.flash = j; setTimeout(() => { if (q.flash === j) { q.flash = null; if (TAB === 'quiz' && QZ === z) vQuiz(); } }, 450);
    }
    vQuiz();
  });
  const nb = $('#qNext'); if (nb) nb.onclick = () => { z.i++; z.ans = null; vQuiz(); window.scrollTo(0, 0); };
}
function vQuizEnd() {
  const z = QZ, n = z.qs.length, pct = Math.round(z.score / n * 100), T = iso(today());
  if (!z.saved) { z.saved = true; S.act[T] = 1; S.quiz = S.quiz || {}; S.quiz[T] = { s: z.score, n }; S.qn = (S.qn || 0) + 1; S.qxp = (S.qxp || 0) + z.score * 3; if (z.score === n) S.qperfect = (S.qperfect || 0) + 1; save(); checkBadges(); }
  const msg = pct === 100 ? 'علامة كاملة، ما شاء الله' : pct >= 80 ? 'ممتاز، بارك الله فيك' : pct >= 50 ? 'جيد، وتحتاج إلى مراجعة يسيرة' : 'تحتاج إلى مراجعة الورد مرة أخرى';
  const wr = [...new Set(z.wrongs)].sort((a, b) => a - b);
  view.innerHTML = `<button class="btn sm back" data-back>→ رجوع</button>
    <div class="card hero" style="text-align:center"><span class="tag">نتيجة الاختبار</span>
      <div class="score">${AR(z.score)} <small>من ${AR(n)}</small></div><h1 style="font-size:24px">${msg}</h1>
      <div class="bar" style="margin-top:12px"><i style="width:${pct}%"></i></div></div>
    ${wr.length ? `<div class="card"><b>الآيات التي أخطأت فيها</b><p class="note" style="margin:4px 0 8px">${esc(idsTxt(wr))}</p><div class="row">${act('عرضها في المصحف', wr, 'مراجعة أخطاء الاختبار')}${act('اختبار عليها', wr, 'أخطاء الاختبار', { quiz: true })}</div></div>` : ''}
    <div class="row"><button class="btn pri" id="qAgain">إعادة الاختبار</button><button class="btn" data-back>إنهاء</button></div>`;
  $('#qAgain').onclick = () => startQuiz(z.ids, z.title);
}

/* ============ وضع المعلّم ============ */
// قائمة طلاب الحلقة على موبايل المعلّم: حضور وتقييم تسميع لكل درس
const TKEY = 'miqrari.teacher';
let TD = { students: [], ses: {} };
try { const t = JSON.parse(lsGet(TKEY)); if (t && Array.isArray(t.students)) TD = Object.assign({ students: [], ses: {} }, t); } catch (e) {}
const saveT = () => lsSet(TKEY, JSON.stringify(TD));
const ATT = [['p', 'حاضر'], ['l', 'متأخر'], ['a', 'غائب']];
const GRD = ['ممتاز', 'جيد جداً', 'جيد', 'إعادة'];
let tTab = 'ses', tDay = null;
const errWord = n => n === 1 ? 'خطأ واحد' : n === 2 ? 'خطآن' : n <= 10 ? `${AR(n)} أخطاء` : `${AR(n)} خطأً`;
function sesText(k) {
  const d = fromIso(k), rec = TD.ses[k] || {}, st = TD.students;
  const pres = st.filter(x => rec[x.id] && rec[x.id].a !== 'a' && rec[x.id].a).length;
  const L = [`درس ${dayLong(d)}`, `الحاضرون: ${AR(pres)} من ${AR(st.length)}`, ''];
  for (const x of st) {
    const r = rec[x.id] || {};
    const att = (ATT.find(a => a[0] === r.a) || [, 'غير مسجّل'])[1];
    L.push(`• ${x.name}: ${att}${r.a && r.a !== 'a' && r.g ? ` — ${r.g}${r.e ? ` (${errWord(r.e)})` : ''}` : ''}`);
  }
  return L.join('\n');
}
function vTeacher() {
  if (!tDay) tDay = iso(today());
  const st = TD.students, k = tDay, rec = TD.ses[k] || {};
  let body = '';
  if (tTab === 'stu') {
    body = `<div class="card"><label class="f" for="tsn">إضافة طالب</label>
      <div class="row" style="flex-wrap:nowrap"><input id="tsn" type="text" maxlength="40" placeholder="اسم الطالب"><button class="btn pri" id="tsAdd">إضافة</button></div>
      <ul class="days" style="margin-top:8px">${st.map(x => `<li style="grid-template-columns:minmax(0,1fr) auto"><b>${esc(x.name)}</b><button class="btn sm" data-tdel="${esc(x.id)}">حذف</button></li>`).join('') || '<li class="note" style="display:block">لا يوجد طلاب. أضف أسماء طلاب حلقتك.</li>'}</ul></div>`;
  } else if (tTab === 'ses') {
    const pres = st.filter(x => rec[x.id] && rec[x.id].a && rec[x.id].a !== 'a').length;
    body = !st.length ? `<div class="card empty"><p>أضف طلاب حلقتك أولًا.</p><button class="btn pri" data-tt="stu">إضافة طلاب</button></div>` : `
      <div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn sm" id="tPrev" aria-label="اليوم السابق">→</button><b>${dayLong(fromIso(k))}</b><button class="btn sm" id="tNext" aria-label="اليوم التالي">←</button></div>
      <div class="streak"><span>الحاضرون: <b>${AR(pres)}</b> من ${AR(st.length)}</span></div>
      ${st.map(x => { const r = rec[x.id] || {}; return `<div class="card tst">
        <div class="row" style="justify-content:space-between"><b>${esc(x.name)}</b><span class="chips">${ATT.map(([v, l]) => `<button class="chip sm ${r.a === v ? 'on' : ''}" data-ta="${esc(x.id)}" data-v="${v}">${l}</button>`).join('')}</span></div>
        ${r.a && r.a !== 'a' ? `<div class="chips" style="margin-top:8px">${GRD.map(g => `<button class="chip sm ${r.g === g ? 'on' : ''}" data-tg="${esc(x.id)}" data-v="${g}">${g}</button>`).join('')}</div>
        <div class="row" style="margin-top:8px"><span class="note">الأخطاء:</span><button class="btn sm" data-te="${esc(x.id)}" data-v="-1" aria-label="إنقاص">−</button><b>${AR(r.e || 0)}</b><button class="btn sm" data-te="${esc(x.id)}" data-v="1" aria-label="زيادة">+</button></div>` : ''}
      </div>`; }).join('')}
      <div class="card"><b>ملخص الدرس</b><pre class="rep">${esc(sesText(k))}</pre>
        <div class="row"><a class="btn pri" href="https://wa.me/?text=${encodeURIComponent(sesText(k))}" target="_blank" rel="noopener">إرسال عبر واتساب</a><button class="btn" id="tCopy">انسخ</button></div></div>`;
  } else {
    const days = Object.keys(TD.ses).sort().reverse();
    body = !days.length ? '<div class="card empty"><p>لم يُسجَّل أي درس بعد.</p></div>' : `
      <div class="card"><table class="stack"><thead><tr><th>الطالب</th><th>حضور</th><th>آخر تقييم</th><th>معدل الأخطاء</th></tr></thead><tbody>
      ${st.map(x => { const rs = days.map(d => TD.ses[d][x.id]).filter(Boolean); const att = rs.filter(r => r.a && r.a !== 'a').length; const gr = rs.find(r => r.g); const es = rs.filter(r => r.a && r.a !== 'a'); const avg = es.length ? es.reduce((a, r) => a + (r.e || 0), 0) / es.length : 0;
        return `<tr><td>${esc(x.name)}</td><td>${AR(att)} من ${AR(days.length)}</td><td>${gr ? esc(gr.g) : '—'}</td><td>${AR(avg.toFixed(1).replace(/\.0$/, ''))}</td></tr>`; }).join('')}
      </tbody></table></div>
      <div class="card"><b>الدروس المسجّلة</b><ul class="days">${days.map(d => `<li style="grid-template-columns:minmax(0,1fr) auto" class="tap" data-tday="${d}" role="button" tabindex="0"><span>${dayLong(fromIso(d))}</span><span class="note">${AR(Object.values(TD.ses[d]).filter(r => r.a && r.a !== 'a').length)} حاضر</span></li>`).join('')}</ul></div>`;
  }
  view.innerHTML = `<button class="btn sm back" data-back>→ رجوع</button>
    <h1>وضع المعلّم</h1>
    <p class="sub">حضور طلاب الحلقة وتقييم تسميعهم. البيانات محفوظة على جهازك فقط.</p>
    <div class="seg" style="margin-bottom:12px"><button data-tt="ses" class="${tTab === 'ses' ? 'on' : ''}">الدرس</button><button data-tt="stu" class="${tTab === 'stu' ? 'on' : ''}">الطلاب</button><button data-tt="log" class="${tTab === 'log' ? 'on' : ''}">السجل</button></div>
    ${body}`;
  const setR = (id, f) => { const r = (TD.ses[k] = TD.ses[k] || {}); r[id] = Object.assign({}, r[id] || {}); f(r[id]); saveT(); vTeacher(); };
  view.querySelectorAll('[data-tt]').forEach(b => b.onclick = () => { tTab = b.dataset.tt; vTeacher(); });
  view.querySelectorAll('[data-ta]').forEach(b => b.onclick = () => setR(b.dataset.ta, r => { r.a = r.a === b.dataset.v ? undefined : b.dataset.v; }));
  view.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => setR(b.dataset.tg, r => { r.g = r.g === b.dataset.v ? undefined : b.dataset.v; }));
  view.querySelectorAll('[data-te]').forEach(b => b.onclick = () => setR(b.dataset.te, r => { r.e = Math.max(0, (r.e || 0) + +b.dataset.v); }));
  view.querySelectorAll('[data-tdel]').forEach(b => b.onclick = () => {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'هل أنت متأكد؟'; return; }
    TD.students = TD.students.filter(x => x.id !== b.dataset.tdel); saveT(); vTeacher();
  });
  view.querySelectorAll('[data-tday]').forEach(li => li.onclick = () => { tDay = li.dataset.tday; tTab = 'ses'; vTeacher(); });
  const add = $('#tsAdd');
  if (add) { const inp = $('#tsn'); const doAdd = () => { const v = inp.value.trim(); if (!v) return; TD.students.push({ id: newId(), name: v }); saveT(); vTeacher(); $('#tsn').focus(); }; add.onclick = doAdd; inp.onkeydown = e => { if (e.key === 'Enter') doAdd(); }; }
  const pv = $('#tPrev'); if (pv) pv.onclick = () => { tDay = iso(add1(fromIso(k), -1)); vTeacher(); };
  const nx = $('#tNext'); if (nx) nx.onclick = () => { tDay = iso(add1(fromIso(k), 1)); vTeacher(); };
  const cp = $('#tCopy'); if (cp) cp.onclick = () => navigator.clipboard?.writeText(sesText(k)).then(() => toast('تم النسخ'), () => toast('تعذّر النسخ'));
}
const add1 = (d, n) => add(d, n);

/* ============ شارك التطبيق ============ */
const APP_URL = EMBED ? 'https://claude.ai/artifact/VdXpPWMKgZtJAStheah54z' : location.href.split('#')[0].split('?')[0];
function vShare() {
  let svg = '';
  try { const q = qrcode(0, 'M'); q.addData(APP_URL); q.make(); svg = q.createSvgTag({ cellSize: 6, margin: 12, scalable: true }).replace('fill="black"', 'fill="#87121b"'); } catch (e) {}
  const msg = `تطبيق «مقرري» لحفظ القرآن الكريم: يرتّب مقرّر الحلقة يومًا بيوم، ويختبرك في وردك.\n${APP_URL}`;
  view.innerHTML = `<button class="btn sm back" data-back>→ رجوع</button>
    <div class="card share">
      <h1>مشاركة «مقرري»</h1>
      <p class="sub">امسح الرمز بكاميرا الجوال لفتح التطبيق.</p>
      <div class="qr">${svg || '<p class="note">تعذّر إنشاء الرمز</p>'}</div>
      <p class="link">${esc(APP_URL)}</p>
      <div class="row" style="justify-content:center"><a class="btn pri" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">إرسال عبر واتساب</a><button class="btn" id="shCopy">انسخ الرابط</button></div>
    </div>`;
  $('#shCopy').onclick = () => navigator.clipboard?.writeText(APP_URL).then(() => toast('تم النسخ'), () => toast('تعذّر النسخ'));
}

/* ============ الشهادة ============ */
// شهادة إتمام لكل مقرّر خلّص، بترسم على canvas لتنحفظ كصورة
function doneList() {
  return Object.entries(S.plans).filter(([k, p]) => p.i >= seqOf(p).length).map(([k, p]) => {
    const days = Object.keys(p.log).sort(), last = days[days.length - 1];
    return { k, p, last, name: last ? monthName(fromIso(last)) : '' };
  }).sort((a, b) => (b.last || '').localeCompare(a.last || ''));
}
let certIdx = 0;
async function drawCert(it) {
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  try { await Promise.all(['700 40px "IBM Plex Sans Arabic"', '400 40px "IBM Plex Sans Arabic"', '40px "Amiri Quran Local"'].map(f => document.fonts.load(f))); } catch (e) {}
  const UI = '"IBM Plex Sans Arabic", sans-serif', QF = '"Amiri Quran Local", "Amiri Quran", serif';
  const BUR = '#87121b', CRM = '#f4ede7', SAND = '#e3ceb9';
  x.fillStyle = CRM; x.fillRect(0, 0, W, H);
  // إطار مزدوج
  x.strokeStyle = BUR; x.lineWidth = 14; x.strokeRect(40, 40, W - 80, H - 80);
  x.strokeStyle = SAND; x.lineWidth = 4; x.strokeRect(66, 66, W - 132, H - 132);
  // قوس الجامع
  x.fillStyle = SAND; x.beginPath(); x.moveTo(300, 430); x.lineTo(300, 250); x.quadraticCurveTo(300, 120, 540, 110); x.quadraticCurveTo(780, 120, 780, 250); x.lineTo(780, 430); x.closePath(); x.fill();
  // أيقونة الكتاب
  x.strokeStyle = BUR; x.lineWidth = 12; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(540, 235); x.bezierCurveTo(505, 210, 455, 203, 410, 210); x.lineTo(410, 390); x.bezierCurveTo(455, 383, 505, 390, 540, 415); x.bezierCurveTo(575, 390, 625, 383, 670, 390); x.lineTo(670, 210); x.bezierCurveTo(625, 203, 575, 210, 540, 235); x.closePath(); x.stroke();
  x.beginPath(); x.moveTo(540, 235); x.lineTo(540, 415); x.stroke();
  x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const line = (t, y, f, c) => { x.font = f; x.fillStyle = c; x.fillText(t, W / 2, y); };
  line('شهادة إتمام مقرّر', 540, `700 76px ${UI}`, BUR);
  line('حفظ القرآن الكريم', 610, `400 44px ${UI}`, '#2a1a1b');
  // خط زخرفي
  x.strokeStyle = '#d0adad'; x.lineWidth = 3; x.beginPath(); x.moveTo(250, 660); x.lineTo(830, 660); x.stroke();
  x.fillStyle = BUR; x.beginPath(); x.arc(540, 660, 9, 0, 7); x.fill();
  line('يُشهَد بأنّ', 730, `400 40px ${UI}`, '#7a6466');
  let nm = me().name, fs = 92; x.font = `700 ${fs}px ${UI}`; while (x.measureText(nm).width > 840 && fs > 40) { fs -= 4; x.font = `700 ${fs}px ${UI}`; }
  line(nm, 840, `700 ${fs}px ${UI}`, '#2a1a1b');
  line(`قد أتمّ حفظ مقرّر ${it.name}`, 920, `400 40px ${UI}`, '#2a1a1b');
  const seq = seqOf(it.p);
  let rt = idsTxt(seq), rf = 46; x.font = `${rf}px ${QF}`; while (x.measureText(rt).width > 880 && rf > 26) { rf -= 2; x.font = `${rf}px ${QF}`; }
  line(rt, 1000, `${rf}px ${QF}`, BUR);
  line(`${AR(seq.length)} آية، تقريباً ${AR((wOf(seq) / AVG_PAGE).toFixed(1).replace(/\.0$/, ''))} صفحة`, 1060, `400 34px ${UI}`, '#7a6466');
  // الشريط السفلي
  x.fillStyle = BUR; x.fillRect(66, 1130, W - 132, 154);
  x.fillStyle = CRM; x.beginPath(); x.moveTo(470, 1130); x.quadraticCurveTo(540, 1088, 610, 1130); x.closePath(); x.fill();
  line('«خيرُكم مَن تعلَّم القرآنَ وعلَّمه»', 1205, `44px ${QF}`, CRM);
  line(`مقرري · ${it.last ? hDay(fromIso(it.last)) : ''}`, 1260, `400 28px ${UI}`, SAND);
  return cv.toDataURL('image/png');
}
function vCert() {
  const L = doneList();
  if (!L.length) {
    const c = curCycle(), p = planOf(c);
    const left = p ? seqOf(p).length - p.i : 0;
    view.innerHTML = `<button class="btn sm back" data-back>→ رجوع</button>
      <div class="card empty"><div class="bigic">${ic('medal')}</div><h2>لا توجد شهادات بعد</h2>
      <p>${p ? `أتمّ مقرّر ${esc(c.name)} لتحصل على شهادتك. المتبقي: ${AR(left)} آية.` : 'أدخل مقرّر هذا الشهر وأتمّه لتحصل على شهادة.'}</p></div>`;
    return;
  }
  certIdx = Math.min(certIdx, L.length - 1);
  const it = L[certIdx];
  view.innerHTML = `<button class="btn sm back" data-back>→ رجوع</button>
    <h1>الشهادة</h1>
    ${L.length > 1 ? `<div class="chips" style="margin-bottom:10px">${L.map((d, i) => `<button class="chip ${i === certIdx ? 'on' : ''}" data-ci="${i}">${esc(d.name)}</button>`).join('')}</div>` : ''}
    <div class="certw"><p class="note">جارٍ إنشاء الشهادة…</p></div>
    <p class="note">اضغط مطوّلًا على الصورة واختر «حفظ الصورة» أو «مشاركة».</p>
    <div class="row"><a class="btn pri" id="certDl" download="شهادة-مقرري.png" hidden>تنزيل الصورة</a></div>`;
  view.querySelectorAll('[data-ci]').forEach(b => b.onclick = () => { certIdx = +b.dataset.ci; vCert(); });
  drawCert(it).then(url => {
    if (TAB !== 'cert') return;
    const w = view.querySelector('.certw'); w.innerHTML = ''; const img = new Image(); img.src = url; img.alt = 'شهادة إتمام مقرّر ' + it.name; w.appendChild(img);
    if (!EMBED) { const a = $('#certDl'); a.href = url; a.hidden = false; }
  });
}

/* ============ نقل البيانات ============ */
// رمز يحوي بياناتك (مضغوط)، بتبعتو لحالك وبتلصقو بالموبايل التاني
const b64u = bytes => { let b = ''; for (let i = 0; i < bytes.length; i += 8192) b += String.fromCharCode(...bytes.subarray(i, i + 8192)); return btoa(b); };
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function pack(obj) {
  const raw = new TextEncoder().encode(JSON.stringify(obj));
  if (window.CompressionStream) {
    try { const out = await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer(); return 'MQZ' + b64u(new Uint8Array(out)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch (e) {}
  }
  let bin = ''; for (let i = 0; i < raw.length; i += 8192) bin += String.fromCharCode(...raw.subarray(i, i + 8192));
  return 'MQJ' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function unpack(code) {
  code = code.replace(/\s+/g, '');
  const kind = code.slice(0, 3), bytes = unb64u(code.slice(3));
  if (kind === 'MQZ') return JSON.parse(new TextDecoder().decode(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()));
  if (kind === 'MQJ') return JSON.parse(new TextDecoder().decode(bytes));
  throw new Error('bad');
}
function vMove() {
  const has = !!(me() && me().name);
  view.innerHTML = `<button class="btn sm back" data-back>→ رجوع</button>
    <h1>نقل البيانات</h1>
    ${has ? `<div class="card"><h2 style="margin-top:0">من هذا الجهاز</h2>
      <p class="note">رمز يحوي مقرّر وتقدّم <b>${esc(me().name)}</b>. أرسله إلى نفسك عبر واتساب، ثم الصقه في التطبيق على الجهاز الآخر.</p>
      <label class="f"><input type="checkbox" id="mvT"> مع بيانات وضع المعلّم</label>
      <div class="qr" id="mvQr" hidden></div>
      <textarea id="mvCode" readonly></textarea>
      <div class="row"><a class="btn pri" id="mvWa" target="_blank" rel="noopener">إرسال عبر واتساب</a><button class="btn" id="mvCopy">نسخ الرمز</button></div></div>` : ''}
    <div class="card"><h2 style="margin-top:0">إلى هذا الجهاز</h2>
      <p class="note">الصق الرمز المرسل من الجهاز الآخر.</p>
      <textarea id="mvIn" placeholder="الصق الرمز هنا"></textarea>
      <button class="btn pri" id="mvGo" style="width:100%">استعادة البيانات</button></div>`;
  const build = async () => {
    const payload = { v: 1, name: me().name, s: S }; if ($('#mvT').checked) payload.t = TD;
    const code = await pack(payload);
    $('#mvCode').value = code;
    $('#mvWa').href = 'https://wa.me/?text=' + encodeURIComponent('رمز نقل «مقرري»:\n' + code);
    const qrBox = $('#mvQr');
    try { if (code.length > 1800) throw 0; const q = qrcode(0, 'L'); q.addData(code); q.make(); qrBox.innerHTML = q.createSvgTag({ cellSize: 4, margin: 8, scalable: true }); qrBox.hidden = false; } catch (e) { qrBox.hidden = true; }
  };
  if (has) { build(); $('#mvT').onchange = build; $('#mvCopy').onclick = () => navigator.clipboard?.writeText($('#mvCode').value).then(() => toast('تم النسخ'), () => { $('#mvCode').select(); toast('حدّد الرمز وانسخه'); }); }
  $('#mvGo').onclick = async () => {
    const v = $('#mvIn').value.trim(); if (!v) return toast('الصق الرمز أولًا');
    let d; try { d = await unpack(v.replace(/^[^M]*(MQ[ZJ])/, '$1')); if (!d || !d.s || typeof d.s.plans !== 'object') throw 0; } catch (e) { return toast('الرمز غير صحيح'); }
    let name = String(d.name || 'مستخدم').slice(0, 40);
    if (U.list.some(u => u.name === name)) name += ' (منقول)';
    const id = newId(); U.list = U.list.filter(u => u.name); U.list.push({ id, name }); U.cur = id; saveU();
    lsSet('miqrari.u.' + id, JSON.stringify(d.s)); loadS();
    if (d.t && Array.isArray(d.t.students)) { TD = Object.assign({ students: [], ses: {} }, d.t); saveT(); }
    toast('تمت استعادة بيانات ' + name); go('today');
  };
}

/* ============ المصحف (المقرر نفسه) ============ */
const R = { ids: [], set: new Set(), title: '', mode: 'page', hide: 'none', all: true };
function planSet() { const set = new Set(); for (const c of [curCycle(), nextCycle()]) { const p = planOf(c); if (p) for (const g of seqOf(p)) set.add(g); const rp = revOf(c); if (rp) for (let g = rp.from; g <= rp.to; g++) set.add(g); } return set; }
function openReader(ids, title) {
  // المصحف بيعرض بس آيات المقرّر الشهري
  const ps = planSet(), keep = ids.filter(g => ps.has(g));
  if (!keep.length) { toast('هذه الآيات ليست من مقرّر الشهر'); return false; }
  Object.assign(R, { ids: keep, set: new Set(keep), title, all: false }); go('read'); return true;
}
const peeked = new Set();
const BASM = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';
// تلوين التجويد: بيانات Quran.com، بتنحمّل بس لما يتفعّل التلوين
const TJ_DESC = ['يأتي بعد حرف المدّ سكون أصلي أو حرف مشدّد في الكلمة نفسها.', 'يأتي بعد حرف المدّ همزة في الكلمة نفسها.', 'يأتي بعد حرف المدّ همزة في أول الكلمة التالية، أو سكون عارض عند الوقف.', 'حرف مدّ لا يأتي بعده همز ولا سكون.', 'اهتزاز الصوت عند نطق أحد حروف «قطب جد» ساكنًا.', 'تُقلب النون الساكنة أو التنوين ميمًا مع الغنّة إذا جاء بعدها حرف الباء.', 'تُدغم النون الساكنة أو التنوين مع الغنّة في أحد حروف «ينمو».', 'تُدغم الميم الساكنة في ميم بعدها مع الغنّة.', 'تُدغم النون الساكنة أو التنوين في اللام أو الراء بلا غنّة.', 'حرفان اتفقا في المخرج واختلفا في الصفة، مثل: «قد تبيّن».', 'حرفان تقاربا في المخرج والصفة، مثل: «ألم نخلقكم».', 'تُنطق النون الساكنة أو التنوين بين الإظهار والإدغام مع الغنّة، عند حروف الإخفاء الخمسة عشر.', 'تُخفى الميم الساكنة عند حرف الباء مع الغنّة.', 'صوت يخرج من الأنف في النون والميم المشدّدتين، بمقدار حركتين.', 'همزة الوصل واللام الشمسية والحروف التي تُكتب ولا تُنطق.'];
const TJ_NAMES = [['مدّ لازم ٦ حركات', 0], ['مدّ واجب ٤–٥ حركات', 1], ['مدّ جائز ٢ أو ٤ أو ٦', 2], ['مدّ طبيعي حركتان', 3], ['قلقلة', 4], ['إقلاب', 5], ['إدغام بغنّة', 6], ['إدغام شفوي', 7], ['إدغام بلا غنّة', 8], ['إدغام متجانسين', 9], ['إدغام متقاربين', 10], ['إخفاء', 11], ['إخفاء شفوي', 12], ['غنّة', 13], ['لا يُلفظ', 14]];
let tjLoading = false;
function loadTJ(cb) {
  if (window.TAJWEED) return cb && cb();
  if (tjLoading) return; tjLoading = true;
  const sc = document.createElement('script'); sc.src = 'data/tajweed.js';
  sc.onload = () => { tjLoading = false; cb && cb(); };
  sc.onerror = () => { tjLoading = false; toast('تعذّر تحميل بيانات التجويد'); };
  document.head.appendChild(sc);
}
function tjWords(g, weak) {
  const out = []; let cur = '';
  const push = () => { if (cur) { out.push(cur); cur = ''; } };
  for (const sg of window.TAJWEED.a[g - 1]) {
    const t = typeof sg === 'string' ? sg : sg[0], c = typeof sg === 'string' ? -1 : sg[1];
    t.split(' ').forEach((part, k) => { if (k > 0) push(); if (part) cur += c >= 0 ? `<span class="tj t${c > 13 ? 14 : c}">${esc(part)}</span>` : esc(part); });
  }
  push();
  return out.map((w, i) => `<span class="w${weak.includes(i) ? ' weak' : ''}" data-i="${i}">${w}</span>`).join(' ');
}
function words(g) {
  const weak = S.errs[g] ? S.errs[g].w : [];
  if (S.tajweed && window.TAJWEED) return tjWords(g, weak);
  return txt(g).split(' ').map((w, i) => `<span class="w${weak.includes(i) ? ' weak' : ''}" data-i="${i}">${esc(w)}</span>`).join(' ');
}
function vRead() {
  if (RC) stopRecite();
  if (S.tajweed && !window.TAJWEED) loadTJ(() => { if (TAB === 'read') render(); });
  const c = curCycle(), p = planOf(c);
  if (!p && R.all) {
    view.innerHTML = `<div class="card empty"><h2>يعرض المصحف مقرّرك</h2><p>أدخل مقرّر هذا الشهر ليظهر هنا.</p><button class="btn pri" id="goSetup">إدخال المقرّر</button></div>`;
    $('#goSetup').onclick = () => go('setup');
    return;
  }
  if (R.all) { const seq = seqOf(p); Object.assign(R, { ids: seq, set: new Set(seq), title: `مقرر ${c.name}: ${idsTxt(seq)}` }); }
  const sch = p ? schedule(c, p) : [];
  const todayE = sch.find(e => e.today && e.ids);
  const rv = reviewToday();
  const T = iso(today());
  if (S.cnt.d !== T) S.cnt = { d: T, m: {} };
  peeked.clear();
  // تظليل ورد اليوم ومراجعته داخل المصحف
  const todayRow = sch.find(e => e.today) || (revOf(c) ? daysOf(c).find(e => e.today) : null);
  const hE = todayE || sch.find(e => e.type === 'todo' && e.k > iso(today()) && e.ids);
  const hLab = !hE ? '' : hE === todayE ? (todayE.type === 'lesson' ? 'تسميع اليوم' : 'ورد اليوم') : `الورد القادم (${WD[hE.d.getDay()]})`;
  const hN = new Set(!S.hlOff && hE ? hE.ids.filter(g => R.set.has(g)) : []), hR = new Set(!S.hlOff && todayRow && todayRow.rv ? todayRow.rv.filter(g => R.set.has(g)) : []);
  const hc = g => hN.has(g) ? ' hl-n' : hR.has(g) ? ' hl-r' : '';
  let body = '';
  if (R.mode === 'page') {
    let lo = TOTAL, hi = 1; for (const g of R.ids) { if (g < lo) lo = g; if (g > hi) hi = g; }
    const p1 = pageOf(lo), p2 = Math.min(pageOf(hi), p1 + 60);
    for (let pg = p1; pg <= p2; pg++) {
      const [a, z] = pageRange(pg); let h = '', any = false;
      for (let g = a; g <= z; g++) if (R.set.has(g)) { any = true; break; }
      if (!any) continue;
      for (let g = a; g <= z; g++) {
        if (!R.set.has(g)) continue;
        const [s, n] = SA(g);
        if (n === 1) h += `<span class="sura">سورة ${esc(Q.names[s - 1])}</span>${s !== 1 && s !== 9 ? `<span class="basm">${BASM}</span>` : ''}`;
        h += `<span class="ay${hc(g)}" data-g="${g}">${words(g)} <span class="num">﴿${AR(n)}﴾</span></span> `;
      }
      body += `<div class="page">${h}<span class="pno">${AR(pg)}</span></div>`;
    }
  } else {
    for (const g of R.ids.slice(0, 400)) {
      const [s, n] = SA(g), k = S.cnt.m[g] || 0;
      body += `<div class="ayc ay ${k >= S.goal ? 'repdone' : ''}${hc(g)}" data-g="${g}"><div class="t">${words(g)} <span class="num">﴿${AR(n)}﴾</span></div>
        <div class="meta"><span>${esc(nameOf(s))} ${AR(n)}، ص ${AR(pageOf(g))}</span><span class="row"><button class="btn sm aud" data-play="${g}">▶ استمع</button><a class="btn sm audl" href="${srcOf(g)}" target="_blank" rel="noopener">▶ استمع</a><button class="btn sm cnt" data-cnt="${g}" aria-label="عداد التكرار">${AR(k)}/${AR(S.goal)}</button></span></div></div>`;
    }
  }
  const quick = [];
  if (p) quick.push(`<button class="chip ${R.all ? 'on' : ''}" id="rAll">المقرر كامل</button>`);
  if (todayE) quick.push(`<button class="chip" id="rToday">${todayE.type === 'lesson' ? 'تسميع اليوم' : 'ورد اليوم'}</button>`);
  if (hE || (todayRow && todayRow.rv)) quick.push(`<button class="chip ${S.hlOff ? '' : 'on'}" id="hlBtn" aria-pressed="${!S.hlOff}">تظليل ورد اليوم</button>`);
  view.innerHTML = `
    <div class="rbar">
      <div class="row" style="flex-wrap:nowrap">${R.all ? '' : '<button class="btn sm back" data-back>→ رجوع</button>'}<div class="rtitle">${esc(R.title)}</div></div>
      ${quick.length ? `<div class="chips">${quick.join('')}</div>` : ''}
      <div class="row">
        <div class="seg"><button data-m="page" class="${R.mode === 'page' ? 'on' : ''}">صفحات</button><button data-m="ayah" class="${R.mode === 'ayah' ? 'on' : ''}">آية آية</button></div>
        <select id="hideSel" class="sel" aria-label="إخفاء النص"><option value="none">النص ظاهر</option><option value="all">إخفاء الآيات</option><option value="first">إظهار أول كلمة فقط</option></select>
        <button class="chip ${S.tajweed ? 'on' : ''}" id="tjBtn" aria-pressed="${S.tajweed ? 'true' : 'false'}">تلوين التجويد</button>
      </div>
      ${S.tajweed ? `<details class="tjleg" id="tjGuide" ${S.tjGuideClosed ? '' : 'open'}><summary>دليل أحكام التجويد</summary><div class="tjguide">${TJ_NAMES.map(([n, c]) => `<div><i class="t${c}"></i><span><b>${n}</b>${TJ_DESC[c]}</span></div>`).join('')}</div><p class="note">مصدر أحكام التجويد: بيانات موقع Quran.com. وتبقى القراءة على الشيخ هي الأصل.</p></details>` : ''}
      <div class="row">
        <button class="btn sm pri" id="qzBtn">اختبار</button>
        <button class="btn sm pri aud recb" id="recBtn">تسميع صوتي</button>
        <button class="btn sm aud" id="playAll">▶ الحصري</button>
        <button class="btn sm" id="cmpBtn">قارن مع قارئ</button>
        <button class="btn sm audl" id="playLinks">▶ الحصري</button>
        <button class="btn sm" id="optBtn" aria-expanded="${R.opt ? 'true' : 'false'}">خيارات</button>
      </div>
      <div class="optp" ${R.opt ? '' : 'hidden'}>
        <div class="row"><span class="note">حجم الخط</span><button class="btn sm" data-fz="-1" aria-label="تصغير الخط">أ−</button><button class="btn sm" data-fz="1" aria-label="تكبير الخط">أ+</button></div>
        <div class="row aud">
          <select id="rep" class="sel" aria-label="تكرار كل آية">${[1, 2, 3, 5, 7, 10].map(n => `<option value="${n}" ${S.rep === n ? 'selected' : ''}>تكرار كل آية ${AR(n)}×</option>`).join('')}</select>
          <select id="rate" class="sel" aria-label="السرعة">${[0.75, 1, 1.25].map(n => `<option value="${n}" ${S.rate === n ? 'selected' : ''}>السرعة ${AR(n)}×</option>`).join('')}</select>
          <label class="note"><input type="checkbox" id="echo" ${S.echo ? 'checked' : ''}> وقفة للترديد بعده</label>
        </div>
        ${R.mode === 'ayah' ? `<div class="row"><label class="note" for="goal">عدّاد التكرار لكل آية:</label><select id="goal" class="sel">${[3, 5, 7, 10, 15, 20, 30].map(n => `<option value="${n}" ${S.goal === n ? 'selected' : ''}>${AR(n)} مرات</option>`).join('')}</select></div>` : ''}
      </div>
      <p class="note emb-note">${R.mode === 'ayah' ? 'تُفتح تلاوة الحصري في المتصفح خارج التطبيق.' : ''}</p>
    </div>
    ${hN.size || hR.size ? `<div class="hleg">${hN.size ? `<span><i class="hl-n"></i>${hLab}</span>` : ''}${hR.size ? '<span><i class="hl-r"></i>مراجعة اليوم</span>' : ''}</div>` : ''}
    <div id="txt">${body}</div>`;
  $('#hideSel').value = R.hide; applyHide();
  const ra = $('#rAll'); if (ra) ra.onclick = () => { R.all = true; render(); };
  const hb = $('#hlBtn'); if (hb) hb.onclick = () => { S.hlOff = !S.hlOff; save(); render(); };
  const rt = $('#rToday'); if (rt) rt.onclick = () => openReader(todayE.ids, `${todayE.type === 'lesson' ? 'تسميع' : 'ورد'} اليوم: ${idsTxt(todayE.ids)}`);
  view.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { R.mode = b.dataset.m; stopRecite(); render(); });
  $('#hideSel').onchange = e => { R.hide = e.target.value; applyHide(); };
  const tg = $('#tjGuide'); if (tg) tg.ontoggle = () => { S.tjGuideClosed = !tg.open; save(); };
  $('#tjBtn').onclick = () => { S.tajweed = !S.tajweed; save(); if (S.tajweed && !window.TAJWEED) { toast('جارٍ تحميل التجويد…'); loadTJ(() => { if (TAB === 'read') render(); }); } else render(); };
  view.querySelectorAll('[data-fz]').forEach(b => b.onclick = () => { S.fs = Math.min(1.8, Math.max(0.7, Math.round((S.fs + b.dataset.fz * 0.1) * 10) / 10)); save(); applyTheme(); });
  $('#qzBtn').onclick = () => startQuiz(R.ids, R.all ? 'المقرّر' : R.title.split(':')[0]);
  $('#optBtn').onclick = () => { R.opt = !R.opt; const pnl = view.querySelector('.optp'); pnl.hidden = !R.opt; $('#optBtn').setAttribute('aria-expanded', R.opt); };
  $('#playAll').onclick = () => play(R.ids);
  $('#playLinks').onclick = () => { R.mode = 'ayah'; render(); toast('اضغط «استمع» بجانب أي آية لتُفتح تلاوة الحصري في المتصفح', 4500); };
  $('#recBtn').onclick = () => RC ? stopRecite() : startRecite();
  $('#cmpBtn').onclick = () => pickReciter(R.ids, (PL && curG()) || (todayE && todayE.ids && R.all ? todayE.ids[0] : R.ids[0]));
  $('#rep').onchange = e => { S.rep = +e.target.value; save(); };
  $('#rate').onchange = e => { S.rate = +e.target.value; audio.playbackRate = S.rate; save(); };
  $('#echo').onchange = e => { S.echo = e.target.checked; save(); };
  const gl = $('#goal'); if (gl) gl.onchange = e => { S.goal = +e.target.value; save(); render(); };
  $('#txt').onclick = e => {
    const pb = e.target.closest('[data-play]');
    if (pb) { const g = +pb.dataset.play; return play([g]); }
    const cb = e.target.closest('[data-cnt]');
    if (cb) return bump(+cb.dataset.cnt, cb);
    const w = e.target.closest('.w');
    if (R.hide !== 'none' && w && !w.closest('.out') && !RC) {
      const g = +w.closest('.ay').dataset.g, i = +w.dataset.i, key = g + ':' + i;
      if (!w.classList.contains('shown') && !w.classList.contains('hint') && !peeked.has(key)) { peeked.add(key); recordErr(g, i); }
      w.classList.toggle('shown'); return;
    }
    const ay = e.target.closest('.ay');
    if (ay && R.mode === 'page' && !RC && !EMBED && !ay.classList.contains('out')) { const g = +ay.dataset.g; play(R.ids.slice(Math.max(0, R.ids.indexOf(g)))); }
  };
  markPlaying();
  if (!R.all && !PL && R.mode === 'page') { const f = document.querySelector('#txt .ay:not(.out)'); if (f) requestAnimationFrame(() => f.scrollIntoView({ block: 'start' })); }
  else if (R.all && !PL && !R.seen) { R.seen = 1; const f = document.querySelector('#txt .hl-n, #txt .hl-r'); if (f) requestAnimationFrame(() => f.scrollIntoView({ block: 'center' })); }
}
function applyHide() {
  const t = $('#txt'); if (!t) return;
  t.classList.toggle('hide', R.hide !== 'none');
  t.querySelectorAll('.w.hint').forEach(w => w.classList.remove('hint'));
  if (R.hide === 'first') t.querySelectorAll('.ay:not(.out) .w[data-i="0"]').forEach(w => w.classList.add('hint'));
}
function bump(g, btn) {
  const k = (S.cnt.m[g] || 0) + 1; S.cnt.m[g] = k; save();
  btn.textContent = `${AR(k)}/${AR(S.goal)}`;
  if (k === S.goal) {
    const card = btn.closest('.ayc'); card.classList.add('repdone');
    S.act[iso(today())] = 1; save();
    toast('أتممت تكرار هذه الآية');
    const nx = card.nextElementSibling; if (nx) setTimeout(() => nx.scrollIntoView({ block: 'center', behavior: 'smooth' }), 400);
  }
}

/* ============ الصوت ============ */
const audio = new Audio();
audio.preload = 'auto';
let PL = null;
const pad3 = n => String(n).padStart(3, '0');
const srcOf = (g, alt) => { const [s, a] = SA(g); return alt ? `https://cdn.islamic.network/quran/audio/128/ar.husary/${g}.mp3` : `https://everyayah.com/data/${S.reciter}/${pad3(s)}${pad3(a)}.mp3`; };
const playerEl = document.createElement('div');
playerEl.className = 'player';
playerEl.innerHTML = `<span id="plInfo"></span><span class="row"><button class="btn sm" id="plPause">⏸</button><button class="btn sm" id="plStop">■ إيقاف</button></span>`;
document.body.appendChild(playerEl);
$('#plStop').onclick = () => stopPlay();
$('#plPause').onclick = () => { if (audio.paused) { audio.play(); $('#plPause').textContent = '⏸'; } else { audio.pause(); clearTimeout(PL && PL.t); $('#plPause').textContent = '▶'; } };
const curG = () => PL && PL.list[PL.idx];
function play(list, opts = {}) {
  stopPlay();
  if (!list.length) return;
  PL = { list, idx: 0, left: opts.once ? 1 : S.rep, once: !!opts.once, done: opts.done };
  if (!opts.once) playerEl.classList.add('on');
  loadCur();
}
function loadCur() {
  audio.src = srcOf(curG(), PL.alt);
  audio.playbackRate = S.rate;
  audio.play().catch(err => { if (err && err.name === 'NotAllowedError' && PL) { const d = PL.done; toast('اضغط ▶ للاستماع'); stopPlay(); if (d) d(); } });
  const [s, n] = SA(curG());
  $('#plInfo').textContent = `${nameOf(s)} ${AR(n)}${S.rep > 1 && !PL.once ? `، ${AR(S.rep - PL.left + 1)}/${AR(S.rep)}` : ''}`;
  markPlaying();
}
function markPlaying() {
  document.querySelectorAll('.ay.playing').forEach(x => x.classList.remove('playing'));
  if (!PL) return;
  const el = document.querySelector(`.ay[data-g="${curG()}"]`);
  if (el) { el.classList.add('playing'); if (!PL.once) el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
}
audio.onended = () => {
  if (!PL) return;
  const next = () => {
    if (!PL) return;
    if (--PL.left > 0) return loadCur();
    PL.left = S.rep; PL.idx++; PL.alt = false;
    if (PL.idx >= PL.list.length) { const d = PL.done; stopPlay(); if (d) d(); return; }
    loadCur();
  };
  if (S.echo && !PL.once) PL.t = setTimeout(next, (audio.duration || 3) * 1000 / S.rate + 500);
  else next();
};
audio.onerror = () => {
  if (!PL || audio.src !== srcOf(curG(), PL.alt)) return;
  if (!PL.alt) { PL.alt = true; loadCur(); }
  else { const d = PL.done; toast('تعذّر تشغيل الصوت، تحقّق من الاتصال'); stopPlay(); if (d) d(); }
};
function stopPlay() {
  if (PL) clearTimeout(PL.t);
  PL = null; audio.pause();
  playerEl.classList.remove('on'); $('#plPause').textContent = '⏸';
  markPlaying();
}

/* ============ التسميع بالصوت ============ */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let RC = null;
const panel = document.createElement('div');
panel.className = 'recite';
panel.innerHTML = `<div class="row" style="justify-content:space-between"><b id="rcState"></b><span class="row"><button class="btn sm pri" id="rcGo" hidden>متابعة الاستماع</button><button class="btn sm" id="rcStop">إنهاء</button></span></div>
  <div class="msg" id="rcMsg"></div><div class="heard" id="rcHeard"></div>`;
document.body.appendChild(panel);
$('#rcStop').onclick = () => finishRecite(true);
$('#rcGo').onclick = () => { if (RC && RC.d) listen(); };
// الإملاء من Claude: بيحوّل صوتك لكلمات جوّا صفحات Claude، بدل المايك المحجوب
let DCAP = null, dDone = 0;
const dToks = t => String(t || '').trim().split(/\s+/).filter(Boolean);
if (EMBED && window.claude && window.claude.use) window.claude.use('dictation').then(d => {
  if (!d) return;
  DCAP = d; document.documentElement.classList.add('dict');
  d.onPartial(({ text }) => { if (!RC || !RC.d) return; const t = dToks(text), upto = Math.max(dDone, t.length - 2); if (upto > dDone) { feed(t.slice(dDone, upto)); dDone = upto; } if (RC) $('#rcHeard').textContent = text ? 'المسموع: ' + text : ''; });
  d.onFinal(({ text }) => { if (!RC || !RC.d) return; const t = dToks(text); if (t.length > dDone) feed(t.slice(dDone)); dDone = 0; });
  d.onState(({ state }) => { if (!RC || !RC.d) return; if (state === 'listening') { setState(); $('#rcGo').hidden = true; } else if (state === 'idle' && RC.active) { $('#rcState').textContent = 'توقف الاستماع'; $('#rcGo').hidden = false; } });
}).catch(() => {});
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
function eq(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  const L = Math.max(a.length, b.length);
  if (L <= 2) return false;
  return lev(a, b) <= (L <= 5 ? 1 : L <= 9 ? 2 : 3);
}
// نغمة خفيفة عند بدء التسميع وإنهائه (تُولَّد بالمتصفح بلا ملفات)
let ACX = null;
function chime(up) {
  try {
    ACX = ACX || new (window.AudioContext || window.webkitAudioContext)();
    if (ACX.state === 'suspended') ACX.resume();
    const t0 = ACX.currentTime + 0.01, notes = up ? [660, 880] : [880, 587];
    notes.forEach((f, k) => {
      const o = ACX.createOscillator(), g = ACX.createGain(), t = t0 + k * 0.11;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.25, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g).connect(ACX.destination); o.start(t); o.stop(t + 0.25);
    });
  } catch (e) {}
}
function startRecite() {
  const useD = EMBED && DCAP;
  if (!useD && (!SR || EMBED)) { toast('المتصفح لا يدعم التسميع الصوتي. جرّب متصفح كروم.', 4000); return; }
  stopPlay();
  R.hide = R.hide === 'none' ? 'all' : R.hide; $('#hideSel').value = R.hide; applyHide();
  const els = [];
  for (const g of R.ids) document.querySelectorAll(`#txt .ay[data-g="${g}"]:not(.out) .w`).forEach(el => els.push(el));
  els.forEach(el => el.classList.remove('ok', 'err', 'fixed', 'cur', 'shown'));
  const W = els.map(el => ({ el, n: nz(el.textContent), g: +el.closest('.ay').dataset.g, i: +el.dataset.i })).filter(w => w.n);
  if (!W.length) return;
  RC = { W, ptr: 0, miss: 0, errs: [], errG: new Set(), active: true, paused: false, d: !!useD };
  const go = $('#rcGo'); go.hidden = true; go.textContent = 'متابعة الاستماع'; go.onclick = () => { if (RC && RC.d) listen(); };
  panel.classList.add('on'); $('#recBtn').textContent = 'إيقاف التسميع';
  $('#rcStop').textContent = 'إنهاء'; $('#rcStop').onclick = () => finishRecite(true);
  $('#rcMsg').textContent = 'ابدأ القراءة من أول المقطع…'; $('#rcHeard').textContent = '';
  chime(true); setCur(); setState();
  // الإملاء يجب أن يبدأ مباشرة من الضغطة، أما المايك فينتظر انتهاء النغمة كي لا يقطعها الهاتف
  if (RC.d) listen(); else { const me = RC; setTimeout(() => { if (RC === me) listen(); }, 320); }
}
function setState() { $('#rcState').innerHTML = RC && !RC.paused ? '<span class="dot"></span>جارٍ الاستماع…' : 'الحصري يقرأ…'; }
function listen() {
  if (!RC || !RC.active) return;
  if (RC.d) {
    // نسخة Claude: الإملاء بدل المايك. لازم يبدأ مباشرة من ضغطة المستخدم
    dDone = 0; $('#rcGo').hidden = true;
    DCAP.start().catch(e => { const m = String(e && (e.message || e.code || e)); if (/not_granted/.test(m)) { toast('يجب السماح باستخدام الميكروفون', 4000); finishRecite(true); } else { $('#rcState').textContent = 'توقف الاستماع'; $('#rcGo').hidden = false; } });
    return;
  }
  const r = new SR();
  r.lang = 'ar-SA'; r.continuous = true; r.interimResults = true; r.maxAlternatives = 1;
  let seen = new Map();
  r.onstart = () => { seen = new Map(); setState(); };
  r.onresult = e => {
    if (!RC || RC.paused) return;
    let heard = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const res = e.results[i], toks = res[0].transcript.trim().split(/\s+/).filter(Boolean);
      heard = res[0].transcript;
      const done = seen.get(i) || 0;
      const upto = res.isFinal ? toks.length : Math.max(done, toks.length - 2);
      if (upto > done) { feed(toks.slice(done, upto)); seen.set(i, upto); }
      if (!RC) return;
    }
    $('#rcHeard').textContent = heard ? 'المسموع: ' + heard : '';
  };
  r.onerror = e => {
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { toast('يجب السماح للمتصفح باستخدام الميكروفون', 4000); finishRecite(true); }
    else if (e.error === 'network') toast('التسميع يتطلب اتصالًا بالإنترنت');
  };
  r.onend = () => { if (RC && RC.active && !RC.paused && RC.rec === r) setTimeout(listen, 150); };
  RC.rec = r;
  try { r.start(); } catch (e) {}
}
function setCur() {
  document.querySelectorAll('.w.cur').forEach(x => x.classList.remove('cur'));
  const w = RC && RC.W[RC.ptr];
  if (w) { w.el.classList.add('cur'); w.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
}
function okAt(i) {
  const w = RC.W[i];
  w.el.classList.add(w.el.classList.contains('err') ? 'fixed' : 'ok', 'shown');
  w.el.classList.remove('err');
  RC.ptr = i + 1; RC.miss = 0;
}
const errLimit = () => (S.errLimit ?? 3);
function errAt(i, why) {
  const w = RC.W[i];
  if (!w.el.classList.contains('err')) { RC.errs.push(w.el.textContent); RC.errG.add(w.g); recordErr(w.g, w.i); }
  RC.nErr = (RC.nErr || 0) + 1; if (errLimit() && RC.nErr >= errLimit()) RC.over = true;
  w.el.classList.add('err', 'shown');
  $('#rcMsg').innerHTML = `${why}: <b>${esc(w.el.textContent)}</b>`;
}
function feed(toks) {
  const W = RC.W;
  for (let j = 0; j < toks.length && RC && RC.ptr < W.length; j++) {
    const t = nz(toks[j]); if (!t) continue;
    const p = RC.ptr;
    if (eq(t, W[p].n)) { okAt(p); $('#rcMsg').textContent = ''; continue; }
    if (j + 1 < toks.length && eq(t + nz(toks[j + 1]), W[p].n)) { okAt(p); j++; continue; }
    if (p + 1 < W.length && eq(t, W[p].n + W[p + 1].n)) { okAt(p); okAt(p + 1); continue; }
    let jumped = false;
    for (let k = 1; k <= 3 && p + k < W.length; k++) {
      if (eq(t, W[p + k].n) && (k === 1 || t.length >= 3)) {
        for (let m = p; m < p + k; m++) errAt(m, 'سقطت');
        for (let m = p; m < p + k; m++) { W[m].el.classList.remove('err'); W[m].el.classList.add('fixed'); }
        okAt(p + k); jumped = true; break;
      }
    }
    if (jumped) continue;
    if (p > 0 && eq(t, W[p - 1].n)) continue;
    if (++RC.miss >= 2) { RC.miss = 0; errAt(p, 'الصواب'); if (RC.over) break; correct(W[p].g); return; }
    if (RC.over) break;
  }
  if (RC && RC.over) { finishRecite('limit'); return; }
  if (!RC) return;
  setCur();
  if (RC.ptr >= W.length) finishRecite(false);
}
function correct(g) {
  if (!S.fixAudio || RC.d) return;
  RC.paused = true; setState();
  try { RC.rec.abort(); } catch (e) {}
  play([g], { once: true, done: () => { if (!RC) return; RC.paused = false; listen(); } });
}
function finishRecite(manual) {
  if (!RC) return;
  const errs = RC.errs, nErr = RC.nErr || 0, total = RC.W.length, got = RC.ptr, errG = RC.errG, W = RC.W;
  if (RC.d) { try { DCAP.stop().catch(() => {}); } catch (e) {} }
  RC.active = false; try { RC.rec && RC.rec.abort(); } catch (e) {}
  $('#rcGo').hidden = true;
  RC = null; stopPlay(); setTimeout(() => chime(false), 120);
  document.querySelectorAll('.w.cur').forEach(x => x.classList.remove('cur'));
  const b = $('#recBtn'); if (b) b.textContent = 'تسميع صوتي';
  if (manual === 'limit') {
    // كثرة الأخطاء: يتوقف التسميع ويُعرض ما أُخطئ فيه مع زر للإعادة
    $('#rcState').textContent = 'توقف التسميع لكثرة الأخطاء';
    $('#rcMsg').innerHTML = `عدد الأخطاء: ${AR(nErr)}<br><span style="font-family:var(--q);font-size:20px">${errs.map(esc).join('، ')}</span><br>راجع المقطع ثم أعد المحاولة.`;
    $('#rcHeard').textContent = '';
    const g = $('#rcGo'); g.textContent = 'إعادة التسميع'; g.hidden = false; g.onclick = startRecite;
    $('#rcStop').textContent = 'إغلاق';
    $('#rcStop').onclick = () => { panel.classList.remove('on'); $('#rcStop').textContent = 'إنهاء'; $('#rcStop').onclick = () => finishRecite(true); };
    return;
  }
  if (manual && got < total) { panel.classList.remove('on'); return; }
  // تسميع كامل: الآيات اللي قريتها صح تنقص من سجل الأخطاء
  for (const g of new Set(W.map(w => w.g))) if (!errG.has(g) && S.errs[g]) { S.errs[g].n--; if (S.errs[g].n <= 0) delete S.errs[g]; }
  S.act[iso(today())] = 1; if (!errs.length) S.cleanRec = (S.cleanRec || 0) + 1; save(); checkBadges();
  $('#rcState').textContent = errs.length ? 'انتهى التسميع' : 'تسميع بلا أخطاء، ما شاء الله';
  $('#rcMsg').innerHTML = errs.length ? `عدد الأخطاء: ${AR(errs.length)}<br><span style="font-family:var(--q);font-size:20px">${errs.map(esc).join('، ')}</span>` : '';
  $('#rcHeard').textContent = '';
  $('#rcStop').textContent = 'إغلاق';
  $('#rcStop').onclick = () => { panel.classList.remove('on'); $('#rcStop').textContent = 'إنهاء'; $('#rcStop').onclick = () => finishRecite(true); };
}
function stopRecite() { if (RC) finishRecite(true); panel.classList.remove('on'); }

/* ============ تشغيل ============ */
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => { if (b.dataset.tab === 'read') R.all = true; go(b.dataset.tab); });
$('#who').onclick = () => go('users');
$('#home').onclick = () => go('today');
$('#gear').onclick = () => go('settings');
/* ============ مقارنة التسميع بتلاوة الحصري ============
   يسجّل المستخدم الآية، ويُحمَّل ملف القارئ المختار للآية نفسها، ثم يُحلَّل الصوتان:
   المدة، والسرعة في كل مقطع (بمحاذاة DTW على خصائص MFCC)، والوقفات.
   المقارنة صوتية تقريبية، ولا تحكم على الحروف ولا على أحكام التجويد. */
const L = (ar, en) => isEn() ? en : ar;
const CMP_SR = 16000, HOP = 160, WIN = 400, NFFT = 512, NMEL = 24, NCEP = 12;
let CM = null;
const cmpAudio = new Audio();
const REF = new Map();
const sec = v => AR((Math.round(v * 10) / 10).toFixed(1)).replace('.', isEn() ? '.' : '٫');
const pct = v => AR(Math.round(v));

function startCompare(ids, g) {
  if (EMBED) { toast(L('مقارنة التسميع متاحة في نسخة الموقع فقط.', 'Recitation comparison works on the website version only.'), 4000); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !(window.AudioContext || window.webkitAudioContext)) { toast(L('المتصفح لا يدعم التسجيل الصوتي.', 'This browser cannot record audio.'), 4000); return; }
  if (!ids || !ids.length) return;
  stopRecite(); stopPlay();
  CM = { ids: ids.slice(), g: ids.includes(g) ? g : ids[0], phase: 'ready', hide: false, res: null };
  refLoad(CM.g);
  go('cmp');
}
// نافذة اختيار القارئ قبل المقارنة
const SITE_URL = 'https://moh-fad.github.io/moqarari/';
function pickReciter(ids, g) {
  if (!ids || !ids.length) return;
  const el = document.createElement('div'); el.className = 'sheetbg';
  const close = () => el.remove();
  el.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${L('اختر القارئ', 'Choose a reciter')}">
    <h2>${L('قارن تسميعك مع قارئ', 'Compare your recitation with a reciter')}</h2>
    <p class="note">${L('اختر القارئ بحسب السرعة التي تريد أن تقارن بها قراءتك.', 'Choose a reciter by the pace you want to compare with.')}</p>
    <div class="rlist">${CMPR.map((r, i) => `<button class="ropt ${r.k === CR().k ? 'on' : ''}" data-pr="${r.k}"><span class="spd s${i}"><i></i><i></i><i></i></span><span><b>${L(r.n, r.en)}</b><small>${L(r.d, r.de)}</small></span></button>`).join('')}</div>
    ${EMBED ? `<p class="note">${L('المقارنة تحتاج إلى الميكروفون، وهو غير متاح داخل Claude. افتح نسخة الموقع لاستخدامها.', 'The comparison needs the microphone, which is not available inside Claude. Open the website version to use it.')}</p><a class="btn pri" href="${SITE_URL}" target="_blank" rel="noopener">${L('افتح نسخة الموقع', 'Open the website version')}</a>` : ''}
    <button class="btn" data-x>${L('إلغاء', 'Cancel')}</button></div>`;
  document.body.appendChild(el);
  el.onclick = e => {
    if (e.target === el || e.target.closest('[data-x]')) return close();
    const b = e.target.closest('[data-pr]'); if (!b) return;
    S.cmpR = b.dataset.pr; save();
    if (EMBED) { el.querySelectorAll('.ropt').forEach(x => x.classList.toggle('on', x === b)); return; }
    close(); startCompare(ids, g);
  };
  trNode(el);
  const f = el.querySelector('.ropt.on') || el.querySelector('.ropt'); if (f) f.focus();
}
function cmpAbort() {
  if (!CM) return;
  if (CM.rec) recKill(CM.rec), CM.rec = null;
  cmpAudio.pause();
  if (CM.phase === 'rec') CM.phase = 'ready';
}

/* ---------- ملف الحصري ---------- */
// القرّاء المتاحون للمقارنة، من الأبطأ إلى الأسرع
const CMPR = [
  { k: 'husary', n: 'الحصري', en: 'Al-Husary', d: 'بطيء، مرتّل', de: 'slow, measured', ev: 'Husary_128kbps', qc: 'Husary', isl: 'ar.husary' },
  { k: 'alafasy', n: 'العفاسي', en: 'Al-Afasy', d: 'متوسط', de: 'medium', ev: 'Alafasy_128kbps', qc: 'Alafasy', isl: 'ar.alafasy' },
  { k: 'sudais', n: 'السديس', en: 'As-Sudais', d: 'سريع', de: 'fast', ev: 'Abdurrahmaan_As-Sudais_192kbps', qc: 'Sudais', isl: 'ar.abdurrahmaansudais' }
];
const CR = () => CMPR.find(r => r.k === S.cmpR) || CMPR[0];
const refUrls = (g, r = CR()) => { const [s, a] = SA(g), k = pad3(s) + pad3(a); return [...[128, 192, 64].map(b => `https://cdn.islamic.network/quran/audio/${b}/${r.isl}/${g}.mp3`), `https://verses.quran.com/${r.qc}/mp3/${k}.mp3`, `https://everyayah.com/data/${r.ev}/${k}.mp3`]; };
function refLoad(g) {
  const rr = CR(), key = rr.k + ':' + g;
  if (REF.has(key)) return REF.get(key);
  const p = (async () => {
    for (const u of refUrls(g, rr)) {
      try {
        const r = await fetch(u, { mode: 'cors' });
        if (!r.ok) continue;
        const x = await decode16(await r.arrayBuffer());
        if (x && x.length > CMP_SR * 0.3) return { x, url: u };
      } catch (e) {}
    }
    // إذا منع الخادم تحليل الملف، نكتفي بمدته من مشغّل الصوت
    for (const u of refUrls(g, rr)) {
      const dur = await new Promise(res => { const a = new Audio(); a.preload = 'metadata'; const t = setTimeout(() => res(0), 12000); a.onloadedmetadata = () => { clearTimeout(t); res(isFinite(a.duration) ? a.duration : 0); }; a.onerror = () => { clearTimeout(t); res(0); }; a.src = u; });
      if (dur) return { dur, url: u };
    }
    return null;
  })();
  REF.set(key, p);
  p.then(v => { if (!v) REF.delete(key); });
  return p;
}
async function decode16(ab) {
  const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const oc = new OC(1, 1, CMP_SR);
  const b = await new Promise((res, rej) => { const pr = oc.decodeAudioData(ab, res, rej); if (pr && pr.catch) pr.catch(rej); });
  return toMono16(b);
}
async function toMono16(b) {
  if (b.sampleRate === CMP_SR && b.numberOfChannels === 1) return b.getChannelData(0).slice();
  const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const oc = new OC(1, Math.max(1, Math.ceil(b.duration * CMP_SR)), CMP_SR);
  const s = oc.createBufferSource(); s.buffer = b; s.connect(oc.destination); s.start(0);
  const r = await oc.startRendering();
  return r.getChannelData(0).slice();
}

/* ---------- التسجيل ---------- */
async function recStart() {
  if (!CM || CM.rec) return;
  CM.res = null; CM.err = '';
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch (e) { toast(L('يجب السماح باستخدام الميكروفون', 'Please allow microphone access'), 4000); return; }
  if (!CM || TAB !== 'cmp') { stream.getTracks().forEach(t => t.stop()); return; }
  chime(true);
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') { try { await ctx.resume(); } catch (e) {} }
  const src = ctx.createMediaStreamSource(stream), proc = ctx.createScriptProcessor(4096, 1, 1), mute = ctx.createGain();
  mute.gain.value = 0;
  const ref = await Promise.race([refLoad(CM.g), new Promise(r => setTimeout(() => r(null), 50))]);
  const refDur = ref ? (ref.x ? ref.x.length / CMP_SR : ref.dur) : 0;
  const rc = { stream, ctx, src, proc, mute, chunks: [], skip: Math.round(ctx.sampleRate * 0.4), t0: performance.now(), floor: 0, nb: 0, speech: false, quiet: 0, max: Math.min(240, Math.max(45, refDur * 3)) };
  proc.onaudioprocess = e => {
    if (!CM || CM.rec !== rc) return;
    let d = e.inputBuffer.getChannelData(0);
    if (rc.skip > 0) { const k = Math.min(rc.skip, d.length); rc.skip -= k; d = d.subarray(k); if (!d.length) return; } // تجاهل نغمة البدء
    rc.chunks.push(d.slice());
    let s = 0; for (let i = 0; i < d.length; i++) s += d[i] * d[i];
    const db = 10 * Math.log10(s / d.length + 1e-10), dt = d.length / ctx.sampleRate;
    rc.nb++; rc.floor = rc.nb === 1 ? db : Math.min(rc.floor + 0.02, db < rc.floor ? db : rc.floor + (db - rc.floor) * 0.01);
    const loud = db > rc.floor + 15 && db > -55;
    if (loud) { rc.speech = true; rc.quiet = 0; } else if (rc.speech) rc.quiet += dt;
    const lv = $('#cmLvl'); if (lv) lv.style.width = Math.max(3, Math.min(100, (db + 60) * 2)) + '%';
    const tm = $('#cmTime'); if (tm) tm.textContent = sec((performance.now() - rc.t0) / 1000);
    // إيقاف تلقائي بعد سكوت طويل أو مدة كبيرة
    if ((rc.speech && rc.quiet > 3.5) || (performance.now() - rc.t0) / 1000 > rc.max) recStop();
  };
  src.connect(proc); proc.connect(mute); mute.connect(ctx.destination);
  CM.rec = rc; CM.phase = 'rec';
  vCmp();
}
function recKill(rc) {
  try { rc.proc.onaudioprocess = null; rc.src.disconnect(); rc.proc.disconnect(); } catch (e) {}
  try { rc.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
  try { rc.ctx.close(); } catch (e) {}
}
async function recStop() {
  if (!CM || !CM.rec) return;
  const rc = CM.rec, g = CM.g; CM.rec = null;
  recKill(rc);
  setTimeout(() => chime(false), 120);
  const n = rc.chunks.reduce((a, c) => a + c.length, 0), sr = rc.ctx.sampleRate;
  CM.phase = 'busy'; vCmp();
  try {
    if (n < sr * 0.5) throw new Error('short');
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const buf = new OC(1, 1, sr).createBuffer(1, n, sr), ch = buf.getChannelData(0);
    let o = 0; for (const c of rc.chunks) { ch.set(c, o); o += c.length; }
    const u = await toMono16(buf);
    const ref = await refLoad(g);
    if (!CM || CM.g !== g) return;
    CM.wav && URL.revokeObjectURL(CM.wav);
    CM.wav = URL.createObjectURL(wavBlob(u));
    CM.res = analyze(u, ref, g);
    CM.phase = 'done';
    if (CM.res.ok) {
      S.cmp = S.cmp || {}; const bk = CR().k + ':' + g; S.cmp[bk] = Math.max(S.cmp[bk] || 0, CM.res.score);
      S.cmpN = (S.cmpN || 0) + 1; S.act[iso(today())] = 1; save();
      if (typeof checkBadges === 'function') setTimeout(checkBadges, 400);
    }
  } catch (e) {
    if (!CM) return;
    CM.phase = 'ready'; CM.err = L('التسجيل قصير جدًا، أعد المحاولة.', 'The recording is too short. Try again.');
  }
  if (TAB === 'cmp') vCmp();
}
function wavBlob(x) {
  const b = new ArrayBuffer(44 + x.length * 2), v = new DataView(b), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, CMP_SR, true); v.setUint32(28, CMP_SR * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 0x7fff, true);
  return new Blob([b], { type: 'audio/wav' });
}

/* ---------- خصائص الصوت ---------- */
let MEL = null, HANN = null;
function melInit() {
  HANN = new Float32Array(WIN); for (let i = 0; i < WIN; i++) HANN[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (WIN - 1));
  const mel = f => 2595 * Math.log10(1 + f / 700), inv = m => 700 * (Math.pow(10, m / 2595) - 1);
  const lo = mel(100), hi = mel(7000), pts = [];
  for (let i = 0; i < NMEL + 2; i++) pts.push(Math.round(inv(lo + (hi - lo) * i / (NMEL + 1)) / (CMP_SR / NFFT)));
  MEL = [];
  for (let m = 1; m <= NMEL; m++) {
    const a = pts[m - 1], c = pts[m], b = pts[m + 1], f = [];
    for (let k = a; k <= b; k++) f.push([k, k <= c ? (k - a) / Math.max(1, c - a) : (b - k) / Math.max(1, b - c)]);
    MEL.push(f);
  }
}
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const a = i + k, b = a + len / 2, tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}
function feats(x) {
  if (!MEL) melInit();
  const nf = Math.max(0, Math.floor((x.length - WIN) / HOP) + 1), db = new Float32Array(nf), F = [];
  const re = new Float64Array(NFFT), im = new Float64Array(NFFT), lm = new Float64Array(NMEL);
  for (let f = 0; f < nf; f++) {
    const o = f * HOP; let e = 0;
    re.fill(0); im.fill(0);
    for (let i = 0; i < WIN; i++) { const s = x[o + i]; e += s * s; re[i] = s * HANN[i]; }
    db[f] = 10 * Math.log10(e / WIN + 1e-10);
    fft(re, im);
    for (let m = 0; m < NMEL; m++) { let s = 0; for (const [k, w] of MEL[m]) s += w * (re[k] * re[k] + im[k] * im[k]); lm[m] = Math.log(s + 1e-8); }
    const c = new Float32Array(NCEP);
    for (let k = 1; k <= NCEP; k++) { let s = 0; for (let m = 0; m < NMEL; m++) s += lm[m] * Math.cos(Math.PI * k * (m + 0.5) / NMEL); c[k - 1] = s; }
    F.push(c);
  }
  return { db, F, nf };
}
// تمييز الكلام من السكوت
function vad(db) {
  const n = db.length; if (n < 10) return null;
  const s = Array.from(db).sort((a, b) => a - b), noise = s[Math.floor(n * 0.1)], peak = s[Math.floor(n * 0.98)];
  if (peak - noise < 12 || peak < -60) return null;
  const thr = Math.max(noise + 10, peak - 38), v = new Uint8Array(n);
  for (let i = 0; i < n; i++) v[i] = db[i] > thr ? 1 : 0;
  const runs = (val, maxLen) => { for (let i = 0; i < n;) { if (v[i] !== val) { i++; continue; } let j = i; while (j < n && v[j] === val) j++; if (j - i < maxLen && i > 0 && j < n) v.fill(1 - val, i, j); i = j; } };
  runs(0, 12); runs(1, 6); // سد الفجوات القصيرة (< ١٢٠ م.ث) وحذف الأصوات العابرة
  let a = 0, b = n - 1; while (a < n && !v[a]) a++; while (b > a && !v[b]) b--;
  if (b - a < 20) return null;
  const pauses = [];
  for (let i = a; i <= b;) { if (v[i]) { i++; continue; } let j = i; while (j <= b && !v[j]) j++; if (j - i >= 28) pauses.push([i, j]); i = j; }
  return { v, a, b, thr, peak, pauses };
}
function cmn(F, a, b, k) {
  const out = [], mean = new Float32Array(NCEP);
  for (let i = a; i <= b; i++) for (let c = 0; c < NCEP; c++) mean[c] += F[i][c];
  for (let c = 0; c < NCEP; c++) mean[c] /= (b - a + 1);
  for (let i = a; i <= b; i += k) {
    const v = new Float32Array(NCEP), e = Math.min(b, i + k - 1);
    for (let t = i; t <= e; t++) for (let c = 0; c < NCEP; c++) v[c] += F[t][c] - mean[c];
    for (let c = 0; c < NCEP; c++) v[c] /= (e - i + 1);
    out.push(v);
  }
  return out;
}
// محاذاة الزمن بين التلاوتين
function dtw(A, B) {
  const n = A.length, m = B.length, W = Math.max(Math.ceil(0.35 * Math.max(n, m)), 30), INF = 1e30;
  let prev = new Float64Array(m + 1).fill(INF), cur = new Float64Array(m + 1);
  prev[0] = 0;
  const dir = new Uint8Array(n * m);
  for (let i = 1; i <= n; i++) {
    cur.fill(INF);
    const c0 = i * m / n, lo = Math.max(1, Math.floor(c0 - W)), hi = Math.min(m, Math.ceil(c0 + W)), a = A[i - 1];
    for (let j = lo; j <= hi; j++) {
      const b = B[j - 1]; let d = 0;
      for (let c = 0; c < NCEP; c++) { const t = a[c] - b[c]; d += t * t; }
      d = Math.sqrt(d);
      let best = prev[j - 1] + d * 2, k = 0;
      if (prev[j] + d < best) { best = prev[j] + d; k = 1; }
      if (cur[j - 1] + d < best) { best = cur[j - 1] + d; k = 2; }
      cur[j] = best; dir[(i - 1) * m + j - 1] = k;
    }
    [prev, cur] = [cur, prev];
  }
  const u2h = new Float32Array(n), cnt = new Uint16Array(n), h2u = new Float32Array(m), hc = new Uint16Array(m);
  let i = n - 1, j = m - 1;
  while (i >= 0 && j >= 0) {
    u2h[i] += j; cnt[i]++; h2u[j] += i; hc[j]++;
    if (i === 0 && j === 0) break;
    const k = dir[i * m + j];
    if (i === 0) j--; else if (j === 0) i--; else if (k === 0) { i--; j--; } else if (k === 1) i--; else j--;
  }
  for (let t = 0; t < n; t++) u2h[t] = cnt[t] ? u2h[t] / cnt[t] : t * m / n;
  for (let t = 0; t < m; t++) h2u[t] = hc[t] ? h2u[t] / hc[t] : t * n / m;
  return { u2h, h2u };
}
function envelope(db, a, b, thr, peak, bins = 160) {
  const out = [], len = b - a + 1;
  for (let k = 0; k < bins; k++) {
    const s = a + Math.floor(k * len / bins), e = Math.max(s + 1, a + Math.floor((k + 1) * len / bins));
    let mx = -200; for (let i = s; i < e && i <= b; i++) if (db[i] > mx) mx = db[i];
    out.push(Math.max(0, Math.min(1, (mx - thr) / Math.max(6, peak - thr))));
  }
  return out;
}

/* ---------- التحليل ---------- */
function analyze(u, ref, g) {
  const uf = feats(u), uv = vad(uf.db);
  if (!uv) return { ok: false, msg: L('لم يُلتقط صوت واضح. اقترب من الميكروفون وأعد المحاولة.', 'No clear voice was captured. Move closer to the microphone and try again.') };
  const uDur = (uv.b - uv.a + 1) * HOP / CMP_SR;
  if (!ref) return { ok: false, msg: L(`تعذّر تحميل تلاوة ${CR().n} لهذه الآية. تحقّق من الاتصال وأعد المحاولة.`, `Could not load ${CR().en}'s recitation of this ayah. Check the connection and try again.`) };
  if (!ref.x) {
    const hDur = Math.max(0.5, ref.dur - 0.6), r = uDur / hDur;
    return { ok: true, lite: true, uDur, hDur, r, score: Math.round(Math.max(0, 100 - Math.abs(Math.log(r)) * 180)) };
  }
  const hf = feats(ref.x), hv = vad(hf.db);
  if (!hv) return { ok: false, msg: L(`تعذّر تحليل تلاوة ${CR().n} لهذه الآية.`, `Could not analyse ${CR().en}'s recitation of this ayah.`) };
  const hDur = (hv.b - hv.a + 1) * HOP / CMP_SR, r = uDur / hDur;
  const warn = r < 0.4 || r > 2.8;
  const nU = uv.b - uv.a + 1, nH = hv.b - hv.a + 1, k = Math.max(1, Math.ceil(Math.sqrt(nU * nH / 3e6)));
  const al = dtw(cmn(uf.F, uv.a, uv.b, k), cmn(hf.F, hv.a, hv.b, k));
  // تحويل زمن (بإطارات ١٠ م.ث) من تلاوة إلى أخرى
  const H2U = j => { const t = Math.max(0, Math.min(al.h2u.length - 1, Math.round((j - hv.a) / k))); return uv.a + al.h2u[t] * k; };
  const U2H = i => { const t = Math.max(0, Math.min(al.u2h.length - 1, Math.round((i - uv.a) / k))); return hv.a + al.u2h[t] * k; };
  // الكلمات: موضع تقريبي لكل كلمة على زمن الحصري المسموع، بحسب عدد حروفها
  const ws = txt(g).split(' '), wl = ws.map(w => Math.max(1, nz(w).length)), tot = wl.reduce((a, b) => a + b, 0);
  const cum = [0]; wl.forEach(l => cum.push(cum[cum.length - 1] + l / tot));
  const hVoicedBefore = new Float32Array(hf.nf + 1); for (let i = 0; i < hf.nf; i++) hVoicedBefore[i + 1] = hVoicedBefore[i] + (i >= hv.a && i <= hv.b && hv.v[i] ? 1 : 0);
  const hVoiced = hVoicedBefore[hv.b + 1];
  const fracAt = j => hVoicedBefore[Math.max(0, Math.min(hf.nf, Math.round(j)))] / Math.max(1, hVoiced);
  const wordAt = j => { const f = fracAt(j); let w = 0; while (w < ws.length - 1 && cum[w + 1] < f) w++; return w; };
  const waqf = ws.map(w => /[\u06D6-\u06DC]$/.test(w));
  const bound = j => { // وقفة الحصري تقع بعد أي كلمة؟ نفضّل علامة الوقف القريبة
    const f = fracAt(j); let best = 0, bd = 9;
    for (let w = 0; w < ws.length - 1; w++) { const d = Math.abs(cum[w + 1] - f) - (waqf[w] ? 0.08 : 0); if (d < bd) { bd = d; best = w; } }
    return best;
  };
  // المقاطع بين وقفات الحصري
  const hp = hv.pauses, cuts = hp.map(([s, e]) => ({ s, e, w: bound((s + e) / 2) }));
  for (let i = 1; i < cuts.length; i++) if (cuts[i].w <= cuts[i - 1].w) cuts[i].w = Math.min(ws.length - 2, cuts[i - 1].w + 1);
  const segs = [];
  let start = hv.a, w0 = 0;
  [...cuts, { s: hv.b + 1, e: hv.b + 1, w: ws.length - 1 }].forEach(c => {
    const hs = start, he = c.s - 1;
    if (he > hs) {
      const us = H2U(hs), ue = H2U(he);
      let uvc = 0; for (let i = Math.round(us); i <= Math.round(ue); i++) uvc += uv.v[i] ? 1 : 0;
      let hvc = 0; for (let i = hs; i <= he; i++) hvc += hv.v[i] ? 1 : 0;
      segs.push({ text: ws.slice(w0, Math.max(w0, c.w) + 1).join(' '), h: (he - hs + 1) * HOP / CMP_SR, u: Math.max(0, ue - us + 1) * HOP / CMP_SR, r: Math.max(1, uvc) / Math.max(1, hvc), hs, he, us, ue });
    }
    start = c.e; w0 = Math.min(ws.length - 1, c.w + 1);
  });
  // مطابقة الوقفات
  const used = new Set(), extra = [];
  for (const [s, e] of uv.pauses) {
    const hc = U2H((s + e) / 2), len = (e - s) * HOP / CMP_SR;
    const m = hp.findIndex(([a, b], i) => !used.has(i) && hc >= a - 45 && hc <= b + 45);
    if (m >= 0) used.add(m); else extra.push({ w: ws[wordAt(hc)], len });
  }
  const missed = hp.map((p, i) => used.has(i) ? null : { w: ws[bound((p[0] + p[1]) / 2)] }).filter(Boolean);
  const hw = segs.reduce((a, s) => a + s.h, 0) || 1;
  const pace = segs.reduce((a, s) => a + s.h * Math.max(0, 100 - Math.abs(Math.log(s.r)) * 180), 0) / hw;
  const pz = hp.length + extra.length ? 100 * used.size / (hp.length + extra.length) : 100;
  return {
    ok: true, warn, uDur, hDur, r, segs, hp: hp.length, up: uv.pauses.length, extra, missed,
    score: Math.round(warn ? Math.min(40, 0.6 * pace + 0.4 * pz) : 0.6 * pace + 0.4 * pz), pace: Math.round(pace), pz: Math.round(pz),
    env: { h: envelope(hf.db, hv.a, hv.b, hv.thr, hv.peak), u: envelope(uf.db, uv.a, uv.b, uv.thr, uv.peak), nH, nU, ha: hv.a, ua: uv.a }
  };
}

/* ---------- الواجهة ---------- */
const paceTag = r => r < 0.8 ? ['fast', L('أسرع', 'Faster')] : r > 1.25 ? ['slow', L('أبطأ', 'Slower')] : ['ok', L('مناسب', 'Close')];
function durLine(r) {
  if (r >= 0.9 && r <= 1.1) return L(`سرعتك قريبة جدًا من سرعة ${CR().n}.`, `Your pace is very close to ${CR().en}'s.`);
  if (r < 0.9) return L(`مدة قراءتك أقصر من ${CR().n} بنحو ${pct((1 - r) * 100)}٪. انتبه للمدود والغنن، فهي أول ما يُختصر عند الإسراع.`, `Your reading is about ${pct((1 - r) * 100)}% shorter than ${CR().en}'s. Watch the madd and ghunnah, they are the first to be shortened when rushing.`);
  return L(`مدة قراءتك أطول من ${CR().n} بنحو ${pct((r - 1) * 100)}٪.`, `Your reading is about ${pct((r - 1) * 100)}% longer than ${CR().en}'s.`);
}
function cmpSvg(res) {
  const E = res.env, W = 1000, rtl = !isEn(), X = f => rtl ? W - f * W : f * W, bw = W / E.h.length;
  let s = '';
  E.h.forEach((v, i) => { const h = Math.max(1, v * 46); s += `<rect x="${(rtl ? W - (i + 1) * bw : i * bw).toFixed(1)}" y="${(58 - h).toFixed(1)}" width="${(bw * 0.7).toFixed(1)}" height="${h.toFixed(1)}" class="eh"/>`; });
  E.u.forEach((v, i) => { const h = Math.max(1, v * 46); s += `<rect x="${(rtl ? W - (i + 1) * bw : i * bw).toFixed(1)}" y="112" width="${(bw * 0.7).toFixed(1)}" height="${h.toFixed(1)}" class="eu"/>`; });
  res.segs.forEach(g => {
    const cls = paceTag(g.r)[0];
    const x1 = X((g.us - E.ua) / E.nU), x2 = X((g.ue - E.ua) / E.nU);
    s += `<rect x="${Math.min(x1, x2).toFixed(1)}" y="108" width="${Math.abs(x2 - x1).toFixed(1)}" height="54" class="sg ${cls}"/>`;
    [[g.hs, g.us], [g.he, g.ue]].forEach(([h, u]) => { s += `<line x1="${X((h - E.ha) / E.nH).toFixed(1)}" y1="60" x2="${X((u - E.ua) / E.nU).toFixed(1)}" y2="108" class="ln"/>`; });
  });
  return `<svg class="cmsvg" viewBox="0 0 ${W} 166" preserveAspectRatio="none" role="img" aria-label="${L('مخطط محاذاة التلاوتين', 'Alignment of the two recitations')}">${s}</svg>
    <div class="cmleg"><span><i class="eh"></i>${L(`${CR().n}`, `${CR().en}`)}</span><span><i class="eu"></i>${L('أنت', 'You')}</span><span><i class="sg ok"></i>${L('مناسب', 'Close')}</span><span><i class="sg fast"></i>${L('أسرع', 'Faster')}</span><span><i class="sg slow"></i>${L('أبطأ', 'Slower')}</span></div>`;
}
function resHTML(res) {
  if (!res.ok) return `<div class="card"><p>${esc(res.msg)}</p></div>`;
  const ring = `<div class="cmscore" style="--p:${res.score}"><b>${pct(res.score)}</b><span>${L('من ١٠٠', 'of 100')}</span></div>`;
  const head = `<div class="row cmhead">${ring}<div><b>${L('درجة التطابق التقريبية', 'Approximate match score')}</b><p class="note">${L(`المدة: أنت ${sec(res.uDur)} ث، ${CR().n} ${sec(res.hDur)} ث`, `Duration: you ${sec(res.uDur)} s, ${CR().en} ${sec(res.hDur)} s`)}</p></div></div>
    <p>${durLine(res.r)}</p>`;
  if (res.lite) return `<div class="card">${head}<p class="note">${L(`تعذّر تحليل ملف ${CR().n} بالتفصيل على هذا الجهاز، فاقتصرت المقارنة على المدة.`, `${CR().en}'s file could not be analysed in detail on this device, so only the duration was compared.`)}</p></div>`;
  const warn = res.warn ? `<p class="cmwarn">${L('يبدو أن التسجيل لا يطابق الآية كاملة، فالنتيجة غير دقيقة.', 'The recording does not seem to match the whole ayah, so the result is not reliable.')}</p>` : '';
  const notes = [];
  res.extra.forEach(p => notes.push(p.len > 1.6 ? L(`توقّفت طويلًا (${sec(p.len)} ث) عند «${p.w}» تقريبًا، وقد يكون ترددًا في الحفظ.`, `You paused for a long time (${sec(p.len)} s) around «${p.w}», possibly a memorisation hesitation.`) : L(`وقفة لم يقفها ${CR().n} عند «${p.w}» تقريبًا.`, `A pause ${CR().en} did not make around «${p.w}».`)));
  res.missed.forEach(p => notes.push(L(`وقف ${CR().n} بعد «${p.w}» تقريبًا ووصلتَ القراءة.`, `${CR().en} paused after «${p.w}» but you continued.`)));
  const segs = res.segs.length > 1 ? `<h3>${L(`المقاطع بحسب وقفات ${CR().n}`, `Passages by ${CR().en}'s pauses`)}</h3><div class="cmsegs">${res.segs.map(g => { const [c, t] = paceTag(g.r); return `<div class="cmseg"><span class="qtx">${esc(g.text)}</span><span class="row"><em class="tag ${c}">${t}</em><span class="note">${L(`أنت ${sec(g.u)} ث، ${CR().n} ${sec(g.h)} ث`, `You ${sec(g.u)} s, ${CR().en} ${sec(g.h)} s`)}</span></span></div>`; }).join('')}</div>` : '';
  return `<div class="card">${head}${warn}
    <div class="cmstats"><div><b>${pct(res.pace)}</b><span>${L('تطابق السرعة', 'Pace match')}</span></div><div><b>${pct(res.pz)}</b><span>${L('تطابق الوقفات', 'Pause match')}</span></div><div><b>${AR(res.up)} / ${AR(res.hp)}</b><span>${L(`وقفاتك / وقفات ${CR().n}`, 'Your pauses / his')}</span></div></div>
    ${cmpSvg(res)}
    ${notes.length ? `<ul class="cmnotes">${notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : `<p class="note">${L(`وقفاتك موافقة لوقفات ${CR().n}.`, `Your pauses match ${CR().en}'s.`)}</p>`}
    ${segs}</div>`;
}
function vCmp() {
  if (TAB !== 'cmp') return;
  if (!CM) { go('read'); return; }
  const [s, a] = SA(CM.g), i = CM.ids.indexOf(CM.g), ph = CM.phase;
  const opts = CM.ids.slice(0, 600).map(g => { const [s2, a2] = SA(g); return `<option value="${g}" ${g === CM.g ? 'selected' : ''}>${esc(nameOf(s2))} ${AR(a2)}</option>`; }).join('');
  const best = S.cmp && S.cmp[CR().k + ':' + CM.g];
  view.innerHTML = `<div class="card cmp">
    <div class="row" style="flex-wrap:nowrap"><button class="btn sm back" data-back>→ ${L('رجوع', 'Back')}</button><h2 style="margin:0">${L(`قارن مع ${CR().n}`, `Compare with ${CR().en}`)}</h2></div>
    <div class="cmrs" role="radiogroup" aria-label="${L('القارئ', 'Reciter')}">${CMPR.map(r => `<button class="cmr ${r.k === CR().k ? 'on' : ''}" data-cr="${r.k}" role="radio" aria-checked="${r.k === CR().k}" ${ph === 'rec' || ph === 'busy' ? 'disabled' : ''}><b>${L(r.n, r.en)}</b><span>${L(r.d, r.de)}</span></button>`).join('')}</div>
    <div class="row"><button class="btn sm" id="cmPrev" ${i <= 0 || ph === 'rec' ? 'disabled' : ''} aria-label="${L('الآية السابقة', 'Previous ayah')}">${isEn() ? '‹' : '›'}</button>
      <select id="cmG" class="sel" ${ph === 'rec' || ph === 'busy' ? 'disabled' : ''} aria-label="${L('الآية', 'Ayah')}">${opts}</select>
      <button class="btn sm" id="cmNext" ${i >= CM.ids.length - 1 || ph === 'rec' ? 'disabled' : ''} aria-label="${L('الآية التالية', 'Next ayah')}">${isEn() ? '›' : '‹'}</button></div>
    <div class="cmtxt ${CM.hide ? 'hid' : ''}" lang="ar" dir="rtl">${esc(txt(CM.g))} <span class="ayn">﴿${AR(a)}﴾</span></div>
    <label class="note"><input type="checkbox" id="cmHide" ${CM.hide ? 'checked' : ''}> ${L('إخفاء نص الآية', 'Hide the ayah text')}</label>
    ${ph === 'rec' ? `<div class="cmrec"><span class="dot"></span><b>${L('جارٍ التسجيل…', 'Recording…')}</b><span id="cmTime">٠</span><div class="lvl"><i id="cmLvl"></i></div></div>
      <button class="btn pri big" id="cmStop">${L('إنهاء التسجيل', 'Stop recording')}</button>`
      : ph === 'busy' ? `<p class="cmbusy">${L('جارٍ التحليل والمقارنة…', 'Analysing and comparing…')}</p>`
      : `<div class="row"><button class="btn pri" id="cmRec">${CM.res ? L('سجّل مرة أخرى', 'Record again') : L('ابدأ التسجيل', 'Start recording')}</button><button class="btn" id="cmHear">${L(`▶ استمع إلى ${CR().n}`, `▶ Listen to ${CR().en}`)}</button>${CM.res && CM.res.ok ? `<button class="btn" id="cmMine">${L('▶ تسجيلك', '▶ Your recording')}</button>` : ''}</div>
        <p class="note" id="cmStat">${CM.err ? esc(CM.err) : L('اقرأ الآية كاملة بصوت واضح، ثم اضغط «إنهاء التسجيل». يتوقف التسجيل تلقائيًا بعد سكوت طويل.', 'Read the whole ayah clearly, then tap "Stop recording". Recording also stops after a long silence.')}${best ? ' ' + L(`أفضل نتيجة سابقة لهذه الآية: ${pct(best)}.`, `Your best for this ayah: ${pct(best)}.`) : ''}</p>`}
  </div>
  ${ph === 'done' && CM.res ? resHTML(CM.res) + (CM.res.ok && i < CM.ids.length - 1 ? `<button class="btn pri" id="cmGoNext">${L('الآية التالية', 'Next ayah')}</button>` : '') : ''}
  <p class="note cmdisc">${L('المقارنة تقريبية، تقيس المدة والسرعة والوقفات من الصوت فقط، ولا تحكم على صحة الحروف أو أحكام التجويد. وتبقى القراءة على الشيخ هي الأصل.', 'This comparison is approximate. It measures duration, pace and pauses from the audio only, and does not judge letters or tajweed rules. Reading to a teacher remains the reference.')}</p>`;
  const setG = g => { if (CM.rec) return; cmpAudio.pause(); CM.g = g; CM.res = null; CM.err = ''; CM.phase = 'ready'; refLoad(g); vCmp(); };
  $('#cmG').onchange = e => setG(+e.target.value);
  view.querySelectorAll('[data-cr]').forEach(b => b.onclick = () => { if (CM.rec) return; S.cmpR = b.dataset.cr; save(); setG(CM.g); });
  $('#cmPrev').onclick = () => i > 0 && setG(CM.ids[i - 1]);
  $('#cmNext').onclick = () => i < CM.ids.length - 1 && setG(CM.ids[i + 1]);
  const gn = $('#cmGoNext'); if (gn) gn.onclick = () => { setG(CM.ids[i + 1]); window.scrollTo(0, 0); };
  $('#cmHide').onchange = e => { CM.hide = e.target.checked; view.querySelector('.cmtxt').classList.toggle('hid', CM.hide); };
  const rb = $('#cmRec'); if (rb) rb.onclick = () => { cmpAudio.pause(); recStart(); };
  const sb = $('#cmStop'); if (sb) sb.onclick = recStop;
  const hb = $('#cmHear'); if (hb) hb.onclick = async () => {
    if (!cmpAudio.paused) { cmpAudio.pause(); return; }
    const r = await refLoad(CM.g);
    cmpAudio.src = r ? r.url : refUrls(CM.g).pop();
    cmpAudio.play().catch(() => toast(L('تعذّر تشغيل الصوت، تحقّق من الاتصال', 'Could not play the audio. Check the connection.')));
  };
  const mb = $('#cmMine'); if (mb) mb.onclick = () => { if (!cmpAudio.paused) { cmpAudio.pause(); return; } cmpAudio.src = CM.wav; cmpAudio.play().catch(() => {}); };
  trNode(view);
}

loadS();
applyLang();
render();
let lastDay = iso(today());
document.addEventListener('visibilitychange', () => { if (!document.hidden && iso(today()) !== lastDay) { lastDay = iso(today()); if (TAB !== 'read') render(); } });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
window.__cm = () => CM;
window.__miqrari = { dcap: () => DCAP, metrics, checkBadges, xpOf, pack, unpack, doneList, makeQuiz, split, seqOf, cycleIn, curCycle, schedule, nz, eq, SA, G, pageOf, juzOf, streak, reviewToday, memoSet, S: () => S, U: () => U };
}
