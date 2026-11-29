/* Tananyag 9–16. lecke (formátum: lásd leckek-1.js eleje) */
window.COURSE = window.COURSE || { units: [] };

COURSE.units.push({
  id: 9, title: "Idő, napok, időpontok", en: "What time is it?",
  goal: "Meg tudod kérdezni és mondani, hány óra van, és meg tudsz beszélni egy időpontot.",
  words: [
    ["Monday", "hétfő", "mandej", "1️⃣"],
    ["Tuesday", "kedd", "csúzdej", "2️⃣"],
    ["Wednesday", "szerda", "wenzdej", "3️⃣"],
    ["Thursday", "csütörtök", "thőzdej", "4️⃣"],
    ["Friday", "péntek", "frájdej", "5️⃣"],
    ["Saturday", "szombat", "szetödej", "6️⃣"],
    ["Sunday", "vasárnap", "szandej", "7️⃣"],
    ["today", "ma", "tudej", "📍"],
    ["tomorrow", "holnap", "tumorou", "➡️"],
    ["week", "hét (7 nap)", "wík", "🗓️"],
    ["weekend", "hétvége", "wíkend", "🏖️"],
    ["time", "idő; alkalom", "tájm", "⏱️"],
    ["o'clock", "óra (egész órakor)", "öklok", "🕒"],
    ["half past", "fél (következő óra)", "háf pászt", "🕢"],
    ["quarter", "negyed", "kwótö", "🕞"],
    ["free", "szabad, ráér; ingyenes", "frí", "🆓"]
  ],
  phrases: [
    ["What time is it?", "Hány óra van?", "wot tájm iz it"],
    ["It's three o'clock.", "Három óra van.", "itsz thrí öklok"],
    ["It's half past seven.", "Fél nyolc van. (!)", "itsz háf pászt szevn"],
    ["What day is it today?", "Milyen nap van ma?", "wot dej iz it tudej"],
    ["Today is Friday.", "Ma péntek van.", "tudej iz frájdej"],
    ["Are you free tomorrow?", "Ráérsz holnap?", "á jú frí tumorou"],
    ["See you on Monday.", "Hétfőn találkozunk.", "szí jú on mandej"],
    ["At the weekend.", "Hétvégén.", "et dhö wíkend"]
  ],
  grammar: {
    t: "Az óra és az időpontok: at, on, in",
    h: `<p>⚠️ <b>A legnagyobb csapda magyaroknak:</b> a magyar a <i>következő</i> órához viszonyít („fél nyolc”), az angol az <i>előzőhöz</i> („fél órával múlt hét”).</p>
<table class="g"><tr><th>Óra</th><th>Angolul</th><th>Magyarul</th></tr>
<tr><td>7:00</td><td>seven o'clock</td><td>hét óra</td></tr>
<tr><td>7:15</td><td>quarter past seven</td><td>negyed nyolc</td></tr>
<tr><td>7:30</td><td>half past seven</td><td>fél nyolc</td></tr>
<tr><td>7:45</td><td>quarter to eight</td><td>háromnegyed nyolc</td></tr></table>
[[It's half past seven.|Fél nyolc van.]]
[[It's quarter to eight.|Háromnegyed nyolc van.]]
<p>👉 Egyszerűbb, és mindig jó: mondd a számokat egymás után: [[It's seven thirty.|7:30]]</p>
<p><b>Mikor? – három kis szó:</b></p>
<ul><li><b>at</b> + óra: at six, at half past seven</li>
<li><b>on</b> + nap: on Monday, on Friday</li>
<li><b>in</b> + napszak: in the morning, in the evening (de: <b>at</b> night = éjjel)</li></ul>
[[I work on Monday.|Hétfőn dolgozom.]]
[[The film is at eight.|A film nyolckor van.]]
<p>👉 A napok nevét angolul <b>nagy kezdőbetűvel</b> írjuk: Monday.</p>`
  },
  tip: {
    t: "Kiejtés: Wednesday és a néma betűk",
    h: `<p>A <b>Wednesday</b> (szerda) írása és kiejtése nagyon eltér: [wenzdej]. Az első „d” és a második „e” néma.</p>
[[Wednesday|szerda]]
<p>👉 A <b>Tuesday</b> brit kiejtése [tyúzdej] és [csúzdej] között van; az amerikai inkább [túzdej].</p>
<p>👉 A <b>Thursday</b> [thőzdej]: megint itt a „th”! Nyelvhegy a fogak közé.</p>
[[Thursday|csütörtök]]
<p>🎯 Gyakorlás: mondd el a hét napjait hangosan sorban, minden reggel egy héten át.</p>`
  },
  dialogue: {
    title: "Időpont-egyeztetés", scene: "Egy angol ismerőssel találkozót beszéltek meg telefonon.",
    lines: [
      ["Sarah", "Are you free tomorrow?", "Ráérsz holnap?"],
      ["László", "Tomorrow is Thursday… No, sorry. I work on Thursday.", "Holnap csütörtök… Nem, bocs. Csütörtökön dolgozom."],
      ["Sarah", "What about Saturday?", "És szombaton?"],
      ["László", "Yes, I'm free on Saturday.", "Igen, szombaton ráérek."],
      ["Sarah", "Great. At ten o'clock?", "Remek. Tízkor?"],
      ["László", "Ten is a bit early. Half past ten?", "A tíz kicsit korai. Fél tizenegy?"],
      ["Sarah", "OK. See you on Saturday at half past ten!", "Rendben. Szombaton fél tizenegykor találkozunk!"]
    ]
  },
  drills: [
    ["I work ___ Monday.", ["on", "at", "in"], "Hétfőn dolgozom.", "Nap előtt: <b>on</b> Monday."],
    ["The film is ___ eight o'clock.", ["at", "on", "in"], "A film nyolckor van.", "Óra előtt: <b>at</b> eight."],
    ["7:30 = It's half past ___.", ["seven", "eight", "six"], "Fél nyolc van.", "⚠️ Fél nyolc = half past <b>seven</b> (fél órával múlt hét)."],
    ["I read ___ the evening.", ["in", "on", "at"], "Este olvasok.", "Napszak előtt: <b>in</b> the morning / in the evening."],
    ["What ___ is it? – It's five o'clock.", ["time", "day", "hour"], "Hány óra van? – Öt óra.", "Hány óra van? = What <b>time</b> is it?"],
    ["Saturday and Sunday are the ___.", ["weekend", "week", "today"], "A szombat és a vasárnap a hétvége.", "weekend = hétvége."]
  ]
});

