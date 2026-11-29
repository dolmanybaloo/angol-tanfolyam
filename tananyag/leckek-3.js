/* Tananyag 17–24. lecke – továbblépés (A2 szint). Formátum: lásd leckek-1.js eleje. */
window.COURSE = window.COURSE || { units: [] };

COURSE.units.push({
  id: 17, level: "A2", title: "Mesélj! – a múlt bővebben", en: "How was your holiday?",
  goal: "El tudsz mesélni egy rövid történetet sorrendben (először, aztán, utána), és kérdezni tudsz róla.",
  words: [
    ["took", "vitt, (el)vett (a take múltja)", "tuk", "🤲"],
    ["made", "csinált, készített (a make múltja)", "mejd", "🛠️"],
    ["got", "kapott, lett, ért valahová (a get múltja)", "got", "📦"],
    ["left", "elment, elindult (a leave múltja)", "left", "🚪"],
    ["met", "találkozott (a meet múltja)", "met", "🤝"],
    ["ate", "evett (az eat múltja)", "et", "🍽️"],
    ["drank", "ivott (a drink múltja)", "drenk", "🥤"],
    ["said", "mondott (a say múltja)", "szed", "💬"],
    ["told", "elmondott valakinek (a tell múltja)", "tould", "🗣️"],
    ["wrote", "írt (a write múltja)", "rout", "✍️"],
    ["first", "először", "főszt", "1️⃣"],
    ["then", "aztán, akkor", "dhen", "➡️"],
    ["after that", "utána", "áftö dhet", "⏭️"],
    ["later", "később", "lejtö", "⏳"],
    ["when", "mikor; amikor", "wen", "🕰️"]
  ],
  phrases: [
    ["How was your holiday?", "Milyen volt a nyaralásod?", "hau woz jor holidej"],
    ["When did you arrive?", "Mikor érkeztél?", "wen did jú öráj v"],
    ["We arrived on Friday evening.", "Péntek este érkeztünk.", "wí örájvd on frájdej ívning"],
    ["First we had lunch.", "Először ebédeltünk.", "főszt wí hed lancs"],
    ["Then we went for a walk.", "Aztán elmentünk sétálni.", "dhen wí went fór ö wók"],
    ["I met an old friend.", "Találkoztam egy régi barátommal.", "áj met en ould frend"],
    ["She told me a funny story.", "Elmesélt nekem egy vicces történetet.", "sí tould mí ö fani sztori"],
    ["What happened?", "Mi történt?", "wot hepend"]
  ],
  grammar: {
    t: "Mesélés múlt időben: kérdőszavak és sorrend",
    h: `<p>A 16. leckében megismerted az egyszerű múlt időt. Most bővítjük: újabb <b>rendhagyó igék</b>, kérdőszavas kérdések és a <b>sorrendet jelző szavak</b>.</p>
<table class="g"><tr><th>Jelen</th><th>Múlt</th><th>Magyar</th></tr>
<tr><td>take</td><td>took</td><td>vitt, vett</td></tr><tr><td>make</td><td>made</td><td>csinált</td></tr>
<tr><td>get</td><td>got</td><td>kapott, lett</td></tr><tr><td>leave</td><td>left</td><td>elment</td></tr>
<tr><td>meet</td><td>met</td><td>találkozott</td></tr><tr><td>eat</td><td>ate</td><td>evett</td></tr>
<tr><td>drink</td><td>drank</td><td>ivott</td></tr><tr><td>say</td><td>said</td><td>mondott</td></tr>
<tr><td>tell</td><td>told</td><td>elmondott</td></tr><tr><td>write</td><td>wrote</td><td>írt</td></tr></table>
<p><b>Kérdőszavas kérdés:</b> kérdőszó + did + alany + ige alapalakja?</p>
[[When did you arrive?|Mikor érkeztél?]]
[[Where did you stay?|Hol szálltatok meg?]]
[[What did you eat?|Mit ettetek?]]
<p><b>say vagy tell?</b> A <b>tell</b> után áll, <i>kinek</i>: told <b>me</b>. A <b>say</b> után nem.</p>
[[She told me a story.|Elmesélt nekem egy történetet.]]
[[She said hello.|Köszönt. (Azt mondta: helló.)]]
<p><b>Sorrend:</b> first (először) → then (aztán) → after that (utána) → later (később).</p>
[[First we had lunch, then we went for a walk.|Először ebédeltünk, aztán sétáltunk.]]`
  },
  tip: {
    t: "Kiejtés: said [szed], és ne olvasd betűről betűre",
    h: `<p>A <b>say</b> kiejtése [szej], de a múltja, a <b>said</b> [szed] – rövid „e”-vel!</p>
[[said|mondott]]
<p>👉 Az <b>ate</b> brit kiejtése [et], az amerikai [ejt]. Mindkettő helyes.</p>
[[ate|evett]]
<p>👉 A <b>wrote</b> [rout] szóban a „w” néma, ahogy a write-ban is.</p>
<p>🎯 Gyakorlás: meséld el hangosan, mit csináltál tegnap, 4 mondatban: <i>First I… Then I… After that I… Later I…</i></p>`
  },
  dialogue: {
    title: "Nyaralás után", scene: "Egy ismerős a nyaralásodról kérdez.",
    lines: [
      ["Lucy", "How was your holiday?", "Milyen volt a nyaralásod?"],
      ["Judit", "It was wonderful! We went to Croatia.", "Csodálatos volt! Horvátországba mentünk."],
      ["Lucy", "When did you arrive?", "Mikor érkeztetek?"],
      ["Judit", "We arrived on Saturday. First we went to the beach.", "Szombaton érkeztünk. Először a strandra mentünk."],
      ["Lucy", "Did you eat fish?", "Ettetek halat?"],
      ["Judit", "Yes, we ate fish every day! And then I met an old friend there.", "Igen, minden nap ettünk halat! Aztán ott találkoztam egy régi barátommal."],
      ["Lucy", "Really? What did he say?", "Tényleg? Mit mondott?"],
      ["Judit", "He said: the world is small!", "Azt mondta: kicsi a világ!"]
    ]
  },
  drills: [
    ["Yesterday I ___ a letter.", ["wrote", "writed", "write"], "Tegnap írtam egy levelet.", "A write rendhagyó: múltja <b>wrote</b>."],
    ["___ did you arrive? – On Friday.", ["When", "Where", "What"], "Mikor érkeztél? – Pénteken.", "Időre kérdezünk: <b>When</b> = mikor."],
    ["We ___ fish every day.", ["ate", "eated", "eat"], "Minden nap ettünk halat.", "Az eat rendhagyó: múltja <b>ate</b>."],
    ["She ___ me a funny story.", ["told", "said", "telled"], "Elmesélt nekem egy vicces történetet.", "Ha ott van, <i>kinek</i> (me): <b>told</b> me."],
    ["What ___ you do yesterday?", ["did", "do", "were"], "Mit csináltál tegnap?", "Múlt idejű kérdés: kérdőszó + <b>did</b> + alany + alapalak."],
    ["___ we had lunch, then we went for a walk.", ["First", "Then", "Later"], "Először ebédeltünk, aztán sétáltunk.", "A sorrend eleje: <b>First</b> (először)."]
  ]
});

