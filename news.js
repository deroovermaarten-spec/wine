/*
 * MD projects — "Wat is er nieuw": what changed in the app, per day.
 *
 *  - Settings › App shows the list below, newest day first.
 *  - A day with `big` also gets a card once, the first time someone opens the app after that update.
 *    Closing the card (or opening the list in Settings) marks everything up to the newest day as seen.
 *  - "Seen" is kept on the profile, users/{uid}.newsSeen (a date), so it holds on every device and after
 *    the phone clears its storage. Someone without newsSeen starts from the day their account was made,
 *    so new people never get old news.
 *
 * Adding news: put a new day at the TOP of NEWS, in plain Dutch, written for the people using the app.
 * Several changes on one day go in the same entry. Only add `big` for something people should not miss.
 */
(() => {
  const NEWS = [
    {date: "2026-12-25",
      items: [
        "Met de feestdagen staat er bovenaan je kelder een feestelijk kaartje, met een tip voor de dag en per gang een fles uit je eigen kelder: om te klinken, bij het voorgerecht, het hoofdgerecht en het dessert. Tik op een fles om hem te openen, of op “Stel mijn feestmenu samen” voor een volledig menu. Het kaartje komt terug met Kerstmis, oud en nieuw, Valentijn, Pasen, Moederdag en Vaderdag.",
        "Zien wat je van wie kreeg: in je kelder staat een nieuwe filter 🎀 Gekregen. Die zet al je gekregen flessen per persoon op een rij, met bovenaan wie je de meeste flessen schonk. Tik op een fles om de wijn te bekijken.",
        "Bij Inzichten › Verborgen parels liep een lange wijnnaam buiten het kaartje, waardoor het hele scherm te breed werd. Lange namen worden nu netjes afgekort en de prijs en score blijven zichtbaar."
      ]},
    {date: "2026-12-24",
      items: [
        "Een fles cadeau gekregen? Zet bij het scannen of bewerken “🎁 Cadeau gekregen” aan en vul in van wie. In plaats van waar je hem kocht, zie je dan op de wijn “Cadeau van Jan”, en zoeken op een naam toont wat je van die persoon kreeg."
      ]},
    {date: "2026-12-21",
      items: [
        "Een fles cadeau geven: tik op ⋯ bij een wijn in je kelder en kies “Cadeau geven”. Vul in aan wie, wanneer en eventueel de gelegenheid. De fles gaat uit je kelder maar telt niet mee als gedronken. Al je cadeaus vind je terug bij de filter 🎁 Cadeaus, en zoeken op een naam toont wat je die persoon gaf."
      ]},
    {date: "2026-12-14",
      items: [
        "Op je telefoon zweeft de balk met Kelder, Verlanglijst, Geproefd en Inzichten nu als een afgeronde balk onderaan, en het tabblad waar je bent krijgt een zacht gekleurd vlak.",
        "Is er een nieuwe versie van de app, dan zie je weer bovenaan “Er is een nieuwe versie van de app” met de knop Vernieuwen, in plaats van dat de app ongemerkt wisselt. Zo verlies je nooit wat je aan het invullen was. De app opent ook sneller, want hij gebruikt wat al op je telefoon staat."
      ]},
    {date: "2026-12-10",
      items: [
        "Geef je een wijn sterren, dan blijft hij nu staan waar hij stond, in plaats van meteen naar zijn nieuwe plek in de lijst te springen. Wissel je van tabblad, filter of sortering, dan staat alles weer op volgorde."
      ]},
    {date: "2026-12-03",
      items: [
        "Nieuwe sfeer voor de koude dagen: Winter, met diep glühweinrood, dennengroen en een paar sneeuwvlokjes die traag naar beneden dwarrelen bovenaan het scherm. Kies hem bij Instellingen › App › Sfeer, overdag en ’s avonds."
      ]},
    {date: "2026-12-02",
      big: {icon: "glass", title: "Je kelder is rustiger", text: "Je wijnen staan nu hoger op het scherm. Een fles openen doe je door de wijn naar rechts te vegen of via ⋯ › Fles openen. Wijnen die op zijn, staan onderaan."},
      items: [
        "Kelder opent sneller met je wijnen: “Vraag het aan je kelder” is één invulregel, en de filters staan op één rij die je opzij veegt. Land, druif en sorteren zitten achter de knop “Filters”, met een getal als er iets aan staat. Lukt het weetje van de dag niet (bv. zonder internet), dan zie je geen foutmelding meer.",
        "Wijnen waarvan geen fles meer in huis is, staan onderaan je kelder onder “Op”, kleiner en wat lichter, met meteen een knop “Koop opnieuw”. Staat hij al op je verlanglijst, dan zie je dat.",
        "De knop “Niet geopend” op elke wijn is weg. Een fles openen doe je door de wijn naar rechts te vegen, via ⋯ › Fles openen of bij “Klaar om te drinken”. Staat er een fles open, dan zie je zoals voorheen “Geopend” met de datum.",
        "Wijnen zonder foto krijgen een flesje in de kleur van de wijn in plaats van een letter.",
        "Inzichten is overzichtelijker: bovenaan staan knoppen om meteen naar In je kelder, Na het openen, je wijnjaar, de kaart of Meer te springen, en elke kaart klapt dicht tot zijn titel. Tik op een titel om hem te openen; de app onthoudt wat je openzette.",
        "De knoppen die boven je lijst zweven (Scan, naar boven en het flesje) gaan even opzij terwijl je naar beneden scrolt, zodat ze niets bedekken. Scrol een klein beetje terug en ze zijn er weer.",
        "In Instellingen is “Leden mogen wijnen toevoegen en aanpassen” nu een gewone aan/uit-schakelaar."
      ]},
    {date: "2026-11-20",
      items: [
        "Op je verlanglijst zie je nu meteen welke wijnen iemand je tipte: ze dragen een goudkleurig kaartje met een cadeautje, bv. “Tip van Anna”. Ook in de compacte lijst. Wat je zelf toevoegde, heeft dat kaartje niet.",
        "Je verlanglijst heeft nu een zoekveld, vlak boven de filters. Typ een naam, domein, streek, druif of wie je de wijn tipte (bv. “Anna”). Hoofdletters en accenten maken niet uit: “cotes du rhone” vindt ook Côtes du Rhône. Met het kruisje wis je je zoekterm."
      ]},
    {date: "2026-11-19",
      items: [
        "Kreeg je een wijn getipt? Onder de boodschap bij die wijn staat nu “Reageer”. Je reactie gaat naar wie je tipte: die krijgt hem te zien zodra die de app opent. Wat je terugzei, blijft bij de tip staan.",
        "De balk onderaan is rustiger: Events heeft daar geen eigen knop meer. Je vindt je events nu bij Instellingen › Voor mij, waar je ook meteen een nieuw event maakt. Je volgende event blijft bovenaan in beeld, en “Naar event” bij een wijn werkt zoals voorheen."
      ]},
    {date: "2026-11-18",
      big: {icon: "glass", title: "Wijn gedronken op restaurant?", text: "Noteer hem in het nieuwe tabblad Geproefd: etiket, restaurant, je score en één zin. Hij telt niet mee in je kelder, maar je vindt hem altijd terug."},
      items: [
        "Nieuw: het tabblad Geproefd, voor wijnen die je op restaurant dronk. Tik op Scan en kies “Op restaurant”, of noteer zonder foto. Je vult het restaurant, de datum, je score en één zin in; het gerecht, de prijs op de kaart (per glas of fles) en met wie je aan tafel zat, mag erbij. Zonder bereik bewaar je gewoon: het etiket wordt herkend zodra je weer online bent.",
        "In Geproefd zie je je wijnen per bezoek of per restaurant, met je gemiddelde score en je beste fles. Onder “Wil ik kopen” staat wat je op restaurant 4 of 5 sterren gaf en nog niet in huis hebt; met één tik zet je hem op je verlanglijst.",
        "Heb je dezelfde wijn al in je kelder, dan zie je dat in Geproefd, en staat het restaurantmoment ook bij de proefmomenten van die fles. Restaurantwijnen tellen niet mee in je voorraad of je inzichten."
      ]},
    {date: "2026-11-15",
      items: [
        "Het notitieboekje in de compacte lijst staat nu bij elke wijn met een proefmoment, ook als je alleen een score of aroma's invulde en geen tekst schreef.",
        "Inzichten is wat korter: “Beter met de tijd?” is weg.",
        "Nieuw in Inzichten (nog in bèta): Jouw smaakprofiel. Een wolk met de smaken die terugkomen in de wijnen die je goed scoort, zoals vanille of perzik, en welke smaken vaker tegenvallen. Hoe meer wijnen je scoort, hoe beter het klopt. Aroma's die je zelf aantikt bij het proeven tellen dubbel.",
        "De gerechten bij een wijn staan nu dichtgeklapt: tik op “A tavola” om ze te zien. Zo staan je proefmomenten hoger op het scherm."
      ]},
    {date: "2026-11-14",
      items: [
        "Een fles die open staat, herken je nu meteen aan een half vol flesje naast de naam: in je kelder (beide weergaven) en bij Open flessen.",
        "Nieuw in je kelder: de knop Gedronken. Daar zie je elke fles die je opende of afboekte, per maand en de recentste eerst, met je score en proefnotitie. Tik op een fles om ze te bekijken en met “Terug naar Gedronken” sta je weer op dezelfde plek. Een topwijn die op is, zet je met Koop opnieuw meteen op je verlanglijst.",
        "Per ongeluk getikt? Na het openen van een fles, het aantikken dat een fles op is of het verhuizen van een wijn naar je kelder krijg je onderaan “Ongedaan maken”. De balk blijft nu 10 seconden staan, en zolang je hem aanraakt.",
        "Iets verkeerd aangetikt bij een fles? In Gedronken staat bij elke fles een potloodje, en bij een open fles in je kelder ook. Daarmee pas je de datum aan, zet je de fles op open of op, of zeg je dat je hem toch niet dronk, en dan gaat hij terug in je kelder. Een proefnotitie van een paar dagen na het openen hoort nu bij die fles en telt niet meer als een extra fles.",
        "In de compacte lijst zie je nu een notitieboekje met een wijnkring bij elke wijn waar je al een proefnotitie over schreef. Staat er een cijfertje bij, dan zijn het er meer. Hou je muis erop om je laatste notitie te lezen.",
        "Nieuw onder Instellingen › App: “Wat kan deze app?”, een overzicht van alles wat je wijnkelder kan. Bij een grote vernieuwing komt er telkens iets bij. Scrol je ver naar beneden in de instellingen, dan brengt een pijltje je weer naar boven."
      ]},
    {date: "2026-11-13",
      big: {icon: "spark", title: "Nieuwe inzichten", text: "Onder Inzichten zie je nu je kelder-DNA, wanneer je flessen op dronk zijn, waar je wijnen het best scoren, je verborgen parels en wat je opnieuw moet kopen."},
      items: [
        "Kelder-DNA: druiven die als zin zijn ingevuld (zoals “Voornamelijk Tempranillo met wat Garnacha”) staan nu bij de juiste druif in plaats van bij “Onbekend”. Is er echt geen druif ingevuld, dan zie je “Geen druif ingevuld” en toont de kelder precies die flessen. Die keuze staat ook in het druiven- en landenfilter.",
        "Inzichten › In je kelder: je kelder-DNA (één ring met een lijst: tik op een kleur voor de landen, op een land voor de druiven, en met “Toon deze wijnen” spring je naar die flessen), wanneer je flessen op dronk zijn per jaar, hoe lang je voorraad nog meegaat aan je drinktempo, en je jaargangen.",
        "Inzichten › Na het openen: een scorekaart per streek en kleur, je verborgen parels en tegenvallers (prijs tegenover score), Koop opnieuw voor topwijnen die op zijn, en of een wijn beter wordt als je hem meer dan eens proeft.",
        "In een gedeelde kelder zie je ook hoe vaak je het eens bent met de andere leden.",
        "De wereldkaart kleurt nu ook op je score: kies Aantal of Score.",
        "Elke tab onthoudt waar je was: ga je terug naar Inzichten, dan kom je op dezelfde plek uit. Tik je in Inzichten op een wijn, dan brengt “Terug naar Inzichten” (of de terugknop van je telefoon) je meteen terug.",
        "Tik je in Inzichten op een selectie, dan staat je kelder meteen bij die wijnen: de filter en de eerste fles zijn in beeld zonder te scrollen."
      ]},
    {date: "2026-11-12",
      big: {icon: "spark", title: "Blijf op de hoogte", text: "Vanaf nu lees je onder Instellingen › App wat er nieuw is in de app, per dag. Bij een grote vernieuwing krijg je, zoals nu, één keer dit kaartje."},
      items: [
        "Nieuw: “Wat is er nieuw” onder Instellingen › App, met per dag wat er veranderde.",
        "Bij grote vernieuwingen krijg je eenmalig een kaartje als je de app opent.",
        "Je eigen kelder krijgt bovenaan een eigen kleur. Zo zie je meteen of je in je eigen kelder of in een gedeelde kelder zit.",
        "Het weetje van de dag heeft een eigen lampje, half gevuld met rode wijn. Terwijl er een nieuw weetje wordt ingeschonken, klotst de wijn op en neer.",
        "De app telt voortaan hoe vaak hij gebruikt wordt, zodat de maker weet wat werkt. Dat zijn alleen tellingen: je wijnen, notities en e-mailadres blijven privé.",
        "Vragen stel je nu meteen op de eerste pagina, onder het weetje: “Vraag het aan je kelder” vervangt de tab Vraag en het blok “Wat drink ik vanavond?”. Typ bijvoorbeeld wat je vanavond eet. Met “Wissen” maak je het blok weer leeg."
      ]},
    {date: "2026-11-11",
      items: [
        "In een gedeelde kelder geeft elk lid nu een eigen score aan een wijn.",
        "Passen twee mensen tegelijk iets aan, dan gaat er niets meer verloren.",
        "Je profiel is beter afgeschermd: anderen zien alleen je naam.",
        "De slimme functies (etiket lezen, Vraag, het weetje) hebben een daglimiet per persoon."
      ]},
    {date: "2026-11-10",
      items: [
        "Bovenaan staat alles altijd op dezelfde plek, ook op de telefoon en bij een lege kelder.",
        "Een nieuwe kelder vier je met twee klinkende glazen en een “Schol!”.",
        "Datums volgen je eigen dag, ook als de app na middernacht weer opengaat."
      ]},
    {date: "2026-11-09",
      items: [
        "Raad een wijn aan aan iemand anders, met een persoonlijk berichtje. De wijn komt op hun verlanglijst.",
        "Sfeer: kies een van vijf zuiderse kleuren (Amalfi, Provence, Santorini, Toscane, Andalusië).",
        "De instellingen staan in drie tabs: Kelder, Voor mij en App.",
        "Een ronde Scan-knop, een ⋯-menu, ongedaan maken, inklapbare blokken en vegen in de lijst.",
        "Bij het scrollen zweeft er een fles bovenaan: tik erop om terug naar boven te gaan.",
        "Bij een proefmoment zie je de wijnen als kaarten of als lijst, en wie welke fles meebrengt."
      ]},
    {date: "2026-11-08",
      items: [
        "Herinneringen: een melding als een geopende fles op moet, of als wijnen binnenkort gedronken moeten worden. Je stelt ze in bij Instellingen › Voor mij.",
        "Jouw wijnjaar bij Inzichten: wat je dronk, je beste glas en wat nieuw was.",
        "De wijnlijst als kaarten of als compacte lijst.",
        "Zoeken zit achter het vergrootglas bovenaan.",
        "“Klaar om te drinken” toont alle wijnen in een lijst.",
        "Vlotter met een grote kelder."
      ]},
    {date: "2026-11-07",
      items: [
        "Plan een proefmoment en stel samen de wijnlijst op.",
        "Bovenaan zie je je volgende proefmoment, met een glas dat voller wordt naarmate het dichterbij komt.",
        "Op de telefoon staan de tabs onderaan, met de scanknop erboven.",
        "De instellingen zijn altijd één tik weg via het tandwiel.",
        "Nieuwe gebruikers krijgen een welkom."
      ]},
    {date: "2026-11-06",
      items: [
        "Mijn smaak: vul in wat je lekker vindt en filter erop.",
        "Een belletje toont welke wijnen anderen aan een gedeelde kelder toevoegden.",
        "Snel wisselen van kelder via de knop bovenaan.",
        "Schenkadvies, en offline een etiket later laten herkennen."
      ]},
    {date: "2026-11-05",
      items: ["Dag- en nachtmodus, met de knop bovenaan."]}
  ];
  // Before this list existed nobody had "seen" anything; start everyone from here, not from their first day.
  const START = "2026-11-11";
  const SHOW_DAYS = 5; // older days fold behind "Toon oudere"

  const cloud = window.mwCloud;
  const $ = id => document.getElementById(id);
  const latest = NEWS[0].date;
  let seen = latest, seenAtOpen = latest, open = false, all = false, ui = null;

  const css = `
.mwnews > summary{list-style:none;cursor:pointer}
.mwnews > summary::-webkit-details-marker{display:none}
.mwnews[open] .mwchev{transform:rotate(180deg)}
.mwnews:not([open]){gap:0}
.mwnews .mwhead small.new{color:var(--accent)}
.mwnday{display:flex;flex-direction:column;gap:4px;padding:10px 0;border-top:1px solid var(--line)}
.mwnday h4{margin:0;font-size:.82rem;font-weight:700;color:var(--muted);display:flex;align-items:center;gap:8px}
.mwnday h4 .tag{font-size:.68rem;font-weight:700;padding:1px 7px;border-radius:999px;background:var(--accent);color:var(--onaccent)}
.mwnday ul{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:3px}
.mwnday li{font-size:.86rem;color:var(--ink)}
.mwnday.unseen h4{color:var(--accent)}
.mwnews .link{align-self:flex-start}
#mwGear{position:relative}
#mwGear .mwndot{width:7px;height:7px;border-radius:50%;background:var(--accent);flex:none}
#mwGear .mwndot{position:absolute;top:4px;right:4px;box-shadow:0 0 0 2px var(--surface)}
#mwNewsCard .panel{gap:14px}
#mwNewsCard .mwnbig{display:flex;gap:12px;align-items:flex-start}
#mwNewsCard .mwnbig b{display:block;font:500 1.05rem var(--display);margin-bottom:2px}
#mwNewsCard .mwnbig p{margin:0;font-size:.9rem;color:var(--muted)}
#mwNewsCard .mwnicon{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent);flex:none}
#mwNewsCard .mwnicon .mwi{width:24px;height:24px}
#mwNewsCard .mwnicon{animation:mwnpop .6s .15s cubic-bezier(.3,1.6,.5,1) both}
@keyframes mwnpop{0%{opacity:0;transform:scale(.4) rotate(-10deg)}100%{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){#mwNewsCard .mwnicon{animation:none}}`;

  const fmt = d => new Date(d + "T12:00:00").toLocaleDateString("nl-BE", {weekday: "long", day: "numeric", month: "long"});
  const localDay = t => { const d = new Date(t); return isNaN(d) ? "" : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const unseen = () => NEWS.filter(n => n.date > seen);

  function markSeen(){
    if(seen >= latest) return;
    seen = latest;
    try{ localStorage.setItem("mw_news_" + cloud.me.uid, seen); }catch{}
    cloud.fs.doc("users/" + cloud.me.uid).set({newsSeen: seen}, {merge: true}).catch(() => {});
    paintDots();
  }

  // a small dot on the cog and on the App tab while there is news you have not looked at
  function paintDots(){
    const g = $("mwGear"); if(!g) return;
    const want = unseen().length > 0, has = g.querySelector(".mwndot");
    if(want && !has){ const d = document.createElement("span"); d.className = "mwndot"; d.setAttribute("aria-hidden", "true"); g.appendChild(d); g.setAttribute("aria-label", "Instellingen (nieuws)"); }
    if(!want && has){ has.remove(); g.setAttribute("aria-label", "Instellingen"); }
    cloud.redraw && cloud.redraw(); // the dot on the App tab
  }

  // Settings › App. Days that were new when you opened the list keep their "nieuw" tag until the app reloads.
  function settingsHtml(){
    if(!ui) return "";
    const fresh = unseen().length, days = all ? NEWS : NEWS.slice(0, SHOW_DAYS);
    return `<details class="mwsec mwnews" id="mwNews"${open ? " open" : ""}>
      <summary>${ui.head("spark", "Wat is er nieuw", `${fresh ? `<small class="new">${fresh} ${fresh === 1 ? "update" : "updates"}</small>` : `<small>${fmt(latest).replace(/^\S+ /, "")}</small>`}<svg class="mwi mwchev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`)}</summary>
      ${days.map(n => `<div class="mwnday${n.date > seenAtOpen ? " unseen" : ""}"><h4>${ui.esc(fmt(n.date))}${n.date > seenAtOpen ? `<span class="tag">nieuw</span>` : ""}</h4>
        <ul>${n.items.map(i => `<li>${ui.esc(i)}</li>`).join("")}</ul></div>`).join("")}
      ${!all && NEWS.length > SHOW_DAYS ? `<button class="link" type="button" data-news="all">Toon oudere</button>` : ""}
    </details>`;
  }
  // The card, once, for days marked big that you have not seen yet.
  function showCard(){
    const big = unseen().filter(n => n.big);
    if(!big.length || $("mwNewsCard")) return;
    const sh = document.createElement("div"); sh.className = "sheet"; sh.id = "mwNewsCard";
    sh.innerHTML = `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="mwNewsTitle">
      <div><span class="eyebrow">Nieuw in de app</span><h2 id="mwNewsTitle">${big.length === 1 ? ui.esc(big[0].big.title) : "Er is weer wat bijgekomen"}</h2></div>
      ${big.map(n => `<div class="mwnbig"><span class="mwnicon">${ui.ico(n.big.icon || "spark")}</span><div>${big.length > 1 ? `<b>${ui.esc(n.big.title)}</b>` : ""}<p>${ui.esc(n.big.text)}</p></div></div>`).join("")}
      <div class="actions"><button class="btn ghost" type="button" id="mwNewsMore">Alles wat nieuw is</button><button class="btn" type="button" id="mwNewsOk">Top, gezien</button></div></div>`;
    document.body.appendChild(sh);
    const close = () => { sh.remove(); document.removeEventListener("keydown", onKey); markSeen(); };
    const onKey = e => { if(e.key === "Escape") close(); };
    $("mwNewsOk").onclick = close;
    $("mwNewsMore").onclick = () => { seenAtOpen = seen; close(); open = true; cloud.openSettings && cloud.openSettings("app"); };
    sh.addEventListener("click", e => { if(e.target === sh) close(); });
    document.addEventListener("keydown", onKey);
    $("mwNewsOk").focus();
  }

  // Wait until the welcome or a cheer is gone, so cards never pile up.
  function whenCalm(fn, tries = 0){
    if(tries < 20 && (document.querySelector(".sheet:not([hidden])") || document.querySelector(".mwcheer"))) return setTimeout(() => whenCalm(fn, tries + 1), 1000);
    fn();
  }

  window.mwNews = {settingsHtml, list: NEWS, unread: () => !!ui && unseen().length > 0};
  if(!cloud) return;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  // the list remembers whether it is open while Settings redraws; opening it counts as reading it
  document.addEventListener("toggle", e => {
    if(e.target.id !== "mwNews") return;
    open = e.target.open;
    if(open && seen < latest){ seenAtOpen = seen; markSeen(); }
  }, true);
  document.addEventListener("click", e => {
    if(e.target.closest("[data-news='all']")){ all = true; cloud.redraw && cloud.redraw(); }
  });

  cloud.ready.then(() => {
    ui = cloud.ui;
    const prof = cloud.profile || {};
    let local = ""; try{ local = localStorage.getItem("mw_news_" + cloud.me.uid) || ""; }catch{}
    const since = localDay(firebase.auth().currentUser?.metadata?.creationTime);
    // newest of: what the profile says, what this phone says, and where this person started
    seen = [prof.newsSeen || "", local, since, START].sort().pop();
    seenAtOpen = seen;
    paintDots();
    setTimeout(() => whenCalm(showCard), 1200);
  });
})();