COURSE.units.push({
  id: 10, title: "Munka és foglalkozás", en: "What do you do?",
  goal: "Tudsz beszélni a munkádról és mások szokásairól (ő dolgozik, ő nem dolgozik).",
  words: [
    ["job", "munka, állás", "dzsob", "💼"],
    ["teacher", "tanár", "tícsö", "👩‍🏫"],
    ["doctor", "orvos", "doktö", "👨‍⚕️"],
    ["nurse", "ápoló, nővér", "nősz", "👩‍⚕️"],
    ["driver", "sofőr", "drájvö", "🚚"],
    ["shop assistant", "eladó", "sop öszisztent", "🛒"],
    ["office", "iroda", "ofisz", "🏢"],
    ["hospital", "kórház", "hoszpitl", "🏥"],
    ["school", "iskola", "szkúl", "🏫"],
    ["start", "kezd", "sztát", "▶️"],
    ["finish", "befejez", "finis", "🏁"],
    ["always", "mindig", "ólwejz", "💯"],
    ["usually", "általában", "júzsuöli", "🔁"],
    ["sometimes", "néha", "szamtájmz", "🎲"],
    ["never", "soha", "nevö", "🚫"],
    ["early", "korán", "őli", "🐓"]
  ],
  phrases: [
    ["What do you do?", "Mi a foglalkozásod? / Mivel foglalkozol?", "wot du jú du"],
    ["I'm a teacher.", "Tanár vagyok.", "ájm ö tícsö"],
    ["She works in a hospital.", "Kórházban dolgozik.", "sí wőksz in ö hoszpitl"],
    ["He doesn't work on Sunday.", "Vasárnap nem dolgozik.", "hí daznt wők on szandej"],
    ["Does she like her job?", "Szereti a munkáját?", "daz sí lájk hö dzsob"],
    ["Yes, she does.", "Igen.", "jesz, sí daz"],
    ["He always gets up early.", "Mindig korán kel.", "hí ólwejz getsz ap őli"],
    ["I'm retired.", "Nyugdíjas vagyok.", "ájm ritájöd"]
  ],
  grammar: {
    t: "Egyszerű jelen idő: he / she / it + -s",
    h: `<p>Egy fontos különbség: <b>he, she, it</b> esetén az ige végére <b>-s</b> kerül. Ezt még a haladók is gyakran elfelejtik – ne aggódj, ha eleinte kimarad.</p>
<table class="g"><tr><th>I / you / we / they</th><th>he / she / it</th></tr>
<tr><td>work</td><td>work<b>s</b></td></tr><tr><td>live</td><td>live<b>s</b></td></tr>
<tr><td>watch</td><td>watch<b>es</b> (s, sh, ch, x után -es)</td></tr>
<tr><td>go</td><td>go<b>es</b></td></tr><tr><td>have</td><td><b>has</b> (rendhagyó)</td></tr></table>
[[She works in a hospital.|Kórházban dolgozik.]]
[[He has two children.|Két gyereke van.]]
<p><b>Tagadás:</b> doesn't + ige alapalakja (<b>az -s eltűnik!</b>)</p>
[[He doesn't work on Sunday.|Vasárnap nem dolgozik.]]
<p><b>Kérdés:</b> Does + alany + ige alapalakja?</p>
[[Does she like her job?|Szereti a munkáját?]]
<p><b>Gyakoriság</b> (always, usually, sometimes, never) – a fő ige elé kerül:</p>
[[I never drink coffee in the evening.|Este soha nem iszom kávét.]]
<p>👉 <b>Foglalkozás elé „a / an” kell:</b> „Tanár vagyok” = I'm <b>a</b> teacher. (Magyarul nincs névelő, angolul kötelező!)</p>`
  },
  tip: {
    t: "Kiejtés: az -s végződés háromféle",
    h: `<p>A he/she/it utáni -s háromféleképpen hangzik:</p>
[[works|[sz] – wőksz]]
[[lives|[z] – livz]]
[[watches|[iz] – wocsiz]]
<p>👉 Ne izgulj ezen túlságosan: ha [sz]-t mondasz mindenhol, akkor is megértenek. A lényeg, hogy <b>ott legyen</b> az -s.</p>
<p>👉 <b>doesn't</b> = [daznt], <b>does</b> = [daz].</p>`
  },
  dialogue: {
    title: "Mivel foglalkozol?", scene: "Egy születésnapi bulin beszélgetsz.",
    lines: [
      ["Helen", "What does your husband do?", "Mivel foglalkozik a férjed?"],
      ["Ildikó", "He's a driver. He works every day.", "Sofőr. Minden nap dolgozik."],
      ["Helen", "Does he work on Sunday?", "Vasárnap is dolgozik?"],
      ["Ildikó", "No, he doesn't. He never works on Sunday.", "Nem. Vasárnap soha nem dolgozik."],
      ["Helen", "And you? What do you do?", "És te? Te mivel foglalkozol?"],
      ["Ildikó", "I'm a nurse. I work in a hospital.", "Ápoló vagyok. Kórházban dolgozom."],
      ["Helen", "Do you start early?", "Korán kezdesz?"],
      ["Ildikó", "Yes, I usually start at seven.", "Igen, általában hétkor kezdek."]
    ]
  },
  drills: [
    ["She ___ in a school.", ["works", "work", "working"], "Egy iskolában dolgozik.", "she után az igére <b>-s</b> kerül: she work<b>s</b>."],
    ["He ___ work on Sunday.", ["doesn't", "don't", "isn't"], "Vasárnap nem dolgozik.", "he / she / it tagadása: <b>doesn't</b> + ige."],
    ["___ she like her job?", ["Does", "Do", "Is"], "Szereti a munkáját?", "he / she / it kérdése: <b>Does</b>…?"],
    ["I'm ___ teacher.", ["a", "the", "an"], "Tanár vagyok.", "Foglalkozás előtt kell az <b>a</b>: I'm a teacher."],
    ["He ___ TV every evening.", ["watches", "watchs", "watch"], "Minden este tévét néz.", "-ch végű igéhez <b>-es</b> jár: watch<b>es</b>."],
    ["She ___ two children.", ["has", "have", "haves"], "Két gyereke van.", "A have he/she/it esetén rendhagyó: <b>has</b>."],
    ["I ___ drink coffee in the evening.", ["never", "am never", "don't never"], "Este soha nem iszom kávét.", "A <b>never</b> már maga a tagadás, nem kell mellé don't."]
  ]
});

