/* Tananyag 1–8. lecke
   Formátum:
   words:   [angol, magyar, kiejtési segítség, emoji]
   phrases: [angol, magyar, kiejtési segítség]
   drills:  [mondat ___ hellyel, [HELYES, rossz, rossz], magyar jelentés, magyarázat]  (az első opció a helyes, a program összekeveri)
   dialogue.lines: [szereplő, angol, magyar]
   A nyelvtani szövegben a [[angol|magyar]] jelölésből meghallgatható példa lesz.
*/
window.COURSE = window.COURSE || { units: [] };

COURSE.units.push({
  id: 1, title: "Köszönés és bemutatkozás", en: "Hello! Nice to meet you.",
  goal: "Tudsz köszönni, bemutatkozni, megkérdezni valakinek a nevét, és elköszönni.",
  words: [
    ["hello", "szia, helló, jó napot", "helló", "👋"],
    ["hi", "szia (közvetlenebb)", "háj", "🙋"],
    ["good morning", "jó reggelt", "gud móning", "🌅"],
    ["good afternoon", "jó napot (délután)", "gud áftönún", "☀️"],
    ["good evening", "jó estét", "gud ívning", "🌆"],
    ["goodbye", "viszontlátásra", "gudbáj", "🚪"],
    ["bye", "szia (elköszönéskor)", "báj", "👋"],
    ["yes", "igen", "jesz", "✅"],
    ["no", "nem", "nou", "❌"],
    ["please", "kérem, légy szíves", "plíz", "🙏"],
    ["thank you", "köszönöm", "thenk jú", "😊"],
    ["sorry", "bocsánat", "szori", "😔"],
    ["name", "név", "nejm", "🏷️"],
    ["nice", "kedves, kellemes", "nájsz", "🌼"]
  ],
  phrases: [
    ["My name is Anna.", "Anna vagyok. (Szó szerint: A nevem Anna.)", "máj nejm iz anna"],
    ["What's your name?", "Hogy hívnak? / Mi a neved?", "wotsz jor nejm"],
    ["I'm Peter.", "Péter vagyok.", "ájm pítö"],
    ["Nice to meet you.", "Örülök, hogy megismerhetlek.", "nájsz tu mít jú"],
    ["How are you?", "Hogy vagy?", "hau á jú"],
    ["I'm fine, thank you.", "Jól vagyok, köszönöm.", "ájm fájn, thenk jú"],
    ["And you?", "És te?", "end jú"],
    ["See you!", "Viszlát! / Szia!", "szí jú"]
  ],
  grammar: {
    t: "„Vagyok” és „vagy” angolul: I am, you are",
    h: `<p>Magyarul sokszor elhagyjuk a „vagyok”-ot, vagy a végződés jelzi, ki beszél. <b>Angolul az alany (I = én, you = te) mindig kell</b>, és a „van” ige is mindig ott van.</p>
<table class="g"><tr><th>Angol</th><th>Rövid alak (beszédben ez a gyakori)</th><th>Magyar</th></tr>
<tr><td>I am</td><td>I'm</td><td>(én) vagyok</td></tr>
<tr><td>you are</td><td>you're</td><td>(te) vagy / (Ön) van</td></tr></table>
[[I'm Peter.|Péter vagyok.]]
[[I'm fine.|Jól vagyok.]]
[[You are nice.|Kedves vagy.]]
<p>👉 <b>Jó hír:</b> angolul nincs tegezés–magázás. A „you” egyszerre „te” és „Ön”. Az udvariasságot a <b>please</b> (kérem) és a <b>thank you</b> (köszönöm) adja – ezeket az angolok sokkal gyakrabban mondják, mint mi.</p>
<p>👉 A <b>my</b> jelentése „az én…-m”: [[my name|a nevem]] A <b>your</b> jelentése „a te…-d / az Ön…-e”: [[your name|a neved]]</p>`
  },
  tip: {
    t: "Kiejtés: hogyan olvasd a [zárójeles] segítséget?",
    h: `<p>Az angolt <b>nem úgy ejtjük, ahogy írjuk</b>. Ezért minden szó mellett ott a magyar betűkkel írt közelítő kiejtés, például: hello → [helló]. Ez csak mankó: <b>mindig hallgasd meg a hangot is</b>, az a mérvadó.</p>
<ul>
<li><b>ö</b> = egy rövid, laza, „elharapott” hang, mint a magyar „ö”, csak gyengébben. Pl. [áftönún].</li>
<li><b>th</b> = ez a hang a magyarban nincs meg! Tedd a <b>nyelved hegyét a felső és alsó fogaid közé</b>, és fújj ki levegőt. Nem „t”, nem „sz”. [[thank you|köszönöm]]</li>
<li><b>dh</b> = ugyanez, csak zöngésen, „zümmögve” (pl. a „the” szóban). Később sokszor előjön.</li>
<li><b>w</b> = gyors, rövid „u”-szerű hang, <b>az ajkak csücsörítve</b>. Nem „v”! A „v”-nél a fogad hozzáér az ajkadhoz, a „w”-nél nem.</li>
</ul>
<p>🎯 Gyakorlás: tükör előtt mondd ötször: <i>thank you, thank you…</i> – látnod kell a nyelved hegyét a fogaid között.</p>`
  },
  dialogue: {
    title: "Ismerkedés", scene: "Két ember találkozik egy rendezvényen.",
    lines: [
      ["Peter", "Hello! I'm Peter. What's your name?", "Szia! Péter vagyok. Téged hogy hívnak?"],
      ["Anna", "Hi! My name is Anna.", "Szia! Anna vagyok."],
      ["Peter", "Nice to meet you, Anna.", "Örülök, hogy megismerhetlek, Anna."],
      ["Anna", "Nice to meet you too. How are you?", "Én is örülök. Hogy vagy?"],
      ["Peter", "I'm fine, thank you. And you?", "Jól vagyok, köszönöm. És te?"],
      ["Anna", "I'm fine, thanks. Goodbye!", "Jól vagyok, kösz. Viszontlátásra!"],
      ["Peter", "Bye! See you!", "Szia! Viszlát!"]
    ]
  },
  drills: [
    ["___ name is Anna.", ["My", "I", "You"], "Anna vagyok. (A nevem Anna.)", "<b>my</b> = az én …-m. A „my name” = a nevem."],
    ["I ___ Peter.", ["am", "is", "are"], "Péter vagyok.", "Az <b>I</b> (én) után mindig <b>am</b> jön: I am = I'm."],
    ["How ___ you?", ["are", "am", "is"], "Hogy vagy?", "A <b>you</b> (te) után <b>are</b> jön: you are."],
    ["Nice to ___ you.", ["meet", "name", "fine"], "Örülök, hogy megismerhetlek.", "Ez egy kész, egyben megtanulandó mondat: Nice to meet you."],
    ["What's ___ name?", ["your", "you", "I"], "Mi a neved?", "<b>your</b> = a te …-d. A „you” csak annyit jelent: te."],
    ["I'm fine, ___ you.", ["thank", "please", "sorry"], "Jól vagyok, köszönöm.", "thank you = köszönöm."]
  ]
});