COURSE.units.push({
  id: 18, level: "A2", title: "Terveim – going to", en: "What are you going to do?",
  goal: "El tudod mondani, mit tervezel (holnap, jövő héten, nyáron), és meg tudod kérdezni mások terveit.",
  words: [
    ["plan", "terv; tervez", "plen", "📝"],
    ["next week", "jövő héten", "nekszt wík", "📆"],
    ["next year", "jövőre", "nekszt jió", "🗓️"],
    ["spring", "tavasz", "szpring", "🌷"],
    ["summer", "nyár", "szamö", "🌞"],
    ["autumn", "ősz", "ótöm", "🍂"],
    ["winter", "tél", "wintö", "❄️"],
    ["trip", "kirándulás, út", "trip", "🧳"],
    ["visit", "meglátogat; látogatás", "vizit", "🏡"],
    ["travel", "utazik", "trevl", "✈️"],
    ["stay", "marad; megszáll", "sztej", "🛏️"],
    ["learn", "tanul (megtanul)", "lőn", "🎓"],
    ["soon", "hamarosan", "szún", "🔜"],
    ["hope", "remél; remény", "houp", "🤞"],
    ["future", "jövő", "fjúcsö", "🔮"]
  ],
  phrases: [
    ["I'm going to visit my sister.", "Meg fogom látogatni a nővéremet.", "ájm gouing tu vizit máj szisztö"],
    ["We're going to travel to Italy.", "Olaszországba fogunk utazni.", "wíör gouing tu trevl tu itöli"],
    ["What are you going to do?", "Mit fogsz csinálni? / Mit tervezel?", "wot á jú gouing tu du"],
    ["Are you going to stay at home?", "Itthon maradsz?", "á jú gouing tu sztej et houm"],
    ["I'm not going to work next week.", "Jövő héten nem fogok dolgozni.", "ájm not gouing tu wők nekszt wík"],
    ["I'm going to learn English.", "Angolul fogok tanulni.", "ájm gouing tu lőn inglis"],
    ["It's going to rain.", "Esni fog. (látszik a felhőkön)", "itsz gouing tu rejn"],
    ["I hope so.", "Remélem.", "áj houp szou"]
  ],
  grammar: {
    t: "Jövő idő tervekre: am / is / are + going to + ige",
    h: `<p>Magyarul a jövőt sokszor jelen idővel mondjuk: „Holnap meglátogatom.” <b>Angolul a tervhez jövő idejű forma kell.</b> A leggyakoribb: <b>be going to</b> + ige alapalakja.</p>
<table class="g"><tr><th>Angol</th><th>Magyar</th></tr>
<tr><td>I'm going to visit</td><td>meg fogom látogatni / meglátogatom</td></tr>
<tr><td>you're / we're / they're going to visit</td><td>meglátogatod / meglátogatjuk / meglátogatják</td></tr>
<tr><td>he's / she's going to visit</td><td>meglátogatja</td></tr></table>
<p>Mikor használjuk?</p>
<ul><li><b>Terv, szándék</b>, amit már eldöntöttél: [[I'm going to visit my sister.|Meglátogatom a nővéremet. (már eldöntöttem)]]</li>
<li><b>Jóslat, ha látszik a jel:</b> [[Look at the clouds! It's going to rain.|Nézd a felhőket! Esni fog.]]</li></ul>
<p><b>Tagadás és kérdés</b> – az am / is / are-rel, ahogy már tanultad:</p>
[[I'm not going to work.|Nem fogok dolgozni.]]
[[Are you going to drive?|Vezetni fogsz?]]
<p><b>Időhatározók:</b> tomorrow (holnap), next week (jövő héten), next year (jövőre), this summer (ezen a nyáron), in two weeks (két hét múlva).</p>`
  },
  tip: {
    t: "Hallás: a „gonna”",
    h: `<p>Élő beszédben a <b>going to</b> gyakran összeolvad, és így hangzik: <b>„gonna”</b> [ganö].</p>
[[I'm going to call you.|Fel foglak hívni. – élőben gyakran: „I'm gonna call you.”]]
<p>👉 Ezt érdemes <b>felismerni</b>, ha hallod (filmekben, sorozatokban nagyon gyakori), de írásban és a saját beszédedben maradj a „going to”-nál.</p>
<p>👉 Az <b>autumn</b> [ótöm] szóban az „n” néma. Az amerikaiak az őszt inkább <b>fall</b>-nak [fól] mondják.</p>`
  },
  dialogue: {
    title: "Nyári tervek", scene: "Két ismerős a nyárról beszélget.",
    lines: [
      ["Anne", "What are you going to do this summer?", "Mit csinálsz ezen a nyáron?"],
      ["Gizi", "We're going to travel to Italy.", "Olaszországba utazunk."],
      ["Anne", "Lovely! How long are you going to stay?", "De jó! Mennyi ideig maradtok?"],
      ["Gizi", "Two weeks. We're going to visit Rome and Florence.", "Két hétig. Megnézzük Rómát és Firenzét."],
      ["Anne", "Are you going to drive?", "Autóval mentek?"],
      ["Gizi", "No, we're going to fly. And you?", "Nem, repülővel. És te?"],
      ["Anne", "I'm going to stay at home. My grandchildren are going to visit me.", "Itthon maradok. Meglátogatnak az unokáim."]
    ]
  },
  drills: [
    ["I'm ___ to visit my mother.", ["going", "go", "goes"], "Meg fogom látogatni anyukámat.", "Szerkezet: am / is / are + <b>going</b> to + ige."],
    ["We ___ going to travel next year.", ["are", "is", "am"], "Jövőre utazni fogunk.", "we után <b>are</b>."],
    ["What ___ you going to do?", ["are", "do", "will"], "Mit fogsz csinálni?", "A kérdésben az am / is / are kerül előre: What <b>are</b> you going to do?"],
    ["She ___ going to work tomorrow. She's ill.", ["isn't", "doesn't", "don't"], "Holnap nem fog dolgozni. Beteg.", "Tagadás az is-zel: she <b>isn't</b> going to."],
    ["Look at the clouds! It's going to ___.", ["rain", "rains", "raining"], "Nézd a felhőket! Esni fog.", "going to után az ige <b>alapalakja</b>: going to rain."],
    ["I'm going to ___ English.", ["learn", "learning", "learns"], "Angolul fogok tanulni.", "going to + alapalak: going to <b>learn</b>."]
  ]
});