COURSE.units.push({
  id: 11, title: "Otthon", en: "My home",
  goal: "Le tudod írni a lakásodat, és meg tudod mondani, hol van valami.",
  words: [
    ["flat", "lakás", "flet", "🏢"],
    ["room", "szoba", "rúm", "🚪"],
    ["kitchen", "konyha", "kicsen", "🍳"],
    ["bedroom", "hálószoba", "bedrúm", "🛏️"],
    ["bathroom", "fürdőszoba", "báthrúm", "🛁"],
    ["living room", "nappali", "living rúm", "🛋️"],
    ["garden", "kert", "gádn", "🌳"],
    ["window", "ablak", "windou", "🪟"],
    ["bed", "ágy", "bed", "🛏️"],
    ["sofa", "kanapé", "szoufö", "🛋️"],
    ["fridge", "hűtő", "fridzs", "🧊"],
    ["in", "-ban, -ben (benne)", "in", "📥"],
    ["on", "-on, -en, -ön (rajta)", "on", "⬆️"],
    ["under", "alatt", "andö", "⬇️"],
    ["next to", "mellett", "nekszt tu", "↔️"]
  ],
  phrases: [
    ["I live in a flat.", "Lakásban élek.", "áj liv in ö flet"],
    ["There are three rooms.", "Három szoba van.", "dheör á thrí rúmz"],
    ["There is a big kitchen.", "Van egy nagy konyha.", "dheör iz ö big kicsen"],
    ["Is there a garden?", "Van kert?", "iz dheör ö gádn"],
    ["No, there isn't.", "Nincs.", "nou, dheör iznt"],
    ["The keys are in the kitchen.", "A kulcsok a konyhában vannak.", "dhö kíz á in dhö kicsen"],
    ["The cat is under the bed.", "A macska az ágy alatt van.", "dhö ket iz andö dhö bed"],
    ["It's next to the window.", "Az ablak mellett van.", "itsz nekszt tu dhö windou"]
  ],
  grammar: {
    t: "There is / there are – „van valahol valami”",
    h: `<p>A magyar „van” angolul kétféle lehet:</p>
<ul><li>Ha azt mondod, hogy <b>valami létezik valahol</b> (új információ): <b>There is</b> (egy dolog) / <b>There are</b> (több dolog).</li>
<li>Ha egy <b>ismert dologról</b> mondod meg, hol van: sima <b>is / are</b>.</li></ul>
[[There is a cat in the garden.|Van egy macska a kertben.]]
[[The cat is in the garden.|A macska a kertben van.]]
[[There are two bedrooms.|Két hálószoba van.]]
<p><b>Tagadás és kérdés:</b></p>
[[There isn't a lift.|Nincs lift.]]
[[Is there a garden?|Van kert?]]
[[Are there two bathrooms?|Két fürdőszoba van?]]
<p><b>Hol? – elöljárószók.</b> A magyar ragot tesz a szó <i>végére</i> (konyhá<b>ban</b>), az angol külön szót tesz a szó <i>elé</i>:</p>
<table class="g"><tr><th>Angol</th><th>Magyar</th></tr>
<tr><td><b>in</b> the kitchen</td><td>a konyhá<b>ban</b></td></tr>
<tr><td><b>on</b> the table</td><td>az asztal<b>on</b></td></tr>
<tr><td><b>under</b> the bed</td><td>az ágy <b>alatt</b></td></tr>
<tr><td><b>next to</b> the window</td><td>az ablak <b>mellett</b></td></tr></table>`
  },
  tip: {
    t: "Kiejtés: there [dheö] és a hosszú „ú”",
    h: `<p>A <b>there</b> [dheö] szóban zöngés „dh” van – nyelvhegy a fogak közé, zümmögve.</p>
[[There is a garden.|Van egy kert.]]
<p>👉 A <b>room</b> [rúm] hosszú „ú”, a <b>book</b> [buk] rövid „u”. Mindkettőt „oo”-val írjuk – megint: hallgasd, ne olvasd!</p>
[[room|szoba]]
[[book|könyv]]
<p>👉 <b>kitchen</b> [kicsen]: a „tch” = cs.</p>`
  },
  dialogue: {
    title: "A lakásom", scene: "Egy ismerős a lakásodról kérdez.",
    lines: [
      ["Paul", "Do you live in a house?", "Házban laksz?"],
      ["Margit", "No, I live in a flat. There are three rooms.", "Nem, lakásban. Három szoba van."],
      ["Paul", "Is there a garden?", "Van kert?"],
      ["Margit", "No, there isn't. But there is a big balcony.", "Nincs. De van egy nagy erkély."],
      ["Paul", "Nice! Is there a lift?", "De jó! Van lift?"],
      ["Margit", "Yes, there is. The flat is on the fourth floor.", "Igen, van. A lakás a negyedik emeleten van."]
    ]
  },
  drills: [
    ["There ___ two bedrooms.", ["are", "is", "have"], "Két hálószoba van.", "Több dolog → <b>There are</b>."],
    ["There ___ a sofa in the living room.", ["is", "are", "has"], "Van egy kanapé a nappaliban.", "Egy dolog → <b>There is</b>."],
    ["The cat is ___ the bed. (az ágy alatt)", ["under", "on", "in"], "A macska az ágy alatt van.", "<b>under</b> = alatt."],
    ["The milk is ___ the fridge.", ["in", "on", "under"], "A tej a hűtőben van.", "<b>in</b> = -ban, -ben (valaminek a belsejében)."],
    ["___ there a garden?", ["Is", "Are", "Has"], "Van kert?", "Kérdés: <b>Is</b> there…? (Are there… több dolognál)"],
    ["My phone is ___ the table.", ["on", "in", "under"], "A telefonom az asztalon van.", "<b>on</b> = -on, -en, -ön (rajta valamin)."]
  ]
});