COURSE.units.push({
  id: 2, title: "Számok 0–20 és betűzés", en: "Numbers and letters", alphabet: true,
  goal: "Tudsz számolni 20-ig, megmondani a korodat és a telefonszámodat, és betűzni a nevedet.",
  words: [
    ["zero", "nulla", "zírou", "0️⃣"],
    ["one", "egy", "wan", "1️⃣"],
    ["two", "kettő", "tú", "2️⃣"],
    ["three", "három", "thrí", "3️⃣"],
    ["four", "négy", "fó", "4️⃣"],
    ["five", "öt", "fájv", "5️⃣"],
    ["six", "hat", "sziksz", "6️⃣"],
    ["seven", "hét", "szevn", "7️⃣"],
    ["eight", "nyolc", "ejt", "8️⃣"],
    ["nine", "kilenc", "nájn", "9️⃣"],
    ["ten", "tíz", "ten", "🔟"],
    ["eleven", "tizenegy", "ilevn", "1️⃣1️⃣"],
    ["twelve", "tizenkettő", "twelv", "1️⃣2️⃣"],
    ["fifteen", "tizenöt", "fiftín", "1️⃣5️⃣"],
    ["twenty", "húsz", "twenti", "2️⃣0️⃣"],
    ["fifty", "ötven", "fifti", "5️⃣0️⃣"],
    ["phone number", "telefonszám", "foun nambö", "📱"]
  ],
  phrases: [
    ["What's your phone number?", "Mi a telefonszámod?", "wotsz jor foun nambö"],
    ["It's three, four, nine, eight.", "3, 4, 9, 8. (Szó szerint: Ez 3, 4, 9, 8.)", "itsz thrí, fó, nájn, ejt"],
    ["How do you spell it?", "Hogy kell betűzni?", "hau du jú szpel it"],
    ["Can you repeat, please?", "Megismételné, kérem?", "ken jú ripít, plíz"],
    ["Slowly, please.", "Lassan, kérem.", "szlouli, plíz"],
    ["I don't understand.", "Nem értem.", "áj dount andösztend"],
    ["How old are you?", "Hány éves vagy?", "hau ould á jú"],
    ["I'm fifty.", "Ötven éves vagyok.", "ájm fifti"]
  ],
  grammar: {
    t: "Számok, kor és telefonszám",
    h: `<p><b>13–19:</b> a szám végére <b>-teen</b> [tín] kerül, és a hangsúly a végén van: thir<b>TEEN</b> (13), four<b>TEEN</b> (14), fif<b>TEEN</b> (15), six<b>TEEN</b> (16), seven<b>TEEN</b> (17), eigh<b>TEEN</b> (18), nine<b>TEEN</b> (19).</p>
[[thirteen|13]]
[[sixteen|16]]
[[nineteen|19]]
<p><b>A kor:</b> angolul a kort a „vagyok” igével mondjuk, NEM a „have” (van nekem) igével.</p>
[[I'm fifty.|Ötven éves vagyok.]]
[[I'm fifty years old.|Ötven éves vagyok. (hosszabb forma)]]
<p>⚠️ Tipikus hiba: „I have fifty.” – ez rossz.</p>
<p><b>Telefonszám:</b> számjegyenként mondjuk. A 0-t telefonszámban a britek sokszor „oh”-nak [ou] mondják.</p>
[[It's oh, six, two, oh.|06 20 …]]`
  },
  tip: {
    t: "Kiejtés: az angol betűk neve egészen más!",
    h: `<p>A betűzésnél a betűk angol nevét kell mondani – ezek sokszor megtévesztők egy magyarnak:</p>
<ul><li><b>A</b> = [éj], <b>E</b> = [í], <b>I</b> = [áj] – ez a három a legtöbb félreértés oka!</li>
<li><b>G</b> = [dzsí], <b>J</b> = [dzséj] – könnyű összekeverni.</li>
<li><b>W</b> = [dabljú] („dupla u”), <b>Y</b> = [wáj], <b>R</b> = [á], <b>H</b> = [éjcs].</li></ul>
<p>🎯 Gyakorlás: betűzd ki hangosan a saját nevedet a fenti ábécé segítségével, például: K-O-V-Á-C-S → [kéj, ou, ví, éj, szí, esz]. Az ékezetes betűknél elég ennyit mondani: „A with an accent” [éj widh en ekszent].</p>
<p>A <b>three</b> [thrí] szóban újra ott a „th”: nyelvhegy a fogak közé!</p>`
  },
  dialogue: {
    title: "A recepción", scene: "Egy szálloda vagy rendelő recepcióján felírják az adataidat.",
    lines: [
      ["Receptionist", "Hello. What's your name, please?", "Jó napot. Mi a neve, kérem?"],
      ["Mr Kovács", "My name is Kovács.", "Kovács vagyok."],
      ["Receptionist", "How do you spell it?", "Hogy kell betűzni?"],
      ["Mr Kovács", "K, O, V, A, C, S.", "K, O, V, A, C, S."],
      ["Receptionist", "Thank you. And what's your phone number?", "Köszönöm. És mi a telefonszáma?"],
      ["Mr Kovács", "It's three, four, nine, eight, two, six.", "3, 4, 9, 8, 2, 6."],
      ["Receptionist", "Sorry, can you repeat, please? Slowly, please.", "Elnézést, megismételné? Lassan, kérem."],
      ["Mr Kovács", "Three, four, nine, eight, two, six.", "3, 4, 9, 8, 2, 6."],
      ["Receptionist", "Thank you very much.", "Nagyon köszönöm."]
    ]
  },
  drills: [
    ["Three plus four is ___.", ["seven", "six", "eight"], "Három meg négy az ___.", "3 + 4 = 7 → seven [szevn]."],
    ["I ___ fifty.", ["am", "have", "is"], "Ötven éves vagyok.", "A kort a „to be” igével mondjuk: <b>I am</b> fifty. A „have” itt rossz."],
    ["How ___ are you?", ["old", "many", "much"], "Hány éves vagy?", "How old…? = Milyen idős…? Hány éves…?"],
    ["How do you ___ it?", ["spell", "name", "repeat"], "Hogy kell betűzni?", "spell = betűz."],
    ["I don't ___.", ["understand", "repeat", "spell"], "Nem értem.", "I don't understand – ez az egyik leghasznosabb mondat. Bátran mondd!"],
    ["Ten plus two is ___.", ["twelve", "twenty", "eleven"], "Tíz meg kettő az ___.", "10 + 2 = 12 → twelve. (twenty = 20, eleven = 11)"]
  ]
});