COURSE.units.push({
  id: 19, level: "A2", title: "Ajánlat és ígéret – will", en: "I'll help you!",
  goal: "Tudsz segítséget felajánlani, ígérni, és elmondani, szerinted mi fog történni.",
  words: [
    ["will", "fog (jövő idő)", "wil", "🔜"],
    ["won't", "nem fog", "wount", "🙅"],
    ["promise", "megígér; ígéret", "promisz", "🤞"],
    ["maybe", "talán", "mejbi", "🤷"],
    ["probably", "valószínűleg", "probebli", "📊"],
    ["think", "gondol, gondolkodik", "think", "💭"],
    ["sure", "biztos", "só", "👍"],
    ["carry", "visz, cipel", "keri", "🧺"],
    ["forget", "elfelejt", "föget", "❓"],
    ["remember", "emlékszik, megjegyez", "rimembö", "🧠"],
    ["tonight", "ma este", "tunájt", "🌙"],
    ["problem", "probléma, gond", "problem", "⚠️"],
    ["easy", "könnyű (nem nehéz)", "ízi", "😌"],
    ["difficult", "nehéz (nem könnyű)", "difikölt", "😓"],
    ["ready", "kész, készen áll", "redi", "✅"]
  ],
  phrases: [
    ["I'll help you.", "Segítek. (felajánlás)", "ájl help jú"],
    ["I'll carry your bag.", "Viszem a táskádat.", "ájl keri jor beg"],
    ["I'll call you tonight.", "Ma este felhívlak.", "ájl kól jú tunájt"],
    ["I won't forget.", "Nem fogom elfelejteni.", "áj wount föget"],
    ["I promise.", "Megígérem.", "áj promisz"],
    ["I think it will be fine.", "Szerintem rendben lesz.", "áj think it wil bí fájn"],
    ["Shall I open the window?", "Kinyissam az ablakot?", "sel áj oupen dhö windou"],
    ["Don't worry, it's no problem.", "Ne aggódj, nem gond.", "dount wari, itsz nou problem"]
  ],
  grammar: {
    t: "will + ige: most eldöntött dolog, ígéret, vélemény a jövőről",
    h: `<p>A <b>will</b> minden személyben ugyanaz (mint a can), utána az ige alapalakja jön. Rövid alakja: <b>'ll</b>.</p>
[[I'll help you.|Segítek.]]
[[She will be here at six.|Hatkor itt lesz.]]
[[I won't forget.|Nem fogom elfelejteni. (won't = will not)]]
<p><b>Mikor will?</b></p>
<ul><li><b>Most, beszéd közben döntesz</b>, vagy felajánlod a segítséget: [[The phone is ringing. I'll answer it.|Cseng a telefon. Majd én felveszem.]]</li>
<li><b>Ígéret:</b> [[I'll call you tonight.|Ma este felhívlak.]]</li>
<li><b>Vélemény a jövőről</b> (I think…, probably): [[I think it will be sunny.|Szerintem napos idő lesz.]]</li></ul>
<p><b>going to vagy will?</b></p>
[[I'm going to buy a car.|Autót fogok venni. (régóta tervezem)]]
[[OK, I'll buy it.|Jó, megveszem. (most döntöttem el)]]
<p>💡 Ne aggódj, ha összekevered – a két forma között gyakran alig van különbség, és így is megértenek.</p>
<p><b>Shall I…?</b> = Udvarias felajánlás: „…-jak? …-jek?” [[Shall I help you?|Segítsek?]]</p>`
  },
  tip: {
    t: "Kiejtés: won't vagy want?",
    h: `<p>Ez a két szó könnyen összekeverhető, pedig mást jelent:</p>
[[won't|nem fog – [wount], „ou” hanggal]]
[[want|akar – [wont], rövid „o”]]
<p>👉 Az <b>I'll</b> [ájl] végén a „l” „sötét”, majdnem „u”-szerű: [áju].</p>
[[I'll call you.|Felhívlak.]]
<p>👉 A <b>sure</b> brit kiejtése [só] vagy [sú-ö], az amerikai [súr].</p>`
  },
  dialogue: {
    title: "A szomszéd segít", scene: "Bevásárlásból jössz haza, nehéz a táska.",
    lines: [
      ["Mrs Kiss", "Oh, this bag is very heavy.", "Ó, ez a táska nagyon nehéz."],
      ["Neighbour", "Don't worry, I'll carry it.", "Semmi gond, majd én viszem."],
      ["Mrs Kiss", "Thank you! You're very kind.", "Köszönöm! Nagyon kedves."],
      ["Neighbour", "No problem. Shall I open the door?", "Nem gond. Kinyissam az ajtót?"],
      ["Mrs Kiss", "Yes, please. I'll make some tea. Do you have time?", "Igen, kérem. Főzök egy kis teát. Ráér?"],
      ["Neighbour", "Sorry, not now. But I'll come back tonight, I promise.", "Most sajnos nem. De este visszajövök, ígérem."],
      ["Mrs Kiss", "OK. I won't forget!", "Rendben. Nem fogom elfelejteni!"]
    ]
  },
  drills: [
    ["Don't worry, I ___ help you.", ["will", "am", "going"], "Ne aggódj, segítek.", "Felajánlás, most döntöd el: I <b>will</b> (I'll) help you."],
    ["I ___ forget. I promise.", ["won't", "will no", "don't will"], "Nem fogom elfelejteni. Ígérem.", "Tagadás: <b>won't</b> (= will not)."],
    ["I think it ___ rain tomorrow.", ["will", "is", "does"], "Szerintem holnap esni fog.", "Vélemény a jövőről: I think … <b>will</b>."],
    ["___ I open the window?", ["Shall", "Will", "Do"], "Kinyissam az ablakot?", "Udvarias felajánlás: <b>Shall</b> I…?"],
    ["She will ___ you tonight.", ["call", "calls", "to call"], "Ma este fel fog hívni.", "will után az ige alapalakja, -s nélkül: will <b>call</b>."],
    ["The phone is ringing! – I ___ answer it.", ["will", "going", "am"], "Cseng a telefon! – Majd én felveszem.", "Hirtelen döntés → <b>will</b>."]
  ]
});