COURSE.units.push({
  id: 12, title: "A városban", en: "Where is the station?",
  goal: "Tudsz útbaigazítást kérni és érteni, és tudsz jegyet venni.",
  words: [
    ["street", "utca", "sztrít", "🛣️"],
    ["station", "állomás, pályaudvar", "sztejsn", "🚉"],
    ["bus", "busz", "basz", "🚌"],
    ["train", "vonat", "trejn", "🚆"],
    ["ticket", "jegy", "tikit", "🎫"],
    ["left", "bal, balra", "left", "⬅️"],
    ["right", "jobb, jobbra; helyes", "rájt", "➡️"],
    ["straight on", "egyenesen", "sztrejt on", "⬆️"],
    ["near", "közel", "nió", "📍"],
    ["far", "messze", "fá", "🔭"],
    ["bank", "bank", "benk", "🏦"],
    ["pharmacy", "gyógyszertár", "fámöszi", "💊"],
    ["supermarket", "szupermarket", "szúpömákit", "🛒"],
    ["toilet", "mosdó, WC", "tojlet", "🚻"],
    ["map", "térkép", "mep", "🗺️"]
  ],
  phrases: [
    ["Excuse me, where is the station?", "Elnézést, hol van az állomás?", "ikszkjúz mí, weör iz dhö sztejsn"],
    ["Go straight on.", "Menjen egyenesen.", "gou sztrejt on"],
    ["Turn left.", "Forduljon balra.", "tőn left"],
    ["Turn right.", "Forduljon jobbra.", "tőn rájt"],
    ["It's on the left.", "A bal oldalon van.", "itsz on dhö left"],
    ["Is it far?", "Messze van?", "iz it fá"],
    ["A ticket to London, please.", "Egy jegyet kérek Londonba.", "ö tikit tu landön, plíz"],
    ["You're welcome.", "Szívesen. (köszönömre válasz)", "jor welkam"]
  ],
  grammar: {
    t: "Felszólítás: Go! Turn! Don't…!",
    h: `<p>Útbaigazításnál felszólító módot használunk. Angolul ez nagyon egyszerű: <b>az ige alapalakja</b>, alany nélkül.</p>
[[Go straight on.|Menj / Menjen egyenesen.]]
[[Turn left.|Fordulj / Forduljon balra.]]
[[Stop here, please.|Itt álljon meg, kérem.]]
<p>👉 Nincs külön magázó forma – ugyanaz a mondat tegező és magázó is. Udvariasabb a <b>please</b>-zel.</p>
<p><b>Tiltás:</b> Don't + ige</p>
[[Don't go left.|Ne menj balra.]]
[[Don't worry.|Ne aggódj.]]
<p><b>Hová? – to:</b> irány, cél előtt. [[a ticket to Vienna|egy jegy Bécsbe]] [[Go to the station.|Menjen az állomásra.]]</p>`
  },
  tip: {
    t: "Kiejtés: -tion = [sn], és az elnyelt hangok",
    h: `<p>A <b>-tion</b> végződést [sn]-nek ejtjük: station [sztejsn]. Ez sok szóban előjön: information, reservation…</p>
[[station|állomás]]
[[information|információ]]
<p>👉 A <b>pharmacy</b> [fámöszi] = gyógyszertár. Nagy-Britanniában gyakran <b>chemist's</b> [kemiszt], Amerikában <b>drugstore</b> a neve.</p>
<p>👉 Az <b>Excuse me</b> [ikszkjúz mí] a legjobb módja, hogy megszólíts egy idegent – utána bátran kérdezz.</p>`
  },
  dialogue: {
    title: "Merre van a gyógyszertár?", scene: "Egy idegen városban az utcán kérdezel.",
    lines: [
      ["Tourist", "Excuse me, is there a pharmacy near here?", "Elnézést, van itt a közelben gyógyszertár?"],
      ["Woman", "Yes, there is. Go straight on and turn left.", "Igen, van. Menjen egyenesen, és forduljon balra."],
      ["Tourist", "Is it far?", "Messze van?"],
      ["Woman", "No, it's near. It's next to the bank.", "Nem, közel van. A bank mellett."],
      ["Tourist", "Straight on, then left. Thank you very much!", "Egyenesen, aztán balra. Nagyon köszönöm!"],
      ["Woman", "You're welcome.", "Szívesen."]
    ]
  },
  drills: [
    ["___ left at the bank.", ["Turn", "Turns", "Turning"], "Forduljon balra a banknál.", "Felszólítás: az ige alapalakja: <b>Turn</b>."],
    ["___ go there! It's dangerous.", ["Don't", "Not", "No"], "Ne menj oda! Veszélyes.", "Tiltás: <b>Don't</b> + ige."],
    ["Is it far? – No, it's ___.", ["near", "left", "right"], "Messze van? – Nem, közel.", "<b>near</b> = közel, far = messze."],
    ["A ticket ___ Vienna, please.", ["to", "at", "in"], "Egy jegyet kérek Bécsbe.", "Cél, irány előtt: <b>to</b>."],
    ["Thank you! – You're ___.", ["welcome", "well", "fine"], "Köszönöm! – Szívesen.", "Szívesen = <b>You're welcome</b>."],
    ["It's ___ the left.", ["on", "in", "at"], "A bal oldalon van.", "Oldal: <b>on</b> the left / on the right."]
  ]
});