COURSE.units.push({
  id: 3, title: "Honnan jössz?", en: "Where are you from?",
  goal: "Meg tudod mondani, honnan jöttél, és másokról is tudsz beszélni (ő, mi, ők).",
  words: [
    ["Hungary", "Magyarország", "hangöri", "🌍"],
    ["Hungarian", "magyar", "hangérien", "🗣️"],
    ["England", "Anglia", "inglend", "🏰"],
    ["English", "angol", "inglis", "💂"],
    ["country", "ország", "kantri", "🗺️"],
    ["city", "város", "sziti", "🏙️"],
    ["where", "hol, hová, honnan", "weö", "❓"],
    ["from", "-ból, -ből, -ról, -ről", "from", "➡️"],
    ["he", "ő (férfi)", "hí", "👨"],
    ["she", "ő (nő)", "sí", "👩"],
    ["it", "az, ő (tárgy, állat)", "it", "📦"],
    ["we", "mi", "wí", "👫"],
    ["they", "ők", "dhej", "👨‍👩‍👧"],
    ["man", "férfi", "men", "🧔"],
    ["woman", "nő", "wumen", "👩‍🦰"],
    ["friend", "barát, barátnő", "frend", "🤝"]
  ],
  phrases: [
    ["Where are you from?", "Honnan jöttél? / Hová valósi vagy?", "weör á jú from"],
    ["I'm from Hungary.", "Magyarországról jöttem.", "ájm from hangöri"],
    ["I'm Hungarian.", "Magyar vagyok.", "ájm hangérien"],
    ["She is my friend.", "Ő a barátnőm.", "sí iz máj frend"],
    ["Are you English?", "Angol vagy?", "á jú inglis"],
    ["No, I'm not.", "Nem, nem vagyok.", "nou, ájm not"],
    ["Yes, I am.", "Igen. (Igen, az vagyok.)", "jesz, áj em"],
    ["I speak a little English.", "Beszélek egy kicsit angolul.", "áj szpík ö litl inglis"]
  ],
  grammar: {
    t: "A „van” ige (to be) teljes ragozása, tagadás, kérdés",
    h: `<table class="g"><tr><th>Angol</th><th>Rövid alak</th><th>Magyar</th></tr>
<tr><td>I am</td><td>I'm</td><td>vagyok</td></tr>
<tr><td>you are</td><td>you're</td><td>vagy</td></tr>
<tr><td>he / she / it is</td><td>he's / she's / it's</td><td>van (ő)</td></tr>
<tr><td>we are</td><td>we're</td><td>vagyunk</td></tr>
<tr><td>you are</td><td>you're</td><td>vagytok</td></tr>
<tr><td>they are</td><td>they're</td><td>vannak</td></tr></table>
<p>👉 A magyar „ő” angolul háromféle: <b>he</b> (férfi), <b>she</b> (nő), <b>it</b> (tárgy, állat).</p>
<p><b>Tagadás:</b> az ige után jön a <b>not</b>.</p>
[[I'm not English.|Nem vagyok angol.]]
[[He isn't English.|Ő nem angol. (isn't = is not)]]
[[We aren't from London.|Nem Londonból jöttünk. (aren't = are not)]]
<p><b>Kérdés:</b> az ige előre kerül, a mondat elejére.</p>
[[You are English.|Angol vagy.]]
[[Are you English?|Angol vagy?]]
[[Is she Hungarian?|Ő magyar?]]
<p>👉 Az országok, nyelvek és nemzetiségek nevét angolul <b>nagy kezdőbetűvel</b> írjuk: Hungarian, English.</p>`
  },
  tip: {
    t: "Kiejtés: a „w” hang (where, we, woman)",
    h: `<p>A magyarban nincs „w” hang, ezért a magyarok gyakran „v”-t mondanak helyette. Pedig ez két külön hang!</p>
<ul><li><b>v</b>: a felső fogad hozzáér az alsó ajkadhoz.</li>
<li><b>w</b>: a fogad <b>nem ér semmihez</b>, az ajkaidat csücsörítsd, mint egy rövid „u”-nál, majd gyorsan nyisd.</li></ul>
[[where|hol]]
[[we|mi]]
[[woman|nő]]
<p>🎯 Gyakorlás: mondd egymás után: <i>u-ér, u-ér, where</i>. Figyeld tükörben: a fogad ne érjen az ajkadhoz.</p>
<p>A <b>they</b> [dhej] szóban a zöngés „dh” van: nyelvhegy a fogak közé, és „zümmögj”.</p>`
  },
  dialogue: {
    title: "Egy utazáson", scene: "Egy buszos kiránduláson beszélgetsz valakivel.",
    lines: [
      ["Tom", "Hi! I'm Tom. Where are you from?", "Szia! Tom vagyok. Honnan jöttél?"],
      ["Kati", "I'm from Hungary, from Budapest.", "Magyarországról, Budapestről."],
      ["Tom", "Oh, nice! Is she your friend?", "Ó, de jó! Ő a barátnőd?"],
      ["Kati", "Yes. She is Éva. She is Hungarian too.", "Igen. Ő Éva. Ő is magyar."],
      ["Kati", "Are you English, Tom?", "Te angol vagy, Tom?"],
      ["Tom", "No, I'm not. I'm from Ireland.", "Nem, nem vagyok. Írországból jöttem."],
      ["Kati", "Sorry, I speak a little English.", "Bocsánat, csak egy kicsit beszélek angolul."],
      ["Tom", "No problem! Your English is good.", "Semmi gond! Jó az angolod."]
    ]
  },
  drills: [
    ["She ___ my friend.", ["is", "am", "are"], "Ő a barátnőm.", "he / she / it után <b>is</b> jön."],
    ["We ___ from Hungary.", ["are", "is", "am"], "Magyarországról jöttünk.", "we / you / they után <b>are</b> jön."],
    ["___ you English?", ["Are", "Is", "Am"], "Angol vagy?", "Kérdésben az ige kerül előre: You are → <b>Are</b> you…?"],
    ["He ___ English. He is Irish.", ["isn't", "aren't", "am not"], "Ő nem angol. Ír.", "he után: is not = <b>isn't</b>."],
    ["I'm ___ Hungary.", ["from", "in", "at"], "Magyarországról jöttem.", "<b>from</b> = -ból, -ből, -ról, -ről. Angolul a rag helyett külön szó áll a főnév előtt."],
    ["Peter is a man. ___ is my friend.", ["He", "She", "It"], "Péter férfi. Ő a barátom.", "Férfira: <b>he</b>, nőre: <b>she</b>, tárgyra, állatra: <b>it</b>."],
    ["Anna and Peter ___ my friends.", ["are", "is", "am"], "Anna és Péter a barátaim.", "Két ember = ők (they) → <b>are</b>."]
  ]
});