COURSE.units.push({
  id: 20, level: "A2", title: "Melyik jobb? – összehasonlítás", en: "Which one is better?",
  goal: "Össze tudsz hasonlítani két dolgot (nagyobb, drágább, jobb), és meg tudod mondani, melyik a legjobb.",
  words: [
    ["young", "fiatal", "jang", "🧒"],
    ["tall", "magas (ember)", "tól", "🦒"],
    ["short", "alacsony; rövid", "sót", "📏"],
    ["long", "hosszú", "long", "🐍"],
    ["fast", "gyors", "fászt", "🏎️"],
    ["slow", "lassú", "szlou", "🐢"],
    ["heavy", "nehéz (súlyú)", "hevi", "🏋️"],
    ["beautiful", "gyönyörű, szép", "bjútiful", "🌹"],
    ["interesting", "érdekes", "intreszting", "🤔"],
    ["better", "jobb (a good középfoka)", "betö", "👍"],
    ["best", "legjobb", "beszt", "🏆"],
    ["worse", "rosszabb", "wősz", "👎"],
    ["than", "mint (összehasonlításban)", "dhen", "⚖️"],
    ["same", "ugyanaz, ugyanolyan", "szejm", "🟰"],
    ["different", "más, különböző", "difrent", "🔀"]
  ],
  phrases: [
    ["My brother is older than me.", "A bátyám idősebb nálam.", "máj bradhö iz ouldö dhen mí"],
    ["This one is cheaper.", "Ez olcsóbb.", "dhisz wan iz csípö"],
    ["It's more expensive than that one.", "Ez drágább, mint az.", "itsz mór ikszpenszív dhen dhet wan"],
    ["Which one is better?", "Melyik jobb?", "wics wan iz betö"],
    ["It's the best restaurant in town.", "Ez a város legjobb étterme.", "itsz dhö beszt resztront in taun"],
    ["Budapest is bigger than Debrecen.", "Budapest nagyobb, mint Debrecen.", "budapeszt iz bigö dhen debrecen"],
    ["It's not as cold as yesterday.", "Nincs olyan hideg, mint tegnap.", "itsz not ez kould ez jesztödej"],
    ["They are the same.", "Ugyanolyanok.", "dhej á dhö szejm"]
  ],
  grammar: {
    t: "Középfok és felsőfok: -er / more, -est / the most",
    h: `<p>A magyar <b>-bb</b> (nagyo<b>bb</b>) és <b>leg-…-bb</b> (<b>leg</b>nagyo<b>bb</b>) angolul kétféle:</p>
<table class="g"><tr><th></th><th>Középfok (-bb)</th><th>Felsőfok (leg-…-bb)</th></tr>
<tr><td><b>Rövid</b> szó: old, cheap</td><td>old<b>er</b>, cheap<b>er</b></td><td>the old<b>est</b>, the cheap<b>est</b></td></tr>
<tr><td><b>Hosszú</b> szó: expensive</td><td><b>more</b> expensive</td><td><b>the most</b> expensive</td></tr>
<tr><td>Rendhagyó: good</td><td><b>better</b></td><td><b>the best</b></td></tr>
<tr><td>Rendhagyó: bad</td><td><b>worse</b></td><td><b>the worst</b></td></tr></table>
<p><b>Helyesírás:</b> big → bi<b>gg</b>er (a betű megduplázódik), easy → eas<b>ier</b> (y → i).</p>
<p><b>„mint” = than</b> (a magyar „-nál, -nél” is ez lehet):</p>
[[Budapest is bigger than Debrecen.|Budapest nagyobb, mint Debrecen.]]
[[My brother is older than me.|A bátyám idősebb nálam.]]
<p><b>Ugyanolyan … mint: as … as</b></p>
[[It's not as cold as yesterday.|Nincs olyan hideg, mint tegnap.]]
<p>👉 Felsőfok elé kell a <b>the</b>: <i>the best</i>, <i>the most expensive</i>.</p>`
  },
  tip: {
    t: "Kiejtés: than és then",
    h: `<p>Két nagyon hasonló szó:</p>
[[than|mint – mondatban gyengén: [dhön]]]
[[then|aztán – [dhen]]]
<p>👉 Mondatban a <b>than</b> szinte elnyelődik: <i>bigger than</i> [bigö dhön].</p>
[[bigger than|nagyobb, mint]]
<p>👉 Az -er végződés a brit angolban [ö]: older [ouldö], cheaper [csípö].</p>`
  },
  dialogue: {
    title: "Telefonvásárlás", scene: "Új telefont nézel egy boltban.",
    lines: [
      ["Customer", "Which phone is better, this one or that one?", "Melyik telefon jobb, ez vagy az?"],
      ["Assistant", "This one is newer and faster.", "Ez újabb és gyorsabb."],
      ["Customer", "Is it more expensive?", "Drágább is?"],
      ["Assistant", "Yes, it's a hundred euros more expensive.", "Igen, száz euróval drágább."],
      ["Customer", "Hmm. Which one is the most popular?", "Hmm. Melyik a legnépszerűbb?"],
      ["Assistant", "That one. It's cheaper, and the camera is very good.", "Az. Olcsóbb, és nagyon jó a kamerája."],
      ["Customer", "OK, I'll take the cheaper one.", "Rendben, az olcsóbbat viszem."]
    ]
  },
  drills: [
    ["My sister is ___ than me.", ["younger", "more young", "youngest"], "A húgom fiatalabb nálam.", "Rövid szó: <b>-er</b> + than: young<b>er</b> than."],
    ["This bag is ___ expensive than that one.", ["more", "most", "the"], "Ez a táska drágább, mint az.", "Hosszú szó: <b>more</b> expensive."],
    ["It's the ___ restaurant in town.", ["best", "better", "goodest"], "Ez a város legjobb étterme.", "A good rendhagyó: good → better → <b>the best</b>."],
    ["Budapest is bigger ___ Debrecen.", ["than", "that", "as"], "Budapest nagyobb, mint Debrecen.", "Összehasonlításban a „mint” = <b>than</b>."],
    ["Today is ___ than yesterday. (rosszabb)", ["worse", "badder", "worst"], "Ma rosszabb, mint tegnap.", "A bad rendhagyó: bad → <b>worse</b> → the worst."],
    ["Mount Everest is the ___ mountain in the world.", ["highest", "higher", "most high"], "A Mount Everest a világ legmagasabb hegye.", "Felsőfok rövid szónál: the + <b>-est</b>."]
  ]
});

