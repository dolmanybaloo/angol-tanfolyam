/* Angol nulláról – tanfolyam-motor
   A tananyag a tananyag/ mappában van, ez a fájl csak a működést adja.
   A haladás a böngészőben (localStorage) marad meg; a 🔄 Szinkron menüvel eszközök között összefésülhető. */
(function () {
'use strict';

/* ---------- Ikonok (egységes vonalas ikonkészlet) ---------- */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
  review: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  sync: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  sliders: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>',
  words: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  grammar: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkc: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  xc: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.3 1.6 1.4 2.8 2.5 2.8z"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22"/><path d="M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
  volumex: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.1 14c.2-1 .7-1.7 1.4-2.5A6 6 0 1 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.4 2.5"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><path d="M12 18v4"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4"/><path d="M21 5h-4"/>',
  ask: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M9.5 8.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5"/><path d="M12 14.5h.01"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>'
};
function ic(n, cls) { return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }
function tile(n, cls) { return '<span class="ic-tile' + (cls ? ' ' + cls : '') + '">' + ic(n) + '</span>'; }

/* ---------- Tananyag betöltése ---------- */
const RAW = (window.COURSE && window.COURSE.units) || [];
const UNITS = RAW.map(normUnit).sort((a, b) => a.id - b.id);
const INDEX = {};
UNITS.forEach(u => u.words.concat(u.phrases).forEach(x => { INDEX[x.id] = x; }));

const STEPS = [
  { n: 'Szavak', i: 'words' },
  { n: 'Mondatok', i: 'chat' },
  { n: 'Nyelvtan és kiejtés', i: 'grammar' },
  { n: 'Párbeszéd', i: 'headphones' },
  { n: 'Gyakorlás', i: 'pencil' },
  { n: 'Leckezáró teszt', i: 'award' }
];
const NAV = [
  ['home', 'home', 'Kezdőlap'], ['review', 'review', 'Ismétlés'], ['dict', 'book', 'Szótáram'],
  ['sync', 'sync', 'Szinkron'], ['method', 'info', 'A módszer'], ['settings', 'sliders', 'Beállítások']
];
const INTERVALS = [0, 1, 2, 4, 7, 14, 30, 60, 120]; // napok, dobozonként
const KEY = 'angol50_haladas_v1';
const PASS = 0.8;
const REVIEW_MAX = 30;
const ABC = [['A','éj'],['B','bí'],['C','szí'],['D','dí'],['E','í'],['F','ef'],['G','dzsí'],['H','éjcs'],['I','áj'],['J','dzséj'],['K','kéj'],['L','el'],['M','em'],['N','en'],['O','ou'],['P','pí'],['Q','kjú'],['R','á'],['S','esz'],['T','tí'],['U','jú'],['V','ví'],['W','dabljú'],['X','eksz'],['Y','wáj'],['Z','zed']];

function normUnit(u) {
  return {
    id: u.id, title: u.title, en: u.en, goal: u.goal, alphabet: !!u.alphabet, level: u.level || 'A1',
    words: u.words.map((w, i) => ({ id: 'u' + u.id + 'w' + i, en: w[0], hu: w[1], p: w[2] || '', e: w[3] || '', unit: u.id })),
    phrases: u.phrases.map((w, i) => ({ id: 'u' + u.id + 'p' + i, en: w[0], hu: w[1], p: w[2] || '', e: '', unit: u.id })),
    grammar: u.grammar, tip: u.tip,
    dialogue: { title: u.dialogue.title, scene: u.dialogue.scene || '', lines: u.dialogue.lines.map(l => ({ who: l[0], en: l[1], hu: l[2] })) },
    drills: u.drills.map(d => ({ q: d[0], opts: d[1], ans: d[1][0], hu: d[2] || '', why: d[3] || '' }))
  };
}

/* ---------- Haladás ---------- */
function defaults() {
  return { version: 1, created: today(), units: {}, cards: {}, days: {},
    settings: { font: 1, rate: 0.8, accent: 'GB', hints: true, syncRemind: true, ai: 'claude' },
    lastExport: null, lastSync: null, changed: false, snooze: null };
}
function merge(o) {
  const r = Object.assign(defaults(), o || {});
  r.settings = Object.assign(defaults().settings, (o && o.settings) || {});
  return r;
}
let storageOk = true;
function load() {
  try { const s = localStorage.getItem(KEY); if (s) return merge(JSON.parse(s)); }
  catch (e) { storageOk = false; }
  return defaults();
}
let P = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(P)); storageOk = true; }
  catch (e) { storageOk = false; }
}
function st(id) { return P.units[id] || { steps: [false, false, false, false, false, false], best: 0, passed: false }; }
function U(id) { if (!P.units[id]) P.units[id] = st(id); return P.units[id]; }
function unitById(id) { return UNITS.find(u => u.id === id); }
function unlocked(id) {
  const k = UNITS.findIndex(u => u.id === id);
  if (k <= 0) return k === 0;
  return st(UNITS[k - 1].id).passed || st(id).steps.some(Boolean);
}
function currentUnit() {
  for (const u of UNITS) if (!st(u.id).passed) return u;
  return UNITS[UNITS.length - 1];
}
function nextStepIdx(id) {
  const s = st(id); const k = s.steps.indexOf(false);
  return k === -1 ? (s.passed ? -1 : 5) : k;
}

/* ---------- Dátum, aktivitás ---------- */
function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function today() { return ymd(new Date()); }
function addDays(s, n) { const [y, m, d] = s.split('-').map(Number); return ymd(new Date(y, m - 1, d + n)); }
function mark() { const t = today(); P.days[t] = (P.days[t] || 0) + 1; P.changed = true; }
function streak() {
  let n = 0, d = today();
  if (!P.days[d]) d = addDays(d, -1);
  while (P.days[d]) { n++; d = addDays(d, -1); }
  return n;
}
function daysSince(s) { if (!s) return Infinity; return Math.round((new Date(today()) - new Date(s)) / 86400000); }

/* ---------- Kártyák (ismétlés időzítve) ---------- */
function addCards(list) {
  const t = addDays(today(), 1);
  list.forEach(x => { if (!P.cards[x.id]) P.cards[x.id] = { box: 1, due: t, t: Date.now() }; });
}
function dueIds() { const t = today(); return Object.keys(P.cards).filter(id => INDEX[id] && P.cards[id].due <= t); }