COURSE.units.push({
  id: 4, title: "A család", en: "My family",
  goal: "Be tudod mutatni a családodat, és el tudod mondani, kinek mi a neve.",
  words: [
    ["family", "család", "femili", "👨‍👩‍👧‍👦"],
    ["mother", "anya", "madhö", "👩"],
    ["father", "apa", "fádhö", "👨"],
    ["parents", "szülők", "peörentsz", "👫"],
    ["son", "fia (valakinek), fiúgyermek", "szan", "👦"],
    ["daughter", "lánya (valakinek), lánygyermek", "dótö", "👧"],
    ["child / children", "gyerek / gyerekek", "csájld / csildren", "🧒"],
    ["wife", "feleség", "wájf", "👰"],
    ["husband", "férj", "hazbend", "🤵"],
    ["brother", "fiútestvér (báty, öcs)", "bradhö", "👱‍♂️"],
    ["sister", "lánytestvér (nővér, húg)", "szisztö", "👱‍♀️"],
    ["grandchild", "unoka", "grencsájld", "👶"],
    ["married", "házas", "merid", "💍"],
    ["have", "van neki (birtokol)", "hev", "🤲"],
    ["this", "ez", "dhisz", "👉"]
  ],
  phrases: [
    ["I have two children.", "Két gyerekem van.", "áj hev tú csildren"],
    ["I have a son and a daughter.", "Van egy fiam és egy lányom.", "áj hev ö szan end ö dótö"],
    ["This is my wife.", "Ő a feleségem. (bemutatáskor)", "dhisz iz máj wájf"],
    ["Are you married?", "Házas vagy?", "á jú merid"],
    ["Yes, I'm married.", "Igen, házas vagyok.", "jesz, ájm merid"],
    ["Do you have children?", "Van gyereked?", "du jú hev csildren"],
    ["Her name is Éva.", "Őt Évának hívják. (nőről)", "hö nejm iz éva"],
    ["His name is Bence.", "Őt Bencének hívják. (férfiról)", "hiz nejm iz bence"]
  ],
  grammar: {
    t: "„Van nekem” = I have, és a birtokos szavak",
    h: `<p>A magyarban azt mondjuk: „<b>nekem van</b> egy fiam”. Az angolban erre külön ige van: <b>have</b> (birtokolni).</p>
[[I have a son.|Van egy fiam.]]
[[You have a nice family.|Szép családod van.]]
[[We have three grandchildren.|Három unokánk van.]]
<p><b>Kinek a …? – a birtokos szavak.</b> A magyar a szó végére tesz ragot (fia<b>m</b>, fia<b>d</b>), az angol <b>a szó elé tesz egy külön szót</b>:</p>
<table class="g"><tr><th>Angol</th><th>Magyar</th><th>Példa</th></tr>
<tr><td>my</td><td>az én …-m</td><td>my son = a fiam</td></tr>
<tr><td>your</td><td>a te …-d</td><td>your son = a fiad</td></tr>
<tr><td>his</td><td>az ő …-a (férfié)</td><td>his son = az ő fia (a férfié)</td></tr>
<tr><td>her</td><td>az ő …-a (nőé)</td><td>her son = az ő fia (a nőé)</td></tr>
<tr><td>our</td><td>a mi …-nk</td><td>our son = a fiunk</td></tr>
<tr><td>their</td><td>az ő …-uk</td><td>their son = a fiuk</td></tr></table>
<p>👉 <b>Kinek a neve?</b> Névvel: <b>'s</b> a név végén. [[Anna's husband|Anna férje]]</p>
<p>👉 <b>Többes szám:</b> általában <b>-s</b> a végén (one sister → two sisters). Kivétel: one child → two <b>children</b>.</p>`
  },
  tip: {
    t: "Kiejtés: mother, father, brother – a zöngés „dh”",
    h: `<p>A <b>mother, father, brother, this</b> szavakban a „th” <b>zöngés</b>: nyelvhegy a fogak közé, és közben „zümmögj” (rezegjen a torkod).</p>
[[mother|anya]]
[[brother|fiútestvér]]
[[This is my brother.|Ő a fiútestvérem.]]
<p>👉 A szó végi <b>-er</b>-t a brit angolban nem „er”-nek ejtjük, hanem egy gyenge [ö]-nek: mother [madhö], sister [szisztö]. Az „r” nem hallatszik.</p>
<p>👉 <b>Ne olvass betű szerint!</b> A „daughter” [dótö] szóban a „gh” néma.</p>`
  },
  dialogue: {
    title: "Fényképek a telefonon", scene: "Egy ismerősöd családi képeket mutat.",
    lines: [
      ["Mark", "Do you have children, Anna?", "Van gyereked, Anna?"],
      ["Anna", "Yes, I have a son and a daughter.", "Igen, van egy fiam és egy lányom."],
      ["Mark", "What are their names?", "Hogy hívják őket?"],
      ["Anna", "My son's name is Bence, and my daughter's name is Lili.", "A fiamat Bencének, a lányomat Lilinek hívják."],
      ["Mark", "How old are they?", "Hány évesek?"],
      ["Anna", "Bence is twenty and Lili is sixteen.", "Bence húsz, Lili tizenhat éves."],
      ["Mark", "Are you married?", "Házas vagy?"],
      ["Anna", "Yes. This is my husband. His name is Gábor.", "Igen. Ő a férjem. Gábornak hívják."]
    ]
  },
  drills: [
    ["I ___ two children.", ["have", "am", "is"], "Két gyerekem van.", "„Nekem van” = <b>I have</b>. A „vagyok” (am) itt rossz."],
    ["This is ___ wife.", ["my", "I", "me"], "Ő a feleségem.", "<b>my</b> = az én …-m. Mindig a főnév előtt áll."],
    ["Éva is my sister. ___ name is Éva.", ["Her", "His", "My"], "Ő a nővérem. Évának hívják.", "Nőről beszélünk → <b>her</b> (az ő …-a)."],
    ["Bence is my son. ___ name is Bence.", ["His", "Her", "Your"], "Ő a fiam. Bencének hívják.", "Férfiről beszélünk → <b>his</b>."],
    ["one child, two ___", ["children", "childs", "childes"], "egy gyerek, két gyerek", "A child rendhagyó: többes száma <b>children</b>."],
    ["___ you married?", ["Are", "Do", "Is"], "Házas vagy?", "married = házas, ez állapot → a „to be” igével kérdezünk: <b>Are</b> you married?"]
  ]
});