COURSE.units.push({
  id: 21, level: "A2", title: "Utazás és szálloda", en: "I have a reservation.",
  goal: "Boldogulsz a repülőtéren és a szállodában: be tudsz jelentkezni, kérdezni tudsz, és el tudod mondani, ha gond van.",
  words: [
    ["airport", "repülőtér", "eöpót", "🛫"],
    ["flight", "járat, repülőút", "flájt", "✈️"],
    ["passport", "útlevél", "pászpót", "🛂"],
    ["suitcase", "bőrönd", "szútkejsz", "🧳"],
    ["luggage", "poggyász", "lagidzs", "🎒"],
    ["hotel", "szálloda", "houtel", "🏨"],
    ["reservation", "foglalás", "rezövejsn", "📋"],
    ["reception", "recepció", "riszepsn", "🛎️"],
    ["single room", "egyágyas szoba", "szingl rúm", "🛏️"],
    ["double room", "kétszemélyes szoba", "dabl rúm", "🛏️"],
    ["check in", "bejelentkezik (szállodába, repülőre)", "csek in", "📥"],
    ["check out", "kijelentkezik", "csek aut", "📤"],
    ["floor", "emelet; padló", "fló", "🏢"],
    ["included", "benne van (az árban)", "inklúdid", "➕"],
    ["late", "késő; késik", "lejt", "⏰"]
  ],
  phrases: [
    ["I have a reservation.", "Van foglalásom.", "áj hev ö rezövejsn"],
    ["I'd like to book a room.", "Szeretnék foglalni egy szobát.", "ájd lájk tu buk ö rúm"],
    ["For two nights, please.", "Két éjszakára, kérem.", "fó tú nájtsz, plíz"],
    ["Is breakfast included?", "Benne van a reggeli az árban?", "iz brekfeszt inklúdid"],
    ["What time is check-out?", "Hánykor kell kijelentkezni?", "wot tájm iz csek aut"],
    ["The room is too noisy.", "A szoba túl zajos.", "dhö rúm iz tú nojzi"],
    ["Where is gate twelve?", "Hol van a 12-es kapu?", "weör iz gejt twelv"],
    ["My flight is late.", "Késik a járatom.", "máj flájt iz lejt"]
  ],
  grammar: {
    t: "I'd like to…, too, for, és a sorszámnevek",
    h: `<p><b>I'd like to + ige</b> = szeretnék valamit csinálni (a 6. leckében az „I'd like a coffee” után jön az igés változat):</p>
[[I'd like to book a room.|Szeretnék foglalni egy szobát.]]
[[I'd like to pay, please.|Szeretnék fizetni.]]
<p><b>too + melléknév</b> = túl…: [[The room is too small.|A szoba túl kicsi.]]</p>
<p>⚠️ Ugyanúgy hangzik, de mást jelent: <b>too</b> (túl; is), <b>to</b> (-ba, -be), <b>two</b> (kettő).</p>
<p><b>for + időtartam</b> = …-ra, …-ig: [[for two nights|két éjszakára]] [[for a week|egy hétre]]</p>
<p><b>Sorszámnevek</b> (hányadik?) – emeletnél, dátumnál kell:</p>
<table class="g"><tr><th>1.</th><th>2.</th><th>3.</th><th>4.</th><th>5.</th></tr>
<tr><td>first</td><td>second</td><td>third</td><td>fourth</td><td>fifth</td></tr></table>
<p>A 4.-től általában <b>-th</b> a vége: sixth, seventh, tenth.</p>
[[Your room is on the third floor.|A szobája a harmadik emeleten van.]]
<p>👉 A brit „ground floor” a földszint, a „first floor” már az első emelet (mint nálunk). Amerikában a „first floor” a földszint!</p>`
  },
  tip: {
    t: "Kiejtés: hotel, luggage, suitcase",
    h: `<p>A <b>hotel</b> szóban a hangsúly a második szótagon van: ho-<b>TEL</b> [houtel].</p>
[[hotel|szálloda]]
<p>👉 <b>luggage</b> [lagidzs]: a „u” itt [a], a „gg” egyszerű g.</p>
[[luggage|poggyász]]
<p>👉 <b>suitcase</b> [szútkejsz]: a „ui” itt hosszú „ú”.</p>
<p>🎯 Gyakorlás: játszd el hangosan, hogy bejelentkezel egy szállodába – mondd be a neved, és betűzd ki (2. lecke)!</p>`
  },
  dialogue: {
    title: "A szálloda recepcióján", scene: "Késő délután megérkezel a szállodába.",
    lines: [
      ["Receptionist", "Good evening. Can I help you?", "Jó estét. Miben segíthetek?"],
      ["Mr Tóth", "Good evening. I have a reservation. My name is Tóth.", "Jó estét. Van foglalásom. Tóth vagyok."],
      ["Receptionist", "Yes, Mr Tóth. A double room for two nights.", "Igen, Tóth úr. Egy kétszemélyes szoba két éjszakára."],
      ["Mr Tóth", "That's right. Is breakfast included?", "Így van. Benne van a reggeli az árban?"],
      ["Receptionist", "Yes, it is. Breakfast is from seven to ten.", "Igen. A reggeli héttől tízig van."],
      ["Mr Tóth", "And what time is check-out?", "És hánykor kell kijelentkezni?"],
      ["Receptionist", "At eleven o'clock. Your room is on the third floor. Here's your key.", "Tizenegykor. A szobája a harmadik emeleten van. Itt a kulcsa."],
      ["Mr Tóth", "Thank you very much.", "Nagyon köszönöm."]
    ]
  },
  drills: [
    ["I'd like ___ book a room.", ["to", "for", "at"], "Szeretnék foglalni egy szobát.", "I'd like + <b>to</b> + ige."],
    ["For two ___, please.", ["nights", "night", "nightes"], "Két éjszakára, kérem.", "Kettő után többes szám: two night<b>s</b>."],
    ["Is breakfast ___?", ["included", "include", "including"], "Benne van a reggeli az árban?", "Kész kérdés: Is breakfast <b>included</b>?"],
    ["Your room is on the ___ floor. (3.)", ["third", "three", "thirdth"], "A szobája a harmadik emeleten van.", "Sorszámnév: 3. = <b>third</b>."],
    ["The room is ___ noisy. (túl)", ["too", "to", "two"], "A szoba túl zajos.", "túl = <b>too</b>. (to = -ba, -be; two = kettő)"],
    ["My ___ is late.", ["flight", "fly", "flying"], "Késik a járatom.", "járat = <b>flight</b>."]
  ]
});