COURSE.units.push({
  id: 13, title: "Tudok, nem tudok – kérések", en: "Can you help me?",
  goal: "El tudod mondani, mit tudsz és mit nem, és udvariasan tudsz segítséget kérni.",
  words: [
    ["can", "tud, -hat, -het", "ken", "💪"],
    ["can't", "nem tud", "kánt", "🙅"],
    ["help", "segít; segítség", "help", "🆘"],
    ["speak", "beszél (nyelvet)", "szpík", "🗣️"],
    ["swim", "úszik", "szwim", "🏊"],
    ["drive", "vezet (autót)", "drájv", "🚗"],
    ["open", "kinyit; nyitva", "oupen", "🔓"],
    ["close", "becsuk", "klouz", "🔒"],
    ["write", "ír", "rájt", "✍️"],
    ["show", "megmutat", "sou", "👆"],
    ["understand", "ért, megért", "andösztend", "💡"],
    ["language", "nyelv (amit beszélünk)", "lengwidzs", "🌐"],
    ["again", "újra, még egyszer", "egen", "🔁"],
    ["of course", "persze, természetesen", "öv kósz", "👌"]
  ],
  phrases: [
    ["Can you help me, please?", "Tudna segíteni, kérem?", "ken jú help mí, plíz"],
    ["I can speak a little English.", "Tudok egy kicsit angolul.", "áj ken szpík ö litl inglis"],
    ["I can't swim.", "Nem tudok úszni.", "áj kánt szwim"],
    ["Can you speak slowly, please?", "Tudna lassan beszélni, kérem?", "ken jú szpík szlouli, plíz"],
    ["Can you write it down?", "Le tudná írni?", "ken jú rájt it daun"],
    ["Can I open the window?", "Kinyithatom az ablakot?", "ken áj oupen dhö windou"],
    ["Could you show me on the map?", "Megmutatná a térképen? (udvariasabb)", "kud jú sou mí on dhö mep"],
    ["Of course.", "Persze. / Természetesen.", "öv kósz"]
  ],
  grammar: {
    t: "can / can't – képesség, engedély, kérés",
    h: `<p>A <b>can</b> nagyon egyszerű: <b>minden személyben ugyanaz</b>, és utána az ige alapalakja jön (to nélkül, -s nélkül).</p>
[[I can swim.|Tudok úszni.]]
[[She can drive.|Tud vezetni. (NEM: she cans, NEM: can to drive)]]
[[We can't come.|Nem tudunk jönni. (can't = cannot)]]
<p><b>Kérdés:</b> a can kerül előre.</p>
[[Can you speak English?|Tudsz angolul?]]
<p><b>Három jelentés:</b></p>
<ul><li>képesség: <i>I can swim.</i> = Tudok úszni.</li>
<li>engedélykérés: <i>Can I open the window?</i> = Kinyithatom az ablakot?</li>
<li>kérés: <i>Can you help me?</i> = Tudnál segíteni?</li></ul>
<p>👉 <b>Could</b> = még udvariasabb kérés idegenekkel: [[Could you help me, please?|Tudna segíteni, kérem?]]</p>
<p>💡 <b>Túlélő mondatok</b>, ha elakadsz: <i>Can you speak slowly, please? · Can you repeat, please? · Can you write it down?</i> Ezekkel szinte minden helyzetből ki lehet jönni.</p>`
  },
  tip: {
    t: "Hallás: can vagy can't?",
    h: `<p>Mondatban a <b>can</b> nagyon gyenge és rövid [kön], a <b>can't</b> erős és hosszú [kánt]. A „t” sokszor alig hallatszik – <b>a hosszú „á” a jel</b>!</p>
[[I can swim.|Tudok úszni. – gyenge „kön”]]
[[I can't swim.|Nem tudok úszni. – erős „kánt”]]
<p>👉 Amerikai kiejtésben a can't [kent], ezért ott még nehezebb – ha bizonytalan vagy, kérdezz vissza: „Can or can't?”</p>
<p>👉 A <b>write</b> [rájt] szóban a „w” néma, a <b>could</b> [kud] szóban az „l” néma.</p>`
  },
  dialogue: {
    title: "Segítséget kérsz", scene: "Egy idegen városban egy járókelőt szólítasz meg.",
    lines: [
      ["Tourist", "Excuse me, can you help me, please?", "Elnézést, tudna segíteni?"],
      ["Man", "Of course.", "Persze."],
      ["Tourist", "I can speak only a little English. Can you speak slowly?", "Csak egy kicsit tudok angolul. Tudna lassan beszélni?"],
      ["Man", "Yes, sure. Where do you want to go?", "Igen, persze. Hová szeretne menni?"],
      ["Tourist", "To the station. Could you show me on the map?", "Az állomásra. Megmutatná a térképen?"],
      ["Man", "We are here. Go straight on and turn right.", "Itt vagyunk. Menjen egyenesen, és forduljon jobbra."],
      ["Tourist", "Thank you very much!", "Nagyon köszönöm!"]
    ]
  },
  drills: [
    ["She ___ swim.", ["can", "cans", "can to"], "Tud úszni.", "A can minden személyben ugyanaz, utána rögtön az ige: she <b>can</b> swim."],
    ["I ___ drive. I don't have a car.", ["can't", "don't can", "not can"], "Nem tudok vezetni. Nincs autóm.", "Tagadás: <b>can't</b> (= cannot). A „don't can” rossz."],
    ["___ you help me, please?", ["Can", "Do", "Are"], "Tudna segíteni?", "Kérés: <b>Can</b> you…?"],
    ["Can you ___ slowly, please?", ["speak", "speaks", "to speak"], "Tudna lassan beszélni?", "can után az ige alapalakja: can you <b>speak</b>."],
    ["___ I open the window? – Of course.", ["Can", "Do", "Am"], "Kinyithatom az ablakot? – Persze.", "Engedélykérés: <b>Can</b> I…?"],
    ["He can ___ English.", ["speak", "speaks", "speaking"], "Tud angolul.", "can után nincs -s: he can <b>speak</b>."]
  ]
});