COURSE.units.push({
  id: 5, title: "Tárgyak és színek", en: "What's this?",
  goal: "Meg tudod nevezni a mindennapi tárgyakat és színeket, és meg tudod kérdezni, hol van valami.",
  words: [
    ["phone", "telefon", "foun", "📱"],
    ["key", "kulcs", "kí", "🔑"],
    ["bag", "táska", "beg", "👜"],
    ["book", "könyv", "buk", "📕"],
    ["glasses", "szemüveg", "glásziz", "👓"],
    ["car", "autó", "ká", "🚗"],
    ["house", "ház", "hausz", "🏠"],
    ["table", "asztal", "tejbl", "🪑"],
    ["chair", "szék", "cseö", "💺"],
    ["door", "ajtó", "dó", "🚪"],
    ["red", "piros", "red", "🔴"],
    ["blue", "kék", "blú", "🔵"],
    ["green", "zöld", "grín", "🟢"],
    ["black", "fekete", "blek", "⚫"],
    ["white", "fehér", "wájt", "⚪"],
    ["big", "nagy", "big", "🐘"],
    ["small", "kicsi", "szmól", "🐭"]
  ],
  phrases: [
    ["What's this?", "Mi ez?", "wotsz dhisz"],
    ["It's a key.", "Ez egy kulcs.", "itsz ö kí"],
    ["Where is my phone?", "Hol van a telefonom?", "weör iz máj foun"],
    ["It's on the table.", "Az asztalon van.", "itsz on dhö tejbl"],
    ["These are my glasses.", "Ez az én szemüvegem. (szó szerint: ezek)", "dhíz á máj glásziz"],
    ["Is this your bag?", "Ez a te táskád?", "iz dhisz jor beg"],
    ["My car is red.", "Az autóm piros.", "máj ká iz red"],
    ["It's a big house.", "Ez egy nagy ház.", "itsz ö big hausz"]
  ],
  grammar: {
    t: "a / an, the, this / that, és a melléknév",
    h: `<p><b>a / an = egy.</b> Magánhangzóval <i>kezdődő hang</i> előtt <b>an</b>, egyébként <b>a</b>.</p>
[[a key|egy kulcs]]
[[an apple|egy alma]]
[[an orange bag|egy narancssárga táska]]
<p><b>the = a, az</b> (amikor tudjuk, melyikről van szó). [[the door|az ajtó (az az egy, amiről beszélünk)]]</p>
<p>👉 Magyarul: „Tanár vagyok”. Angolul a foglalkozás elé is kell az „a”: I'm <b>a</b> teacher. (Ezt a 10. leckében gyakoroljuk.)</p>
<p><b>Ez / az:</b></p>
<table class="g"><tr><th></th><th>közel (ez)</th><th>távol (az)</th></tr>
<tr><td>egy dolog</td><td>this</td><td>that</td></tr>
<tr><td>több dolog</td><td>these</td><td>those</td></tr></table>
<p><b>A melléknév nem változik</b>, és mindig a főnév előtt áll – mint a magyarban:</p>
[[a red car|egy piros autó]]
[[two red cars|két piros autó (NEM: reds)]]
<p>👉 A <b>glasses</b> (szemüveg) angolul mindig többes számú: These <b>are</b> my glasses.</p>`
  },
  tip: {
    t: "Kiejtés: írás ≠ kiejtés",
    h: `<p>A magyar szinte úgy hangzik, ahogy írjuk. Az angol nem! Ezért <b>soha ne olvasd magyarosan</b> az angol szavakat – mindig először hallgasd meg.</p>
[[house|ház – [hausz], nem „house”]]
[[car|autó – [ká], a brit angolban az r nem hallatszik]]
[[white|fehér – [wájt], a h néma]]
<p>👉 A szó végi <b>-s</b> néha [sz], néha [z]: books [buksz], keys [kíz]. Ha bizonytalan vagy, hallgasd meg.</p>
<p>👉 Az <b>a</b> (egy) szót gyorsan és gyengén ejtjük, mint egy elharapott [ö]: a key [ö kí].</p>`
  },
  dialogue: {
    title: "Hol a telefonom?", scene: "Otthon indulás előtt keresgélsz.",
    lines: [
      ["Kati", "Where is my phone?", "Hol van a telefonom?"],
      ["Gábor", "Is this your phone? It's black.", "Ez a te telefonod? Fekete."],
      ["Kati", "No, my phone is white.", "Nem, az én telefonom fehér."],
      ["Gábor", "Oh, look! It's on the chair.", "Ó, nézd! A széken van."],
      ["Kati", "Yes! Thank you. And where are my glasses?", "Igen! Köszi. És hol a szemüvegem?"],
      ["Gábor", "They're on your head!", "A fejeden van!"]
    ]
  },
  drills: [
    ["It's ___ apple.", ["an", "a", "the"], "Ez egy alma.", "Magánhangzóval kezdődő szó előtt <b>an</b>: an apple."],
    ["It's ___ key.", ["a", "an", "two"], "Ez egy kulcs.", "Mássalhangzó előtt <b>a</b>: a key."],
    ["___ are my keys.", ["These", "This", "It"], "Ezek a kulcsaim.", "Több dolog, közel → <b>these</b>."],
    ["My car is ___.", ["red", "a red", "reds"], "Az autóm piros.", "A melléknév önmagában áll, nem kap „a”-t és nem kap -s-t."],
    ["two big ___", ["houses", "house", "a houses"], "két nagy ház", "Többes szám: <b>-s</b> a főnév végén. A melléknév (big) nem változik."],
    ["Where ___ my glasses?", ["are", "is", "am"], "Hol a szemüvegem?", "A glasses angolul többes számú → <b>are</b>."]
  ]
});