COURSE.units.push({
  id: 22, level: "A2", title: "Boltban és konyhában – mennyiségek", en: "Do we have any milk?",
  goal: "Meg tudod mondani, mennyi kell valamiből, és tudsz bevásárlólistát írni, recept szerint főzni.",
  words: [
    ["some", "némi, egy kis, néhány", "szam", "🤏"],
    ["any", "valamennyi (kérdésben); semennyi (tagadásban)", "eni", "❔"],
    ["a lot of", "sok", "ö lot öv", "📦"],
    ["a few", "néhány (darab)", "ö fjú", "🔢"],
    ["a little", "egy kevés, egy kicsi", "ö litl", "🤏"],
    ["enough", "elég, elegendő", "inaf", "✋"],
    ["kilo", "kiló", "kílou", "⚖️"],
    ["bottle", "üveg, palack", "botl", "🍾"],
    ["packet", "csomag", "pekit", "📦"],
    ["egg", "tojás", "eg", "🥚"],
    ["apple", "alma", "epl", "🍎"],
    ["potato", "krumpli", "pötejtou", "🥔"],
    ["onion", "hagyma", "anjön", "🧅"],
    ["meat", "hús", "mít", "🥩"],
    ["flour", "liszt", "flauö", "🌾"]
  ],
  phrases: [
    ["Do we have any milk?", "Van (itthon) tej?", "du wí hev eni milk"],
    ["We don't have any eggs.", "Nincs tojásunk.", "wí dount hev eni egz"],
    ["There's some cheese in the fridge.", "Van egy kis sajt a hűtőben.", "dheöz szam csíz in dhö fridzs"],
    ["How much is a kilo of apples?", "Mennyibe kerül egy kiló alma?", "hau macs iz ö kílou öv eplz"],
    ["How many eggs do you need?", "Hány tojás kell?", "hau meni egz du jú níd"],
    ["A bottle of water, please.", "Egy üveg vizet kérek.", "ö botl öv wótö, plíz"],
    ["That's enough, thank you.", "Elég lesz, köszönöm.", "dhetsz inaf, thenk jú"],
    ["Just a little, please.", "Csak egy kicsit, kérem.", "dzsaszt ö litl, plíz"]
  ],
  grammar: {
    t: "some / any, much / many, a few / a little",
    h: `<p><b>some és any</b> (= valamennyi, egy kis, néhány):</p>
<ul><li><b>some</b> – állító mondatban: [[There's some cheese.|Van egy kis sajt.]]</li>
<li><b>any</b> – kérdésben és tagadásban: [[Do we have any milk?|Van tejünk?]] [[We don't have any eggs.|Nincs tojásunk.]]</li></ul>
<p>👉 Magyarul: „nincs tojás” (egyes szám). Angolul a megszámlálható dolog itt <b>többes számú</b>: any egg<b>s</b>.</p>
<p><b>Sok – much vagy many?</b></p>
<table class="g"><tr><th></th><th>Megszámlálható (tojás, alma)</th><th>Megszámlálhatatlan (tej, liszt, víz)</th></tr>
<tr><td>Hány? / Mennyi?</td><td>How <b>many</b> eggs?</td><td>How <b>much</b> milk?</td></tr>
<tr><td>sok</td><td><b>a lot of</b> eggs (many eggs)</td><td><b>a lot of</b> milk (much milk)</td></tr>
<tr><td>kevés, néhány</td><td><b>a few</b> eggs</td><td><b>a little</b> milk</td></tr></table>
<p>💡 A <b>a lot of</b> mindkettőhöz jó – ha bizonytalan vagy, ezt használd!</p>
<p><b>Kiszerelés + of:</b> [[a bottle of water|egy üveg víz]] [[a packet of sugar|egy csomag cukor]] [[a kilo of apples|egy kiló alma]]</p>
<p>👉 How much is it? = Mennyibe kerül? – ez az árnál is a „much”-ot használja (pénz = megszámlálhatatlan).</p>`
  },
  tip: {
    t: "Kiejtés: potato, onion, flour",
    h: `<p>Három konyhai szó, amit egy magyar biztosan rosszul olvasna:</p>
[[potato|krumpli – [pötejtou]]]
[[onion|hagyma – [anjön], az „o” itt [a]]]
[[flour|liszt – [flauö]]]
<p>👉 A <b>flour</b> (liszt) és a <b>flower</b> (virág) <b>pontosan ugyanúgy hangzik</b>! A szövegkörnyezetből derül ki, melyik az.</p>
<p>👉 <b>enough</b> [inaf]: a „gh” itt [f]!</p>`
  },
  dialogue: {
    title: "Süssünk sütit!", scene: "Otthon készültök egy sütemény sütésére.",
    lines: [
      ["Eszter", "Let's make a cake! Do we have any eggs?", "Süssünk sütit! Van tojásunk?"],
      ["Gábor", "Yes, we have a few eggs. Four, I think.", "Igen, van néhány. Szerintem négy."],
      ["Eszter", "Good. And how much flour do we have?", "Jó. És mennyi lisztünk van?"],
      ["Gábor", "Not much. Only a little.", "Nem sok. Csak egy kevés."],
      ["Eszter", "Hmm. We need a kilo. And we don't have any milk.", "Hmm. Egy kiló kell. És tejünk sincs."],
      ["Gábor", "OK, I'll go to the shop. Anything else?", "Jó, elmegyek a boltba. Még valami?"],
      ["Eszter", "A packet of sugar, please. That's all.", "Egy csomag cukrot kérek. Ennyi."]
    ]
  },
  drills: [
    ["Do we have ___ milk?", ["any", "some", "a"], "Van tejünk?", "Kérdésben: <b>any</b>."],
    ["There's ___ cheese in the fridge.", ["some", "any", "many"], "Van egy kis sajt a hűtőben.", "Állító mondatban: <b>some</b>."],
    ["How ___ eggs do you need?", ["many", "much", "lot"], "Hány tojás kell?", "Megszámlálható (tojás) → How <b>many</b>?"],
    ["How ___ water do you drink?", ["much", "many", "few"], "Mennyi vizet iszol?", "Megszámlálhatatlan (víz) → How <b>much</b>?"],
    ["We don't have ___ bread.", ["any", "some", "many"], "Nincs kenyerünk.", "Tagadásban: <b>any</b>."],
    ["a ___ of water (egy üveg víz)", ["bottle", "packet", "kilo"], "egy üveg víz", "üveg, palack = <b>bottle</b>."]
  ]
});