/* ---------- Segédek ---------- */
const app = document.getElementById('app');
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function strip(html) { const d = document.createElement('div'); d.innerHTML = html || ''; return d.textContent || ''; }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function snd(text, slow) {
  return slow ? '<button class="slow" data-say="' + esc(text) + '" data-slow="1" title="Lassan" aria-label="Meghallgatom lassan">lassan</button>'
    : '<button class="snd" data-say="' + esc(text) + '" title="Meghallgatom" aria-label="Meghallgatom">' + ic('volume') + '</button>';
}
function hint(p) { return P.settings.hints && p ? '<span class="hint">[' + esc(p) + ']</span>' : ''; }
function expand(html) {
  return (html || '').replace(/\[\[([^|\]]+)\|(.+?)\]\](?!\])/g, (m, en, hu) =>
    '<div class="ex">' + snd(en) + '<span class="ex-en">' + esc(en) + '</span><span class="ex-hu">' + hu + '</span></div>');
}
function toast(msg) {
  const t = document.getElementById('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 3800);
}
function tokens(s) { return s.split(/\s+/).filter(Boolean); }
function norm(s) { return s.toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ').trim(); }
function alts(en) { return en.split('/').map(norm).filter(Boolean); }
function lev(a, b) {
  const m = a.length, n = b.length; const d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
function crumb(arg, label) { return '<div class="crumb"><button class="link" data-act="go" data-arg="' + arg + '">' + ic('back') + esc(label) + '</button></div>'; }

/* ---------- Beszéd (a böngésző beépített felolvasója) ---------- */
const hasTTS = 'speechSynthesis' in window;
let voices = [];
function loadVoices() {
  if (!hasTTS) return;
  voices = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  updateVoiceWarn();
}
if (hasTTS) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice() {
  const pref = P.settings.accent === 'GB' ? 'en-gb' : 'en-us';
  let c = voices.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(pref));
  if (!c.length) c = voices;
  const score = v => (/natural|online|neural/i.test(v.name) ? 2 : 0) + (/google/i.test(v.name) ? 1 : 0);
  return c.slice().sort((a, b) => score(b) - score(a))[0] || null;
}
function utter(text, rate) {
  const u = new SpeechSynthesisUtterance(text.replace(/\s\/\s/g, ', ').replace(/[()]/g, ''));
  const v = pickVoice();
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = P.settings.accent === 'GB' ? 'en-GB' : 'en-US';
  u.rate = rate || P.settings.rate;
  return u;
}
const keep = [];
function say(text, rate) {
  if (!hasTTS || !text) return;
  speechSynthesis.cancel();
  const u = utter(text, rate); keep.push(u); if (keep.length > 20) keep.shift();
  speechSynthesis.speak(u);
}
function speakThen(text, cb) {
  if (!hasTTS) { setTimeout(cb, 1200); return; }
  let called = false; const once = () => { if (!called) { called = true; cb(); } };
  const u = utter(text); keep.push(u); if (keep.length > 20) keep.shift();
  u.onend = once; u.onerror = once;
  speechSynthesis.speak(u);
  setTimeout(once, 2500 + text.length * 140 / P.settings.rate); // biztonsági háló, ha a böngésző nem jelez
}
let playToken = 0;
function stopAll() {
  playToken++;
  if (hasTTS) speechSynthesis.cancel();
  document.querySelectorAll('.now,.mine').forEach(e => e.classList.remove('now', 'mine'));
  const sb = document.getElementById('stopbtn'); if (sb) sb.hidden = true;
}
function playSeq(items, done) {
  stopAll();
  const tok = ++playToken; let i = 0;
  const sb = document.getElementById('stopbtn'); if (sb) sb.hidden = false;
  function next() {
    if (tok !== playToken) return;
    document.querySelectorAll('.now,.mine').forEach(e => e.classList.remove('now', 'mine'));
    if (i >= items.length) { if (sb) sb.hidden = true; if (done) done(); return; }
    const it = items[i++];
    const el = it.el && document.getElementById(it.el);
    if (el) { el.classList.add(it.silent ? 'mine' : 'now'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    if (it.silent) setTimeout(next, it.pause);
    else speakThen(it.text, () => setTimeout(next, it.pause || 400));
  }
  next();
}
function updateVoiceWarn() {
  const w = document.getElementById('voicewarn'); if (!w) return;
  if (!hasTTS) {
    w.innerHTML = ic('volumex') + '<div>Ez a böngésző nem tud felolvasni. Használd a <b>Microsoft Edge</b> vagy a <b>Google Chrome</b> böngészőt.</div>';
    w.hidden = false;
  } else if (!voices.length) {
    w.innerHTML = ic('volumex') + '<div>Nem találok angol hangot. Nyisd meg a programot <b>Microsoft Edge</b> vagy <b>Chrome</b> böngészőben internetkapcsolattal, ' +
      'vagy telepíts angol hangot: Windows <b>Gépház → Idő és nyelv → Beszéd → Hangok hozzáadása → English</b>. Utána indítsd újra a böngészőt.</div>';
    w.hidden = false;
  } else w.hidden = true;
}
setTimeout(updateVoiceWarn, 2000);

/* ---------- Útvonalak ---------- */
function buildNav() {
  document.getElementById('nav').innerHTML = NAV.map(n =>
    '<button data-act="go" data-arg="' + n[0] + '" data-nav="' + n[0] + '" aria-label="' + n[2] + '">' + ic(n[1]) + '<span>' + n[2] + '</span>' +
    (n[0] === 'review' ? '<b id="duebadge" class="badge" hidden></b>' : '') + '</button>').join('');
}
function go(r) { if (location.hash.slice(1) === r) render(); else location.hash = r; }
window.addEventListener('hashchange', render);
let CUR = null, ROUTE = ['home'];
function render() {
  stopAll(); Q = null; R = null; askClose();
  const r = (location.hash.slice(1) || 'home').split(':');
  ROUTE = r;
  window.scrollTo(0, 0);
  switch (r[0]) {
    case 'unit': viewUnit(+r[1]); break;
    case 'step': viewStep(+r[1], +r[2]); break;
    case 'review': viewReview(r[1] === 'free'); break;
    case 'dict': viewDict(); break;
    case 'method': viewMethod(); break;
    case 'settings': viewSettings(); break;
    case 'sync': viewSync(); break;
    default: viewHome();
  }
  const navKey = (r[0] === 'unit' || r[0] === 'step') ? 'home' : (r[0] || 'home');
  document.querySelectorAll('[data-nav]').forEach(b => b.classList.toggle('on', b.dataset.nav === navKey));
  updateBadge();
  updateFab();
}
function updateBadge() {
  const n = dueIds().length, b = document.getElementById('duebadge');
  if (!b) return;
  b.hidden = !n; b.textContent = n;
}

/* ---------- Kezdőlap ---------- */
function viewHome() {
  const passed = UNITS.filter(u => st(u.id).passed).length;
  const due = dueIds().length;
  const cu = currentUnit(); const cs = st(cu.id); const nx = nextStepIdx(cu.id);
  const allDone = passed === UNITS.length;
  const fresh = !Object.keys(P.days).length;
  const started = cs.steps.some(Boolean);
  const hr = new Date().getHours();
  const hello = hr < 10 ? 'Jó reggelt!' : hr < 18 ? 'Szép napot!' : 'Jó estét!';
  let h = '';

  // Fő kártya: mi a következő teendő
  h += '<section class="hero"><h1>' + hello + '</h1>';
  if (allDone) {
    h += '<p>Mind a ' + UNITS.length + ' lecke kész – gratulálok! Ismételj rendszeresen, hogy minden megmaradjon.</p>' +
      '<div class="acts">' + (due ? '<button class="btn" data-act="go" data-arg="review">' + ic('review') + 'Ismétlés (' + Math.min(due, REVIEW_MAX) + ')</button>' : '') +
      '<button class="btn sec" data-act="go" data-arg="method">' + ic('info') + 'Hogyan tovább?</button></div>';
  } else if (due) {
    h += '<p>Először ismételjünk, utána jöhet az új anyag.</p><div class="next"><small>1. lépés</small><b>Ismétlés: ' + Math.min(due, REVIEW_MAX) + ' kártya vár</b></div>' +
      '<div class="acts"><button class="btn" data-act="go" data-arg="review">' + ic('play') + 'Ismétlés indítása</button>' +
      '<button class="btn sec" data-act="go" data-arg="step:' + cu.id + ':' + nx + '">Utána: ' + cu.id + '. lecke</button></div>';
  } else {
    h += '<p>' + (fresh ? 'Kezdjük az első leckével – napi 15–20 perc bőven elég.' : 'Ma nincs esedékes ismétlés, jöhet az új anyag.') + '</p>' +
      '<div class="next"><small>' + (started ? 'Itt tartasz' : 'Következő') + '</small><b>' + cu.id + '. lecke – ' + esc(cu.title) + '</b><span>' + STEPS[nx].n + '</span></div>' +
      '<div class="acts"><button class="btn" data-act="go" data-arg="step:' + cu.id + ':' + nx + '">' + ic('play') + (started ? 'Folytatás' : 'Kezdés') + '</button></div>';
  }
  h += '</section>';

  if (fresh) {
    h += '<div class="card goal"><h2>' + tile('bulb') + 'Így működik</h2><ul>' +
      '<li><b>Minden nap 15–20 perc.</b> A rövid, de rendszeres tanulás többet ér, mint hetente egyszer két óra.</li>' +
      '<li><b>Először mindig ismétlés</b>, utána jön az új anyag. A program kiszámolja, melyik szót mikor kell újra elővenni.</li>' +
      '<li><b>Mindent hallgass meg, és mondd ki hangosan.</b> Az angol szavakat nem úgy ejtjük, ahogy írjuk.</li>' +
      '<li>Nincs időkorlát, nincs sietség. Hibázni szabad, sőt hasznos.</li>' +
      '<li>Ha elakadsz, a jobb alsó <b>Kérdezz</b> gombbal megkérdezheted az AI-t.</li></ul></div>';
  }
  if (!storageOk) h += '<div class="banner warn">' + ic('alert') + '<div>Ez a böngésző nem engedi menteni a haladást. Küldd át rendszeresen (Szinkron menü).</div></div>';
  else if (P.settings.syncRemind && P.changed && P.snooze !== today()) h += syncBanner();
  else if (!P.settings.syncRemind && !fresh && daysSince(P.lastExport) > 7 && Object.keys(P.cards).length)
    h += '<div class="banner warn">' + ic('alert') + '<div>Több mint egy hete nem mentetted a haladásodat. Ha törlöd a böngészési adatokat, enélkül elveszhet. <button class="link" data-act="go" data-arg="sync">Mentés most</button></div></div>';

  h += '<div class="stats">' +
    '<div class="stat">' + tile('flame', 'amber') + '<div><b>' + streak() + '</b><span>nap egymás után</span></div></div>' +
    '<div class="stat">' + tile('award', 'ok') + '<div><b>' + passed + '/' + UNITS.length + '</b><span>kész lecke</span></div></div>' +
    '<div class="stat">' + tile('layers') + '<div><b>' + Object.keys(P.cards).length + '</b><span>tanult szó és mondat</span></div></div></div>';

  const LEVELS = { A1: ['Alapszint', 'A1 · az első lépések'], A2: ['Továbblépés', 'A2 · bővebb beszélgetések'] };
  [...new Set(UNITS.map(u => u.level))].forEach(lv => {
    const list = UNITS.filter(u => u.level === lv);
    const done = list.filter(u => st(u.id).passed).length;
    const L = LEVELS[lv] || [lv, ''];
    h += '<div class="sect"><h2>' + esc(L[0]) + ' <span class="pill pri">' + esc(L[1]) + '</span></h2><span class="note">' + done + ' / ' + list.length + ' kész</span></div><div class="units">' + list.map(u => {
      const s = st(u.id), un = unlocked(u.id);
      const pct = Math.round(100 * s.steps.filter(Boolean).length / 6);
      const cls = s.passed ? 'done' : (u.id === cu.id ? 'cur' : '');
      return '<button class="unitbtn ' + cls + '" ' + (un ? 'data-act="go" data-arg="unit:' + u.id + '"' : 'disabled title="Előbb az előző lecke tesztjét kell teljesíteni"') + '>' +
        '<span class="num">' + (s.passed ? ic('check') : un ? u.id : ic('lock')) + '</span>' +
        '<span class="ubody"><span class="ut">' + esc(u.title) + '</span><span class="ue">' + esc(u.en) + '</span>' +
        '<span class="ubar"><i style="width:' + pct + '%"></i></span></span></button>';
    }).join('') + '</div>';
  });
  app.innerHTML = h;
}

/* ---------- Lecke áttekintő ---------- */
function viewUnit(id) {
  const u = unitById(id); if (!u || !unlocked(id)) return go('home');
  const s = st(id), nx = nextStepIdx(id);
  app.innerHTML = crumb('home', 'Kezdőlap') +
    '<h1>' + id + '. lecke: ' + esc(u.title) + '</h1><div class="en-title">' + esc(u.en) + '</div>' +
    '<div class="card goal"><h2>' + tile('target') + 'A lecke célja</h2><p style="margin:0">' + esc(u.goal) + '</p></div>' +
    '<div class="steps">' + STEPS.map((x, k) =>
      '<button class="stepbtn ' + (k === nx ? 'next' : '') + '" data-act="go" data-arg="step:' + id + ':' + k + '">' +
      tile(s.steps[k] ? 'check' : x.i, s.steps[k] ? 'ok' : '') + '<span class="sn">' + (k + 1) + '. ' + x.n + '</span>' +
      (k === 5 && s.best ? '<span class="pill ' + (s.passed ? 'ok' : '') + '">legjobb: ' + Math.round(s.best * 100) + '%</span>' : '') +
      (k === nx ? '<span class="pill pri">itt tartasz</span>' : '') + '</button>').join('') + '</div>' +
    '<p class="note">Egy leckére nagyjából egy hetet érdemes szánni, napi 15–20 perccel. Nem kell egy nap alatt végigmenni.</p>';
}

/* ---------- Lépések ---------- */
function viewStep(id, si) {
  const u = unitById(id); if (!u || !unlocked(id) || !(si >= 0 && si <= 5)) return go('home');
  CUR = u;
  const s = st(id);
  const tabs = STEPS.map((x, k) => '<button class="tab ' + (k === si ? 'on ' : '') + (s.steps[k] ? 'ok' : '') + '" data-act="go" data-arg="step:' + id + ':' + k + '">' + ic(s.steps[k] && k !== si ? 'check' : x.i) + '<span>' + x.n + '</span></button>').join('');
  let body = '';
  if (si === 0) body = stepWords(u);
  else if (si === 1) body = stepPhrases(u);
  else if (si === 2) body = stepGrammar(u);
  else if (si === 3) body = stepDialogue(u);
  else if (si === 4) body = '<p class="lead">Most te jössz! A hibás válaszokat a végén még egyszer megkapod – így rögzül a legjobban.</p><div id="quiz"></div>';
  else body = testIntro(u);
  const foot = si <= 3 ? '<div class="foot"><button class="btn big ok" data-act="done" data-arg="' + id + ':' + si + '">' + ic('check') + 'Megvan, jöhet a következő lépés</button></div>' : '';
  app.innerHTML = crumb('unit:' + id, id + '. lecke: ' + u.title) +
    '<div class="tabs">' + tabs + '</div><h1>' + tile(STEPS[si].i) + STEPS[si].n + '</h1>' + body + foot;
  if (si === 4) startQuiz(u, 'practice');
}
function stopBtn() { return '<button class="btn bad" id="stopbtn" data-act="stop" hidden>' + ic('stop') + 'Leállítás</button>'; }
function stepWords(u) {
  return '<p class="lead">Hallgasd meg mindegyik szót, és <b>mondd ki hangosan kétszer</b>. A [szögletes zárójeles] kiejtés csak mankó – mindig a hang a mérvadó.</p>' +
    '<div class="row"><button class="btn sec" data-act="playall" data-arg="words">' + ic('play') + 'Mind lejátszása – szünetben mondd utána</button>' + stopBtn() + '</div>' +
    '<div class="wordlist">' + u.words.map(w =>
      '<div class="word" id="' + w.id + '"><span class="emo">' + w.e + '</span><div class="wtext"><div class="en">' + esc(w.en) + hint(w.p) + '</div><div class="hu">' + esc(w.hu) + '</div></div>' + snd(w.en, 1) + snd(w.en) + '</div>').join('') + '</div>';
}
function stepPhrases(u) {
  return '<p class="lead">Ezeket a mondatokat <b>egyben</b> tanuld meg, mint egy dallamot – nem kell mindegyik szót külön érteni. Hallgasd meg, és mondd utána (ez az „árnyékolás”).</p>' +
    '<div class="row"><button class="btn sec" data-act="playall" data-arg="phrases">' + ic('play') + 'Mind lejátszása – szünetben mondd utána</button>' + stopBtn() + '</div>' +
    '<div class="phrlist">' + u.phrases.map(p =>
      '<div class="phr" id="' + p.id + '"><div class="wtext"><div class="en">' + esc(p.en) + '</div><div class="hu">' + esc(p.hu) + '</div>' + (P.settings.hints && p.p ? '<div class="hint" style="margin:0">[' + esc(p.p) + ']</div>' : '') + '</div>' + snd(p.en, 1) + snd(p.en) + '</div>').join('') + '</div>';
}
function stepGrammar(u) {
  let h = '';
  if (u.alphabet) h += '<div class="card"><h2>' + tile('words') + 'Az angol ábécé</h2><p>Kattints egy betűre, és hallgasd meg, hogyan mondják angolul. Ez a betűzéshez kell (pl. a neved betűzéséhez).</p><div class="abc">' +
    ABC.map(a => '<button data-say="' + a[0] + '"><b>' + a[0] + '</b><span>[' + a[1] + ']</span></button>').join('') + '</div></div>';
  h += '<div class="card"><h2>' + tile('grammar') + esc(u.grammar.t) + '</h2>' + expand(u.grammar.h) + '</div>';
  h += '<div class="card tip"><h2>' + tile('mic', 'amber') + esc(u.tip.t) + '</h2>' + expand(u.tip.h) + '</div>';
  return h;
}
function stepDialogue(u) {
  const who = [...new Set(u.dialogue.lines.map(l => l.who))];
  return '<p class="lead"><b>' + esc(u.dialogue.title) + '</b>' + (u.dialogue.scene ? ' – ' + esc(u.dialogue.scene) : '') + '</p>' +
    '<ol class="note" style="padding-left:1.2rem"><li>Hallgasd meg egyben, a fordítással együtt.</li><li>Kapcsold ki a fordítást, és hallgasd meg újra.</li><li>Szerepjáték: a program az egyik szereplőt mondja, a zöld sorokat <b>te mondod hangosan</b>.</li></ol>' +
    '<div class="row"><button class="btn sec" data-act="playdl">' + ic('play') + 'Teljes párbeszéd</button><button class="btn sec" data-act="dlhu">' + ic('eye') + 'Fordítás be/ki</button>' +
    who.map(w => '<button class="btn sec" data-act="role" data-arg="' + esc(w) + '">' + ic('user') + 'Én vagyok: ' + esc(w) + '</button>').join('') + stopBtn() + '</div>' +
    '<div class="phrlist" id="dlg">' + u.dialogue.lines.map((l, i) =>
      '<div class="line" id="dl' + i + '"><span class="who">' + esc(l.who) + '</span><div class="wtext"><div class="en">' + esc(l.en) + '</div><div class="hu dlhu">' + esc(l.hu) + '</div></div>' + snd(l.en, 1) + snd(l.en) + '</div>').join('') + '</div>';
}
function testIntro(u) {
  const s = st(u.id);
  return '<div class="card" id="quiz"><p class="lead">A leckezáró teszt <b>15 kérdés</b>. A továbblépéshez <b>legalább 80%</b> (12 jó válasz) kell.</p>' +
    '<p>Ha elsőre nem sikerül, az teljesen rendben van: megmutatom, mit érdemes átnézni, és újra megpróbálhatod. A teszt egy része a korábbi leckékből is kérdez, hogy semmi ne felejtődjön el.</p>' +
    (s.best ? '<p>Eddigi legjobb eredményed: <span class="pill ' + (s.passed ? 'ok' : '') + '">' + Math.round(s.best * 100) + '%</span></p>' : '') +
    '<button class="btn big" data-act="starttest">' + ic('play') + 'Kezdjük!</button></div>';
}
function completeStep(id, si) {
  const u = unitById(id), s = U(id);
  s.steps[si] = true;
  if (si === 0) addCards(u.words);
  if (si === 1) addCards(u.phrases);
  mark(); save(); updateBadge();
  if (si === 0) toast('A szavak bekerültek az ismétlésbe – holnap újra előjönnek.');
  go(si < 5 ? 'step:' + id + ':' + (si + 1) : 'unit:' + id);
}

/* ---------- Kérdések ---------- */
function poolWords(u) { return UNITS.filter(x => x.id <= u.id).flatMap(x => x.words); }
function distract(x, pool, field) {
  const seen = new Set([x[field]]), out = [];
  for (const y of shuffle(pool.slice())) { if (out.length >= 3) break; if (!seen.has(y[field])) { seen.add(y[field]); out.push(y[field]); } }
  return out;
}
function typeable(list) { return list.filter(w => w.en.length <= 16 && !/[()]/.test(w.en)); }
function qEnHu(x, pool) { return { key: 'eh' + x.id, type: 'mc', label: 'Mit jelent magyarul?', prompt: '<div class="big">' + esc(x.en) + ' ' + snd(x.en) + '</div>', sayFirst: x.en, options: shuffle([x.hu].concat(distract(x, pool, 'hu'))), answer: x.hu, sayAfter: x.en, showAfter: x.en + ' = ' + x.hu }; }
function qHuEn(x, pool) { return { key: 'he' + x.id, type: 'mc', label: 'Hogy mondod angolul?', prompt: '<div class="big">' + esc(x.hu) + '</div>', options: shuffle([x.en].concat(distract(x, pool, 'en'))), answer: x.en, sayAfter: x.en, showAfter: x.en + ' = ' + x.hu }; }
function qListen(x, pool) { return { key: 'li' + x.id, type: 'mc', label: 'Melyiket hallod? (Bármikor újrahallgathatod.)', prompt: '<div class="big">' + snd(x.en) + snd(x.en, 1) + '</div>', sayFirst: x.en, options: shuffle([x.en].concat(distract(x, pool, 'en'))), answer: x.en, sayAfter: x.en, showAfter: x.en + ' = ' + x.hu }; }
function qType(x) { return { key: 'ty' + x.id, type: 'type', label: 'Írd be angolul! (A kis- és nagybetű nem számít.)', prompt: '<div class="big">' + esc(x.hu) + '</div>', answer: x.en, sayAfter: x.en, showAfter: x.en + ' = ' + x.hu }; }
function qOrder(p) {
  const ans = tokens(p.en); let t = shuffle(ans.slice()); let guard = 0;
  while (t.join(' ') === ans.join(' ') && guard++ < 10) t = shuffle(t);
  return { key: 'or' + p.id, type: 'order', hu: p.hu, tokens: t, answer: ans, picked: [], sayAfter: p.en, showAfter: p.en };
}
function qDrill(d) {
  const full = d.q.replace('___', d.ans);
  return { key: 'dr' + d.q, type: 'mc', label: 'Melyik illik a helyére?', prompt: '<div class="big">' + esc(d.q).replace('___', '<span class="gap">___</span>') + '</div>' + (d.hu ? '<div class="sub">Magyarul: ' + esc(d.hu) + '</div>' : ''), options: shuffle(d.opts.slice()), answer: d.ans, why: d.why, sayAfter: full, showAfter: full };
}
function buildPractice(u) {
  const w = shuffle(u.words.slice()), pool = poolWords(u);
  const ph = shuffle(u.phrases.filter(p => tokens(p.en).length <= 8));
  const easy = [], mid = [], hard = [];
  w.slice(0, 3).forEach(x => easy.push(qEnHu(x, pool)));
  w.slice(3, 5).forEach(x => easy.push(qListen(x, pool)));
  w.slice(5, 7).forEach(x => mid.push(qHuEn(x, pool)));
  u.drills.forEach(d => mid.push(qDrill(d)));
  ph.slice(0, 3).forEach(p => hard.push(qOrder(p)));
  typeable(w.slice(7)).slice(0, 2).forEach(x => hard.push(qType(x)));
  return shuffle(easy).concat(shuffle(mid), shuffle(hard));
}
function buildTest(u) {
  const w = shuffle(u.words.slice()), pool = poolWords(u), items = [];
  shuffle(u.drills.slice()).slice(0, 4).forEach(d => items.push(qDrill(d)));
  w.slice(0, 3).forEach(x => items.push(qHuEn(x, pool)));
  w.slice(3, 5).forEach(x => items.push(qListen(x, pool)));
  typeable(w.slice(5)).slice(0, 2).forEach(x => items.push(qType(x)));
  shuffle(u.phrases.filter(p => tokens(p.en).length <= 8)).slice(0, 2).forEach(p => items.push(qOrder(p)));
  const prev = UNITS.filter(x => x.id < u.id).flatMap(x => x.words.concat(x.phrases.filter(p => tokens(p.en).length <= 6)));
  const src = prev.length ? shuffle(prev).slice(0, 2) : w.slice(9, 11);
  src.forEach(x => items.push(qEnHu(x, prev.length ? UNITS.filter(y => y.id < u.id).flatMap(y => y.words.concat(y.phrases)) : pool)));
  while (items.length < 15 && w.length) items.push(qEnHu(w[items.length % w.length], pool));
  return shuffle(items.slice(0, 15));
}

/* ---------- Kvíz-motor ---------- */
let Q = null;
function startQuiz(u, kind) {
  const items = kind === 'test' ? buildTest(u) : buildPractice(u);
  Q = { kind: kind, unit: u.id, items: items, base: items.length, i: 0, ok: 0, firstOk: 0, mistakes: [], requeued: new Set(), answered: false };
  renderQuiz();
}
function renderQuiz() {
  const el = document.getElementById('quiz'); if (!el || !Q) return;
  if (Q.i >= Q.items.length) return finishQuiz(el);
  const q = Q.items[Q.i]; Q.answered = false;
  const shown = Math.min(Q.i + 1, Q.items.length);
  let h = '<div class="qprog"><div style="width:' + Math.round(100 * Q.i / Q.items.length) + '%"></div></div><div class="qcount">' + shown + ' / ' + Q.items.length + (q.again ? ' · még egyszer' : '') + '</div><div class="card">';
  if (q.type === 'mc') {
    h += '<div class="qlabel">' + q.label + '</div><div class="qprompt">' + q.prompt + '</div><div class="opts">' +
      q.options.map((o, k) => '<button class="opt" data-act="pick" data-arg="' + k + '"><span class="k">' + 'ABCD'[k] + '</span><span>' + esc(o) + '</span></button>').join('') + '</div>';
  } else if (q.type === 'type') {
    h += '<div class="qlabel">' + q.label + '</div><div class="qprompt">' + q.prompt + '</div>' +
      '<input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ide írd…"><br><button class="btn" data-act="checktype">' + ic('check') + 'Ellenőrzés</button>';
  } else {
    h += '<div class="qlabel">Rakd sorba a szavakat! Kattints rájuk a helyes sorrendben.</div><div class="qprompt"><div class="big">' + esc(q.hu) + '</div></div>' +
      '<div class="olane" id="oans"></div><div class="opool" id="opool"></div><button class="btn" data-act="checkorder">' + ic('check') + 'Ellenőrzés</button><button class="btn sec" data-act="clearorder">' + ic('rotate') + 'Újrakezdem</button>';
  }
  h += '<div id="fb"></div></div>';
  el.innerHTML = h;
  if (q.type === 'order') drawOrder();
  if (q.sayFirst) setTimeout(() => say(q.sayFirst), 350);
  if (q.type === 'type') setTimeout(() => { const a = document.getElementById('ans'); if (a) a.focus(); }, 60);
}
function drawOrder() {
  const q = Q.items[Q.i];
  document.getElementById('oans').innerHTML = q.picked.map((k, pos) => '<button class="tok" data-act="untok" data-arg="' + pos + '">' + esc(q.tokens[k]) + '</button>').join('') || '<span class="note">ide kerülnek a szavak…</span>';
  document.getElementById('opool').innerHTML = q.tokens.map((t, k) => q.picked.includes(k) ? '' : '<button class="tok" data-act="tok" data-arg="' + k + '">' + esc(t) + '</button>').join('');
}
function feedback(correct, extra) {
  const q = Q.items[Q.i]; Q.answered = true; mark();
  if (correct) { Q.ok++; if (!q.again) Q.firstOk++; }
  else {
    Q.mistakes.push(q);
    if (Q.kind === 'practice' && !Q.requeued.has(q.key)) {
      Q.requeued.add(q.key);
      const c = Object.assign({}, q, { again: true, picked: [] });
      if (c.options) c.options = shuffle(c.options.slice());
      Q.items.push(c);
    }
  }
  document.querySelectorAll('#quiz .opt, #quiz .tok, #quiz [data-act=checktype], #quiz [data-act=checkorder], #quiz [data-act=clearorder]').forEach(b => { b.disabled = true; });
  const inp = document.getElementById('ans'); if (inp) inp.disabled = true;
  document.getElementById('fb').innerHTML = '<div class="fb ' + (correct ? 'good' : 'bad') + '"><div class="head">' + ic(correct ? 'checkc' : 'xc') + (correct ? 'Helyes!' : 'Nem egészen.') + '</div>' + (extra ? '<div>' + extra + '</div>' : '') +
    '<div class="right">' + snd(q.sayAfter) + snd(q.sayAfter, 1) + '<b>' + esc(q.showAfter) + '</b></div>' +
    (q.why ? '<div class="why">' + ic('bulb') + '<div>' + q.why + '</div></div>' : '') +
    (!correct && Q.kind === 'practice' && !q.again ? '<div class="note">Ezt a végén még egyszer megkapod.</div>' : '') +
    '<div class="row"><button class="btn" data-act="next" id="nextbtn">Tovább' + ic('arrow') + '</button>' +
    (!correct ? '<button class="btn ghost" data-act="askabout">' + ic('ask') + 'Nem értem – kérdezem az AI-t</button>' : '') + '</div></div>';
  say(q.sayAfter);
  const nb = document.getElementById('nextbtn'); if (nb) nb.focus();
}
function finishQuiz(el) {
  const u = unitById(Q.unit), s = U(Q.unit);
  if (Q.kind === 'practice') {
    s.steps[4] = true; mark(); save();
    el.innerHTML = '<div class="card result"><span class="badge-ic">' + ic('check') + '</span><h2 style="justify-content:center">Szép munka!</h2><p>Elsőre helyes: <b>' + Q.firstOk + ' / ' + Q.base + '</b></p>' +
      '<p class="note">Ha sok volt a hiba, nyugodtan nézd át újra a szavakat vagy a nyelvtant, és gyakorolj még egyet. Ha jól ment, jöhet a teszt.</p>' +
      '<button class="btn" data-act="go" data-arg="step:' + u.id + ':5">' + ic('award') + 'Tovább a leckezáró tesztre</button><button class="btn sec" data-act="retry">' + ic('rotate') + 'Még egy gyakorlás</button></div>';
    return;
  }
  const score = Q.ok / Q.base; const pass = score >= PASS - 1e-9;
  s.best = Math.max(s.best || 0, score);
  if (pass) { s.passed = true; s.steps[5] = true; }
  mark(); save();
  const k = UNITS.findIndex(x => x.id === u.id), nextU = UNITS[k + 1];
  let h = '<div class="card result">' + (pass ? '<span class="badge-ic">' + ic('trophy') + '</span>' : '') + '<div class="score">' + Math.round(score * 100) + '%</div><p>' + Q.ok + ' jó válasz ' + Q.base + ' kérdésből</p>';
  if (pass) {
    h += '<h2 style="justify-content:center">Gratulálok, teljesítetted a leckét!</h2>' + (nextU ? '<p>Megnyílt a következő: <b>' + nextU.id + '. lecke – ' + esc(nextU.title) + '</b>.</p><p class="note">Javaslat: holnap kezdd az új leckét, ma már csak ismételj, ha van mit.</p><button class="btn" data-act="go" data-arg="unit:' + nextU.id + '">' + ic('play') + nextU.id + '. lecke</button>' : '<p>Ez volt az utolsó lecke!</p>') +
      '<button class="btn sec" data-act="go" data-arg="home">' + ic('home') + 'Kezdőlap</button>' + syncAfter();
  } else {
    h += '<h2 style="justify-content:center">Most még nem sikerült – semmi gond.</h2><p>A 80%-hoz ' + Math.ceil(PASS * Q.base) + ' jó válasz kell. Nézd át az alábbiakat, és próbáld újra (akár holnap – az alvás is segít rögzíteni).</p>' +
      '<button class="btn" data-act="starttest">' + ic('rotate') + 'Újrapróbálom</button><button class="btn sec" data-act="go" data-arg="step:' + u.id + ':0">' + ic('words') + 'Szavak átnézése</button><button class="btn sec" data-act="go" data-arg="step:' + u.id + ':2">' + ic('grammar') + 'Nyelvtan átnézése</button>';
  }
  if (Q.mistakes.length) {
    h += '<div class="mist"><h3>Amit érdemes megjegyezni:</h3><ul>' + Q.mistakes.map(m => '<li>' + snd(m.sayAfter) + ' <b>' + esc(m.showAfter) + '</b>' + (m.why ? '<br><span class="note">' + m.why + '</span>' : '') + '</li>').join('') + '</ul></div>';
  }
  el.innerHTML = h + '</div>';
}

/* ---------- Ismétlés ---------- */
let R = null;
function viewReview(free) {
  let ids;
  if (free) ids = shuffle(Object.keys(P.cards).filter(id => INDEX[id])).slice(0, 10);
  else ids = shuffle(dueIds()).slice(0, REVIEW_MAX);
  R = { ids: ids, i: 0, free: !!free, again: new Set(), flipped: false, n: ids.length };
  let h = '<h1>' + tile('review') + 'Ismétlés' + (free ? ' – szabad gyakorlás' : '') + '</h1>';
  h += '<p class="lead">Nézd a kártyát, és <b>próbáld meg fejben (vagy hangosan) felidézni</b> a választ, mielőtt megfordítod. Az erőfeszítés a lényeg – attól marad meg.</p>';
  if (free) h += '<p class="note">Szabad gyakorlás: ez nem módosítja az ismétlési menetrendet.</p>';
  app.innerHTML = h + '<div id="rev"></div>';
  renderCard();
}
function renderCard() {
  const el = document.getElementById('rev'); if (!el || !R) return;
  if (R.i >= R.ids.length) {
    save();
    const cards = Object.keys(P.cards).length;
    el.innerHTML = R.n ? '<div class="card result"><span class="badge-ic">' + ic('check') + '</span><h2 style="justify-content:center">Kész ' + (R.free ? 'a gyakorlás' : 'a mai ismétlés') + '!</h2><p>' + R.n + ' kártyát néztél át.</p>' +
      '<button class="btn" data-act="go" data-arg="home">' + ic('home') + 'Vissza a kezdőlapra (új anyag)</button>' + syncAfter() + '</div>' :
      '<div class="card result"><span class="badge-ic">' + ic('check') + '</span><h2 style="justify-content:center">Ma nincs esedékes ismétlés</h2>' + (cards ? '<p>Ha szeretnél, gyakorolhatsz 10 véletlen kártyával a már tanultakból.</p><button class="btn" data-act="go" data-arg="review:free">' + ic('shuffle') + 'Szabad gyakorlás</button>' : '<p>Még nincs tanult szó. Kezdd az első leckével!</p>') +
      '<button class="btn sec" data-act="go" data-arg="home">' + ic('home') + 'Kezdőlap</button></div>';
    return;
  }
  const id = R.ids[R.i], c = INDEX[id], s = P.cards[id] || { box: 1 };
  const prod = s.box >= 3; R.flipped = false; R.prod = prod;
  const left = R.ids.length - R.i;
  let h = '<div class="qprog"><div style="width:' + Math.round(100 * R.i / R.ids.length) + '%"></div></div><div class="qcount">Hátravan: ' + left + '</div><div class="card flash">';
  h += prod ? '<div class="qlabel">Hogy mondod angolul?</div><div class="big">' + esc(c.hu) + '</div>' :
    '<div class="qlabel">Mit jelent?</div><div class="big">' + esc(c.en) + ' ' + snd(c.en) + '</div>';
  h += '<div id="back"></div><button class="btn big" data-act="flip" id="flipbtn">' + ic('eye') + 'Megnézem a választ</button></div>';
  el.innerHTML = h;
  if (!prod) setTimeout(() => say(c.en), 300);
  const fb = document.getElementById('flipbtn'); if (fb) fb.focus();
}
function flip() {
  if (!R || R.flipped) return; R.flipped = true;
  const c = INDEX[R.ids[R.i]];
  document.getElementById('flipbtn').remove();
  document.getElementById('back').innerHTML = '<hr><div class="big">' + (c.e ? c.e + ' ' : '') + esc(c.en) + ' ' + snd(c.en) + snd(c.en, 1) + '</div>' + hint(c.p) + '<div class="hu" style="font-size:1.15rem;margin-top:.3rem">' + esc(c.hu) + '</div>' +
    '<p class="note" style="margin-top:1rem">Mennyire ment?</p><div class="grades">' +
    '<button class="btn bad" data-act="grade" data-arg="0">' + ic('x') + 'Nem tudtam</button>' +
    '<button class="btn sec" data-act="grade" data-arg="1">Nehezen</button>' +
    '<button class="btn ok" data-act="grade" data-arg="2">' + ic('check') + 'Tudtam</button></div>';
  say(c.en);
}
function grade(g) {
  if (!R) return;
  const id = R.ids[R.i];
  if (!R.free) {
    const s = P.cards[id], t = today();
    if (g === 0) { s.box = 1; s.due = addDays(t, 1); }
    else if (g === 1) { s.box = Math.max(1, s.box); s.due = addDays(t, Math.max(1, Math.floor(INTERVALS[s.box] / 2))); }
    else { s.box = Math.min(INTERVALS.length - 1, s.box + 1); s.due = addDays(t, INTERVALS[s.box]); }
    s.t = Date.now();
  }
  if (g === 0 && !R.again.has(id)) { R.again.add(id); R.ids.push(id); }
  R.i++; mark(); save(); updateBadge(); renderCard();
}

/* ---------- Szótár ---------- */
function viewDict() {
  const ids = Object.keys(P.cards).filter(id => INDEX[id]);
  app.innerHTML = '<h1>' + tile('book') + 'Szótáram</h1><p class="lead">Minden szó és mondat, amit eddig tanultál (' + ids.length + ' db). A csillagok azt mutatják, mennyire megy már.</p>' +
    (ids.length ? '<input class="search" id="dsearch" placeholder="Keresés angolul vagy magyarul…">' : '<p>Még üres. Az első lecke szavai után itt jelennek meg.</p>') + '<div id="dlist"></div>';
  drawDict('');
}
function drawDict(q) {
  const el = document.getElementById('dlist'); if (!el) return;
  const nq = q.toLowerCase().trim();
  let h = '';
  UNITS.forEach(u => {
    const items = u.words.concat(u.phrases).filter(x => P.cards[x.id] && (!nq || x.en.toLowerCase().includes(nq) || x.hu.toLowerCase().includes(nq)));
    if (!items.length) return;
    h += '<div class="dict-unit"><h2>' + u.id + '. ' + esc(u.title) + '</h2><div class="wordlist">' + items.map(x => {
      const b = P.cards[x.id].box, stars = Math.min(5, Math.ceil(b * 5 / (INTERVALS.length - 1)));
      return '<div class="word">' + (x.e ? '<span class="emo">' + x.e + '</span>' : '') + '<div class="wtext"><div class="en">' + esc(x.en) + hint(x.p) + '</div><div class="hu">' + esc(x.hu) + '</div></div><span class="lvl" title="Erősség">' + '★'.repeat(stars) + '☆'.repeat(5 - stars) + '</span>' + snd(x.en) + '</div>';
    }).join('') + '</div></div>';
  });
  el.innerHTML = h || (nq ? '<p>Nincs találat.</p>' : '');
}

/* ---------- Módszer ---------- */
function viewMethod() { app.innerHTML = '<div class="method">' + (window.MODSZER || '<p>A módszer leírása nem található (tananyag/modszer.js).</p>') + '</div>'; }

/* ---------- Beállítások ---------- */
function viewSettings() {
  const S = P.settings, v = hasTTS ? pickVoice() : null;
  const chip = (act, val, cur, label) => '<button class="chip ' + (String(val) === String(cur) ? 'on' : '') + '" data-act="' + act + '" data-arg="' + val + '">' + label + '</button>';
  app.innerHTML = '<h1>' + tile('sliders') + 'Beállítások</h1>' +
    '<div class="card"><h2>' + tile('words') + 'Betűméret</h2><div class="set-row">' + chip('font', 0, S.font, 'Normál') + chip('font', 1, S.font, 'Nagy') + chip('font', 2, S.font, 'Nagyon nagy') + '</div></div>' +
    '<div class="card"><h2>' + tile('volume') + 'Felolvasás</h2><div class="set-row">Tempó: ' + chip('rate', 0.6, S.rate, 'Lassú') + chip('rate', 0.8, S.rate, 'Nyugodt') + chip('rate', 1, S.rate, 'Normál') + '</div>' +
    '<div class="set-row">Kiejtés: ' + chip('accent', 'GB', S.accent, 'Brit') + chip('accent', 'US', S.accent, 'Amerikai') + '</div>' +
    '<p class="note">A [zárójeles] kiejtési segítség a brit kiejtéshez igazodik. Amerikai hangnál a szó végi „r” is hallatszik.</p>' +
    '<p>Használt hang: <b>' + (v ? esc(v.name) + ' (' + esc(v.lang) + ')' : 'nincs angol hang') + '</b></p>' +
    '<button class="btn sec" data-act="testvoice">' + ic('play') + 'Próba: „Hello! Nice to meet you.”</button></div>' +
    '<div class="card"><h2>' + tile('eye') + 'Kiejtési segítség [ ]</h2><div class="set-row">' + chip('hints', 'true', S.hints, 'Látszik') + chip('hints', 'false', S.hints, 'Rejtve') + '</div>' +
    '<p class="note">Ha már jól megy a hallás utáni tanulás, érdemes elrejteni – így a füledre hagyatkozol.</p></div>' +
    '<div class="card"><h2>' + tile('sparkles') + 'AI-segítő</h2><div class="set-row">Melyik AI válaszoljon? ' + chip('aiset', 'claude', S.ai, 'Claude') + chip('aiset', 'chatgpt', S.ai, 'ChatGPT') + '</div>' +
    '<p class="note">A „Kérdezz” gomb a kérdésedet a lecke témájával együtt ennél az AI-nál nyitja meg. Mindkettőhöz ingyenes fiók kell (első alkalommal regisztrálni kell).</p></div>' +
    '<div class="card"><h2>' + tile('bell') + 'Szinkron-emlékeztető</h2><div class="set-row">' + chip('remind', 'true', S.syncRemind, 'Kérdezzen rá') + chip('remind', 'false', S.syncRemind, 'Ne kérdezzen') + '</div>' +
    '<p class="note">Ha be van kapcsolva, tanulás után a program felajánlja, hogy átküldd a haladást a másik eszközödre (telefon ↔ számítógép). Ha csak egy eszközön tanulsz, nyugodtan kapcsold ki.</p>' +
    '<button class="btn sec" data-act="go" data-arg="sync">' + ic('sync') + 'Szinkron és mentés</button></div>' +
    '<div class="card"><h2>' + tile('phone') + 'Telepítés alkalmazásként</h2><ul>' +
    '<li><b>Android (Chrome):</b> jobb felül a ⋮ menü → <b>„Alkalmazás telepítése”</b> vagy <b>„Hozzáadás a kezdőképernyőhöz”</b>.</li>' +
    '<li><b>iPhone (Safari):</b> alul a Megosztás gomb (négyzet felfelé mutató nyíllal) → <b>„Főképernyőhöz adás”</b>.</li>' +
    '<li><b>Windows (Edge):</b> ⋯ menü → Alkalmazások → <b>„A webhely telepítése alkalmazásként”</b>.</li></ul>' +
    '<p class="note">Utána saját ikonja lesz, és az első megnyitás után internet nélkül is működik. A haladás az adott eszközön tárolódik – a másikra a Szinkron menüvel viheted át.</p></div>' +
    '<div class="card"><h2>' + tile('trash', 'bad') + 'Újrakezdés</h2><p class="note">Minden haladás törlődik erről az eszközről. Előtte érdemes fájlba menteni.</p><button class="btn bad" data-act="reset">' + ic('trash') + 'Mindent törlök és elölről kezdem</button></div>';
}
function applySettings() { document.documentElement.style.setProperty('--fs', [18, 21, 25][P.settings.font] + 'px'); }

/* ---------- Szinkron: telefon ↔ számítógép ----------
   Nincs szerver: a haladást egy kódként (vagy fájlként) küldöd át magadnak, a másik eszköz pedig
   ÖSSZEFÉSÜLI a sajátjával. Semmi nem vész el: a leckéknél a jobb eredmény, a kártyáknál a frissebb ismétlés marad. */
function payload() { return { version: 1, kind: 'angol-haladas', created: P.created, units: P.units, cards: P.cards, days: P.days, sent: new Date().toISOString() }; }
function combine(o) {
  if (!o || o.version !== 1 || typeof o.units !== 'object' || typeof o.cards !== 'object') throw new Error('rossz');
  let nu = 0, nc = 0, uc = 0;
  Object.keys(o.units).forEach(id => {
    const r = o.units[id]; if (!r || !Array.isArray(r.steps)) return;
    const l = U(id), before = JSON.stringify(l);
    l.steps = l.steps.map((x, k) => x || !!r.steps[k]);
    l.passed = !!(l.passed || r.passed);
    l.best = Math.max(l.best || 0, r.best || 0);
    if (JSON.stringify(l) !== before) nu++;
  });
  Object.keys(o.cards).forEach(id => {
    const r = o.cards[id], l = P.cards[id]; if (!r || !r.due) return;
    if (!l) { P.cards[id] = Object.assign({}, r); nc++; }
    else if ((r.t || 0) > (l.t || 0) || (!r.t && !l.t && r.box > l.box)) { P.cards[id] = Object.assign({}, r); uc++; }
  });
  Object.keys(o.days || {}).forEach(d => { P.days[d] = Math.max(P.days[d] || 0, o.days[d] || 0); });
  if (o.created && o.created < P.created) P.created = o.created;
  P.lastSync = new Date().toISOString(); save();
  return { nu: nu, nc: nc, uc: uc };
}
function b64(bytes) { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); }
function unb64(s) { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
async function packCode() {
  const raw = new TextEncoder().encode(JSON.stringify(payload()));
  if (window.CompressionStream) {
    const cs = new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'));
    return 'ANGOL1Z:' + b64(new Uint8Array(await new Response(cs).arrayBuffer()));
  }
  return 'ANGOL1J:' + b64(raw);
}
async function unpackCode(text) {
  const t = (text || '').trim();
  if (t.startsWith('{')) return JSON.parse(t);
  const m = t.replace(/\s+/g, '').match(/ANGOL1([ZJ]):([A-Za-z0-9+/=]+)/);
  if (!m) throw new Error('kod');
  let bytes = unb64(m[2]);
  if (m[1] === 'Z') {
    if (!window.DecompressionStream) throw new Error('regi');
    const ds = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    bytes = new Uint8Array(await new Response(ds).arrayBuffer());
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}
function markSent() { P.changed = false; P.lastExport = today(); P.snooze = null; save(); }
function syncBanner() {
  return '<div class="card soft"><h2>' + tile('sync') + 'Ma ezen az eszközön tanultál</h2><p style="margin-top:0">Ha a másikon (telefon / számítógép) is folytatnád, küldd át a haladást – 1 perc.</p>' +
    '<div class="row"><button class="btn" data-act="go" data-arg="sync">' + ic('send') + 'Átküldés</button><button class="btn sec" data-act="snooze">Ma nem kell</button></div></div>';
}
function syncAfter() {
  return P.settings.syncRemind ? '<p class="note" style="margin-top:1rem">Másik eszközön is tanulsz? <button class="link" data-act="go" data-arg="sync">' + ic('sync') + 'Küldd át a haladást</button></p>' : '';
}
function fmtTime(iso) { if (!iso) return 'még nem volt'; const d = new Date(iso); return ymd(d) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
function viewSync() {
  const canShare = !!navigator.share;
  app.innerHTML = '<h1>' + tile('sync') + 'Szinkron és mentés</h1>' +
    '<p class="lead">Ha telefonon és számítógépen is tanulsz, így viheted át a haladást. <b>Semmi nem vész el:</b> a program összefésüli a kettőt (a leckéknél a jobb eredmény, a szavaknál a frissebb ismétlés marad).</p>' +
    '<div class="card"><h2>' + tile('upload') + '1. Küldés <span class="note">– azon az eszközön, ahol utoljára tanultál</span></h2>' +
    '<div class="row">' + (canShare ? '<button class="btn" data-act="share">' + ic('send') + 'Küldés (Messenger, e-mail…)</button>' : '') +
    '<button class="btn ' + (canShare ? 'sec' : '') + '" data-act="copycode">' + ic('copy') + 'Kód másolása</button>' +
    '<button class="btn sec" data-act="savefile">' + ic('download') + 'Mentés fájlba</button></div>' +
    '<p class="note">' + (canShare ? 'A „Küldés” gombbal küldd el a kódot <b>saját magadnak</b> (pl. e-mailben vagy Messengeren). ' : 'Másold ki a kódot, és küldd el <b>saját magadnak</b> (pl. e-mailben vagy Messengeren). ') +
    'A „Mentés fájlba” biztonsági mentésnek vagy pendrive-hoz jó.</p><div id="codebox"></div>' +
    '<p class="note">Utolsó küldés / mentés: ' + (P.lastExport || 'még nem volt') + '</p></div>' +
    '<div class="card"><h2>' + tile('download', 'ok') + '2. Betöltés <span class="note">– a másik eszközön</span></h2>' +
    '<p>Nyisd meg az üzenetet, amit magadnak küldtél, <b>másold ki az egészet</b>, és illeszd be ide:</p>' +
    '<textarea id="codein" class="inp" rows="4" placeholder="ide illeszd be a kódot (ANGOL1…)"></textarea>' +
    '<div class="row"><button class="btn" data-act="mergecode">' + ic('check') + 'Összefésülés</button><button class="btn sec" data-act="import">' + ic('file') + 'Betöltés fájlból</button></div>' +
    '<p class="note">Utolsó betöltés: ' + fmtTime(P.lastSync) + '</p></div>' +
    '<div class="card tip"><h2>' + tile('bulb', 'amber') + 'Példa</h2><p><b>Telefonon tanultál, gépen folytatnád:</b></p><ol>' +
    '<li>Telefonon: Szinkron → <b>Küldés</b> → válaszd az e-mailt vagy a Messengert, és küldd el magadnak.</li>' +
    '<li>Gépen: nyisd meg az üzenetet, jelöld ki és másold ki a kódot.</li>' +
    '<li>Gépen: Szinkron → illeszd be → <b>Összefésülés</b>. Kész!</li></ol>' +
    '<p class="note">Visszafelé ugyanígy. Ha elfelejted, semmi baj: a következő átküldéskor minden összefésülődik.</p></div>';
}
async function doMerge(obj, src) {
  const r = combine(obj);
  toast('Betöltve (' + src + '): ' + r.nc + ' új szó/mondat, ' + r.uc + ' frissített, ' + r.nu + ' lecke frissült.');
  updateBadge();
}
document.getElementById('importfile').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = async () => {
    try { await doMerge(await unpackCode(String(r.result)), 'fájl'); viewSync(); }
    catch (err) { alert('Ez a fájl nem egy érvényes haladás-mentés.'); }
    e.target.value = '';
  };
  r.readAsText(f);
});
function download(text, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function showCode(code) {
  const box = document.getElementById('codebox'); if (!box) return;
  box.innerHTML = '<p class="note">Ha a másolás nem sikerült, jelöld ki az alábbi kódot, és másold ki kézzel:</p><textarea readonly rows="3" class="inp" style="font-size:.75rem" id="codeout">' + esc(code) + '</textarea>';
  const t = document.getElementById('codeout'); t.focus(); t.select();
}

/* ---------- „Kérdezz” – AI-segítő ----------
   Nincs beépített AI és nincs API-kulcs: a kérdést a lecke témájával együtt összeállítjuk,
   a vágólapra tesszük, és megnyitjuk a választott ingyenes AI-chatet (Claude vagy ChatGPT) egy új lapon. */
const AIS = {
  claude: { name: 'Claude', url: q => 'https://claude.ai/new?q=' + encodeURIComponent(q) },
  chatgpt: { name: 'ChatGPT', url: q => 'https://chatgpt.com/?q=' + encodeURIComponent(q) }
};
const SUGG = ['Magyarázd el másképp, egyszerűbben!', 'Adj még 3 példamondatot!', 'Hogyan ejtem ki helyesen?', 'Mi a különbség a magyarhoz képest?', 'Kérdezz ki 5 kérdéssel!'];
let ASK = { about: '' };
function askContext() {
  const r = ROUTE;
  if ((r[0] === 'step' || r[0] === 'unit') && unitById(+r[1])) {
    const u = unitById(+r[1]);
    const step = r[0] === 'step' && STEPS[+r[2]] ? STEPS[+r[2]].n : '';
    return { short: u.id + '. lecke' + (step ? ' · ' + step : ''), long: u.id + '. lecke: „' + u.title + '” (' + u.en + ')' + (step ? ', ezen belül: ' + step : '') + '. A lecke nyelvtani témája: ' + u.grammar.t + '.' };
  }
  if (r[0] === 'review') return { short: 'Ismétlés', long: 'a korábban tanult szavak ismétlése.' };
  if (r[0] === 'dict') return { short: 'Szótár', long: 'a szótáramban lévő szavak átnézése.' };
  const cu = currentUnit();
  return { short: 'Általános kérdés', long: 'általános kérdés; jelenleg a(z) ' + cu.id + '. leckénél tartok („' + cu.title + '”).' };
}
function buildPrompt(q) {
  const c = askContext();
  return 'Szia! Egy 50 év körüli magyar felnőtt vagyok, nulláról tanulok angolul, a magyaron kívül más nyelvet nem beszélek. ' +
    'Egy kezdő angol tanfolyamon ebben a részben tartok: ' + c.long + '\n' +
    (ASK.about ? 'Erről a feladatról kérdezek: ' + ASK.about + '\n' : '') +
    'Kérlek, válaszolj magyarul, röviden és egyszerűen. Ha szakszót használsz, magyarázd meg. Adj 2–3 rövid angol példamondatot magyar fordítással. Ha kiejtésről van szó, írd le magyar betűkkel is (pl. thank you = [thenk jú]).\n\n' +
    'A kérdésem: ' + q;
}
function updateFab() {
  const f = document.getElementById('askfab'); if (!f) return;
  const show = !['settings', 'sync', 'method'].includes(ROUTE[0]);
  f.hidden = !show;
  f.innerHTML = ic('ask') + '<span>Kérdezz</span>';
}
function askOpen(about) {
  ASK.about = about || '';
  const c = askContext(), ai = AIS[P.settings.ai] ? P.settings.ai : 'claude';
  const p = document.getElementById('askpanel');
  p.innerHTML = '<div class="sheet-h">' + tile('sparkles') + '<h2>Kérdezz az AI-tól</h2><button class="xbtn" data-act="askclose" aria-label="Bezárás">' + ic('x') + '</button></div>' +
    '<span class="ctx">' + ic('target') + esc(c.short) + '</span>' +
    (ASK.about ? '<p class="note" style="margin:.1rem 0 .5rem">A feladat: <b>' + esc(ASK.about) + '</b></p>' : '') +
    '<textarea id="askq" class="inp" rows="3" placeholder="Írd ide a kérdésed magyarul… (pl. Miért „am” és nem „is”?)">' + (ASK.about ? 'Miért ez a helyes válasz? Nem értem.' : '') + '</textarea>' +
    '<div class="sugg">' + SUGG.map((s, i) => '<button data-act="asksugg" data-arg="' + i + '">' + esc(s) + '</button>').join('') + '</div>' +
    '<div class="row" style="justify-content:space-between"><div class="seg">' + Object.keys(AIS).map(k => '<button class="' + (k === ai ? 'on' : '') + '" data-act="askai" data-arg="' + k + '">' + AIS[k].name + '</button>').join('') + '</div>' +
    '<button class="btn" data-act="asksend">' + ic('send') + 'Kérdés küldése</button></div>' +
    '<p class="note">A kérdés a lecke témájával együtt egy új lapon nyílik meg a(z) ' + AIS[ai].name + ' oldalán. Ehhez ott egy ingyenes fiók kell. A válasz ott jelenik meg; utána ide visszatérhetsz.</p><div id="askres"></div>';
  p.hidden = false; document.getElementById('askbg').hidden = false;
  setTimeout(() => { const t = document.getElementById('askq'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } }, 50);
}
function askClose() {
  const p = document.getElementById('askpanel'), b = document.getElementById('askbg');
  if (p) p.hidden = true; if (b) b.hidden = true;
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; }
  catch (e) {
    try { const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; }
    catch (e2) { return false; }
  }
}

/* ---------- Gombok kezelése ---------- */
const ACT = {
  go: a => go(a),
  done: a => { const p = a.split(':'); completeStep(+p[0], +p[1]); },
  stop: () => stopAll(),
  playall: kind => {
    const list = kind === 'words' ? CUR.words : CUR.phrases;
    playSeq(list.map(x => ({ text: x.en, el: x.id, pause: kind === 'words' ? 2300 : Math.max(2600, tokens(x.en).length * 800) / P.settings.rate * 0.8 })));
  },
  playdl: () => playSeq(CUR.dialogue.lines.map((l, i) => ({ text: l.en, el: 'dl' + i, pause: 600 }))),
  dlhu: () => document.getElementById('dlg').classList.toggle('hidehu'),
  role: who => {
    document.getElementById('dlg').classList.add('hidehu');
    playSeq(CUR.dialogue.lines.map((l, i) => l.who === who ?
      { silent: true, el: 'dl' + i, pause: Math.max(3000, tokens(l.en).length * 900) } :
      { text: l.en, el: 'dl' + i, pause: 500 }), () => toast('Szép volt! Próbáld ki a másik szerepet is.'));
  },
  starttest: () => { stopAll(); startQuiz(CUR, 'test'); },
  retry: () => startQuiz(CUR, 'practice'),
  pick: k => {
    if (!Q || Q.answered) return;
    const q = Q.items[Q.i], val = q.options[+k], ok = val === q.answer;
    document.querySelectorAll('#quiz .opt').forEach((b, i) => {
      if (q.options[i] === q.answer) b.classList.add('right');
      else if (i === +k) b.classList.add('wrong');
    });
    feedback(ok);
  },
  checktype: () => {
    if (!Q || Q.answered) return;
    const q = Q.items[Q.i], inp = document.getElementById('ans'), v = norm(inp.value || '');
    if (!v) { inp.focus(); return; }
    const A = alts(q.answer);
    if (A.includes(v)) return feedback(true);
    if (A.some(a => a.length >= 4 && lev(a, v) <= 1)) return feedback(true, 'Majdnem tökéletes – figyelj a betűzésre:');
    feedback(false, 'Te ezt írtad: „' + esc(inp.value) + '”. A helyes:');
  },
  tok: k => { const q = Q && Q.items[Q.i]; if (!q || Q.answered) return; q.picked.push(+k); drawOrder(); },
  untok: pos => { const q = Q && Q.items[Q.i]; if (!q || Q.answered) return; q.picked.splice(+pos, 1); drawOrder(); },
  clearorder: () => { const q = Q && Q.items[Q.i]; if (!q || Q.answered) return; q.picked = []; drawOrder(); },
  checkorder: () => {
    if (!Q || Q.answered) return;
    const q = Q.items[Q.i];
    if (q.picked.length < q.tokens.length) { toast('Még nem raktál le minden szót.'); return; }
    const got = q.picked.map(k => q.tokens[k]).join(' ');
    feedback(norm(got) === norm(q.answer.join(' ')));
  },
  next: () => { if (!Q) return; Q.i++; renderQuiz(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
  flip: () => flip(),
  grade: g => grade(+g),
  font: v => { P.settings.font = +v; save(); applySettings(); viewSettings(); },
  rate: v => { P.settings.rate = +v; save(); viewSettings(); say('Hello! Nice to meet you.'); },
  accent: v => { P.settings.accent = v; save(); viewSettings(); say('Hello! Nice to meet you.'); },
  hints: v => { P.settings.hints = v === 'true'; save(); viewSettings(); },
  aiset: v => { P.settings.ai = v; save(); viewSettings(); },
  testvoice: () => say('Hello! Nice to meet you.'),
  import: () => document.getElementById('importfile').click(),
  share: async () => {
    const code = await packCode();
    try {
      await navigator.share({ title: 'Angol tanfolyam – haladás', text: 'Angol tanfolyam – haladás (' + today() + '). Másold ki az egészet, és illeszd be a másik eszközön a Szinkron menüben:\n\n' + code });
      markSent(); toast('Elküldve.'); viewSync();
    } catch (e) { if (!e || e.name !== 'AbortError') { showCode(code); } }
  },
  copycode: async () => {
    const code = await packCode();
    try { await navigator.clipboard.writeText(code); markSent(); toast('Kód kimásolva. Most illeszd be egy üzenetbe, és küldd el magadnak.'); viewSync(); }
    catch (e) { markSent(); viewSync(); showCode(code); }
  },
  savefile: () => {
    const name = 'angol-haladas-' + today() + '.json';
    download(JSON.stringify(payload(), null, 1), name); markSent();
    toast('Elmentve: ' + name + ' (Letöltések mappa)'); viewSync();
  },
  mergecode: async () => {
    const t = document.getElementById('codein');
    if (!t || !t.value.trim()) { toast('Előbb illeszd be a kódot.'); return; }
    try { await doMerge(await unpackCode(t.value), 'kód'); viewSync(); }
    catch (e) { alert(e && e.message === 'regi' ? 'Ez a böngésző túl régi a kód kibontásához. Próbáld a „Mentés fájlba” / „Betöltés fájlból” utat.' : 'Ez nem egy érvényes kód. Figyelj, hogy az egészet kimásold (ANGOL1… kezdetű rész).'); }
  },
  snooze: () => { P.snooze = today(); save(); render(); },
  remind: v => { P.settings.syncRemind = v === 'true'; save(); viewSettings(); },
  askopen: () => askOpen(''),
  askabout: () => { const q = Q && Q.items[Q.i]; askOpen(q ? q.showAfter + (q.why ? ' (magyarázat: ' + strip(q.why) + ')' : '') : ''); },
  askclose: () => askClose(),
  asksugg: i => { const t = document.getElementById('askq'); if (t) { t.value = SUGG[+i]; t.focus(); } },
  askai: k => { if (AIS[k]) { P.settings.ai = k; save(); const t = document.getElementById('askq'); const keepText = t ? t.value : ''; askOpen(ASK.about); const t2 = document.getElementById('askq'); if (t2) t2.value = keepText; } },
  asksend: async () => {
    const t = document.getElementById('askq'), q = t ? t.value.trim() : '';
    if (!q) { toast('Írd be a kérdésed.'); if (t) t.focus(); return; }
    const ai = AIS[P.settings.ai] || AIS.claude, prompt = buildPrompt(q), url = ai.url(prompt);
    const copied = await copyText(prompt);
    const w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (e) { /* nem baj */ } }
    document.getElementById('askres').innerHTML = '<div class="card soft" style="margin:.6rem 0 0">' +
      '<p style="margin-top:0"><b>' + (w ? 'Megnyitottam a(z) ' + ai.name + ' oldalát egy új lapon.' : 'A böngésző nem engedte megnyitni az új lapot.') + '</b></p>' +
      (copied ? '<p class="note">A kérdés a vágólapon is ott van. Ha nem jelenik meg magától a beíró mezőben, kattints bele, és illeszd be: <b>Ctrl+V</b> (telefonon: hosszan nyomva → <b>Beillesztés</b>), majd küldd el.</p>' : '<p class="note">Másold ki az alábbi szöveget, és illeszd be a(z) ' + ai.name + ' beíró mezőjébe.</p>') +
      '<a class="btn sec" href="' + esc(url) + '" target="_blank" rel="noopener">' + ic('external') + ai.name + ' megnyitása</a>' +
      '<details class="prompt"' + (copied ? '' : ' open') + '><summary>Mit küldök el?</summary><pre>' + esc(prompt) + '</pre></details></div>';
  },
  reset: () => {
    if (!confirm('Biztosan törlöd az összes haladást erről az eszközről?')) return;
    if (!confirm('Utolsó kérdés: tényleg mindent törölsz? Ez nem vonható vissza.')) return;
    P = defaults(); save(); applySettings(); toast('Minden törölve. Kezdhetjük elölről!'); go('home');
  }
};
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]');
  if (s) { say(s.dataset.say, s.dataset.slow ? 0.5 : null); return; }
  const b = e.target.closest('[data-act]');
  if (!b || b.disabled) return;
  const f = ACT[b.dataset.act]; if (f) f(b.dataset.arg, b);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { askClose(); return; }
  if (e.key !== 'Enter') return;
  if (e.target && e.target.id === 'ans' && Q && !Q.answered) { e.preventDefault(); ACT.checktype(); }
  if (e.target && e.target.id === 'askq' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ACT.asksend(); }
});
document.addEventListener('input', e => { if (e.target && e.target.id === 'dsearch') drawDict(e.target.value); });

/* ---------- Indítás ---------- */
buildNav();
applySettings();
if (!UNITS.length) app.innerHTML = '<div class="banner warn">A tananyag nem töltődött be. Ellenőrizd, hogy a „tananyag” mappa az index.html mellett van-e.</div>';
else render();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