COURSE.units.push({
  id: 6, title: "Kávézóban", en: "At the café",
  goal: "Tudsz rendelni egy kávézóban vagy étteremben, és kérni a számlát.",
  words: [
    ["coffee", "kávé", "kofi", "☕"],
    ["tea", "tea", "tí", "🍵"],
    ["water", "víz", "wótö", "💧"],
    ["milk", "tej", "milk", "🥛"],
    ["sugar", "cukor", "sugö", "🍬"],
    ["bread", "kenyér", "bred", "🍞"],
    ["cheese", "sajt", "csíz", "🧀"],
    ["sandwich", "szendvics", "szendwics", "🥪"],
    ["cake", "sütemény, torta", "kejk", "🍰"],
    ["beer", "sör", "bió", "🍺"],
    ["wine", "bor", "wájn", "🍷"],
    ["juice", "gyümölcslé", "dzsúsz", "🧃"],
    ["breakfast", "reggeli", "brekfeszt", "🍳"],
    ["hot", "forró, meleg", "hot", "🔥"],
    ["cold", "hideg", "kould", "🧊"],
    ["menu", "étlap", "menjú", "📋"],
    ["bill", "számla", "bil", "🧾"]
  ],
  phrases: [
    ["I'd like a coffee, please.", "Egy kávét kérek.", "ájd lájk ö kofi, plíz"],
    ["Can I have the menu, please?", "Megkaphatnám az étlapot?", "ken áj hev dhö menjú, plíz"],
    ["A glass of water, please.", "Egy pohár vizet kérek.", "ö glász öv wótö, plíz"],
    ["With milk, please.", "Tejjel, kérem.", "widh milk, plíz"],
    ["Without sugar.", "Cukor nélkül.", "widhaut sugö"],
    ["Anything else?", "Még valamit?", "enithing elsz"],
    ["No, thank you. That's all.", "Nem, köszönöm. Ennyi.", "nou, thenk jú. dhetsz ól"],
    ["The bill, please.", "A számlát kérem.", "dhö bil, plíz"]
  ],
  grammar: {
    t: "Udvarias kérés: I'd like… / Can I have…?",
    h: `<p>Kéréskor az angolok nagyon udvariasak. A „kérek egy kávét” angolul legtermészetesebben így hangzik:</p>
[[I'd like a coffee, please.|Szeretnék egy kávét. (I'd like = I would like = szeretnék)]]
[[Can I have a tea, please?|Kaphatok egy teát?]]
<p>⚠️ Az „I want a coffee” (akarok egy kávét) nyelvtanilag helyes, de <b>nyersnek, udvariatlannak hangzik</b>. Inkább: I'd like…</p>
<p>👉 A <b>please</b> szinte minden kérés végére odakerül.</p>
<p><b>Megszámlálható és megszámlálhatatlan:</b> a vizet, tejet, cukrot nem darabra mérjük. Ilyenkor „egy” helyett <b>some</b> (egy kis, némi), vagy adag + <b>of</b>:</p>
[[some water|egy kis víz]]
[[a glass of water|egy pohár víz]]
[[a cup of tea|egy csésze tea]]
<p>👉 Kávézóban viszont a „a coffee”, „two teas” is teljesen bevett – ilyenkor adagot értünk rajta.</p>`
  },
  tip: {
    t: "Kiejtés: water és wine – brit és amerikai",
    h: `<p>A <b>water</b> a brit angolban [wótö], az amerikaiban inkább [wádör]. Mindkettő helyes – a lényeg, hogy következetes legyél. A program alapból brit kiejtést használ (Beállításokban átállíthatod).</p>
[[water|víz]]
<p>👉 <b>wine vs. vine:</b> a wine [wájn] = bor, a vine [vájn] = szőlőtőke. Ha „v”-t mondasz, szőlőtőkét kérsz! 🍇 Csücsörítsd az ajkad: w!</p>
[[wine|bor]]
<p>👉 <b>I'd like</b> [ájd lájk]: a „d” alig hallatszik, de ott van.</p>`
  },
  dialogue: {
    title: "Egy kávézóban", scene: "Reggel beülsz egy kávézóba Londonban.",
    lines: [
      ["Waiter", "Good morning! What would you like?", "Jó reggelt! Mit parancsol?"],
      ["Customer", "I'd like a coffee, please.", "Egy kávét kérek."],
      ["Waiter", "With milk?", "Tejjel?"],
      ["Customer", "Yes, with milk, but without sugar.", "Igen, tejjel, de cukor nélkül."],
      ["Waiter", "Anything else?", "Még valamit?"],
      ["Customer", "A cheese sandwich, please.", "Egy sajtos szendvicset kérek."],
      ["Waiter", "Here you are.", "Tessék."],
      ["Customer", "Thank you. The bill, please.", "Köszönöm. A számlát kérem."]
    ]
  },
  drills: [
    ["I'd ___ a tea, please.", ["like", "want to", "liking"], "Egy teát kérek.", "I'd like = szeretnék. Ez egy kész, egyben megtanulandó forma."],
    ["___ I have the menu, please?", ["Can", "Do", "Am"], "Megkaphatnám az étlapot?", "Can I have…? = Kaphatok…?"],
    ["coffee ___ milk", ["with", "without of", "of"], "kávé tejjel", "<b>with</b> = -val, -vel. <b>without</b> = nélkül."],
    ["a glass ___ water", ["of", "with", "from"], "egy pohár víz", "Adag + <b>of</b>: a glass of, a cup of."],
    ["I'd like ___ water.", ["some", "a", "an"], "Kérek egy kis vizet.", "A víz megszámlálhatatlan → <b>some</b> water (vagy: a glass of water)."],
    ["The ___, please. (fizetéskor)", ["bill", "menu", "breakfast"], "A számlát kérem.", "bill = számla (Amerikában: check)."]
  ]
});