COURSE.units.push({
  id: 23, level: "A2", title: "Voltál már…? – tapasztalatok", en: "Have you ever been to London?",
  goal: "El tudod mondani, mit csináltál már életedben (és mit még soha), és mi történt épp az imént.",
  words: [
    ["ever", "valaha, már (kérdésben)", "evö", "❓"],
    ["already", "már", "ólredi", "✔️"],
    ["yet", "még (tagadásban); már (kérdésben)", "jet", "⏳"],
    ["just", "épp most; csak", "dzsaszt", "⚡"],
    ["been", "volt (a be 3. alakja)", "bín", "📍"],
    ["seen", "látott (a see 3. alakja)", "szín", "👀"],
    ["done", "csinált (a do 3. alakja)", "dan", "✅"],
    ["eaten", "evett (az eat 3. alakja)", "ítn", "🍽️"],
    ["tried", "kipróbált", "trájd", "🧪"],
    ["finished", "befejezett", "finist", "🏁"],
    ["lost", "elvesztett", "loszt", "🔍"],
    ["heard", "hallott", "hőd", "👂"],
    ["abroad", "külföldön, külföldre", "öbród", "🌍"],
    ["once", "egyszer", "wansz", "1️⃣"],
    ["twice", "kétszer", "twájsz", "2️⃣"]
  ],
  phrases: [
    ["Have you ever been to London?", "Voltál már Londonban?", "hev jú evö bín tu landön"],
    ["No, I've never been there.", "Nem, még sosem voltam ott.", "nou, ájv nevö bín dheö"],
    ["I've been to Vienna twice.", "Kétszer voltam már Bécsben.", "ájv bín tu viene twájsz"],
    ["Have you finished?", "Befejezted?", "hev jú finist"],
    ["I've just arrived.", "Épp most érkeztem.", "ájv dzsaszt örájvd"],
    ["I haven't eaten yet.", "Még nem ettem.", "áj hevnt ítn jet"],
    ["I've lost my keys!", "Elvesztettem a kulcsaimat!", "ájv loszt máj kíz"],
    ["I've already seen this film.", "Ezt a filmet már láttam.", "ájv ólredi szín dhisz film"]
  ],
  grammar: {
    t: "Befejezett jelen (present perfect): have / has + 3. alak",
    h: `<p>Ez az angol nyelvtan egyik legfurcsább része egy magyarnak, mert <b>magyarul múlt időt mondunk</b>, angolul viszont egy külön, jelenhez kötött alakot.</p>
<p><b>Képzése:</b> have / has + az ige 3. alakja. Szabályos igéknél a 3. alak ugyanaz, mint a múlt (-ed): worked, visited, finished.</p>
<table class="g"><tr><th>Alapalak</th><th>Múlt</th><th>3. alak</th></tr>
<tr><td>be</td><td>was / were</td><td><b>been</b></td></tr><tr><td>see</td><td>saw</td><td><b>seen</b></td></tr>
<tr><td>do</td><td>did</td><td><b>done</b></td></tr><tr><td>eat</td><td>ate</td><td><b>eaten</b></td></tr>
<tr><td>have</td><td>had</td><td><b>had</b></td></tr><tr><td>lose</td><td>lost</td><td><b>lost</b></td></tr></table>
<p><b>Mikor használjuk?</b></p>
<ul><li><b>Élettapasztalat</b>, ha nem mondjuk meg, mikor: [[I've been to Vienna.|Voltam már Bécsben.]]</li>
<li><b>Most is érződő eredmény:</b> [[I've lost my keys.|Elvesztettem a kulcsaimat. (és most sincs meg)]]</li></ul>
<p>⚠️ <b>Ha megmondod, mikor</b> (tegnap, 2015-ben, két éve), akkor egyszerű múlt kell:</p>
[[I went to Vienna in 2015.|2015-ben Bécsben voltam.]]
<p><b>Kérdés, tagadás, rövid válasz:</b></p>
[[Have you ever been to London?|Voltál már Londonban?]]
[[Yes, I have. / No, I haven't.|Igen. / Nem.]]
<p><b>already</b> (már) és <b>just</b> (épp most) a have és az ige közé; <b>yet</b> a mondat végére (kérdés, tagadás).</p>`
  },
  tip: {
    t: "Hallás: az elnyelt I've",
    h: `<p>Élő beszédben a <b>I've</b> [ájv], <b>you've</b> [júv], <b>she's</b> [síz] nagyon röviden hangzik – a „v” szinte elvész.</p>
[[I've seen it.|Már láttam.]]
[[I saw it.|Láttam. (egyszerű múlt)]]
<p>👉 Ezért hallás után nehéz eldönteni, melyik időt mondták – <b>ne aggódj, a jelentés szinte ugyanaz</b>, a beszélgetést megérted.</p>
<p>👉 <b>heard</b> [hőd] (nem „hírd”), <b>been</b> [bín], <b>once</b> [wansz] – az utóbbi „w” hanggal kezdődik!</p>`
  },
  dialogue: {
    title: "Utazási tervek", scene: "Egy kolléga Londonról kérdez.",
    lines: [
      ["Kate", "Have you ever been to London?", "Voltál már Londonban?"],
      ["Marika", "Yes, I have. I've been there twice.", "Igen. Kétszer is voltam ott."],
      ["Kate", "Really? When did you go?", "Tényleg? Mikor mentél?"],
      ["Marika", "The first time was in 2015, with my husband.", "Először 2015-ben, a férjemmel."],
      ["Kate", "I've never been to England. I'd like to go.", "Én még sosem voltam Angliában. Szeretnék elmenni."],
      ["Marika", "You should! Have you booked a flight yet?", "Menj el! Foglaltál már repülőjegyet?"],
      ["Kate", "No, not yet. But I've already found a nice hotel.", "Még nem. De már találtam egy jó szállodát."]
    ]
  },
  drills: [
    ["Have you ever ___ to London?", ["been", "was", "go"], "Voltál már Londonban?", "have + 3. alak: have you ever <b>been</b>…?"],
    ["I've ___ seen this film.", ["already", "yet", "ever"], "Ezt a filmet már láttam.", "Állító mondatban „már” = <b>already</b>."],
    ["I haven't eaten ___.", ["yet", "already", "just"], "Még nem ettem.", "Tagadásban „még nem” = haven't … <b>yet</b>."],
    ["She ___ lost her keys.", ["has", "have", "is"], "Elvesztette a kulcsait.", "he / she / it után <b>has</b>."],
    ["___ you finished? – Yes, I have.", ["Have", "Did", "Are"], "Befejezted? – Igen.", "A válasz „Yes, I have” → a kérdés is <b>Have</b>…?"],
    ["I ___ to Rome in 2019.", ["went", "have been", "have gone"], "2019-ben Rómában voltam.", "Konkrét időpont (in 2019) → <b>egyszerű múlt</b>: went."]
  ]
});

