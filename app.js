/* Angol nulláról – tanfolyam-motor
   A tananyag a tananyag/ mappában van, ez a fájl csak a működést adja.
   A haladás a böngészőben (localStorage) marad meg, és fájlba menthető / onnan betölthető. */
(function () {
'use strict';

/* ---------- Tananyag betöltése ---------- */
const RAW = (window.COURSE && window.COURSE.units) || [];
const UNITS = RAW.map(normUnit).sort((a, b) => a.id - b.id);
const INDEX = {};
UNITS.forEach(u => u.words.concat(u.phrases).forEach(x => { INDEX[x.id] = x; }));

const STEPS = [
  { n: 'Szavak', i: '🔤' },
  { n: 'Mondatok', i: '💬' },
  { n: 'Nyelvtan és kiejtés', i: '📘' },
  { n: 'Párbeszéd', i: '🎧' },
  { n: 'Gyakorlás', i: '✏️' },
  { n: 'Leckezáró teszt', i: '✅' }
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
    phrases: u.phrases.map((w, i) => ({ id: 'u' + u.id + 'p' + i, en: w[0], hu: w[1], p: w[2] || '', e: '💬', unit: u.id })),
    grammar: u.grammar, tip: u.tip,
    dialogue: { title: u.dialogue.title, scene: u.dialogue.scene || '', lines: u.dialogue.lines.map(l => ({ who: l[0], en: l[1], hu: l[2] })) },
    drills: u.drills.map(d => ({ q: d[0], opts: d[1], ans: d[1][0], hu: d[2] || '', why: d[3] || '' }))
  };
}

/* ---------- Haladás ---------- */
function defaults() {
  return { version: 1, created: today(), units: {}, cards: {}, days: {},
    settings: { font: 1, rate: 0.8, accent: 'GB', hints: true, syncRemind: true },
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
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function snd(text, slow) { return '<button class="snd" data-say="' + esc(text) + '"' + (slow ? ' data-slow="1" title="Lassan" aria-label="Lassan"' : ' title="Meghallgatom" aria-label="Meghallgatom"') + '>' + (slow ? '🐢' : '🔊') + '</button>'; }
function hint(p) { return P.settings.hints && p ? '<span class="hint">[' + esc(p) + ']</span>' : ''; }
function expand(html) {
  return (html || '').replace(/\[\[([^|\]]+)\|(.+?)\]\](?!\])/g, (m, en, hu) =>
    '<div class="ex">' + snd(en) + '<span class="ex-en">' + esc(en) + '</span><span class="ex-hu">' + hu + '</span></div>');
}
function toast(msg) {
  const t = document.getElementById('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 3500);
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
    w.innerHTML = '🔇 Ez a böngésző nem tud felolvasni. Használd a <b>Microsoft Edge</b> vagy a <b>Google Chrome</b> böngészőt.';
    w.hidden = false;
  } else if (!voices.length) {
    w.innerHTML = '🔇 Nem találok angol hangot. Megoldás: nyisd meg a programot <b>Microsoft Edge</b> vagy <b>Chrome</b> böngészőben internetkapcsolattal, ' +
      'vagy telepíts angol hangot: Windows <b>Gépház → Idő és nyelv → Beszéd → Hangok hozzáadása → English</b>. Utána indítsd újra a böngészőt.';
    w.hidden = false;
  } else w.hidden = true;
}
setTimeout(updateVoiceWarn, 2000);

/* ---------- Útvonalak ---------- */
function go(r) { if (location.hash.slice(1) === r) render(); else location.hash = r; }
window.addEventListener('hashchange', render);
let CUR = null;
function render() {
  stopAll(); Q = null; R = null;
  const r = (location.hash.slice(1) || 'home').split(':');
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
  document.querySelectorAll('[data-nav]').forEach(b => b.classList.toggle('on', b.dataset.nav === (r[0] === 'unit' || r[0] === 'step' ? 'home' : r[0] || 'home')));
  updateBadge();
}
function updateBadge() {
  const n = dueIds().length, b = document.getElementById('duebadge');
  b.hidden = !n; b.textContent = n;
}

/* ---------- Kezdőlap ---------- */
function viewHome() {
  const passed = UNITS.filter(u => st(u.id).passed).length;
  const due = dueIds().length;
  const cu = currentUnit(); const cs = st(cu.id); const nx = nextStepIdx(cu.id);
  const allDone = passed === UNITS.length;
  const fresh = !Object.keys(P.days).length;
  let h = '<h1>Angol nulláról 👋</h1>';
  if (fresh) {
    h += '<div class="card goal"><h2>Üdv! Így működik:</h2><ul>' +
      '<li>🗓️ <b>Minden nap 15–20 perc.</b> A rövid, de rendszeres tanulás többet ér, mint hetente egyszer két óra.</li>' +
      '<li>🔁 <b>Először mindig ismétlés</b>, utána jön az új anyag. A program kiszámolja, melyik szót mikor kell újra elővenni.</li>' +
      '<li>🔊 <b>Mindent hallgass meg, és mondd ki hangosan.</b> Az angol szavakat nem úgy ejtjük, ahogy írjuk.</li>' +
      '<li>🐢 Nincs időkorlát, nincs sietség. Hibázni szabad, sőt hasznos: abból tanulunk.</li>' +
      '<li>💾 A program megjegyzi, hol tartasz. Ha telefonon és számítógépen is tanulsz, a <b>🔄 Szinkron</b> menüben átküldheted egymásnak a haladást.</li></ul></div>';
  }
  if (!storageOk) h += '<div class="banner warn">⚠️ Ez a böngésző nem engedi menteni a haladást. Küldd át rendszeresen (🔄 Szinkron menü).</div>';
  else if (P.settings.syncRemind && P.changed && P.snooze !== today())
    h += syncBanner();
  else if (!P.settings.syncRemind && !fresh && daysSince(P.lastExport) > 7 && Object.keys(P.cards).length)
    h += '<div class="banner warn">💾 Több mint egy hete nem mentetted a haladásodat. Ha törlöd a böngészési adatokat, enélkül elveszhet. <button class="link" data-act="go" data-arg="sync">Mentés most</button></div>';
  h += '<div class="stats">' +
    '<div class="stat"><b>🔥 ' + streak() + '</b><span>nap egymás után</span></div>' +
    '<div class="stat"><b>📚 ' + passed + '/' + UNITS.length + '</b><span>kész lecke</span></div>' +
    '<div class="stat"><b>🗂️ ' + Object.keys(P.cards).length + '</b><span>tanult szó és mondat</span></div></div>';
  h += '<div class="card plan"><h2>Mai terv</h2>';
  h += '<div class="step"><span class="num">1</span><div style="flex:1">Ismétlés' + (due ? ': <b>' + Math.min(due, REVIEW_MAX) + '</b> kártya vár' : '') + '</div>' +
    (due ? '<button class="btn" data-act="go" data-arg="review">🔁 Ismétlés</button>' : '<span class="note">✔ Ma nincs esedékes ismétlés</span>') + '</div>';
  h += '<div class="step"><span class="num">2</span><div style="flex:1">' +
    (allDone ? 'Minden lecke kész! 🎉 Ismételj, és olvasd el „A módszer” oldal végén, hogyan tovább.' :
      'Új anyag: <b>' + cu.id + '. lecke – ' + esc(cu.title) + '</b><br><span class="note">' + (cs.steps.some(Boolean) ? 'Itt tartasz: ' : 'Kezdés: ') + STEPS[nx].i + ' ' + STEPS[nx].n + '</span>') + '</div>' +
    (allDone ? '' : '<button class="btn" data-act="go" data-arg="step:' + cu.id + ':' + nx + '">▶ ' + (cs.steps.some(Boolean) ? 'Folytatás' : 'Kezdés') + '</button>') + '</div>';
  h += '<p class="note">Elég ennyi naponta. Ha fáradt vagy, inkább csak az ismétlést csináld meg – az is számít.</p></div>';
  const LEVELS = { A1: 'Alapszint (A1) – az első lépések', A2: 'Továbblépés (A2) – bővebb beszélgetések' };
  [...new Set(UNITS.map(u => u.level))].forEach(lv => {
  const list = UNITS.filter(u => u.level === lv);
  const done = list.filter(u => st(u.id).passed).length;
  h += '<h2>' + esc(LEVELS[lv] || lv) + ' <span class="note">(' + done + '/' + list.length + ')</span></h2><div class="units">' + list.map(u => {
    const s = st(u.id), un = unlocked(u.id);
    const cls = s.passed ? 'done' : (u.id === cu.id ? 'cur' : '');
    return '<button class="unitbtn ' + cls + '" ' + (un ? 'data-act="go" data-arg="unit:' + u.id + '"' : 'disabled title="Előbb az előző lecke tesztjét kell teljesíteni"') + '>' +
      '<span class="un">' + u.id + '. lecke ' + (s.passed ? '✅' : un ? '' : '🔒') + '</span><span class="ut">' + esc(u.title) + '</span><span class="ue">' + esc(u.en) + '</span>' +
      '<span class="dots">' + s.steps.map(x => '<i class="' + (x ? 'on' : '') + '"></i>').join('') + '</span></button>';
  }).join('') + '</div>';
  });
  app.innerHTML = h;
}

/* ---------- Lecke áttekintő ---------- */
function viewUnit(id) {
  const u = unitById(id); if (!u || !unlocked(id)) return go('home');
  const s = st(id), nx = nextStepIdx(id);
  app.innerHTML = '<div class="crumb"><button class="link" data-act="go" data-arg="home">← Kezdőlap</button></div>' +
    '<h1>' + id + '. lecke: ' + esc(u.title) + '</h1><div class="en-title">' + esc(u.en) + '</div>' +
    '<div class="card goal">🎯 <b>A lecke célja:</b> ' + esc(u.goal) + '</div>' +
    '<div class="steps">' + STEPS.map((x, k) =>
      '<button class="stepbtn ' + (s.steps[k] ? 'ok ' : '') + (k === nx ? 'next' : '') + '" data-act="go" data-arg="step:' + id + ':' + k + '">' +
      '<span class="si">' + (s.steps[k] ? '✅' : x.i) + '</span><span class="sn">' + (k + 1) + '. ' + x.n + '</span>' +
      (k === 5 && s.best ? '<span class="sb">legjobb: ' + Math.round(s.best * 100) + '%</span>' : '') +
      (k === nx ? '<span class="sb">⬅ itt tartasz</span>' : '') + '</button>').join('') + '</div>' +
    '<p class="note">Egy leckére nagyjából egy hetet érdemes szánni, napi 15–20 perccel. Nem kell egy nap alatt végigmenni.</p>';
}

/* ---------- Lépések ---------- */
function viewStep(id, si) {
  const u = unitById(id); if (!u || !unlocked(id) || !(si >= 0 && si <= 5)) return go('home');
  CUR = u;
  const s = st(id);
  const tabs = STEPS.map((x, k) => '<button class="tab ' + (k === si ? 'on ' : '') + (s.steps[k] ? 'ok' : '') + '" data-act="go" data-arg="step:' + id + ':' + k + '">' + x.i + '<span>' + x.n + '</span></button>').join('');
  let body = '';
  if (si === 0) body = stepWords(u);
  else if (si === 1) body = stepPhrases(u);
  else if (si === 2) body = stepGrammar(u);
  else if (si === 3) body = stepDialogue(u);
  else if (si === 4) body = '<p class="lead">Most te jössz! A hibás válaszokat a végén még egyszer megkapod – így rögzül a legjobban.</p><div id="quiz"></div>';
  else body = testIntro(u);
  const foot = si <= 3 ? '<div class="foot"><button class="btn big ok" data-act="done" data-arg="' + id + ':' + si + '">✔ Megvan, jöhet a következő lépés</button></div>' : '';
  app.innerHTML = '<div class="crumb"><button class="link" data-act="go" data-arg="unit:' + id + '">← ' + id + '. lecke: ' + esc(u.title) + '</button></div>' +
    '<div class="tabs">' + tabs + '</div><h1>' + STEPS[si].i + ' ' + STEPS[si].n + '</h1>' + body + foot;
  if (si === 4) startQuiz(u, 'practice');
}
function stopBtn() { return '<button class="btn bad" id="stopbtn" data-act="stop" hidden>⏹ Leállítás</button>'; }
function stepWords(u) {
  return '<p class="lead">Hallgasd meg mindegyik szót, és <b>mondd ki hangosan kétszer</b>. A [szögletes zárójeles] kiejtés csak mankó – mindig a hang a mérvadó. 🐢 = lassan.</p>' +
    '<div class="row"><button class="btn sec" data-act="playall" data-arg="words">▶ Mind lejátszása – szünetben mondd utána</button>' + stopBtn() + '</div>' +
    '<div class="wordlist">' + u.words.map(w =>
      '<div class="word" id="' + w.id + '"><span class="emo">' + w.e + '</span><div class="wtext"><div class="en">' + esc(w.en) + hint(w.p) + '</div><div class="hu">' + esc(w.hu) + '</div></div>' + snd(w.en) + snd(w.en, 1) + '</div>').join('') + '</div>';
}
function stepPhrases(u) {
  return '<p class="lead">Ezeket a mondatokat <b>egyben</b> tanuld meg, mint egy dallamot – nem kell mindegyik szót külön érteni. Hallgasd meg, állítsd meg magad, és mondd utána (ez az „árnyékolás”).</p>' +
    '<div class="row"><button class="btn sec" data-act="playall" data-arg="phrases">▶ Mind lejátszása – szünetben mondd utána</button>' + stopBtn() + '</div>' +
    '<div class="phrlist">' + u.phrases.map(p =>
      '<div class="phr" id="' + p.id + '"><div class="wtext"><div class="en">' + esc(p.en) + '</div><div class="hu">' + esc(p.hu) + '</div>' + (P.settings.hints && p.p ? '<div class="hint" style="margin:0">[' + esc(p.p) + ']</div>' : '') + '</div>' + snd(p.en) + snd(p.en, 1) + '</div>').join('') + '</div>';
}
function stepGrammar(u) {
  let h = '';
  if (u.alphabet) h += '<div class="card"><h2>🔤 Az angol ábécé</h2><p>Kattints egy betűre, és hallgasd meg, hogyan mondják angolul. Ez a betűzéshez kell (pl. a neved betűzéséhez).</p><div class="abc">' +
    ABC.map(a => '<button data-say="' + a[0] + '"><b>' + a[0] + '</b><span>[' + a[1] + ']</span></button>').join('') + '</div></div>';
  h += '<div class="card"><h2>📘 ' + esc(u.grammar.t) + '</h2>' + expand(u.grammar.h) + '</div>';
  h += '<div class="card tip"><h2>👄 ' + esc(u.tip.t) + '</h2>' + expand(u.tip.h) + '</div>';
  return h;
}
function stepDialogue(u) {
  const who = [...new Set(u.dialogue.lines.map(l => l.who))];
  return '<p class="lead"><b>' + esc(u.dialogue.title) + '</b>' + (u.dialogue.scene ? ' – ' + esc(u.dialogue.scene) : '') + '</p>' +
    '<ol class="note" style="padding-left:1.2rem"><li>Hallgasd meg egyben, a fordítással együtt.</li><li>Kapcsold ki a fordítást, és hallgasd meg újra.</li><li>Szerepjáték: a program az egyik szereplőt mondja, a zöld sorokat <b>te mondod hangosan</b>.</li></ol>' +
    '<div class="row"><button class="btn sec" data-act="playdl">▶ Teljes párbeszéd</button><button class="btn sec" data-act="dlhu">👁️ Magyar fordítás be/ki</button>' +
    who.map(w => '<button class="btn sec" data-act="role" data-arg="' + esc(w) + '">🎭 Én vagyok: ' + esc(w) + '</button>').join('') + stopBtn() + '</div>' +
    '<div class="phrlist" id="dlg">' + u.dialogue.lines.map((l, i) =>
      '<div class="line" id="dl' + i + '"><span class="who">' + esc(l.who) + '</span><div class="wtext"><div class="en">' + esc(l.en) + '</div><div class="hu dlhu">' + esc(l.hu) + '</div></div>' + snd(l.en) + snd(l.en, 1) + '</div>').join('') + '</div>';
}
function testIntro(u) {
  const s = st(u.id);
  return '<div class="card" id="quiz"><p class="lead">A leckezáró teszt <b>15 kérdés</b>. A továbblépéshez <b>legalább 80%</b> (12 jó válasz) kell.</p>' +
    '<p>Ha elsőre nem sikerül, az teljesen rendben van: megmutatom, mit érdemes átnézni, és újra megpróbálhatod. A teszt egy része a korábbi leckékből is kérdez, hogy semmi ne felejtődjön el.</p>' +
    (s.best ? '<p>Eddigi legjobb eredményed: <b>' + Math.round(s.best * 100) + '%</b> ' + (s.passed ? '✅' : '') + '</p>' : '') +
    '<button class="btn big" data-act="starttest">Kezdjük! ▶</button></div>';
}
function completeStep(id, si) {
  const u = unitById(id), s = U(id);
  s.steps[si] = true;
  if (si === 0) addCards(u.words);
  if (si === 1) addCards(u.phrases);
  mark(); save(); updateBadge();
  if (si === 0) toast('A szavak bekerültek az ismétlésbe – holnap újra előjönnek. 🗂️');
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
function qListen(x, pool) { return { key: 'li' + x.id, type: 'mc', label: '🎧 Melyiket hallod? (Bármikor újrahallgathatod.)', prompt: '<div class="big">' + snd(x.en) + snd(x.en, 1) + '</div>', sayFirst: x.en, options: shuffle([x.en].concat(distract(x, pool, 'en'))), answer: x.en, sayAfter: x.en, showAfter: x.en + ' = ' + x.hu }; }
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
  let h = '<div class="qprog"><div style="width:' + Math.round(100 * Q.i / Q.items.length) + '%"></div></div><div class="qcount">' + shown + ' / ' + Q.items.length + (q.again ? ' · 🔁 még egyszer' : '') + '</div><div class="card">';
  if (q.type === 'mc') {
    h += '<div class="qlabel">' + q.label + '</div><div class="qprompt">' + q.prompt + '</div><div class="opts">' +
      q.options.map((o, k) => '<button class="opt" data-act="pick" data-arg="' + k + '">' + esc(o) + '</button>').join('') + '</div>';
  } else if (q.type === 'type') {
    h += '<div class="qlabel">' + q.label + '</div><div class="qprompt">' + q.prompt + '</div>' +
      '<input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ide írd…"><br><button class="btn" data-act="checktype">Ellenőrzés</button>';
  } else {
    h += '<div class="qlabel">Rakd sorba a szavakat! Kattints rájuk a helyes sorrendben.</div><div class="qprompt"><div class="big">' + esc(q.hu) + '</div></div>' +
      '<div class="olane" id="oans"></div><div class="opool" id="opool"></div><button class="btn" data-act="checkorder">Ellenőrzés</button> <button class="btn sec" data-act="clearorder">↺ Újrakezdem</button>';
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
  document.getElementById('fb').innerHTML = '<div class="fb ' + (correct ? 'good' : 'bad') + '"><b>' + (correct ? '✅ Helyes!' : '❌ Nem egészen.') + '</b> ' + (extra || '') +
    '<div class="right">' + snd(q.sayAfter) + snd(q.sayAfter, 1) + '<b>' + esc(q.showAfter) + '</b></div>' +
    (q.why ? '<div class="why">💡 ' + q.why + '</div>' : '') +
    (!correct && Q.kind === 'practice' && !q.again ? '<div class="note">Ezt a végén még egyszer megkapod.</div>' : '') +
    '<button class="btn" data-act="next" id="nextbtn">Tovább ➜</button></div>';
  say(q.sayAfter);
  const nb = document.getElementById('nextbtn'); if (nb) nb.focus();
}
function finishQuiz(el) {
  const u = unitById(Q.unit), s = U(Q.unit);
  if (Q.kind === 'practice') {
    s.steps[4] = true; mark(); save();
    el.innerHTML = '<div class="card result"><div class="score">👏</div><h2>Szép munka!</h2><p>Elsőre helyes: <b>' + Q.firstOk + ' / ' + Q.base + '</b></p>' +
      '<p class="note">Ha sok volt a hiba, nyugodtan nézd át újra a szavakat vagy a nyelvtant, és gyakorolj még egyet. Ha jól ment, jöhet a teszt.</p>' +
      '<button class="btn" data-act="go" data-arg="step:' + u.id + ':5">✅ Tovább a leckezáró tesztre</button><button class="btn sec" data-act="retry">🔁 Még egy gyakorlás</button></div>';
    return;
  }
  const score = Q.ok / Q.base; const pass = score >= PASS - 1e-9;
  s.best = Math.max(s.best || 0, score);
  if (pass) { s.passed = true; s.steps[5] = true; }
  mark(); save();
  const k = UNITS.findIndex(x => x.id === u.id), nextU = UNITS[k + 1];
  let h = '<div class="card result"><div class="score">' + Math.round(score * 100) + '%</div><p>' + Q.ok + ' jó válasz ' + Q.base + ' kérdésből</p>';
  if (pass) {
    h += '<h2>🎉 Gratulálok, teljesítetted a leckét!</h2>' + (nextU ? '<p>Megnyílt a következő: <b>' + nextU.id + '. lecke – ' + esc(nextU.title) + '</b>.</p><p class="note">Javaslat: holnap kezdd az új leckét, ma már csak ismételj, ha van mit.</p><button class="btn" data-act="go" data-arg="unit:' + nextU.id + '">▶ ' + nextU.id + '. lecke</button>' : '<p>Ez volt az utolsó lecke! 🏆</p>') +
      '<button class="btn sec" data-act="go" data-arg="home">🏠 Kezdőlap</button>' + syncAfter();
  } else {
    h += '<h2>Most még nem sikerült – semmi gond.</h2><p>A 80%-hoz ' + Math.ceil(PASS * Q.base) + ' jó válasz kell. Nézd át az alábbiakat, és próbáld újra (akár holnap – az alvás is segít rögzíteni).</p>' +
      '<button class="btn" data-act="starttest">🔁 Újrapróbálom</button><button class="btn sec" data-act="go" data-arg="step:' + u.id + ':0">🔤 Szavak átnézése</button><button class="btn sec" data-act="go" data-arg="step:' + u.id + ':2">📘 Nyelvtan átnézése</button>';
  }
  if (Q.mistakes.length) {
    h += '<div class="mist"><h2>Amit érdemes megjegyezni:</h2><ul>' + Q.mistakes.map(m => '<li>' + snd(m.sayAfter) + ' <b>' + esc(m.showAfter) + '</b>' + (m.why ? '<br><span class="note">💡 ' + m.why + '</span>' : '') + '</li>').join('') + '</ul></div>';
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
  let h = '<h1>🔁 Ismétlés' + (free ? ' – szabad gyakorlás' : '') + '</h1>';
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
    el.innerHTML = R.n ? '<div class="card result"><div class="score">🎉</div><h2>Kész ' + (R.free ? 'a gyakorlás' : 'a mai ismétlés') + '!</h2><p>' + R.n + ' kártyát néztél át.</p>' +
      '<button class="btn" data-act="go" data-arg="home">🏠 Vissza a kezdőlapra (új anyag)</button>' + syncAfter() + '</div>' :
      '<div class="card result"><h2>Ma nincs esedékes ismétlés ✔</h2>' + (cards ? '<p>Ha szeretnél, gyakorolhatsz 10 véletlen kártyával a már tanultakból.</p><button class="btn" data-act="go" data-arg="review:free">🎲 Szabad gyakorlás</button>' : '<p>Még nincs tanult szó. Kezdd az első leckével!</p>') +
      '<button class="btn sec" data-act="go" data-arg="home">🏠 Kezdőlap</button></div>';
    return;
  }
  const id = R.ids[R.i], c = INDEX[id], s = P.cards[id] || { box: 1 };
  const prod = s.box >= 3; R.flipped = false; R.prod = prod;
  const left = R.ids.length - R.i;
  let h = '<div class="qcount">Hátravan: ' + left + '</div><div class="card flash">';
  h += prod ? '<div class="qlabel">Hogy mondod angolul?</div><div class="big">' + esc(c.hu) + '</div>' :
    '<div class="qlabel">Mit jelent?</div><div class="big">' + esc(c.en) + ' ' + snd(c.en) + '</div>';
  h += '<div id="back"></div><button class="btn big" data-act="flip" id="flipbtn">👀 Megnézem a választ</button></div>';
  el.innerHTML = h;
  if (!prod) setTimeout(() => say(c.en), 300);
  const fb = document.getElementById('flipbtn'); if (fb) fb.focus();
}
function flip() {
  if (!R || R.flipped) return; R.flipped = true;
  const c = INDEX[R.ids[R.i]];
  document.getElementById('flipbtn').remove();
  document.getElementById('back').innerHTML = '<hr><div class="big">' + (c.e && c.e !== '💬' ? c.e + ' ' : '') + esc(c.en) + ' ' + snd(c.en) + snd(c.en, 1) + '</div>' + hint(c.p) + '<div class="hu" style="font-size:1.2rem;margin-top:.3rem">' + esc(c.hu) + '</div>' +
    '<p class="note" style="margin-top:1rem">Mennyire ment?</p><div class="grades">' +
    '<button class="btn bad" data-act="grade" data-arg="0">😕 Nem tudtam</button>' +
    '<button class="btn sec" data-act="grade" data-arg="1">🤔 Nehezen</button>' +
    '<button class="btn ok" data-act="grade" data-arg="2">😊 Tudtam</button></div>';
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
  app.innerHTML = '<h1>📖 Szótáram</h1><p class="lead">Minden szó és mondat, amit eddig tanultál (' + ids.length + ' db). A csillagok azt mutatják, mennyire megy már.</p>' +
    (ids.length ? '<input class="search" id="dsearch" placeholder="🔍 Keresés angolul vagy magyarul…">' : '<p>Még üres. Az első lecke szavai után itt jelennek meg.</p>') + '<div id="dlist"></div>';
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
      return '<div class="word"><span class="emo">' + (x.e || '') + '</span><div class="wtext"><div class="en">' + esc(x.en) + hint(x.p) + '</div><div class="hu">' + esc(x.hu) + '</div></div><span class="lvl" title="Erősség">' + '★'.repeat(stars) + '☆'.repeat(5 - stars) + '</span>' + snd(x.en) + '</div>';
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
  app.innerHTML = '<h1>⚙️ Beállítások</h1>' +
    '<div class="card"><h2>🔠 Betűméret</h2><div class="set-row">' + chip('font', 0, S.font, 'Normál') + chip('font', 1, S.font, 'Nagy') + chip('font', 2, S.font, 'Nagyon nagy') + '</div></div>' +
    '<div class="card"><h2>🔊 Felolvasás</h2><div class="set-row">Tempó: ' + chip('rate', 0.6, S.rate, '🐢 Lassú') + chip('rate', 0.8, S.rate, 'Nyugodt') + chip('rate', 1, S.rate, 'Normál') + '</div>' +
    '<div class="set-row">Kiejtés: ' + chip('accent', 'GB', S.accent, 'Brit') + chip('accent', 'US', S.accent, 'Amerikai') + '</div>' +
    '<p class="note">A [zárójeles] kiejtési segítség a brit kiejtéshez igazodik. Amerikai hangnál a szó végi „r” is hallatszik.</p>' +
    '<p>Használt hang: <b>' + (v ? esc(v.name) + ' (' + esc(v.lang) + ')' : 'nincs angol hang') + '</b></p>' +
    '<button class="btn sec" data-act="testvoice">▶ Próba: „Hello! Nice to meet you.”</button></div>' +
    '<div class="card"><h2>[ ] Kiejtési segítség</h2><div class="set-row">' + chip('hints', 'true', S.hints, 'Látszik') + chip('hints', 'false', S.hints, 'Rejtve') + '</div>' +
    '<p class="note">Ha már jól megy a hallás utáni tanulás, érdemes elrejteni – így a füledre hagyatkozol.</p></div>' +
    '<div class="card"><h2>🔄 Szinkron-emlékeztető</h2><div class="set-row">' + chip('remind', 'true', S.syncRemind, 'Kérdezzen rá') + chip('remind', 'false', S.syncRemind, 'Ne kérdezzen') + '</div>' +
    '<p class="note">Ha be van kapcsolva, tanulás után a program felajánlja, hogy átküldd a haladást a másik eszközödre (telefon ↔ számítógép). Ha csak egy eszközön tanulsz, nyugodtan kapcsold ki.</p>' +
    '<button class="btn sec" data-act="go" data-arg="sync">🔄 Szinkron és mentés megnyitása</button></div>' +
    '<div class="card"><h2>📲 Telepítés a telefon kezdőképernyőjére</h2><ul>' +
    '<li><b>Android (Chrome):</b> jobb felül a ⋮ menü → <b>„Alkalmazás telepítése”</b> vagy <b>„Hozzáadás a kezdőképernyőhöz”</b>.</li>' +
    '<li><b>iPhone (Safari):</b> alul a Megosztás gomb (négyzet felfelé mutató nyíllal) → <b>„Főképernyőhöz adás”</b>.</li></ul>' +
    '<p class="note">Utána saját ikonja lesz, és az első megnyitás után internet nélkül is működik. A haladás a telefonon tárolódik – a gépre a 🔄 Szinkron menüvel viheted át.</p></div>' +
    '<div class="card"><h2>🗑️ Újrakezdés</h2><p class="note">Minden haladás törlődik erről a gépről. Előtte érdemes fájlba menteni.</p><button class="btn bad" data-act="reset">Mindent törlök és elölről kezdem</button></div>';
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
  return '<div class="card goal">🔄 <b>Ma ezen az eszközön tanultál.</b> Ha a másikon (telefon / számítógép) is folytatnád, küldd át a haladást – 1 perc.' +
    '<div class="row" style="margin-top:.4rem"><button class="btn" data-act="go" data-arg="sync">📤 Átküldés</button><button class="btn sec" data-act="snooze">Ma nem kell</button></div></div>';
}
function syncAfter() {
  return P.settings.syncRemind ? '<p class="note" style="margin-top:1rem">🔄 Másik eszközön is tanulsz? <button class="link" data-act="go" data-arg="sync">Küldd át a haladást</button></p>' : '';
}
function fmtTime(iso) { if (!iso) return 'még nem volt'; const d = new Date(iso); return ymd(d) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
function viewSync() {
  const canShare = !!navigator.share;
  app.innerHTML = '<h1>🔄 Szinkron és mentés</h1>' +
    '<p class="lead">Ha telefonon és számítógépen is tanulsz, így viheted át a haladást. <b>Semmi nem vész el:</b> a program összefésüli a kettőt (a leckéknél a jobb eredmény, a szavaknál a frissebb ismétlés marad).</p>' +
    '<div class="card"><h2>1️⃣ Küldés <span class="note">– azon az eszközön, ahol utoljára tanultál</span></h2>' +
    '<div class="row">' + (canShare ? '<button class="btn" data-act="share">📤 Küldés (Messenger, e-mail, Viber…)</button>' : '') +
    '<button class="btn ' + (canShare ? 'sec' : '') + '" data-act="copycode">📋 Kód másolása</button>' +
    '<button class="btn sec" data-act="savefile">💾 Mentés fájlba</button></div>' +
    '<p class="note">' + (canShare ? 'A „Küldés” gombbal küldd el a kódot <b>saját magadnak</b> (pl. e-mailben vagy Messengeren). ' : 'Másold ki a kódot, és küldd el <b>saját magadnak</b> (pl. e-mailben vagy Messengeren). ') +
    'A „Mentés fájlba” biztonsági mentésnek vagy pendrive-hoz jó.</p><div id="codebox"></div>' +
    '<p class="note">Utolsó küldés / mentés: ' + (P.lastExport || 'még nem volt') + '</p></div>' +
    '<div class="card"><h2>2️⃣ Betöltés <span class="note">– a másik eszközön</span></h2>' +
    '<p>Nyisd meg az üzenetet, amit magadnak küldtél, <b>másold ki az egészet</b>, és illeszd be ide:</p>' +
    '<textarea id="codein" rows="4" style="width:100%;font:inherit;font-size:.9rem;padding:.5rem;border:2px solid var(--line);border-radius:12px" placeholder="ide illeszd be a kódot (ANGOL1…)"></textarea>' +
    '<div class="row"><button class="btn" data-act="mergecode">📥 Összefésülés</button><button class="btn sec" data-act="import">📂 Betöltés fájlból</button></div>' +
    '<p class="note">Utolsó betöltés: ' + fmtTime(P.lastSync) + '</p></div>' +
    '<div class="card tip"><h2>💡 Példa</h2><p><b>Telefonon tanultál, gépen folytatnád:</b></p><ol>' +
    '<li>Telefonon: 🔄 Szinkron → <b>Küldés</b> → válaszd az e-mailt vagy a Messengert, és küldd el magadnak.</li>' +
    '<li>Gépen: nyisd meg az üzenetet, jelöld ki és másold ki a kódot.</li>' +
    '<li>Gépen: 🔄 Szinkron → illeszd be → <b>Összefésülés</b>. Kész!</li></ol>' +
    '<p class="note">Visszafelé ugyanígy. Ha elfelejted, semmi baj: a következő átküldéskor minden összefésülődik.</p></div>';
}
async function doMerge(obj, src) {
  const r = combine(obj);
  toast('📥 Betöltve (' + src + '): ' + r.nc + ' új szó/mondat, ' + r.uc + ' frissített, ' + r.nu + ' lecke frissült ✔');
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
  box.innerHTML = '<p class="note">Ha a másolás nem sikerült, jelöld ki az alábbi kódot, és másold ki kézzel:</p><textarea readonly rows="3" style="width:100%;font-size:.75rem" id="codeout">' + esc(code) + '</textarea>';
  const t = document.getElementById('codeout'); t.focus(); t.select();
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
      { text: l.en, el: 'dl' + i, pause: 500 }), () => toast('Szép volt! Próbáld ki a másik szerepet is. 🎭'));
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
    feedback(norm(got) === norm(q.answer.join(' ')), q.picked.length ? '' : '');
  },
  next: () => { if (!Q) return; Q.i++; renderQuiz(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
  flip: () => flip(),
  grade: g => grade(+g),
  font: v => { P.settings.font = +v; save(); applySettings(); viewSettings(); },
  rate: v => { P.settings.rate = +v; save(); viewSettings(); say('Hello! Nice to meet you.'); },
  accent: v => { P.settings.accent = v; save(); viewSettings(); say('Hello! Nice to meet you.'); },
  hints: v => { P.settings.hints = v === 'true'; save(); viewSettings(); },
  testvoice: () => say('Hello! Nice to meet you.'),
  import: () => document.getElementById('importfile').click(),
  share: async () => {
    const code = await packCode();
    try {
      await navigator.share({ title: 'Angol tanfolyam – haladás', text: 'Angol tanfolyam – haladás (' + today() + '). Másold ki az egészet, és illeszd be a másik eszközön a Szinkron menüben:\n\n' + code });
      markSent(); toast('📤 Elküldve ✔'); viewSync();
    } catch (e) { if (!e || e.name !== 'AbortError') { showCode(code); } }
  },
  copycode: async () => {
    const code = await packCode();
    try { await navigator.clipboard.writeText(code); markSent(); toast('📋 Kód kimásolva. Most illeszd be egy üzenetbe, és küldd el magadnak.'); viewSync(); }
    catch (e) { markSent(); viewSync(); showCode(code); }
  },
  savefile: () => {
    const name = 'angol-haladas-' + today() + '.json';
    download(JSON.stringify(payload(), null, 1), name); markSent();
    toast('💾 Elmentve: ' + name + ' (Letöltések mappa)'); viewSync();
  },
  mergecode: async () => {
    const t = document.getElementById('codein');
    if (!t || !t.value.trim()) { toast('Előbb illeszd be a kódot.'); return; }
    try { await doMerge(await unpackCode(t.value), 'kód'); viewSync(); }
    catch (e) { alert(e && e.message === 'regi' ? 'Ez a böngésző túl régi a kód kibontásához. Próbáld a „Mentés fájlba” / „Betöltés fájlból” utat.' : 'Ez nem egy érvényes kód. Figyelj, hogy az egészet kimásold (ANGOL1… kezdetű rész).'); }
  },
  snooze: () => { P.snooze = today(); save(); render(); },
  remind: v => { P.settings.syncRemind = v === 'true'; save(); viewSettings(); },
  reset: () => {
    if (!confirm('Biztosan törlöd az összes haladást erről a gépről?')) return;
    if (!confirm('Utolsó kérdés: tényleg mindent törölsz? Ez nem vonható vissza.')) return;
    P = defaults(); save(); applySettings(); toast('Minden törölve. Kezdhetjük elölről! 🙂'); go('home');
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
  if (e.key !== 'Enter') return;
  if (e.target && e.target.id === 'ans' && Q && !Q.answered) { e.preventDefault(); ACT.checktype(); }
});
document.addEventListener('input', e => { if (e.target && e.target.id === 'dsearch') drawDict(e.target.value); });

/* ---------- Indítás ---------- */
applySettings();
if (!UNITS.length) app.innerHTML = '<div class="banner warn">A tananyag nem töltődött be. Ellenőrizd, hogy a „tananyag” mappa az index.html mellett van-e.</div>';
else render();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