COURSE.units.push({
  id: 14, title: "Mit csinálsz most?", en: "What are you doing?",
  goal: "El tudod mondani, mi történik éppen most, és beszélni tudsz az időjárásról.",
  words: [
    ["now", "most", "nau", "⏳"],
    ["at the moment", "jelenleg, éppen", "et dhö moument", "⏱️"],
    ["call", "hív, felhív", "kól", "📞"],
    ["wait", "vár", "wejt", "⌛"],
    ["look for", "keres", "luk fó", "🔍"],
    ["talk", "beszélget", "tók", "💬"],
    ["listen", "hallgat, figyel", "liszn", "👂"],
    ["wear", "visel, hord (ruhát)", "weö", "🧥"],
    ["weather", "időjárás", "wedhö", "🌦️"],
    ["rain", "eső; esik az eső", "rejn", "🌧️"],
    ["sunny", "napos", "szani", "☀️"],
    ["warm", "meleg (kellemes)", "wóm", "🌡️"],
    ["umbrella", "esernyő", "ambrelö", "☂️"],
    ["coat", "kabát", "kout", "🧥"],
    ["dinner", "vacsora", "dinö", "🍝"]
  ],
  phrases: [
    ["What are you doing?", "Mit csinálsz (most)?", "wot á jú duing"],
    ["I'm cooking dinner.", "Vacsorát főzök.", "ájm kuking dinö"],
    ["I'm waiting for the bus.", "A buszra várok.", "ájm wejting fó dhö basz"],
    ["It's raining.", "Esik az eső.", "itsz rejning"],
    ["She's talking on the phone.", "Telefonál.", "síz tóking on dhö foun"],
    ["I'm looking for my keys.", "A kulcsaimat keresem.", "ájm luking fó máj kíz"],
    ["What's the weather like?", "Milyen az idő?", "wotsz dhö wedhö lájk"],
    ["It's cold and sunny.", "Hideg van, és süt a nap.", "itsz kould end szani"]
  ],
  grammar: {
    t: "Folyamatos jelen idő: am / is / are + -ing",
    h: `<p>A magyarban egy jelen idő van, az angolban <b>kettő</b>:</p>
<ul><li><b>Egyszerű jelen</b> (8. és 10. lecke): amit <i>általában, rendszeresen</i> csinálsz.</li>
<li><b>Folyamatos jelen</b> (most): ami <i>éppen most</i> történik. Képzése: <b>am / is / are + ige-ing</b>.</li></ul>
[[I work in an office.|Irodában dolgozom. (általában)]]
[[I'm working at home today.|Ma otthon dolgozom. (most, kivételesen)]]
<table class="g"><tr><th>Angol</th><th>Magyar</th></tr>
<tr><td>I'm cooking</td><td>főzök (most)</td></tr>
<tr><td>you're / we're / they're cooking</td><td>főzöl / főzünk / főznek</td></tr>
<tr><td>he's / she's cooking</td><td>főz</td></tr></table>
<p><b>Tagadás és kérdés</b> – pont úgy, mint a „to be”-nél (3. lecke):</p>
[[I'm not working.|Nem dolgozom (most).]]
[[Are you waiting for the bus?|A buszra vársz?]]
<p><b>Helyesírás:</b> make → mak<b>ing</b> (az e elmarad), sit → sit<b>ting</b> (a t megduplázódik).</p>
<p>👉 <b>Időjárás:</b> angolul az időjárásról „it”-tel beszélünk: [[It's raining.|Esik.]] [[It's cold.|Hideg van.]]</p>`
  },
  tip: {
    t: "Kiejtés: -ing és a „weather / whether” csapda",
    h: `<p>Az <b>-ing</b> végén a „g” nem hallatszik külön, a hang az orrban cseng ki, mint a magyar „ing” szóban, csak a végén nincs „g”.</p>
[[cooking|főzés]]
[[raining|esik (az eső)]]
<p>👉 A <b>weather</b> [wedhö] = időjárás. A „w” és a zöngés „dh” is benne van – jó gyakorlás!</p>
[[What's the weather like?|Milyen az idő?]]
<p>👉 A <b>listen</b> [liszn] szóban a „t” néma.</p>`
  },
  dialogue: {
    title: "Telefonbeszélgetés", scene: "Hazafelé felhívod a feleségedet.",
    lines: [
      ["Zoli", "Hi, Kati! What are you doing?", "Szia, Kati! Mit csinálsz?"],
      ["Kati", "I'm cooking dinner. And you?", "Vacsorát főzök. És te?"],
      ["Zoli", "I'm waiting for the bus. It's raining!", "A buszra várok. Esik az eső!"],
      ["Kati", "Oh no! Do you have an umbrella?", "Jaj, ne! Van nálad esernyő?"],
      ["Zoli", "No, I don't. But I'm wearing my coat.", "Nincs. De rajtam van a kabátom."],
      ["Kati", "OK. See you at home!", "Rendben. Otthon találkozunk!"]
    ]
  },
  drills: [
    ["I ___ cooking now.", ["am", "is", "do"], "Most főzök.", "Folyamatos jelen: I <b>am</b> + -ing."],
    ["She is ___ on the phone.", ["talking", "talk", "talks"], "Telefonál.", "am / is / are után az ige <b>-ing</b> alakja jön."],
    ["Look! It ___.", ["is raining", "rains", "raining"], "Nézd! Esik az eső.", "Éppen most történik → <b>is raining</b>."],
    ["What ___ you doing?", ["are", "do", "is"], "Mit csinálsz?", "you után <b>are</b>: What are you doing?"],
    ["I ___ in an office. (általában)", ["work", "am working", "working"], "Irodában dolgozom.", "Ami <b>általában</b> igaz, az egyszerű jelen idő: I <b>work</b>."],
    ["They ___ for the bus.", ["are waiting", "waiting", "is waiting"], "A buszra várnak.", "they után <b>are</b> + -ing."]
  ]
});