COURSE.units.push({
  id: 7, title: "Vásárlás és árak", en: "How much is it?",
  goal: "Tudsz számolni 100-ig, megkérdezni az árat, és fizetni egy boltban.",
  words: [
    ["thirty", "harminc", "thőti", "3️⃣0️⃣"],
    ["forty", "negyven", "fóti", "4️⃣0️⃣"],
    ["sixty", "hatvan", "szikszti", "6️⃣0️⃣"],
    ["seventy", "hetven", "szevnti", "7️⃣0️⃣"],
    ["eighty", "nyolcvan", "ejti", "8️⃣0️⃣"],
    ["ninety", "kilencven", "nájnti", "9️⃣0️⃣"],
    ["a hundred", "száz", "ö handred", "💯"],
    ["euro", "euró", "júrou", "💶"],
    ["price", "ár", "prájsz", "🏷️"],
    ["cheap", "olcsó", "csíp", "👍"],
    ["expensive", "drága", "ikszpenszív", "💎"],
    ["shop", "bolt, üzlet", "sop", "🏪"],
    ["buy", "vesz, vásárol", "báj", "🛍️"],
    ["pay", "fizet", "pej", "💳"],
    ["card", "kártya", "kád", "💳"],
    ["cash", "készpénz", "kes", "💵"],
    ["money", "pénz", "mani", "💰"]
  ],
  phrases: [
    ["Excuse me.", "Elnézést. (megszólításkor)", "ikszkjúz mí"],
    ["How much is it?", "Mennyibe kerül?", "hau macs iz it"],
    ["It's twenty euros.", "Húsz euró.", "itsz twenti júrouz"],
    ["That's expensive!", "Ez drága!", "dhetsz ikszpenszív"],
    ["Can I pay by card?", "Fizethetek kártyával?", "ken áj pej báj kád"],
    ["I'm just looking.", "Csak nézelődöm.", "ájm dzsaszt luking"],
    ["I'll take it.", "Megveszem.", "ájl tejk it"],
    ["Here you are.", "Tessék. (átadáskor)", "hiör jú á"]
  ],
  grammar: {
    t: "Számok 20–100 és az árak",
    h: `<p>A tízesek végén <b>-ty</b> [ti] van, és <b>a hangsúly az elején</b>: <b>THIR</b>ty, <b>FOR</b>ty, <b>FIF</b>ty.</p>
<p>Összetett számok: tízes + kötőjel + egyes, pont mint a magyarban:</p>
[[twenty-one|21]]
[[thirty-five|35]]
[[ninety-nine|99]]
[[a hundred|100 (vagy: one hundred)]]
<p><b>Árak:</b> a tizedes részt általában külön számként mondjuk:</p>
[[It's five fifty.|5,50 (öt ötven)]]
[[It's twelve euros.|12 euró]]
<p><b>How much…? / How many…?</b></p>
[[How much is it?|Mennyibe kerül? (ár, mennyiség)]]
[[How many children do you have?|Hány gyereked van? (darab)]]`
  },
  tip: {
    t: "Hallás: fifteen vagy fifty? – a hangsúly dönt",
    h: `<p>A legnagyobb csapda vásárláskor: a <b>-teen</b> (13–19) és a <b>-ty</b> (30, 40…) nagyon hasonlít. A különbség a <b>hangsúly</b>:</p>
[[fifteen|15 – a végén erős: fif-TEEN]]
[[fifty|50 – az elején erős: FIF-ty]]
[[thirteen|13 – thir-TEEN]]
[[thirty|30 – THIR-ty]]
<p>🎯 Ha nem vagy biztos benne, kérdezz vissza bátran: <b>„Fifteen or fifty?”</b> – vagy kérd meg, hogy írja le: <b>„Can you write it, please?”</b></p>
<p>👉 A <b>forty</b> (40) írásában nincs „u”, pedig a four (4) szóban van!</p>`
  },
  dialogue: {
    title: "Egy ajándékboltban", scene: "Nyaraláson ajándékot keresel.",
    lines: [
      ["Customer", "Excuse me, how much is this bag?", "Elnézést, mennyibe kerül ez a táska?"],
      ["Assistant", "It's forty euros.", "Negyven euró."],
      ["Customer", "Forty? That's expensive. And this one?", "Negyven? Az drága. És ez?"],
      ["Assistant", "That one is fourteen euros.", "Az tizennégy euró."],
      ["Customer", "Fourteen? OK, I'll take it. Can I pay by card?", "Tizennégy? Rendben, megveszem. Fizethetek kártyával?"],
      ["Assistant", "Yes, of course. Here you are.", "Igen, persze. Tessék."],
      ["Customer", "Thank you. Goodbye!", "Köszönöm. Viszontlátásra!"]
    ]
  },
  drills: [
    ["Twenty plus twenty is ___.", ["forty", "fourteen", "four"], "Húsz meg húsz az ___.", "20 + 20 = 40 → forty (nem fourteen, az 14)."],
    ["Ten plus five is ___.", ["fifteen", "fifty", "five"], "Tíz meg öt az ___.", "10 + 5 = 15 → fif<b>TEEN</b>. A fifty 50."],
    ["How ___ is it?", ["much", "many", "old"], "Mennyibe kerül?", "Árnál: How <b>much</b>…?"],
    ["Can I pay ___ card?", ["by", "with the", "on"], "Fizethetek kártyával?", "Fizetésnél: pay <b>by</b> card. (De: pay <b>in</b> cash = készpénzzel.)"],
    ["I'm just ___.", ["looking", "look", "see"], "Csak nézelődöm.", "Kész mondat: I'm just looking. Boltban nagyon hasznos!"],
    ["Ninety plus nine is ___.", ["ninety-nine", "nineteen-nine", "nine-ninety"], "Kilencven meg kilenc az ___.", "99 = ninety-nine: tízes + kötőjel + egyes."]
  ]
});