COURSE.units.push({
  id: 24, level: "A2", title: "Telefon és tanács", en: "Could I speak to…?",
  goal: "Tudsz egyszerű telefonbeszélgetést folytatni, és tudsz tanácsot adni és kérni.",
  words: [
    ["should", "kellene (tanács)", "sud", "💡"],
    ["have to", "kell (kötelező)", "hev tu", "📌"],
    ["must", "kell, muszáj", "maszt", "❗"],
    ["advice", "tanács", "ödvájsz", "🗨️"],
    ["message", "üzenet", "meszidzs", "✉️"],
    ["busy", "elfoglalt; foglalt", "bizi", "📵"],
    ["wrong", "rossz, hibás, téves", "rong", "❌"],
    ["important", "fontos", "impótönt", "⭐"],
    ["careful", "óvatos, figyelmes", "keöful", "⚠️"],
    ["rest", "pihen; pihenés", "reszt", "🛋️"],
    ["exercise", "testmozgás; tornázik", "ekszöszájz", "🤸"],
    ["healthy", "egészséges", "helthi", "🥗"],
    ["agree", "egyetért", "ögrí", "🤝"],
    ["opinion", "vélemény", "öpinjön", "🗯️"],
    ["because", "mert", "bikoz", "🔗"]
  ],
  phrases: [
    ["Could I speak to Mr Smith, please?", "Beszélhetnék Mr Smith-szel?", "kud áj szpík tu misztö szmith, plíz"],
    ["Who's calling, please?", "Ki keresi?", "húz kóling, plíz"],
    ["He's busy at the moment.", "Most nem ér rá.", "híz bizi et dhö moument"],
    ["Can I leave a message?", "Hagyhatok üzenetet?", "ken áj lív ö meszidzs"],
    ["I'll call back later.", "Később visszahívom.", "ájl kól bek lejtö"],
    ["Sorry, wrong number.", "Elnézést, téves.", "szori, rong nambö"],
    ["You should rest.", "Pihenned kellene.", "jú sud reszt"],
    ["I agree.", "Egyetértek.", "áj ögrí"]
  ],
  grammar: {
    t: "Tanács és kötelesség: should, have to, must",
    h: `<p>A magyar „kell / kellene” angolul többféle lehet:</p>
<table class="g"><tr><th>Angol</th><th>Jelentés</th><th>Példa</th></tr>
<tr><td><b>should</b> + ige</td><td>kellene (tanács, javaslat)</td><td>You should rest. = Pihenned kellene.</td></tr>
<tr><td><b>have to</b> + ige</td><td>kell (külső szabály, kényszer)</td><td>I have to work on Saturday. = Szombaton dolgoznom kell.</td></tr>
<tr><td><b>must</b> + ige</td><td>kell, muszáj (erős, írott szabály)</td><td>You must wear a seatbelt. = Kötelező bekötni magad.</td></tr></table>
<p>⚠️ <b>A legnagyobb csapda a tagadás:</b></p>
[[You don't have to come.|Nem kell eljönnöd. (de eljöhetsz)]]
[[You mustn't smoke here.|Itt tilos dohányozni!]]
<p>👉 A should és a must után nincs „to”, és nem kap -s-t: she should rest. A <b>have to</b> viszont ragozódik: she <b>has</b> to work.</p>
<p><b>Vélemény és indoklás:</b></p>
[[I think you should see a doctor.|Szerintem orvoshoz kellene menned.]]
[[I'm tired because I worked a lot.|Fáradt vagyok, mert sokat dolgoztam.]]
<p>💡 <b>Telefonon</b> az angolok így mutatkoznak be: „<b>This is</b> Erika.” (NEM: I am Erika.)</p>`
  },
  tip: {
    t: "Kiejtés: should, busy – és a telefonszámok",
    h: `<p>👉 <b>should</b> [sud] és <b>could</b> [kud]: az „l” néma.</p>
[[should|kellene]]
<p>👉 <b>busy</b> [bizi]: a „u” itt [i]!</p>
[[busy|elfoglalt]]
<p>👉 Telefonszám diktálásakor a britek a két egyforma számjegyet így mondják: <b>double</b> + szám.</p>
[[double three|33]]
[[double seven|77]]
<p>🎯 Gyakorlás: diktáld le hangosan angolul a saját telefonszámodat – számjegyenként, a 0-t „oh”-nak mondva.</p>`
  },
  dialogue: {
    title: "Telefon a rendelőbe", scene: "Felhívsz egy rendelőt, mert köhögsz.",
    lines: [
      ["Receptionist", "Good morning, Green Street Clinic.", "Jó reggelt, Green Street rendelő."],
      ["Erika", "Good morning. Could I speak to Doctor Brown, please?", "Jó reggelt. Beszélhetnék Dr. Brownnal?"],
      ["Receptionist", "Who's calling, please?", "Ki keresi?"],
      ["Erika", "This is Erika Nagy.", "Nagy Erika vagyok."],
      ["Receptionist", "I'm sorry, the doctor is busy at the moment. Can I take a message?", "Sajnálom, a doktor úr most nem ér rá. Átadhatok üzenetet?"],
      ["Erika", "Yes. I have a bad cough. What should I do?", "Igen. Erősen köhögök. Mit csináljak?"],
      ["Receptionist", "You should drink a lot of tea and rest. The doctor will call you back this afternoon.", "Igyon sok teát és pihenjen. A doktor úr délután visszahívja."],
      ["Erika", "Thank you. I'll wait for the call.", "Köszönöm. Várom a hívást."]
    ]
  },
  drills: [
    ["You ___ rest. (Pihenned kellene.)", ["should", "should to", "shoulds"], "Pihenned kellene.", "Tanács: <b>should</b> + ige, „to” nélkül."],
    ["I ___ work on Saturday. My boss says so.", ["have to", "should to", "must to"], "Szombaton dolgoznom kell. A főnököm mondja.", "Külső kényszer: <b>have to</b>. (Must és should után nincs „to”.)"],
    ["You ___ come. It's not necessary.", ["don't have to", "mustn't", "shouldn't to"], "Nem kell eljönnöd. Nem szükséges.", "Nem kell = <b>don't have to</b>. A mustn't = tilos!"],
    ["You ___ smoke here! (tilos)", ["mustn't", "don't have to", "not must"], "Itt tilos dohányozni!", "Tilos = <b>mustn't</b>."],
    ["Could I speak ___ Mr Smith?", ["to", "at", "for"], "Beszélhetnék Mr Smith-szel?", "Kész kifejezés: speak <b>to</b> somebody."],
    ["I'm tired ___ I worked a lot.", ["because", "so", "but"], "Fáradt vagyok, mert sokat dolgoztam.", "mert = <b>because</b>."]
  ]
});