COURSE.units.push({
  id: 15, title: "Egészség, orvosnál", en: "At the doctor's",
  goal: "El tudod mondani, mi fáj, hogy érzed magad, és megérted az orvos egyszerű utasításait.",
  words: [
    ["head", "fej", "hed", "🙂"],
    ["back", "hát", "bek", "🧍"],
    ["stomach", "gyomor, has", "sztamök", "🫃"],
    ["tooth / teeth", "fog / fogak", "túth / títh", "🦷"],
    ["eye", "szem", "áj", "👁️"],
    ["leg", "láb (lábszár)", "leg", "🦵"],
    ["hand", "kéz", "hend", "✋"],
    ["headache", "fejfájás", "hedejk", "🤕"],
    ["pain", "fájdalom", "pejn", "⚡"],
    ["ill", "beteg", "il", "🤒"],
    ["tired", "fáradt", "tájöd", "🥱"],
    ["medicine", "gyógyszer", "medszin", "💊"],
    ["appointment", "időpont (orvosnál)", "öpojntment", "📅"],
    ["need", "szüksége van valamire", "níd", "🙏"],
    ["better", "jobb, jobban", "betö", "📈"]
  ],
  phrases: [
    ["I don't feel well.", "Nem érzem jól magam.", "áj dount fíl wel"],
    ["I have a headache.", "Fáj a fejem.", "áj hev ö hedejk"],
    ["My back hurts.", "Fáj a hátam.", "máj bek hőtsz"],
    ["I need a doctor.", "Orvosra van szükségem.", "áj níd ö doktö"],
    ["I have an appointment at ten.", "Tízre van időpontom.", "áj hev en öpojntment et ten"],
    ["Take this medicine twice a day.", "Szedje ezt a gyógyszert naponta kétszer.", "tejk dhisz medszin twájsz ö dej"],
    ["I feel better.", "Jobban vagyok.", "áj fíl betö"],
    ["Call an ambulance!", "Hívjanak mentőt!", "kól en embjulensz"]
  ],
  grammar: {
    t: "„Fáj a …” angolul",
    h: `<p>A magyar „fáj a fejem” angolul kétféleképpen mondható:</p>
<ul><li><b>I have a …-ache</b> (a fej, fog, gyomor, fül esetén): headache, toothache, stomachache</li>
<li><b>My … hurts</b> – bármelyik testrészre jó</li></ul>
[[I have a headache.|Fáj a fejem.]]
[[I have a toothache.|Fáj a fogam.]]
[[My leg hurts.|Fáj a lábam.]]
<p>👉 Testrész előtt angolul a <b>birtokos szó</b> áll (my, his, her), nem a „the”: <i>My</i> back hurts. (NEM: The back hurts.)</p>
<p><b>Szükségem van…</b> = I need + főnév:</p>
[[I need a doctor.|Orvosra van szükségem.]]
[[I need some medicine.|Gyógyszerre van szükségem.]]
<p><b>Betegségek „have”-vel:</b> [[I have a cold.|Megfáztam. / Náthás vagyok.]] [[I have a temperature.|Lázas vagyok.]]</p>
<p>🚑 <b>Fontos:</b> Európában a <b>112</b> a segélyhívó szám, és angolul is lehet vele beszélni.</p>`
  },
  tip: {
    t: "Kiejtés: furcsa írású testrészek",
    h: `<p>Ezeket a szavakat egy magyar biztosan rosszul olvasná – hallgasd meg mindet!</p>
[[stomach|gyomor – [sztamök], a „ch” itt k!]]
[[headache|fejfájás – [hedejk], a „ch” itt is k]]
[[eye|szem – [áj], mint az „I” betű neve]]
[[tooth|fog – [túth], th a végén]]
<p>👉 <b>hurts</b> [hőtsz]: hosszú „ő”, az „r” a brit angolban nem hallatszik.</p>`
  },
  dialogue: {
    title: "Az orvosnál", scene: "Külföldön orvoshoz kell menned.",
    lines: [
      ["Doctor", "Good morning. What's the problem?", "Jó reggelt. Mi a panasza?"],
      ["Patient", "I don't feel well. I have a headache and my back hurts.", "Nem érzem jól magam. Fáj a fejem és a hátam."],
      ["Doctor", "Do you have a temperature?", "Van láza?"],
      ["Patient", "No, I don't. But I'm very tired.", "Nincs. De nagyon fáradt vagyok."],
      ["Doctor", "OK. Take this medicine twice a day.", "Rendben. Szedje ezt a gyógyszert naponta kétszer."],
      ["Patient", "Twice a day. Thank you, doctor.", "Naponta kétszer. Köszönöm, doktor úr."]
    ]
  },
  drills: [
    ["I have a ___.", ["headache", "head", "head pain"], "Fáj a fejem.", "Fejfájás = <b>headache</b>: I have a headache."],
    ["My back ___.", ["hurts", "hurt", "is hurt"], "Fáj a hátam.", "my back = it → az igére -s kerül: hurt<b>s</b>."],
    ["I ___ a doctor.", ["need", "needs", "am need"], "Orvosra van szükségem.", "I után az ige alapalakja: I <b>need</b>."],
    ["I have ___ appointment at ten.", ["an", "a", "the"], "Tízre van időpontom.", "Magánhangzóval kezdődő szó előtt <b>an</b>: an appointment."],
    ["I don't ___ well.", ["feel", "am", "have"], "Nem érzem jól magam.", "Kész mondat: I don't <b>feel</b> well."],
    ["one tooth, two ___", ["teeth", "tooths", "teeths"], "egy fog, két fog", "Rendhagyó többes szám: tooth → <b>teeth</b>."]
  ]
});