COURSE.units.push({
  id: 8, title: "A napom", en: "My day",
  goal: "El tudod mondani, mit csinálsz általában egy nap, mit szeretsz és mit nem.",
  words: [
    ["get up", "felkel", "get ap", "⏰"],
    ["work", "dolgozik; munka", "wők", "💼"],
    ["eat", "eszik", "ít", "🍽️"],
    ["drink", "iszik", "drink", "🥤"],
    ["sleep", "alszik", "szlíp", "😴"],
    ["go", "megy", "gou", "🚶"],
    ["walk", "sétál", "wók", "🚶‍♀️"],
    ["read", "olvas", "ríd", "📖"],
    ["cook", "főz", "kuk", "🍲"],
    ["watch TV", "tévét néz", "wocs tíví", "📺"],
    ["live", "él, lakik", "liv", "🏡"],
    ["like", "szeret, kedvel", "lájk", "❤️"],
    ["every day", "minden nap", "evri dej", "📅"],
    ["morning", "reggel, délelőtt", "móning", "🌄"],
    ["evening", "este", "ívning", "🌙"],
    ["at home", "otthon", "et houm", "🏠"]
  ],
  phrases: [
    ["I get up at six.", "Hatkor kelek.", "áj get ap et sziksz"],
    ["I work in an office.", "Irodában dolgozom.", "áj wők in en ofisz"],
    ["I live in Budapest.", "Budapesten élek.", "áj liv in budapeszt"],
    ["I like coffee.", "Szeretem a kávét.", "áj lájk kofi"],
    ["I don't like tea.", "Nem szeretem a teát.", "áj dount lájk tí"],
    ["Do you work?", "Dolgozol?", "du jú wők"],
    ["Yes, I do. / No, I don't.", "Igen. / Nem.", "jesz, áj du / nou, áj dount"],
    ["We watch TV in the evening.", "Este tévézünk.", "wí wocs tíví in dhi ívning"]
  ],
  grammar: {
    t: "Egyszerű jelen idő (szokások): I work, I don't work, Do you work?",
    h: `<p>Amit <b>rendszeresen, általában</b> csinálsz, azt egyszerű jelen időben mondod (Present Simple). Jó hír: az ige alakja <b>I, you, we, they</b> esetén ugyanaz – nem kell ragozni!</p>
<table class="g"><tr><th>Angol</th><th>Magyar</th></tr>
<tr><td>I work</td><td>dolgozom</td></tr><tr><td>you work</td><td>dolgozol</td></tr>
<tr><td>we work</td><td>dolgozunk</td></tr><tr><td>they work</td><td>dolgoznak</td></tr></table>
<p>👉 Mivel az ige nem változik, <b>az alany (I, you, we…) mindig kell</b>. Magyarul elég: „Dolgozom.” Angolul: „<b>I</b> work.”</p>
<p><b>Tagadás:</b> don't + ige</p>
[[I don't like tea.|Nem szeretem a teát.]]
[[We don't work on Sunday.|Vasárnap nem dolgozunk.]]
<p><b>Kérdés:</b> Do + alany + ige?</p>
[[Do you like coffee?|Szereted a kávét?]]
[[Do they live in Budapest?|Budapesten élnek?]]
<p><b>Rövid válasz</b> (az angolok nem csak „yes”-t mondanak):</p>
[[Yes, I do.|Igen.]]
[[No, I don't.|Nem.]]`
  },
  tip: {
    t: "Kiejtés: work vagy walk?",
    h: `<p>Ez a két szó egy magyar fülnek nagyon hasonló, pedig mást jelent:</p>
[[work|dolgozik – [wők], mint egy hosszú „ő”]]
[[walk|sétál – [wók], hosszú „ó”, az „l” néma!]]
<p>👉 A <b>don't</b> kiejtése [dount], nem „dont”. A „do” pedig [du].</p>
[[I don't know.|Nem tudom.]]
<p>👉 A „the” a magánhangzóval kezdődő szó előtt [dhi], egyébként [dhö]: in <b>the</b> evening [in dhi ívning].</p>`
  },
  dialogue: {
    title: "Milyen egy napod?", scene: "Egy új szomszéddal beszélgetsz.",
    lines: [
      ["Neighbour", "When do you get up?", "Mikor kelsz?"],
      ["Zsuzsa", "I get up at six. I work in a shop.", "Hatkor kelek. Egy boltban dolgozom."],
      ["Neighbour", "Do you like your job?", "Szereted a munkádat?"],
      ["Zsuzsa", "Yes, I do. And you? Do you work?", "Igen. És te? Dolgozol?"],
      ["Neighbour", "Yes, I work at home.", "Igen, otthon dolgozom."],
      ["Zsuzsa", "And in the evening?", "És este?"],
      ["Neighbour", "In the evening I cook, and we watch TV.", "Este főzök, és tévézünk."],
      ["Zsuzsa", "Me too! I like a quiet evening.", "Én is! Szeretem a nyugodt estéket."]
    ]
  },
  drills: [
    ["I ___ in Budapest.", ["live", "lives", "living"], "Budapesten élek.", "I után az ige alapalakja áll: I <b>live</b>."],
    ["___ you like coffee?", ["Do", "Are", "Is"], "Szereted a kávét?", "Egyszerű jelen időben a kérdés: <b>Do</b> you…?"],
    ["I ___ like tea.", ["don't", "not", "am not"], "Nem szeretem a teát.", "Tagadás: <b>don't</b> + ige. Az „I not like” rossz."],
    ["We ___ TV in the evening.", ["watch", "watches", "are watch"], "Este tévézünk.", "We után alapalak: we <b>watch</b>."],
    ["Do you work? – Yes, I ___.", ["do", "work", "am"], "Dolgozol? – Igen.", "Rövid válasz: Yes, I <b>do</b>. / No, I don't."],
    ["I get up ___ six.", ["at", "in", "on"], "Hatkor kelek.", "Időpont (óra) előtt: <b>at</b> six, at 7 o'clock."]
  ]
});