COURSE.units.push({
  id: 16, title: "Mi történt? – múlt idő", en: "Did you have a nice weekend?",
  goal: "El tudod mesélni, mit csináltál tegnap vagy a hétvégén, és kérdezni is tudsz róla.",
  words: [
    ["yesterday", "tegnap", "jesztödej", "⬅️"],
    ["last week", "múlt héten", "lászt wík", "📆"],
    ["ago", "…-val/-vel ezelőtt", "ögou", "⏪"],
    ["was", "volt (I, he, she, it)", "woz", "🕰️"],
    ["were", "volt (you, we, they)", "wő", "🕰️"],
    ["went", "ment (a go múltja)", "went", "🚶"],
    ["had", "volt neki (a have múltja)", "hed", "🤲"],
    ["saw", "látott (a see múltja)", "szó", "👀"],
    ["bought", "vett (a buy múltja)", "bót", "🛍️"],
    ["came", "jött (a come múltja)", "kejm", "🏃"],
    ["did", "csinált (a do múltja)", "did", "✔️"],
    ["visited", "meglátogatott", "vizitid", "🏡"],
    ["holiday", "szabadság, nyaralás", "holidej", "🏖️"],
    ["lake", "tó", "lejk", "🏞️"],
    ["great", "nagyszerű", "grejt", "🌟"]
  ],
  phrases: [
    ["I was at home yesterday.", "Tegnap otthon voltam.", "áj woz et houm jesztödej"],
    ["Where were you?", "Hol voltál?", "weö wő jú"],
    ["We went to the lake.", "Elmentünk a tóhoz.", "wí went tu dhö lejk"],
    ["I visited my mother.", "Meglátogattam az anyámat.", "áj vizitid máj madhö"],
    ["Did you have a nice weekend?", "Jó volt a hétvégéd?", "did jú hev ö nájsz wíkend"],
    ["Yes, it was great!", "Igen, nagyszerű volt!", "jesz, it woz grejt"],
    ["I didn't work last week.", "Múlt héten nem dolgoztam.", "áj didnt wők lászt wík"],
    ["Two years ago.", "Két évvel ezelőtt.", "tú jiörz ögou"]
  ],
  grammar: {
    t: "Egyszerű múlt idő: was / were, -ed, és a rendhagyó igék",
    h: `<p><b>1. A „volt”:</b> I / he / she / it <b>was</b> · you / we / they <b>were</b></p>
[[I was at home.|Otthon voltam.]]
[[They were in London.|Londonban voltak.]]
<p><b>2. Szabályos igék:</b> a végükre <b>-ed</b> kerül, minden személyben ugyanúgy.</p>
[[I worked.|Dolgoztam.]]
[[She visited her mother.|Meglátogatta az anyját.]]
<p><b>3. Rendhagyó igék:</b> ezek múlt ideje külön alak, meg kell tanulni őket. A leggyakoribbak:</p>
<table class="g"><tr><th>Jelen</th><th>Múlt</th><th>Magyar</th></tr>
<tr><td>go</td><td>went</td><td>ment</td></tr><tr><td>have</td><td>had</td><td>volt neki</td></tr>
<tr><td>see</td><td>saw</td><td>látott</td></tr><tr><td>buy</td><td>bought</td><td>vett</td></tr>
<tr><td>come</td><td>came</td><td>jött</td></tr><tr><td>do</td><td>did</td><td>csinált</td></tr></table>
<p><b>Tagadás:</b> didn't + az ige <b>alapalakja</b> (nem múlt alak!)</p>
[[I didn't work.|Nem dolgoztam. (NEM: didn't worked)]]
<p><b>Kérdés:</b> Did + alany + az ige alapalakja?</p>
[[Did you see the film?|Láttad a filmet?]]
[[What did you do?|Mit csináltál?]]
<p>👉 A „did” már jelzi a múltat, ezért az ige visszaáll alapalakba.</p>`
  },
  tip: {
    t: "Kiejtés: az -ed háromféle",
    h: `<p>Az -ed végződést nem mindig „ed”-nek ejtjük:</p>
[[worked|[t] – wőkt]]
[[lived|[d] – livd]]
[[visited|[id] – vizitid (csak t és d után)]]
<p>👉 A leggyakoribb hiba: „work-ed” két szótagban. Helyesen: egy szótag, [wőkt].</p>
<p>👉 <b>bought</b> [bót]: a „gh” néma. <b>were</b> [wő], <b>was</b> [woz].</p>`
  },
  dialogue: {
    title: "Hétfő reggel", scene: "Hétvége után egy ismerőssel futsz össze.",
    lines: [
      ["Emma", "Hi! Did you have a nice weekend?", "Szia! Jó volt a hétvégéd?"],
      ["Feri", "Yes, it was great! We went to Lake Balaton.", "Igen, nagyszerű volt! Elmentünk a Balatonhoz."],
      ["Emma", "Lovely! Was the weather good?", "De jó! Jó idő volt?"],
      ["Feri", "Yes, it was sunny and warm. And you? What did you do?", "Igen, napos és meleg. És te? Mit csináltál?"],
      ["Emma", "I was at home on Saturday. I visited my mother on Sunday.", "Szombaton itthon voltam. Vasárnap meglátogattam anyukámat."],
      ["Feri", "Nice. How is she?", "De jó. Hogy van?"],
      ["Emma", "She's fine, thanks.", "Jól van, köszönöm."]
    ]
  },
  drills: [
    ["I ___ at home yesterday.", ["was", "were", "am"], "Tegnap otthon voltam.", "I múltja: <b>was</b>."],
    ["We ___ to the lake last week.", ["went", "go", "goed"], "Múlt héten elmentünk a tóhoz.", "A go rendhagyó: múltja <b>went</b>."],
    ["___ you have a nice weekend?", ["Did", "Do", "Were"], "Jó volt a hétvégéd?", "Múlt idejű kérdés: <b>Did</b> + alany + alapalak."],
    ["I didn't ___ last week.", ["work", "worked", "works"], "Múlt héten nem dolgoztam.", "didn't után az ige <b>alapalakja</b> jön: didn't work."],
    ["They ___ in London two years ago.", ["were", "was", "are"], "Két éve Londonban voltak.", "they múltja: <b>were</b>."],
    ["She ___ a new phone yesterday.", ["bought", "buyed", "buy"], "Tegnap vett egy új telefont.", "A buy rendhagyó: múltja <b>bought</b> [bót]."]
  ]
});
