(() => {
"use strict";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
if (reduce) document.documentElement.classList.add("rm");

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- i18n: EN/IT. The English markup is the source of truth: it is captured from the DOM at load and only
   the Italian side is authored here. The choice is kept in localStorage ("lang").
   [data-i18n] swaps innerHTML, [data-i18n-aria] swaps aria-label, a missing key falls back to English.
   Strings set from script and text drawn on the canvases go through T(key, english). ---------- */
const root = document.documentElement;
const IT = {
  "aria.chan": "Il canale di rilascio, i suoi gate e i segnali meteo",
  "aria.fleet": "Come Fonte si guadagna autonomia sulla flotta",
  "aria.key": "Come leggere i simboli",
  "aria.brand": "Fabrizio De Cicco, inizio pagina",
  "aria.lang": "Lingua",
  "aria.rows": "Cosa può fare Fonte con queste prove",
  "aria.sections": "Sezioni",
  "aria.story": "Il percorso professionale",
  "aria.work": "Le tappe del percorso, dalla meno recente",

  "nav.verification": "Verifica", "nav.practice": "Metodo", "nav.career": "Percorso", "nav.contact": "Contatti",
  "cta.resume": "CV (PDF)",

  // hero
  "b0.chip": "<i></i>IoT Infrastructure Architect &amp; Lead DevOps Engineer · Torino",
  "b0.h": "Costruisco <span class='lt'>quello che non si vede.</span>",
  "b0.lead": "Una partita in diretta sullo schermo. Un container in banchina. Acqua pulita a casa e al lavoro. Da più di dieci anni progetto i flussi invisibili che li portano fin lì. <b>Poi ho costruito la sorgente.</b>",
  "b0.cta": "Scopri Fonte ↓",
  "b1.chip": "<i></i>Stazione I · Deltatre · 2015–2022",
  "b1.role": "Software Engineer → Support Supervisor",
  "b1.h": "Ogni partita, <span class='lt'>in diretta.</span>",
  "b1.lead": "Piattaforme sportive in tempo reale per broadcaster e leghe. Ho cominciato lì part-time, scrivendo software e seguendo gli eventi in diretta; poi sono passato al supporto applicativo, fino a coordinarne il team di <b>12 persone</b>, tra applicazioni e infrastruttura.",
  "b2.chip": "<i></i>Stazione II · MSC · 2022–2023",
  "b2.h": "Pipeline su <span class='lt'>scala oceanica.</span>",
  "b2.lead": "CI/CD e provisioning automatizzato per la più grande compagnia di trasporto container al mondo: pipeline su Azure DevOps, Ansible e Bicep, con <b>Datadog a tenere d’occhio ogni fase</b>.",
  "b3.chip": "<i></i>Stazione III · Culligan · 2023–oggi",
  "b3.h": "L’acqua che <span class='lt'>dà notizie di sé.</span>",
  "b3.lead": "Architettura e affidabilità della piattaforma IoT globale di Culligan. Erogatori, addolcitori, sistemi di filtrazione: ogni prodotto è un dispositivo connesso, e ogni dispositivo un <b>flusso di telemetria</b>. Azure, Terraform e AKS. Faccio mentoring ai colleghi dell’engineering sulle aree di cui sono responsabile.",
  "b4.chip": "<i></i>La sorgente · costruita in Culligan",
  "b4.h": "Poi ho costruito <span class='lt'>la sorgente.</span>",
  "b4.lead": "<b>Fonte</b>, di nome e di fatto, è il motore AI per l’engineering che ho ideato in Culligan e di cui oggi guido lo sviluppo. I suoi agenti prendono il lavoro approvato e lo trasformano in una modifica verificata; sono i controlli a decidere fin dove ogni modifica può arrivare da sola. <b>L’autonomia si guadagna, non si concede.</b>",
  "b4.cta": "Leggi la storia di Fonte ↓",
  "hero.skip": "Salta la mappa →",
  "hero.cue": "Segui la corrente ↓",
  "cv.ball": "TRACCIAMENTO PALLA", "cv.in": "INGRESSO TURBOLENTO", "cv.out": "USCITA LAMINARE", "cv.filter": "FILTRO",
  "cv.station": "STAZIONE", "cv.head": "ALTO CORSO · NON CARTOGRAFATO", "cv.source": "LA SORGENTE · COSTRUITA IN CULLIGAN",
  "meta.yrs.2": "2023–oggi",

  // § 01 Fonte
  "sec.fonte": "<b>§ 01</b> La sorgente · costruita in Culligan <span class='tag w'>Ideatore e responsabile di prodotto</span>",
  "fonte.h": "L’autonomia si guadagna <span class='lt'>prova dopo prova.</span>",
  "fonte.intro": "Fonte è il motore AI che ho ideato in Culligan per il Centre of Excellence di engineering. I suoi agenti prendono il lavoro approvato e lo trasformano in una modifica verificata. Le persone danno la direzione; i controlli decidono fin dove ogni modifica può arrivare da sola. Lo costruisco io, e ne traccio la rotta. Si verifica il lavoro, non il modello: Fonte è pensato per girare con qualunque modello un team usi già.",
  "stat1.b": "Verificato.", "stat1.s": "Ogni modifica dimostra di funzionare prima di andare avanti.",
  "stat2.b": "Specializzato.", "stat2.s": "L’agente giusto per ogni tipo di lavoro.",
  "stat3.b": "Proporzionato.", "stat3.s": "Più una modifica è rischiosa, più persone la controllano.",
  "stat4.b": "Reversibile.", "stat4.s": "Non si rilascia niente che non si possa vedere e annullare.",
  "reach.k": "Come una modifica si fa strada",
  "reach1.h": "Approvata", "reach1.p": "Un lead decide che il lavoro va fatto.",
  "reach2.h": "Costruita in isolamento", "reach2.p": "Un agente specializzato lavora in un ambiente chiuso.",
  "reach3.h": "Verificata", "reach3.p": "Quattro gate, ognuno fatto per intercettare un tipo diverso di errore.",
  "reach4.h": "Rilasciata in base al rischio", "reach4.p": "Il rollout procede un ring alla volta. Se un gate copre già l’errore tipico di quella modifica, il merge avviene in autonomia; altrimenti la approva una persona.",
  "reach.close": "Il grosso del lavoro sta nella verifica. Dove un errore si può intercettare e annullare prima che faccia danni, lì Fonte può agire.",
  "fw.proof": "Prove attive",
  "fw.stops": ["Nessuna", "Rehearsal", "Regression", "Shadow", "Rings"],
  "fw.asks": ["Ancora nessun controllo", "Parte?", "Funziona tutto come prima?", "Il traffico reale conferma?", "In produzione regge?"],
  "fw.levels": ["In mano a una persona.", "Sotto supervisione.", "Merge in autonomia."],
  "fw.caught": ["", "Lo ferma Rehearsal.", "Lo ferma Regression.", "Lo ferma Shadow.", "Lo ferma Rings."],
  "fw.tasks": ["Aggiornare una dipendenza", "Correggere un bug in un servizio", "Modificare un’interfaccia condivisa", "Modificare l’infrastruttura condivisa"],
  "fw.miss": ["fallisce la build, il deploy o l’avvio", "rompe qualcosa che prima funzionava", "rompe quello che ne dipende", "fa danni che si vedono solo in produzione"],
  "fw.tiers": ["Routine", "Aree con owner", "Il cuore"],
  "fw.mistake": "Errore tipico",
  "fw.k": "L’autonomia si guadagna, non si concede",
  "fw.h": "Fin dove può arrivare Fonte da solo.",
  "fw.lede": "Ogni gate risponde a una domanda. Ogni tipo di lavoro ha il suo errore tipico: quando c’è il gate che lo intercetta, il merge avviene in autonomia. Fino a quel momento Fonte lavora sotto supervisione; senza nessun controllo, il lavoro resta in mano a una persona.",
  "fw.more": "Come sono fatti i gate: <a href='#verification'>§ 02 ↓</a>",
  "asks.k": "La rotta",
  "ask1.k": "Oltre l’engineering", "ask1.p": "Chi non lavora nell’engineering può fare domande a Fonte dagli strumenti che usa già.",
  "ask2.k": "Oltre il software", "ask2.p": "La stessa regola per i team che si occupano di firmware e di progettazione elettrica e meccanica.",
  "ask3.k": "Dalla flotta", "ask3.p": "Per gli alert e i primi segnali di guasto vale la stessa regola. Ne parlo qui sotto.",
  "fleet.k": "La stessa regola, sul campo",
  "fleet.h": "La prima a parlare è la flotta.",
  "fleet.p1": "Ogni dispositivo collegato dice come sta, e lo stesso fa la piattaforma che ha alle spalle. Fonte è pensato per leggere tutta la flotta e tutti gli alert insieme, non un dispositivo alla volta: così un problema si può notare quando è ancora solo un pattern. L’alert arriva già con una proposta di fix. Il rivenditore viene a sapere che un dispositivo avrà bisogno di assistenza prima che si fermi, e si presenta prima e più preparato.",
  "fleet.p2": "Vale la stessa regola del codice: Fonte prima osserva, poi propone, e agisce in autonomia solo a piccoli passi che si possono annullare, un ring alla volta. Gli interventi su un dispositivo già installato sono gli ultimi a diventare autonomi: lì continua a decidere una persona.",
  "fleet.note": "Solo segnali sullo stato dei dispositivi e sull’assistenza.",
  "fleet1.b": "Osserva", "fleet1.s": "Fonte legge i segnali e dice cosa vede. Le persone decidono e agiscono.",
  "fleet2.b": "Propone", "fleet2.s": "L’alert arriva con una causa probabile e una proposta di fix. La approva una persona.",
  "fleet3.b": "Agisce<small class='mono'>Passi piccoli e reversibili</small>", "fleet3.s": "Solo passi che si possono annullare, un ring alla volta, e solo quando le prove ci sono.",

  // § 02 Verifica
  "sec.verification": "<b>§ 02</b> Verifica",
  "ver.h": "Quattro gate. <span class='lt'>Senza prove non si passa.</span>",
  "ver.intro1": "Le release della piattaforma le gestisco io. Ogni modifica passa per un unico canale, un ambiente alla volta, senza saltare passaggi, e lungo il canale incontra i gate. Sono nati per le persone che rilasciano software. Sono anche quello che permette a Fonte di agire.",
  "ver.intro2": "Prima di ogni promozione gli agenti fanno il punto: cosa è pronto, cosa blocca e cosa tenere d’occhio. Il via libera lo danno le persone.",
  "chan.lbl": "Il canale",
  "chan.p1": "Una flotta simulata, con ogni tipo di dispositivo, sempre accesa, fuori dalla produzione. È un lavoro di squadra; io mi occupo dell’infrastruttura su cui gira.",
  "chan.p2": "Controlli automatici dalla dashboard al dispositivo e ritorno. Se una modifica interrompe la comunicazione con un dispositivo, si ferma al gate.",
  "chan.p3": "Ogni release candidate riceve il traffico reale dei dispositivi in una copia isolata, con tutti gli effetti collaterali disattivati.",
  "chan.p4": "Prima un ring ristretto, poi uno più ampio, poi tutti. Backend e frontend escono insieme, e insieme tornano indietro.",
  "chan.wx1": "Acqua alta", "chan.wx2": "Burrasca",
  "chan.hint": "Tocca un gate o passaci sopra per aprirlo.",
  "chan.beyond": "Oltre i gate cerco apposta il punto di rottura e provoco guasti pianificati, sempre con un rollback già collaudato. Sulla flotta simulata, mai in produzione.",
  "chan.close": "A ogni gate che si apre, un tipo di modifica in più passa da «sotto supervisione» a «merge in autonomia».",

  // § 03 Metodo
  "sec.practice": "<b>§ 03</b> Metodo",
  "prin.h": "Gran parte del mio lavoro è <span class='lt'>far funzionare quello degli altri.</span>",
  "prin1.h": "Rendere facile la cosa giusta.", "prin1.p": "Moduli, template e skill condivisi, così ogni team parte da una base che passa già la review.",
  "prin2.h": "Scrivere le decisioni.", "prin2.p": "Perché abbiamo deciso così, cosa abbiamo scartato e quando tornarci sopra: tutto accanto al codice, così chi arriva dopo può andare avanti senza chiedere a me.",
  "prin3.h": "Far parlare i team.", "prin3.p": "Review, sessioni, guide e pairing sulle aree di cui sono responsabile. Dove la comunicazione funziona, si lavora meglio e si fa prima.",
  "prin4.h": "Svegliare qualcuno solo se serve.", "prin4.p": "Niente alert se nessuno può farci niente. Ogni alert dice cosa fare. E nessuno viene svegliato per qualcosa che può aspettare.",

  // § 04 Percorso
  "sec.career": "<b>§ 04</b> Percorso",
  "work.h": "Tre piattaforme <span class='lt'>prima</span> di Fonte.",
  "work.intro": "Tre aziende, tre piattaforme, nello stesso ordine della mappa in cima alla pagina. Da ognuna ho imparato un principio che oggi sta alla base di Fonte.",
  "chap.dt1": "Il problema", "chap.dt2": "Cosa ho fatto", "chap.dt3": "Cosa è cambiato",
  "chap1.k": "<b>I</b> · ago 2015 – mar 2022",
  "chap1.role": "Software Engineer ed Event Operator, part-time (2015–2018) · Application Support Analyst (2018–2020) · Application Support Supervisor (2020–2022)",
  "chap1.place": "Torino",
  "chap1.d1": "Le piattaforme per lo sport in diretta lavorano in tempo reale. Quando qualcosa si rompe, si rompe durante la partita.",
  "chap1.d2": "Ho sviluppato backend e applicazioni web per i Mondiali FIFA e le competizioni UEFA e ho seguito gli eventi in diretta, part-time, mentre finivo gli studi. Poi sono passato a tempo pieno al supporto applicativo, come punto di escalation per piattaforme come quella della NFL, su microservizi che giravano su Azure e Kubernetes. Dal 2020 ho coordinato il team di supporto, 12 persone, tra le applicazioni e l’infrastruttura che ci sta sotto.",
  "chap1.d3": "Quelle piattaforme le ho conosciute da entrambi i lati: quello di chi le sviluppa e quello di chi ne risponde durante la diretta. Ancora oggi progetto pensando a chi poi riceve la chiamata.",
  "chap1.lesson": "<span class='mono'>Portato in Fonte</span>È nel supporto che si impara cosa si rompe davvero.",
  "chap2.k": "<b>II</b> · mar 2022 – lug 2023",
  "chap2.place": "Mediterranean Shipping Company · Torino",
  "chap2.d1": "Troppe cose si configuravano a mano, e ci voleva troppo tempo per accorgersi dei guasti.",
  "chap2.d2": "Ho costruito e mantenuto le pipeline CI/CD su Azure DevOps, automatizzato il provisioning con Ansible, Bicep e Rundeck, messo in piedi observability e logging con Datadog e spinto per il passaggio al serverless su Azure.",
  "chap2.d3": "Meno configurazione manuale, e problemi individuati prima.",
  "chap2.lesson": "<span class='mono'>Portato in Fonte</span>Non si può dimostrare quello che non si vede.",
  "chap3.k": "<b>III</b> · lug 2023 – oggi",
  "chap3.role": "DevOps Engineer (2023–2025) · IoT Infrastructure Architect &amp; Lead DevOps Engineer (da ott 2025)",
  "chap3.place": "Culligan International · sede di Milano, full remote",
  "chap3.d1": "Una piattaforma globale di prodotti per l’acqua collegati al cloud deve scalare, restare sicura e costare il giusto, senza mai smettere di rilasciare.",
  "chap3.d2": "Guido l’architettura dell’infrastruttura IoT e ne curo l’affidabilità. Progetto e gestisco l’infrastruttura, coordino le release della piattaforma, faccio mentoring ai colleghi dell’engineering sulle aree di cui sono responsabile, e costruisco Fonte.",
  "chap3.d3": "Oggi ogni modifica passa per un unico canale di rilascio, un gate dopo l’altro. Come funziona lo racconto nel <a href='#verification'>§ 02 ↑</a>",
  "chap3.lesson": "<span class='mono'>Portato in Fonte</span>La fiducia si guadagna una release alla volta.",
  "work.end": "Tutte e tre confluiscono in <b>Fonte</b>, il motore che costruisco in Culligan. <a href='#fonte'>§ 01 ↑</a>",

  // § 05 Contatti
  "sec.contact": "<b>§ 05</b> Contatti",
  "contact.h": "Scrivi<span class='lt'>mi.</span>",
  "contact.intro": "Sono Fabrizio, IoT Infrastructure Architect &amp; Lead DevOps Engineer in Culligan. Lavoro da remoto, dalle parti di Torino. Mi occupo dell’infrastruttura e delle release della piattaforma IoT che collega i suoi prodotti per l’acqua, e ho costruito Fonte, il motore che aiuta i suoi ingegneri a rilasciare software.",
  "contact.langs": "Italiano e inglese",
  "clock.city": "Torino",
  "contact.end": "Fine della mappa",
  "foot.legal": "© 2026 Fabrizio De Cicco · Opinioni personali. Fonte è uno strumento interno di Culligan."
};
// the proof widget says each thing in several places: build those entries from one wording
IT["fw.stops"].forEach((n, i) => { IT["fw.s" + i] = n; IT["fw.b" + i] = `${n}<small>${IT["fw.asks"][i]}</small>`; });
IT["fw.tasks"].forEach((n, i) => { IT["fw.r" + i] = `${n}<small class="mono">${IT["fw.tiers"][[0, 0, 1, 2][i]]}</small><span class="mk">${IT["fw.mistake"]}: ${IT["fw.miss"][i]}. <b>${IT["fw.caught"][i + 1]}</b></span>`; });
IT["fw.levels"].forEach((n, i) => { IT["fw.key" + i] = `<i class="fmk" data-l="${i}"></i>${n.slice(0, -1)}`; });
IT["fw.tiers"].forEach((n, i) => { IT["cv.tier." + i] = n.toUpperCase(); });
// document-level strings that live in attributes; the title is the name alone in both languages
const META_IT = { desc: "IoT Infrastructure Architect & Lead DevOps Engineer. Costruisco i sistemi che non si vedono e Fonte, il motore AI per l’engineering che ho ideato in Culligan." };

const EN = {}, EN_ARIA = {};
$$("[data-i18n]").forEach(el => { EN[el.dataset.i18n] = el.innerHTML; });
$$("[data-i18n-aria]").forEach(el => { EN_ARIA[el.dataset.i18nAria] = el.getAttribute("aria-label"); });
const metaDescEl = $('meta[name="description"]'), META_EN = { desc: metaDescEl ? metaDescEl.content : "" };
let LANG = root.lang === "it" ? "it" : "en";
const T = (k, en) => LANG === "it" && IT[k] != null ? IT[k] : en;
// modules that draw or write text themselves register here and re-render on a switch
const langListeners = [], addLangListener = fn => langListeners.push(fn);
function applyLang(skipListeners) {
  const it = LANG === "it";
  $$("[data-i18n]").forEach(el => { const k = el.dataset.i18n, html = it && IT[k] != null ? IT[k] : EN[k]; if (html != null) el.innerHTML = html; });
  $$("[data-i18n-aria]").forEach(el => { const k = el.dataset.i18nAria, v = it && IT[k] != null ? IT[k] : EN_ARIA[k]; if (v != null) el.setAttribute("aria-label", v); });
  if (metaDescEl) metaDescEl.content = it ? META_IT.desc : META_EN.desc;
  if (skipListeners) return;
  langListeners.forEach(fn => { try { fn(LANG); } catch (e) { console.error(e); } });
  // the copy changed length: every module re-measures on resize, and the still canvases redraw
  dispatchEvent(new Event("resize"));
}
const langSeg = $("#langSeg");
const langMark = () => langSeg.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lng === LANG)));
function setLang(mode) {
  if (mode !== "en" && mode !== "it") return;
  LANG = mode; root.lang = mode;
  try { localStorage.setItem("lang", mode); } catch (e) {}
  langMark(); applyLang();
}
// first paint in Italian: translate the markup before any module below reads it
langMark(); if (LANG === "it") applyLang(true);

const BG = "#0b1210", INK = "232,225,211", MINT = "143,227,207";
const CU = "209,154,69"; // --copper
// hero exit state, refreshed every frame from the scroll position (see exitState)
const EX = { pre: 0, x: 0, by: 0 };
const rgba = (c, a) => `rgba(${c},${a})`;
const TAU = Math.PI * 2;
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const ss = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const MONO = '"JetBrains Mono", monospace';

/* ---------- marching squares, shared by the hero chart and the depth sections ---------- */
const SEGS = [null, [[3,0]], [[0,1]], [[3,1]], [[1,2]], [[3,0],[1,2]], [[0,2]], [[3,2]], [[2,3]], [[0,2]], [[0,1],[2,3]], [[1,2]], [[1,3]], [[0,1]], [[0,3]], null];
function march(v, cols, rows, s, step, pN, pI, offY = 0) {
  const e = [[0,0],[0,0],[0,0],[0,0]];
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
    const a = v[j*cols + i], b = v[j*cols + i + 1], c = v[(j+1)*cols + i + 1], d = v[(j+1)*cols + i];
    const n0 = Math.ceil(Math.min(a, b, c, d) / step), n1 = Math.floor(Math.max(a, b, c, d) / step);
    for (let n = n0; n <= n1; n++) {
      const L = n * step, k = (a > L) | (b > L) << 1 | (c > L) << 2 | (d > L) << 3, sg = SEGS[k];
      if (!sg) continue;
      const X = i * s, Y = j * s + offY;
      e[0][0] = X + s * (L - a) / (b - a); e[0][1] = Y;
      e[1][0] = X + s; e[1][1] = Y + s * (L - b) / (c - b);
      e[2][0] = X + s * (L - d) / (c - d); e[2][1] = Y + s;
      e[3][0] = X; e[3][1] = Y + s * (L - a) / (d - a);
      const P = n % 5 === 0 ? pI : pN;
      for (const [p, q] of sg) { P.moveTo(e[p][0], e[p][1]); P.lineTo(e[q][0], e[q][1]); }
    }
  }
}

/* ---------- station glyphs (local coordinates, centred on the station) ---------- */
const FRAME_WP = [[-310,30,16],[-240,30,6],[-160,55,4],[-90,-25,4],[-10,35,4],[70,-45,4],[150,15,4],[240,-20,6],[310,-20,16]];
const STACK_H = [6,5,3,3,1], BOX_W = 76, BOX_H = 36, STACK_B = 120, STAGES = ["BUILD","TEST","SCAN","DEPLOY","OBSERVE"];
const STACK_WP = (() => { const a = [[-285,-140,14]]; STACK_H.forEach((h, c) => { const x0 = -190 + c*BOX_W, top = STACK_B - h*BOX_H; a.push([x0 + 12, top - 10, 5], [x0 + BOX_W - 12, top - 10, 5]); }); a.push([285,112,14]); return a; })();
const TOWER_WP = [[-160,-270,18,1],[-40,-222,16,1],[0,-185,14,1],[0,-120,14,1],[0,-45,13,1],[0,22,9,0],[0,90,8,0],[0,150,8,0],[0,190,9,0],[50,236,14,0],[190,262,20,0]];
const GLYPH_TOP = [-151, -112, -172];
const META = [
  { n: "I", name: "Deltatre", yrs: "2015–2022" },
  { n: "II", name: "MSC", yrs: "2022–2023" },
  { n: "III", name: "Culligan", yrs: "2023–now" }
];

function line(c, x1, y1, x2, y2) { c.moveTo(x1, y1); c.lineTo(x2, y2); }
function rr(c, x, y, w, h, r) { c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function ring(c, x, y, r) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); }

// Desktop: no label on the hero chart is ever cut by the soft edge of the cover that keeps the chart out from under the
// text (see coverTake). Labels go on after the cover, so they stay whole where the drawings beneath them dissolve. A
// station's name that reaches the margin kept around the text first steps aside, away from the text, and so stays named
// for longer. A label that cannot step far enough, or is part of a drawing and has to stay with what it names, goes out
// whole, on a short timed fade, and returns once it is clear again. The few px between the two keep it from flickering
// when the scroll rests on the threshold.
const LAB = { box: null, g: null, live: false, now: 0, q: [], v: {} };
const labState = key => LAB.v[key] || (LAB.v[key] = { dx: 0, out: false, t: -1e9, v: 1 });
function unit(key, near) { // near(m): is the label within m px of what it must keep clear of?
  const s = labState(key), dt = LAB.now - s.t;
  s.out = near(s.out ? 6 : 0);
  const goal = s.out ? 0 : 1;
  // a label that has been off the chart for a while takes its state at once
  s.v = dt > 400 ? goal : goal > s.v ? Math.min(goal, s.v + dt / 135) : Math.max(goal, s.v - dt / 135);
  s.t = LAB.now;
  return s.v;
}
// draw() paints a label that occupies x0..x1, y0..y1: on screen, or in a station drawing's own coordinates while one is
// being drawn. Phones have no cover, and paint it on the spot. step: how far, in px, the label may move aside.
function label(c, key, x0, y0, x1, y1, draw, step = 0) {
  if (!LAB.live) { draw(); return; }
  const g = LAB.g;
  if (g) { x0 = g.x + x0 * g.z; x1 = g.x + x1 * g.z; y0 = g.y + y0 * g.z; y1 = g.y + y1 * g.z; }
  // ex: how far right the label would have to be to clear the margin around the text; ey: how deep it is in that margin
  // from above or below (12 is the text itself)
  const b = LAB.box, ex = b ? b.x1 - x0 : -1e9, ey = b ? Math.min(y1 - b.y0, b.y1 - y0) : -1e9;
  let dx = 0;
  if (step) {
    // the text lies to the left, so the label steps right. A label coming down or up to the text takes its step over the
    // last 12px of the approach, not in one go as it touches. Its speed is capped: when the text changes and the margin
    // moves under a label at rest, the label glides to its place.
    const s = labState(key), dt = LAB.now - s.t;
    const to = Math.max(0, Math.min(step, ex)) * ss(-12, 0, ey);
    dx = s.dx = dt > 400 ? to : s.dx + Math.max(-dt * .9, Math.min(dt * .9, to - s.dx));
  }
  const pen = Math.min(ex - dx, ey);
  // a fast scroll would carry the label onto the text before the timed fade is done: it also dims, still whole, with its
  // depth into the margin, and has gone where the text begins
  const u = Math.min(unit(key, m => Math.min(ex - step, ey) > -m), pen > 0 ? 1 - b.a * ss(0, 12, pen) : 1);
  if (u > 0) LAB.q.push({ a: c.globalAlpha * u, draw, dx, g });
}

const GLYPHS = [
  // I · 16:9 broadcast frame: score bug, pitch, timeline; the current is the tracked ball
  (c, lit, t, z) => {
    const a = .3 + .7 * lit, lw = 1 / z;
    c.strokeStyle = rgba(CU, a); c.lineWidth = 1.4 * lw;
    c.beginPath(); rr(c, -256, -151, 512, 302, 14); c.rect(-240, -135, 480, 270); c.stroke();
    c.strokeStyle = rgba(CU, a * .5); c.lineWidth = lw;
    c.beginPath(); c.rect(-215, -96, 430, 192); line(c, 0, -96, 0, 96); ring(c, 0, 0, 32);
    c.rect(-215, -46, 50, 92); c.rect(165, -46, 50, 92); c.rect(-215, -20, 18, 40); c.rect(197, -20, 18, 40); c.stroke();
    const bug = () => { c.font = `500 11px ${MONO}`; c.textBaseline = "middle"; c.textAlign = "left"; };
    label(c, "chip", -228, -126, -94, -106, () => {
      c.fillStyle = rgba(CU, .22 + .78 * lit); c.fillRect(-228, -126, 134, 20);
      bug(); c.fillStyle = BG; c.fillText("TUR 2–1 MIL  67′", -221, -115.5);
    });
    const blink = lit > .5 && Math.sin(t * .005) > 0 ? 1 : .35;
    bug();
    label(c, "live", 182, -122, 196 + c.measureText("LIVE").width, -109, () => {
      c.fillStyle = rgba(CU, a * blink); c.beginPath(); ring(c, 186, -116, 4); c.fill();
      bug(); c.fillStyle = rgba(CU, a); c.fillText("LIVE", 196, -115.5);
    });
    const prog = .1 + .62 * lit + .2 * lit * ((t * .00005) % 1);
    c.strokeStyle = rgba(CU, a * .45); c.beginPath(); line(c, -215, 116, 215, 116); c.stroke();
    c.strokeStyle = rgba(CU, a); c.lineWidth = 2.2 * lw; c.beginPath(); line(c, -215, 116, -215 + 430 * prog, 116); c.stroke();
    c.beginPath(); ring(c, -215 + 430 * prog, 116, 4.5); c.fillStyle = rgba(CU, a); c.fill();
    const ball = T("cv.ball", "TRACKED BALL");
    c.font = `10px ${MONO}`;
    label(c, "ball", 236 - c.measureText(ball).width, 155, 236, 169, () => { c.font = `10px ${MONO}`; c.textBaseline = "middle"; c.textAlign = "right"; c.fillStyle = rgba(CU, a * .8); c.fillText(ball, 236, 140 + 22); });
    c.textBaseline = "alphabetic"; c.textAlign = "left";
  },
  // II · stacked containers of uneven height, one column per pipeline stage
  (c, lit, t, z) => {
    const a = .3 + .7 * lit, lw = 1 / z, dx = 16, dy = -12, n = STACK_H.length;
    const hot = lit > .6 ? Math.floor((t * .0008) % n) : -1;
    c.font = `10px ${MONO}`; c.textAlign = "center";
    STACK_H.forEach((h, ci) => {
      const x0 = -190 + ci * BOX_W, x1 = x0 + BOX_W, top = STACK_B - h * BOX_H, aa = ci === hot ? 1 : a * (ci === hot ? 1 : .85);
      c.strokeStyle = rgba(CU, aa); c.lineWidth = 1.25 * lw; c.beginPath();
      for (let k = 0; k < h; k++) c.rect(x0, STACK_B - (k + 1) * BOX_H, BOX_W, BOX_H);
      c.moveTo(x0, top); c.lineTo(x0 + dx, top + dy); c.lineTo(x1 + dx, top + dy); c.lineTo(x1, top);
      const nTop = ci < n - 1 ? STACK_B - STACK_H[ci + 1] * BOX_H : STACK_B;
      if (nTop > top) { c.moveTo(x1 + dx, top + dy); c.lineTo(x1 + dx, nTop + dy); if (ci === n - 1) c.lineTo(x1, STACK_B); }
      c.stroke();
      c.strokeStyle = rgba(CU, aa * .32); c.lineWidth = .8 * lw; c.beginPath();
      for (let k = 0; k < h; k++) { const by = STACK_B - (k + 1) * BOX_H; for (let xx = x0 + 7; xx < x1 - 3; xx += 7) line(c, xx, by + 5, xx, by + BOX_H - 5); }
      c.stroke();
      const mid = (x0 + x1) / 2, hw = c.measureText(STAGES[ci]).width / 2;
      label(c, "stage" + ci, mid - hw, STACK_B + 12, mid + hw, STACK_B + 25, () => { c.font = `10px ${MONO}`; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = rgba(CU, ci === hot ? 1 : a * .85); c.fillText(STAGES[ci], mid, STACK_B + 22); });
    });
    c.strokeStyle = rgba(CU, a * .4); c.lineWidth = lw; c.beginPath(); line(c, -220, STACK_B, 230, STACK_B); c.stroke();
    c.textAlign = "left";
  },
  // III · slim point-of-use tower (generic); the current runs down it as a filter column
  (c, lit, t, z) => {
    const a = .3 + .7 * lit, lw = 1 / z;
    c.strokeStyle = rgba(CU, a); c.lineWidth = 1.4 * lw; c.beginPath();
    rr(c, -60, -170, 120, 330, 14); rr(c, -42, -120, 84, 118, 10); c.rect(-7, -120, 14, 9); c.rect(-48, -8, 96, 9);
    line(c, -60, 14, 60, 14); c.rect(-52, 160, 16, 6); c.rect(36, 160, 16, 6); ring(c, 0, -146, 8); c.stroke();
    c.strokeStyle = rgba(CU, a * .45); c.lineWidth = lw; c.beginPath();
    c.moveTo(58, -164); c.lineTo(74, -154); c.lineTo(74, 152); c.lineTo(60, 160);
    for (let x = -40; x <= 40; x += 8) line(c, x, -6, x, -1);
    for (let y = 46; y <= 132; y += 8) line(c, -10, y, 10, y);
    c.stroke();
    c.setLineDash([5, 4]); c.strokeStyle = rgba(CU, a * .8); c.beginPath(); rr(c, -17, 30, 34, 116, 10); c.stroke(); c.setLineDash([]);
    c.font = `10px ${MONO}`;
    const tag = (key, txt, x, y, right) => {
      const w = c.measureText(txt).width, x0 = right ? x - w : x;
      label(c, key, x0, y - 10, x0 + w, y + 3, () => { c.font = `10px ${MONO}`; c.textAlign = right ? "right" : "left"; c.textBaseline = "alphabetic"; c.fillStyle = rgba(CU, a * .85); c.fillText(txt, x, y); });
    };
    tag("in", T("cv.in", "TURBULENT IN"), -80, -60, true); tag("out", T("cv.out", "LAMINAR OUT"), 88, 100); tag("filter", T("cv.filter", "FILTER"), 88, 60);
    c.strokeStyle = rgba(CU, a * .5); c.beginPath(); line(c, -76, -64, -26, -64); line(c, 84, 96, 22, 96); line(c, 84, 56, 22, 56); c.stroke();
  }
];

/* ---------- hero chart ---------- */
const story = $("#story"), cv = $("#hero"), cx = cv.getContext("2d");
let W = 0, H = 0, dpr = 1, mobile = null, WD = null, KF = [], zDip = 1, kLo = .16, parts = [], springParts = [];
const STEP = 3;

function fieldW(x, y) {
  const f = Math.sin(x * .0019 + .4) + Math.sin(y * .0026 + x * .0008) + .7 * Math.sin((x + y) * .0031) + .45 * Math.sin(x * .0057 - y * .0043 + 1.3);
  return f + 3.6 * Math.exp(-(x * x + y * y) / (2 * 240 * 240));
}

function buildWorld() {
  const ST = mobile ? [{ x: 60, y: 820 }, { x: -40, y: 1640 }, { x: 40, y: 2460 }] : [{ x: 1400, y: 300 }, { x: 2650, y: -60 }, { x: 3900, y: 240 }];
  const between = mobile ? [
    [[70, 230, 20], [-80, 480, 24], [-300, 760, 22]],
    [[400, 1060, 24], [40, 1300, 24]],
    [[340, 1900, 24], [80, 2080, 22]],
    [[140, 2940, 26], [0, 3260, 30]]
  ] : [
    [[380, 90, 20], [820, 330, 26]],
    [[1960, 250, 26], [2230, 30, 26]],
    [[3190, 100, 26], [3520, -50, 24]],
    [[4420, 520, 28], [5000, 560, 30]]
  ];
  const cps = [], add = (x, y, w, tb = 0, g = -1) => cps.push({ x, y, w, tb, g });
  add(0, 0, 2);
  const marks = [], WPS = [FRAME_WP, STACK_WP, TOWER_WP];
  for (let s = 0; s < 3; s++) {
    between[s].forEach(([x, y, w]) => add(x, y, w));
    const first = cps.length;
    WPS[s].forEach(([x, y, w, tb]) => add(ST[s].x + x, ST[s].y + y, w, tb || 0, s));
    marks.push({ first, mid: first + (WPS[s].length >> 1), last: cps.length - 1 });
  }
  between[3].forEach(([x, y, w]) => add(x, y, w));

  // Catmull-Rom through the control points, then resample by arc length
  const sx = [], sy = [], sw = [], stb = [], sg = [], cpS = [];
  for (let k = 0; k < cps.length - 1; k++) {
    const p0 = cps[Math.max(0, k - 1)], p1 = cps[k], p2 = cps[k + 1], p3 = cps[Math.min(cps.length - 1, k + 2)];
    const n = Math.max(6, Math.ceil(Math.hypot(p2.x - p1.x, p2.y - p1.y) / 4));
    cpS[k] = sx.length;
    for (let i = 0; i < n; i++) {
      const t = i / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      sx.push(f(p0.x, p1.x, p2.x, p3.x)); sy.push(f(p0.y, p1.y, p2.y, p3.y));
      sw.push(lerp(p1.w, p2.w, t)); stb.push(lerp(p1.tb, p2.tb, t)); sg.push(p1.g === p2.g ? p1.g : -1);
    }
  }
  const lastCp = cps[cps.length - 1]; cpS[cps.length - 1] = sx.length;
  sx.push(lastCp.x); sy.push(lastCp.y); sw.push(lastCp.w); stb.push(lastCp.tb); sg.push(-1);
  const cum = new Float64Array(sx.length);
  for (let i = 1; i < sx.length; i++) cum[i] = cum[i - 1] + Math.hypot(sx[i] - sx[i - 1], sy[i] - sy[i - 1]);
  const Ltot = cum[cum.length - 1], N = Math.floor(Ltot / STEP) + 1;
  const X = new Float32Array(N), Y = new Float32Array(N), NX = new Float32Array(N), NY = new Float32Array(N), Wd = new Float32Array(N), TB = new Float32Array(N), G = new Int8Array(N);
  let j = 0;
  for (let i = 0; i < N; i++) {
    const u = i * STEP;
    while (j < cum.length - 2 && cum[j + 1] < u) j++;
    const seg = cum[j + 1] - cum[j] || 1, t = clamp01((u - cum[j]) / seg);
    X[i] = lerp(sx[j], sx[j + 1], t); Y[i] = lerp(sy[j], sy[j + 1], t);
    let tx = sx[j + 1] - sx[j], ty = sy[j + 1] - sy[j]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    NX[i] = -ty; NY[i] = tx; Wd[i] = lerp(sw[j], sw[j + 1], t); TB[i] = lerp(stb[j], stb[j + 1], t); G[i] = sg[j];
  }
  const cpL = k => cum[cpS[k]];
  const stations = marks.map((m, s) => ({ x: ST[s].x, y: ST[s].y, e: cpL(m.first), c: cpL(m.mid), x2: cpL(m.last), i0: cpL(m.first + 1), i1: cpL(m.last - 1) }));

  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < N; i += 4) { x0 = Math.min(x0, X[i]); x1 = Math.max(x1, X[i]); y0 = Math.min(y0, Y[i]); y1 = Math.max(y1, Y[i]); }
  ST.forEach(p => { x0 = Math.min(x0, p.x - 300); x1 = Math.max(x1, p.x + 300); y0 = Math.min(y0, p.y - 260); y1 = Math.max(y1, p.y + 260); });
  x0 = Math.min(x0, -260); y0 = Math.min(y0, -260);
  const bbox = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  const pad = 700, bx0 = x0 - pad, by0 = y0 - pad, bw = bbox.w + 2 * pad, bh = bbox.h + 2 * pad;

  const contourImg = (k, s, ex0 = bx0, ey0 = by0, ew = bw, eh = bh) => contourSheet(k, s, ex0, ey0, ew, eh);
  const kHi = Math.min(.85, Math.sqrt(8e6 / (bw * bh)));
  kLo = mobile ? .1 : .16;
  // Desktop: the overview frames (the enlarged opening, the dip before the source) look far past the fine sheet in a
  // wide or tall window, so the coarse sheet is drawn over a much larger area and carries the contours to every edge.
  let lo, loK = kLo, lx0 = bx0, ly0 = by0;
  if (mobile) lo = contourImg(kLo, 4);
  else {
    const fl = 2000, fr = pad, fv = 2300, fw = bbox.w + fl + fr, fh = bbox.h + 2 * fv;
    lx0 = x0 - fl; ly0 = y0 - fv; loK = Math.min(.42, Math.sqrt(5e6 / (fw * fh))); lo = contourImg(loK, 4, lx0, ly0, fw, fh);
  }
  return { X, Y, NX, NY, Wd, TB, G, N, Ltot, stations, bbox, bx0, by0, bw, bh, hi: contourImg(kHi, 5), kHi, lo, loK, lx0, ly0, loPad: null };
}
// one sheet of contour lines: world rectangle (x0, y0, w, h) drawn at k pixels per world unit on a grid of s pixels
function contourSheet(k, s, x0, y0, w, h) {
  const pw = Math.ceil(w * k), ph = Math.ceil(h * k), c = document.createElement("canvas"); c.width = pw; c.height = ph;
  const o = c.getContext("2d"), cols = Math.ceil(pw / s) + 1, rows = Math.ceil(ph / s) + 1, v = new Float32Array(cols * rows);
  for (let jj = 0; jj < rows; jj++) for (let ii = 0; ii < cols; ii++) v[jj * cols + ii] = fieldW(x0 + ii * s / k, y0 + jj * s / k);
  const pN = new Path2D(), pI = new Path2D(); march(v, cols, rows, s, .24, pN, pI);
  o.lineWidth = 1; o.strokeStyle = rgba(INK, .07); o.stroke(pN); o.strokeStyle = rgba(MINT, .13); o.stroke(pI);
  return c;
}
// Phones: the course runs down a narrow strip, so the widest shots show far more chart than the sheet built around it holds
// and the contours used to stop in mid-screen. The coarse sheet is cheap: redraw it wide enough for the smallest zoom in use.
function fitLoSheet(zMin) {
  if (!mobile || !(zMin > 0)) return;
  const b = WD.bbox, px = Math.ceil(W / (2 * zMin)) + 100, pt = Math.ceil(.5 * H / zMin) + 100, pb = Math.ceil(H / zMin) + 100;
  if (WD.loPad && WD.loPad[0] >= px && WD.loPad[1] >= pt && WD.loPad[2] >= pb) return;
  // a zoom this small is a layout that has not settled yet, not a shot: keep the sheet there is rather than build a huge one
  if ((b.w + 2 * px + 600) * (b.h + pt + pb + 600) * kLo * kLo > 12e6) return;
  WD.loPad = [px + 300, pt + 300, pb + 300];
  WD.lx0 = b.x - WD.loPad[0]; WD.ly0 = b.y - WD.loPad[1];
  WD.lo = contourSheet(kLo, 4, WD.lx0, WD.ly0, b.w + 2 * WD.loPad[0], b.h + WD.loPad[1] + WD.loPad[2]);
}

function initParticles() {
  const n = mobile ? 900 : 2100;
  parts = Array.from({ length: n }, () => ({ u: Math.random() * WD.Ltot, sp: 70 + Math.random() * 70, o: Math.random() * 2 - 1, ph: Math.random() * TAU }));
  springParts = Array.from({ length: mobile ? 560 : 1500 }, () => jetDrop({}, true));
  springRip = []; jetSeg = new Float32Array(springParts.length * 4); jetB = new Uint8Array(springParts.length);
  jetMist = Array.from({ length: mobile ? 10 : 22 }, () => ({ a: Math.random() * TAU, ph: Math.random(), sp: .7 + Math.random() * .6 }));
}
// The spring as a living fountain, in world units around (0,0): a jet rises, arcs and falls into a
// small pool. h is height, (x, d) the position on the pool surface; d is foreshortened on screen.
const JET = { g: 900, pool: 175, squash: .3 };
function jetDrop(p, scatter) {
  // the core column is dense and tight; the outer drops form the bell around it
  const a = Math.random() * TAU, core = Math.random() < .44, r = core ? 38 * Math.pow(Math.random(), 1.4) : 56 + Math.random() * 99;
  p.vh = core ? 540 + Math.random() * 120 : 340 + Math.random() * 120;
  p.vx = Math.cos(a) * r; p.vd = Math.sin(a) * r;
  p.T = 2 * p.vh / JET.g; p.t = scatter ? Math.random() * p.T : 0; p.s = .7 + Math.random() * .6;
  p.b = (Math.random() * 4) | 0;
  return p;
}
let springRip = [], jetSeg = new Float32Array(0), jetB = new Uint8Array(0), jetMist = [];
const JET_A = [.26, .42, .62, .88];
// a wide, very soft puff for mist and splashes
const mistSprite = (() => {
  const s = document.createElement("canvas"); s.width = s.height = 64; const g = s.getContext("2d");
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(143,227,207,.55)"); r.addColorStop(.4, "rgba(143,227,207,.2)"); r.addColorStop(1, "rgba(143,227,207,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return s;
})();
const dotSprite = (() => {
  const s = document.createElement("canvas"); s.width = s.height = 16; const g = s.getContext("2d");
  const r = g.createRadialGradient(8, 8, 0, 8, 8, 8); r.addColorStop(0, "rgba(143,227,207,1)"); r.addColorStop(.35, "rgba(143,227,207,.55)"); r.addColorStop(1, "rgba(143,227,207,0)");
  g.fillStyle = r; g.fillRect(0, 0, 16, 16); return s;
})();

// a station's name over its drawing: longer, and set larger, once the chart is close enough to carry the years
// (NAME_PX: the still chart of reduced motion sets its names as large as they fit, see computeCams)
let NAME_PX = 0;
function stName(i, z, noYears) {
  const m = META[i];
  return { font: `500 ${NAME_PX || (z < kLo * 2.5 ? 9 : 11)}px ${MONO}`, txt: `${T("cv.station", "STATION")} ${m.n} · ${m.name.toUpperCase()}${z > kLo * 2.5 && !noYears ? " · " + T("meta.yrs." + i, m.yrs) : ""}` };
}

// Where a station's name starts: centred over its drawing, except station III's. The stream comes down into that drawing
// through the very spot (28: its right bank there, in world units), so the name starts to the right of the stream, or as
// far right as the window has room for.
function nameX(i, sx, w, z) { return i < 2 ? sx - w / 2 : Math.max(sx - w / 2, Math.min(sx + 28 * z + 6, W - 16 - w)); }

function computeCams() {
  const b = WD.bbox;
  NAME_PX = 0;
  if (mobile) {
    // Phones: the chart lives between the header and the copy. Each shot is fitted to the room its own beat leaves (BEAT.top),
    // so a short screen gets a smaller drawing instead of one that runs under the text.
    // On its side (FLOW) the chart has the right half to itself. The opening is fitted to the height the browser's bars
    // never cover (they are up at the top of the page); the acts use the height in view, less the skip link's row.
    const side = FLOW.mode === "side", Wc = side ? W * .5 : W, ax = side ? W * .72 : W * .5;
    const CLR = HEAD_H + 12, room = i => Math.max(40, (side ? (i ? FLOW.hv - 36 : FLOW.vis - 6) : BEAT.top[i]) - 8 - CLR);
    const zW = side ? .84 * Wc / 520 : Math.min(.3 * H / 290, .84 * W / 520), A0 = room(0);
    const zOv = Math.min(.9 * Wc / b.w, A0 / b.h);
    // a station with its label and caption spans about 370 world units, centred 15 above its own centre; the fountain about 360, mostly above the pool
    const st = i => { const A = room(i), z = Math.min(zW, A / 370); return { z, ay: CLR + A / 2 + 15 * z }; };
    let k0 = { x: b.x + b.w / 2, y: b.y + b.h / 2, z: zOv, ax, ay: CLR + A0 / 2 };
    {
      // as large as still shows the whole course: the source (world 0, 0) clear of the header's controls, station III above the copy
      // (the still drawing of reduced motion has the fountain and its label above the source: they need the room too;
      // 60: the lower half of station III's drawing, in world units)
      const top = HEAD_H + 8 + (reduce ? 52 : 0), end = side ? FLOW.vis - 48 : BEAT.top[0] - 12;
      const z = Math.max(zOv * .9, Math.min(zOv * 1.8, (end - top) / Math.max(1, WD.stations[2].y + 60)));
      k0 = { ...k0, z, ay: Math.max(k0.ay, top + k0.y * z) };
    }
    const A4 = room(4), z4 = Math.min(zW * .85, A4 / 360);
    KF = [k0,
      ...WD.stations.map((s, i) => { const f = st(i + 1); return { x: s.x, y: s.y, z: f.z, ax, ay: f.ay }; }),
      { x: 0, y: 0, z: z4, ax, ay: CLR + (A4 - 360 * z4) / 2 + 300 * z4 }];
    zDip = Math.min(zOv * 1.7, z4);
    fitLoSheet(Math.min(k0.z, zDip));
    return;
  }
  // Hc: a large phone on its side lands here too (FLOW); its chart is fitted to the height the browser's bars never cover
  const Hc = FLOW.mode === "side" ? FLOW.hv : H;
  const reg = [W * .42, Hc * .14, W * .97, Hc * .9];
  const zOv = Math.min((reg[2] - reg[0]) / b.w, (reg[3] - reg[1]) / b.h);
  const anc = [W * .69, Hc * .52];
  // desktop: the widest station drawing (256 units to each side) stays 24px clear of the text column, also in a tall window
  const textR = Math.max(0, (W - 1180) / 2) + Math.max(72, W * .04) + Math.min(500, W * .37);
  const zAct = Math.min(.31 * Hc / 290, .46 * W / 560, (anc[0] - textR - 24) / 256);
  copyR = textR;
  let k0 = { x: b.x + b.w / 2, y: b.y + b.h / 2, z: zOv * 1.8, ax: W * .72, ay: (reg[1] + reg[3]) / 2 };
  // Reduced motion: the chart is one still drawing and nothing travels to what the opening camera leaves outside the
  // window (station III, by half). So it is fitted to show every station whole, with its name: station I clear of the
  // fade behind the copy, station III clear of the right edge, all of them between the header and the foot of the window.
  // The source stays under the copy, as at the moving chart's opening.
  if (reduce) {
    const st = WD.stations, x0 = textR + 32, x1 = W - 24, y0 = HEAD_H + 24, y1 = H - 32;
    // 256, 160: station I's drawing to the left of its centre and station III's to the right, in world units;
    // 172: the lowest caption under a drawing; 14: a name's height in px
    const wd = (i, z) => { const n = stName(i, z); cx.font = n.font; return cx.measureText(n.txt).width; };
    const wide = z => Math.max(256 * z, wd(0, z) / 2) + (st[2].x - st[0].x) * z + Math.max(160 * z, 28 * z + 6 + wd(2, z));
    const top = Math.min(...st.map((q, i) => q.y + GLYPH_TOP[i] - 26)), bot = Math.max(...st.map(q => q.y + 172));
    // names as large as they go without running into one another (12px apart, unless one sits a line above the other)
    // and without costing the drawing more than a tenth of its size
    let z9 = 0;
    for (const px of [9, 11, 10, 9]) {
      NAME_PX = px;
      let lo = 0, hi = Math.min(k0.z, (y1 - y0 - 14) / (bot - top));
      if (wide(hi) > x1 - x0) { for (let n = 0; n < 24; n++) { const z = (lo + hi) / 2; wide(z) > x1 - x0 ? hi = z : lo = z; } hi = lo; }
      const k = { x: st[0].x, y: (top + bot) / 2, z: hi, ax: x0 + Math.max(256 * hi, wd(0, hi) / 2), ay: (y0 + 14 + y1) / 2 };
      const at = st.map((q, i) => { const sx = k.ax + (q.x - k.x) * hi, w = wd(i, hi), l = i < 2 ? sx - w / 2 : sx + 28 * hi + 6; return { l, r: l + w, y: (q.y + GLYPH_TOP[i]) * hi }; });
      if (!z9) { z9 = hi; continue; }
      if (px === 9 || hi >= .9 * z9 && [0, 1].every(i => at[i + 1].l - at[i].r >= 12 || Math.abs(at[i + 1].y - at[i].y) >= px + 6)) { k0 = k; break; }
    }
  }
  KF = [k0,
    ...WD.stations.map(s => ({ x: s.x, y: s.y, z: zAct, ax: anc[0], ay: anc[1] })),
    { x: 0, y: 0, z: zAct * 1.08, ax: anc[0], ay: anc[1] }];
  zDip = zOv * 1.7;
}

function cam(S) {
  if (S <= 0) return KF[0];
  if (S >= 4) return KF[4];
  const n = Math.floor(S), t = ss(.18, .82, S - n), P = i => KF[Math.max(0, Math.min(4, i))];
  const a = P(n - 1), b = P(n), c = P(n + 1), d = P(n + 2), t2 = t * t, t3 = t2 * t;
  const f = (a, b, c, d) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  let lz = lerp(Math.log(b.z), Math.log(c.z), t);
  if (n === 3) { const mid = (Math.log(b.z) + Math.log(c.z)) / 2; lz -= Math.max(0, mid - Math.log(zDip)) * Math.sin(Math.PI * t); }
  return { x: f(a.x, b.x, c.x, d.x), y: f(a.y, b.y, c.y, d.y), z: Math.exp(lz), ax: lerp(b.ax, c.ax, t), ay: lerp(b.ay, c.ay, t) };
}

function frontAt(S) {
  const st = WD.stations, k = [[0, 260], [.72, st[0].e], [1, st[0].x2 + 120], [1.72, st[1].e], [2, st[1].x2 + 120], [2.72, st[2].e], [3, st[2].x2 + 120], [3.4, WD.Ltot]];
  if (S >= 3.4) return WD.Ltot;
  for (let i = 0; i < k.length - 1; i++) if (S <= k[i + 1][0]) return lerp(k[i][1], k[i + 1][1], clamp01((S - k[i][0]) / (k[i + 1][0] - k[i][0])));
  return WD.Ltot;
}

// the pointer, mouse or finger, in client coordinates: the water parts around it. probeK widens its reach under a finger.
let mx = -1e4, my = -1e4, probeOn = false, probeLive = false, probeSrc = "", probeK = 1;
let view = { ox: 0, oy: 0, z: 1, top: 0 }, lit = [0, 0, 0], fonteAmt = 0;
// desktop: the right edge of the hero's text column, set with the cameras
let copyR = 0;
// Desktop: the chart runs behind the text column (the course even starts under the opening copy, and the stations slide
// across it between stops). While a text is up, nothing of the chart but its contours shows behind it: the bare contours
// under the text are kept aside before the water and the drawings go on, then laid back over them with soft edges. The
// chart surfaces once the text has all but left. The phone layouts keep the chart and the copy apart by other means.
const COVER = { cv: document.createElement("canvas"), cx: null };
function coverTake(S) {
  LAB.box = null;
  if (mobile || reduce || FLOW.on) return null;
  let o = 0, up = 0;
  for (let i = 0; i < 5; i++) { const v = beatO(i, S); if (v > o) { o = v; up = i; } }
  const a = ss(0, .25, o);
  if (a < .01) return null;
  // whole canvas pixels: the copy goes back exactly where it was taken, or the contours under the text would come back
  // resampled, a shade softer than the ones around them
  const r = beats[up].getBoundingClientRect(), E = 48, py = Math.max(0, Math.round((r.top - view.top - E) * dpr));
  const pw = Math.min(cv.width, Math.round((copyR + 56) * dpr)), ph = Math.min(cv.height, Math.round((r.bottom - view.top + E) * dpr)) - py;
  if (ph < 2 || pw < 2) return null;
  const k = COVER.cv;
  if (k.width !== pw || k.height !== ph) { k.width = pw; k.height = ph; COVER.cx = k.getContext("2d"); }
  const o2 = COVER.cx;
  o2.globalCompositeOperation = "copy"; o2.drawImage(cv, 0, py, pw, ph, 0, 0, pw, ph);
  // soft edges: to the right of the column, and above and below the text
  o2.globalCompositeOperation = "destination-in";
  let g = o2.createLinearGradient(pw - 56 * dpr, 0, pw, 0); g.addColorStop(0, "#000"); g.addColorStop(1, "rgba(0,0,0,0)");
  o2.fillStyle = g; o2.fillRect(0, 0, pw, ph);
  g = o2.createLinearGradient(0, 0, 0, ph); const e = Math.min(.45, E * dpr / ph);
  g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(e, "#000"); g.addColorStop(1 - e, "#000"); g.addColorStop(1, "rgba(0,0,0,0)");
  o2.fillStyle = g; o2.fillRect(0, 0, pw, ph);
  LAB.box = { a, x1: copyR + 12, y0: r.top - view.top - 12, y1: r.bottom - view.top + 12 };
  return { a, py };
}

function drawHero(now, dt, S) {
  const c = cx, cm = cam(S), z = cm.z, ox = cm.ax - cm.x * z, oy = cm.ay - cm.y * z - EX.by;
  const front = reduce ? WD.Ltot : frontAt(S);
  view = { ox, oy, z, top: cv.getBoundingClientRect().top };
  // (the still chart of reduced motion: on phones it shows the fountain; on desktop the source lies under the fade behind
  // the copy or at its edge, where a fountain would show by half, so the stream simply comes out from under the copy)
  fonteAmt = reduce ? (mobile ? 1 : 0) : ss(3.4, 3.9, S);
  WD.stations.forEach((st, i) => lit[i] = reduce ? 1 : ss(st.e, st.c, front));

  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = 1; c.fillStyle = BG; c.fillRect(0, 0, W, H);
  // contours: a coarse sheet for the overview, a fine one up close
  const hiA = ss(kLo * 1.5, kLo * 2.8, z);
  const sheet = (img, k, a, x0 = WD.bx0, y0 = WD.by0) => { if (a <= 0) return; c.globalAlpha = a; c.setTransform(dpr * z / k, 0, 0, dpr * z / k, dpr * (ox + x0 * z), dpr * (oy + y0 * z)); c.drawImage(img, 0, 0); };
  // inside the fine sheet's area the two sheets cross-fade with the zoom; outside it (desktop) the coarse one stays at full strength
  {
    const rx = ox + WD.bx0 * z, ry = oy + WD.by0 * z, rw = WD.bw * z, rh = WD.bh * z;
    const both = () => { sheet(WD.lo, WD.loK, 1 - hiA, WD.lx0, WD.ly0); sheet(WD.hi, WD.kHi, hiA); };
    const clip = out => { c.save(); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.beginPath(); if (out) c.rect(0, 0, W, H); c.rect(rx, ry, rw, rh); c.clip(out ? "evenodd" : "nonzero"); };
    if (mobile) both();
    else {
      if (rx > 0 || ry > 0 || rx + rw < W || ry + rh < H) { clip(true); sheet(WD.lo, WD.loK, 1, WD.lx0, WD.ly0); c.restore(); }
      clip(false); both(); c.restore();
    }
  }
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = 1;
  // (reduced motion has no cover either, but its labels still go on last: the still water would lie across a station's name)
  LAB.live = !mobile && !FLOW.on; LAB.now = now;
  const cover = coverTake(S);

  // the course: dry bed ahead of the front, live water behind it
  const { X, Y, NX, NY, Wd, TB, G, N, Ltot } = WD, fi = Math.min(N - 1, Math.floor(front / STEP));
  c.lineWidth = 1;
  c.strokeStyle = rgba(INK, .2); c.setLineDash([3, 6]); c.beginPath();
  for (let i = fi; i < N; i += 3) { const px = X[i] * z + ox, py = Y[i] * z + oy; i === fi ? c.moveTo(px, py) : c.lineTo(px, py); }
  c.stroke(); c.setLineDash([]);
  c.strokeStyle = rgba(MINT, .42); c.beginPath();
  for (let i = 0; i <= fi; i += 3) { const px = X[i] * z + ox, py = Y[i] * z + oy; i === 0 ? c.moveTo(px, py) : c.lineTo(px, py); }
  c.stroke();

  // the headwater: a small pool, its rim faint until the source is named
  const spx = ox, spy = oy;
  c.strokeStyle = rgba(MINT, reduce && !mobile ? 0 : .1 + .3 * fonteAmt); c.lineWidth = 1;
  c.beginPath(); c.ellipse(spx, spy, JET.pool * z, JET.pool * JET.squash * z, 0, 0, TAU); c.stroke();
  if (fonteAmt > 0) { c.fillStyle = rgba(MINT, .035 * fonteAmt); c.fill(); }
  // desktop: at the opening the headwater lies under the headline, so its dot and label wait until that copy has left
  const headA = mobile ? 1 : reduce ? 0 : ss(.3, .75, S);
  c.fillStyle = rgba(MINT, (.5 + .5 * fonteAmt) * headA); c.beginPath(); c.arc(spx, spy, Math.max(2, 4 * z), 0, TAU); c.fill();

  // stations: once the source is named they step back, so none lingers behind its copy on a narrow screen
  // (the static reduced-motion chart keeps them all)
  const stA = reduce ? 1 : 1 - fonteAmt;
  if (stA > .01) WD.stations.forEach((st, i) => {
    const sx = st.x * z + ox, sy = st.y * z + oy;
    if (sx < -340 * z || sx > W + 340 * z || sy < -320 * z || sy > H + 320 * z) return;
    c.globalAlpha = stA;
    c.setTransform(dpr * z, 0, 0, dpr * z, dpr * sx, dpr * sy);
    LAB.g = { x: sx, y: sy, z };
    GLYPHS[i](c, lit[i], now, z);
    LAB.g = null;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    let { font: nf, txt: name } = stName(i, z);
    c.font = nf; c.textAlign = "center";
    let nw = c.measureText(name).width;
    // A phone at station III's stop has no room for the name with its years to the right of the stream (see nameX), and the
    // stream ran through its first word. The years go: they are on the chip just below, at the head of the text.
    if (mobile && i === 2 && sx + 28 * z + 6 + nw > W - 16) { name = stName(i, z, true).txt; nw = c.measureText(name).width; }
    const ny = sy + (GLYPH_TOP[i] - 26) * z, nx = nameX(i, sx, nw, z);
    label(c, "st" + i, nx, ny - 10, nx + nw, ny + 3, () => { c.font = nf; c.textAlign = "left"; c.textBaseline = "alphabetic"; c.fillStyle = rgba(CU, .45 + .55 * lit[i]); c.fillText(name, nx, ny); }, 40);
    c.globalAlpha = 1;
  });
  // frame I: the tracked ball rides its own pass line
  if (lit[0] > .05) {
    const st = WD.stations[0], a0 = Math.floor(st.i0 / STEP), a1 = Math.floor(st.i1 / STEP);
    c.strokeStyle = rgba(CU, .45 * lit[0]); c.setLineDash([2, 4]); c.lineWidth = 1; c.beginPath();
    for (let i = a0; i <= a1; i += 2) { const px = X[i] * z + ox, py = Y[i] * z + oy; i === a0 ? c.moveTo(px, py) : c.lineTo(px, py); }
    c.stroke(); c.setLineDash([]);
    const bi = Math.floor(lerp(a0, a1, reduce ? .62 : (now * .00022) % 1));
    c.fillStyle = rgba(INK, lit[0]); c.beginPath(); c.arc(X[bi] * z + ox, Y[bi] * z + oy, Math.max(2.5, 6 * z), 0, TAU); c.fill();
    c.strokeStyle = rgba(CU, lit[0]); c.beginPath(); c.arc(X[bi] * z + ox, Y[bi] * z + oy, Math.max(5, 12 * z), 0, TAU); c.stroke();
  }

  // headwater label
  const lblY = view.lblY = spy - 290 * z;
  c.textAlign = "center"; c.font = `500 11px ${MONO}`;
  // the two labels share one spot: the first has gone before the second arrives, or their letters would overprint
  // desktop: on the way to the source the chart slides across the text column; a label shows once it is clear of it
  const headT = T("cv.head", "HEADWATER · UNSURVEYED"), srcT = T("cv.source", "THE SOURCE · BUILT AT CULLIGAN");
  const free = (key, t) => mobile || reduce ? 1 : unit(key, m => spx - c.measureText(t).width / 2 < copyR + 56 + m);
  const headOut = (1 - ss(0, .4, fonteAmt)) * free("head", headT), srcIn = ss(.55, 1, fonteAmt) * free("src", srcT);
  c.fillStyle = rgba(INK, .45 * headOut * headA); c.fillText(headT, spx, lblY);
  // desktop, reduced motion: the source lies under the fade behind the copy, where only the tail of its label would show
  // (on a short phone the fountain is drawn small and its jet reaches the second line of the label, which then steps aside)
  if (srcIn > 0 && (mobile || !reduce)) { c.fillStyle = rgba(MINT, srcIn); c.fillText(srcT, spx, lblY); c.font = `10px ${MONO}`; c.fillStyle = rgba(INK, .6 * srcIn * (mobile ? ss(.3, .4, z) : 1)); c.fillText("FONTE", spx, lblY + 16); }

  // particles
  const pmx = mx, pmy = my - view.top, R = 46 * probeK, R2 = R * R, probe = probeLive && !reduce;
  const sz = mobile ? 1.6 : 1.5, wob = now * .0021, turb = now * .009;
  c.fillStyle = rgba(MINT, 1);
  for (const p of parts) {
    if (!reduce) { p.u += p.sp * dt; if (p.u >= Ltot) p.u -= Ltot; }
    if (p.u > front) continue;
    const i = Math.min(N - 1, (p.u / STEP) | 0), g = G[i], tb = TB[i], w = Wd[i];
    let off;
    if (g === 2 && tb < .5) off = Math.round(p.o * 3) / 3 * w;
    else off = p.o * w + Math.sin(wob + p.ph + p.u * .02) * w * .25 + (tb > 0 ? Math.sin(turb * (1 + p.ph * .2) + p.ph * 3 + p.u * .09) * w * 1.1 * tb : 0);
    let px = (X[i] + NX[i] * off) * z + ox, py = (Y[i] + NY[i] * off) * z + oy;
    if (px < -4 || px > W + 4 || py < -4 || py > H + 4) continue;
    if (probe) { const dx = px - pmx, dy = py - pmy, d2 = dx * dx + dy * dy; if (d2 < R2 && d2 > .01) { const d = Math.sqrt(d2), k = (R - d) * .9 / d; px += dx * k; py += dy * k; } }
    if (FX.shocks.length) { const q = shockAt(px, py + view.top, 2); px += q[0]; py += q[1]; }
    // inside the pool the river surfaces gradually, so the fountain reads as what feeds it
    c.globalAlpha = (g >= 0 ? .5 + .45 * lit[g] : .5) * (front < Ltot ? ss(front, front - 160, p.u) : 1) * (1 - fonteAmt * (1 - ss(24, JET.pool * 1.05, p.u)));
    c.fillRect(px, py, sz, sz);
  }
  // the fountain: a jet of drops rising, arcing and falling back into the pool. Drops are drawn the way
  // the river is (crisp, full-resolution marks), stretched along their motion, over a soft glow.
  if (fonteAmt > .01 && spx > -300 * z && spx < W + 300 * z && spy > -320 * z && spy < H + 120 * z) {
    const sq = JET.squash, fa = fonteAmt, pr = JET.pool * z, shocked = FX.shocks.length > 0;
    // the pool surface, drawn in its own foreshortened plane: a soft upwelling and the landing ripples
    c.save(); c.beginPath(); c.ellipse(spx, spy, pr, pr * sq, 0, 0, TAU); c.clip();
    c.setTransform(dpr, 0, 0, dpr * sq, dpr * spx, dpr * spy);
    const pg = c.createRadialGradient(0, 0, 0, 0, 0, pr);
    pg.addColorStop(0, rgba(MINT, .2 * fa)); pg.addColorStop(.45, rgba(MINT, .07 * fa)); pg.addColorStop(1, rgba(MINT, 0));
    c.fillStyle = pg; c.fillRect(-pr, -pr, 2 * pr, 2 * pr);
    springRip = springRip.filter(r => { r.age += dt; return r.age < 1.3; });
    for (const r of springRip) {
      const k = r.age / 1.3, e = 1 - (1 - k) * (1 - k), rad = (4 + 34 * e) * z * r.s;
      let px = r.x * z, py = r.d * z;
      if (shocked) { const q = shockAt(spx + px, spy + py * sq + view.top, 2); px += q[0]; py += q[1] / sq; }
      c.globalAlpha = 1; c.lineWidth = 1 + (1 - k);
      c.strokeStyle = rgba(MINT, .26 * (1 - k) * (1 - k) * fa); c.beginPath(); c.arc(px, py, rad, 0, TAU); c.stroke();
      if (k < .35) { const gs = (26 + 30 * k) * z * r.s; c.globalAlpha = .5 * (1 - k / .35) * fa; c.drawImage(mistSprite, px - gs / 2, py - gs / 2, gs, gs); }
    }
    c.restore(); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = 1;

    c.globalCompositeOperation = "lighter";
    // the solid heart of the jet
    const colH = 205 * z, cg = c.createLinearGradient(0, spy, 0, spy - colH);
    cg.addColorStop(0, rgba(MINT, .22 * fa)); cg.addColorStop(.6, rgba(MINT, .09 * fa)); cg.addColorStop(1, rgba(MINT, 0));
    c.strokeStyle = cg; c.lineCap = "round"; c.lineWidth = Math.max(3, 16 * z); c.beginPath(); line(c, spx, spy, spx, spy - colH); c.stroke();
    // mist drifting off the crown
    for (const m of jetMist) {
      const tt = (now * .00016 * m.sp + m.ph) % 1, rr = 8 + 70 * tt, ms = (44 + 70 * tt) * z;
      const px = spx + Math.cos(m.a) * rr * z, py = spy + (Math.sin(m.a) * rr * sq - (218 - 80 * tt * tt)) * z;
      c.globalAlpha = .075 * Math.sin(Math.PI * tt) * fa; c.drawImage(mistSprite, px - ms / 2, py - ms / 2, ms, ms);
    }
    // drops: advance, place, and keep a short streak along the velocity
    const n = springParts.length, ds = Math.max(4, 9 * Math.sqrt(z)), ripP = mobile ? .035 : .02, ripMax = mobile ? 18 : 40, tail = .011;
    for (let k = 0; k < n; k++) {
      const p = springParts[k];
      if (!reduce) { p.t += dt; if (p.t >= p.T) { if (springRip.length < ripMax && Math.random() < ripP) springRip.push({ x: p.vx * p.T, d: p.vd * p.T, age: 0, s: .7 + Math.random() * .6 }); jetDrop(p, false); } }
      const t = p.t, h = p.vh * t - .5 * JET.g * t * t, u = t / p.T;
      let px = spx + p.vx * t * z, py = spy + (p.vd * t * sq - h) * z;
      if (px < -12 || px > W + 12 || py < -12 || py > H + 12) { jetB[k] = 9; continue; }
      if (probe) { const dx = px - pmx, dy = py - pmy, d2 = dx * dx + dy * dy; if (d2 < R2 && d2 > .01) { const d = Math.sqrt(d2), q = (R - d) * .9 / d; px += dx * q; py += dy * q; } }
      if (shocked) { const q = shockAt(px, py + view.top, 2); px += q[0]; py += q[1]; }
      let tx = p.vx * z * tail, ty = (p.vd * sq - (p.vh - JET.g * t)) * z * tail;
      if (tx * tx + ty * ty < .36) { tx = .6; ty = 0; }
      const j = k * 4; jetSeg[j] = px; jetSeg[j + 1] = py; jetSeg[j + 2] = px - tx; jetSeg[j + 3] = py - ty;
      jetB[k] = u > .93 ? Math.max(0, p.b - 2) : u < .04 ? Math.max(0, p.b - 1) : p.b;
      c.globalAlpha = fa * (.09 + .11 * Math.sin(Math.PI * u));
      const s = ds * p.s; c.drawImage(dotSprite, px - s / 2, py - s / 2, s, s);
    }
    c.globalCompositeOperation = "source-over";
    c.strokeStyle = rgba(MINT, 1); c.lineWidth = sz;
    for (let b = 0; b < 4; b++) {
      c.globalAlpha = JET_A[b] * fa; c.beginPath();
      for (let k = 0; k < n; k++) { if (jetB[k] !== b) continue; const j = k * 4; c.moveTo(jetSeg[j], jetSeg[j + 1]); c.lineTo(jetSeg[j + 2], jetSeg[j + 3]); }
      c.stroke();
    }
    c.lineCap = "butt";
  }
  c.globalAlpha = 1; c.fillStyle = rgba(MINT, 1);
  // the leading edge of the water
  // The marker's stroke is whatever width the station glyphs left behind, which grows as the chart shrinks: on a phone's
  // opening it swelled into a disc that covered the first station's label. Phones cap it.
  if (front < Ltot && !reduce) { const px = X[fi] * z + ox, py = Y[fi] * z + oy; if (mobile) c.lineWidth = Math.min(c.lineWidth, 4); c.strokeStyle = rgba(MINT, .8 * headA); c.beginPath(); c.arc(px, py, 4, 0, TAU); c.stroke(); }
  if (cover) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = cover.a; c.drawImage(COVER.cv, 0, cover.py); c.globalAlpha = 1; c.setTransform(dpr, 0, 0, dpr, 0, 0); }
  if (LAB.q.length) {
    for (const q of LAB.q) { const g = q.g, k = g ? dpr * g.z : dpr; c.setTransform(k, 0, 0, k, dpr * ((g ? g.x : 0) + q.dx), g ? dpr * g.y : 0); c.globalAlpha = q.a; q.draw(); }
    LAB.q.length = 0; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = 1; c.textAlign = "left"; c.textBaseline = "alphabetic";
  }
}

/* ---------- beats ---------- */
const beats = $$(".beat"), cue = $("#cue"), beatsEl = $(".beats"), skipEl = $(".skip"), stageEl = $(".stage");
// Phones: where each beat's copy starts, measured from the top of the stage. All five share one line (the CSS one) while the
// screen is tall enough; on a short screen a beat drops as far as its own length allows above the skip link, so the chart
// above it keeps as much room as it can. HEAD_H: the fixed header the chart has to clear.
const HEAD_H = 64, BEAT = { on: false, top: [0, 0, 0, 0, 0], ty: [0, 0, 0, 0, 0], bt: -1 };
// A phone on its side: the copy scrolls beside the pinned chart (see the "flow" rules in the stylesheet).
// y: where each beat starts along the scroll. h: its height. sc: the scroll at which the chart reaches that beat's act.
// ho: the scroll until which the chart holds on that act (its copy is still being read), before it travels to the next.
// run: how long the stage stays pinned. vis: the height the browser's bars never cover. hv: the height in view right now,
// eased (see frame) so the chart grows with the screen as the bars slide away instead of jumping.
// Read from the window's own size, not an orientation media query: after a rotation Safari can fire resize before the query flips.
const coarseMq = matchMedia("(pointer: coarse)"), flowFits = () => coarseMq.matches && innerWidth > innerHeight && innerHeight <= 540;
const FLOW = { on: false, mode: "", ch: 0, y: [0, 0, 0, 0, 0], h: [0, 0, 0, 0, 0], sc: [0, 0, 0, 0, 0], ho: [0, 0, 0, 0, 0], run: 1, vis: 0, hv: 0 };
const svhEl = document.createElement("div");
svhEl.style.cssText = "position:fixed;left:0;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none";
document.body.appendChild(svhEl);
function flowS(sc) {
  if (sc <= 0) return 0;
  const k = FLOW.sc, ho = FLOW.ho;
  for (let i = 0; i < 4; i++) if (sc <= k[i + 1]) return i + clamp01((sc - ho[i]) / Math.max(1, k[i + 1] - ho[i]));
  return 4 + .6 * clamp01((sc - k[4]) / Math.max(1, FLOW.run - k[4]));
}
// the short-screen layouts size the story from their copy; otherwise its height is the stylesheet's
function storyHeight() { return FLOW.on && !reduce ? FLOW.run + stageEl.offsetHeight + "px" : ""; }
// Two ways the copy can scroll past the pinned chart (FLOW.mode):
// "side", a phone on its side: copy on the left, chart on the right. Decided before the stage is measured, as its class
//   changes the stage's height.
// "under", an upright screen too short for a whole beat below the chart (a small phone, or large text): the chart keeps
//   a band at the top and the copy scrolls under it. Decided in layoutBeats, once the beats are measured.
function flowSync() {
  const side = flowFits() && !reduce;
  if (side === (FLOW.mode === "side")) return;
  flowMode(side ? "side" : "");
}
function flowMode(m) {
  if (m === FLOW.mode) return;
  const root = document.documentElement;
  FLOW.mode = m; FLOW.on = !!m; FLOW.hv = 0;
  root.classList.toggle("flow", m === "side"); root.classList.toggle("flow-u", m === "under");
  if (!m) beats.forEach(b => { b.style.translate = ""; });
}
const beatReset = () => { beats.forEach(b => { b.style.top = ""; }); beatsEl.style.top = ""; stageEl.style.removeProperty("--bt"); BEAT.on = false; BEAT.bt = -1; };
// lays the beats along the scroll: the first starts at top, each next one a gap below the last, inside a window ch tall
function flowLay(top, ch, tail) {
  const gap = Math.round(ch * .5);
  let y = top;
  beats.forEach((b, i) => { FLOW.y[i] = y; FLOW.h[i] = b.offsetHeight; y += FLOW.h[i] + gap; });
  FLOW.ch = ch;
  // pinned until the last beat has come fully into view
  FLOW.run = Math.max(1, FLOW.y[4] + FLOW.h[4] + tail - ch);
  // the chart reaches an act as that beat's heading comes a third of the way down the window
  const line = top + (ch - top) * .34;
  FLOW.sc = FLOW.y.map((v, i) => i ? Math.min(FLOW.run, v - line) : 0);
  // it holds there until the end of that beat's copy has come up to the middle of the window
  const mid = top + (ch - top) * .5;
  FLOW.ho = FLOW.sc.map((v, i) => i < 4 ? Math.max(v, Math.min(FLOW.sc[i + 1] - 1, FLOW.y[i] + FLOW.h[i] - mid)) : v);
  story.style.height = storyHeight();
}
// Phones: a long scroll cue (Italian) would run into the skip link beside it. It stays centred while there is room and
// otherwise shifts right until it is 20px clear of the link. Runs after the beats are laid out: the short-screen layouts hide it.
function cueFit() {
  cue.style.left = "";
  if (!mobile) return;
  const s = skipEl.getBoundingClientRect(), c = cue.getBoundingClientRect();
  if (s.width && c.width && s.right + 20 > c.left) cue.style.left = `calc(50% + ${Math.ceil(s.right + 20 - c.left)}px)`;
}
function layoutBeats() {
  if (FLOW.mode === "side") {
    if (BEAT.on) beatReset();
    const Hs = stageEl.offsetHeight;
    FLOW.vis = svhEl.offsetHeight || Hs;
    if (!FLOW.hv) FLOW.hv = Math.min(Hs, innerHeight);
    flowLay(HEAD_H + 22, Hs, 40);
    return;
  }
  const on = mobile && !reduce;
  if (!on) {
    flowMode("");
    story.style.height = "";
    if (BEAT.on) beatReset();
    if (mobile) {
      // reduced motion: the copy is laid out in the page and the chart is one still drawing above the first beat's text
      const t = Math.max(HEAD_H + 48, Math.round(beats[0].firstElementChild.getBoundingClientRect().top - stageEl.getBoundingClientRect().top));
      BEAT.top.fill(t); stageEl.style.setProperty("--bt", t + "px");
    }
    return;
  }
  const hs = beats.map(b => b.offsetHeight);
  if (hs.some(h => H - 62 - h < HEAD_H + 48)) {
    // the chart's band: about a third of the screen below the header
    const bt = HEAD_H + Math.round(Math.max(96, Math.min(200, H * .3)));
    flowMode("under"); beatReset();
    BEAT.top.fill(bt); stageEl.style.setProperty("--bt", bt + "px");
    flowLay(30, H - bt, 96);
    return;
  }
  flowMode("");
  story.style.height = "";
  BEAT.on = true;
  // Small tablets (wider than a phone): the copy is short there, so a line at 52% leaves the lower
  // third of the screen empty. It drops until the longest beat ends about a tenth of the screen above the skip link.
  const low = innerWidth > 560 ? H - 62 - Math.max(...hs) - Math.max(56, .1 * H) : 0;
  const base = Math.max(low, Math.min(.52 * H, innerWidth <= 560 ? H - 370 : Infinity));
  // room for a station drawn at full size, label and caption included
  const want = HEAD_H + 12 + 370 * Math.min(.3 * H / 290, .84 * W / 520) + 20;
  beatsEl.style.top = "0px";
  beats.forEach((b, i) => { BEAT.top[i] = Math.max(HEAD_H + 48, Math.round(Math.min(Math.max(base, want), H - 62 - hs[i]))); b.style.top = BEAT.top[i] + "px"; });
}
// the scrim follows the copy: its line sits on the beat being read and glides between two beats as they cross-fade.
// A beat drifts up as it leaves; the line rises with it, or the first line of the text would climb into the chart.
function scrimLine() {
  if (!BEAT.on) return;
  let n = 0, d = 0;
  beats.forEach((b, i) => { const o = +b.style.opacity || 0; n += o * (BEAT.top[i] + Math.min(0, BEAT.ty[i])); d += o; });
  if (d < .01) return;
  const v = Math.round(n / d);
  if (v !== BEAT.bt) { BEAT.bt = v; stageEl.style.setProperty("--bt", v + "px"); }
}
// How strongly hero text i shows at scroll position S. A beat has left before the next one arrives (out by +.55, in
// from -.45): two texts never show on top of each other.
function beatO(i, S) {
  const d = S - i;
  return i === 0 ? 1 - ss(.3, .55, S) : i === 4 ? ss(-.45, -.1, d) : ss(-.45, -.1, d) * (1 - ss(.3, .55, d));
}
function updateBeats(S) {
  if (reduce) return;
  if (FLOW.on) {
    // straight from the scroll position, not the eased S: the copy has to stay under the finger
    const sc = Math.max(0, Math.min(FLOW.run, -story.getBoundingClientRect().top));
    beats.forEach((b, i) => {
      const y = FLOW.y[i] - sc, vis = y < FLOW.ch && y + FLOW.h[i] > 0;
      b.style.opacity = 1; b.style.visibility = vis ? "visible" : "hidden"; b.style.pointerEvents = vis ? "auto" : "none";
      b.style.translate = `0 ${y.toFixed(1)}px`;
    });
  } else beats.forEach((b, i) => {
    const d = S - i;
    const o = beatO(i, S);
    b.style.opacity = o;
    b.style.visibility = o < .01 ? "hidden" : "visible";
    b.style.pointerEvents = o > .5 ? "auto" : "none";
    const ty = i === 0 ? -ss(.3, .55, S) * 24 : (1 - ss(-.45, 0, d)) * 24 - ss(.3, .55, d) * 24;
    b.style.translate = `0 ${ty}px`; BEAT.ty[i] = ty;
  });
  scrimLine();
  cue.style.opacity = 1 - ss(.1, .3, S);
  // the exit moves the text with the chart (transform, so it composes with each beat's own translate)
  const by = EX.by;
  beatsEl.style.transform = by > .05 ? `translateY(${(-by).toFixed(1)}px)` : "";
  const so = 1 - EX.pre;
  skipEl.style.opacity = so < 1 ? so.toFixed(3) : ""; skipEl.style.pointerEvents = so < .5 ? "none" : "";
  stageEl.style.setProperty("--seam", EX.pre.toFixed(3));
}

/* ---------- depth sections: one contour field down the whole page ---------- */
let heroEnd = 0, docH = 0, mouthY0 = 0, mouthH = 0, secTops = [];
const pageTop = el => el.getBoundingClientRect().top + scrollY;
function fieldP(x, y) { return Math.sin(x * .0042 + y * .0012) + Math.sin(y * .0039 - x * .0016 + 1) + .6 * Math.sin((x - y) * .0057); }
function depthAt(y) { return clamp01((y - heroEnd) / Math.max(1, docH - heroEnd)); }
const fonteEl = $("#fonte");
// storyRun: the scroll distance the story is pinned for
let storyRun = 1;
function measure() {
  heroEnd = pageTop(fonteEl);
  storyRun = Math.max(1, story.offsetHeight - (FLOW.on ? stageEl.offsetHeight : innerHeight));
  docH = document.documentElement.scrollHeight;
  const m = $("#mouth"); mouthY0 = pageTop(m) - 20; mouthH = m.offsetHeight + 20;
  secTops = $$(".depth").map(pageTop);
}
function paintSections() {
  for (const sec of $$(".depth")) {
    const c = sec.querySelector(".bgc"), w = sec.clientWidth, h = sec.offsetHeight, top = pageTop(sec);
    c.width = w; c.height = h;
    const o = c.getContext("2d"), s = 8, cols = Math.ceil(w / s) + 1, rows = Math.ceil(h / s) + 1, v = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++) { const y = top + j * s, k = 1 + 1.8 * depthAt(y); for (let i = 0; i < cols; i++) v[j * cols + i] = fieldP(i * s, y) * k; }
    const pN = new Path2D(), pI = new Path2D(); march(v, cols, rows, s, .3, pN, pI);
    o.lineWidth = 1; o.strokeStyle = rgba(INK, .05); o.stroke(pN); o.strokeStyle = rgba(MINT, .08); o.stroke(pI);
  }
}

/* ---------- the current in the left margin, down to the mouth ---------- */
const mcv = $("#margin"), mc = mcv.getContext("2d");
let MW = 0, MH = 0, mdpr = 1, mParts = [];
const BR = () => mobile ? [18, 60, 110, 170, 230, 290] : [70, 180, 300, 440, 600, 760];
const BL = [.55, .8, 1, .9, .7, .5];
const MX = () => mobile ? 10 : innerWidth >= 1100 ? 44 : 36;
const stemX = y => MX() + Math.sin(y / 310) * (mobile ? 3 : 7) + Math.sin(y / 113 + 1) * (mobile ? 1.2 : 2.5);
function sizeMargin() {
  mdpr = Math.min(devicePixelRatio, 2); MW = innerWidth; MH = innerHeight;
  mcv.width = MW * mdpr; mcv.height = MH * mdpr;
  const n = mobile ? 160 : 320;
  if (mParts.length !== n) mParts = Array.from({ length: n }, () => ({ y: -1e9, sp: 50 + Math.random() * 70, o: Math.random() * 2 - 1, b: (Math.random() * 6) | 0, ph: Math.random() * TAU, age: 0 }));
}
function drawMargin(now, dt) {
  const top = scrollY, bot = top + MH;
  mc.setTransform(mdpr, 0, 0, mdpr, 0, 0); mc.clearRect(0, 0, MW, MH);
  if (!reduce && EX.pre > 0 && EX.x < 1) drawCarry(now, dt);
  if (bot < heroEnd) return;
  const mouthEnd = mouthY0 + mouthH, y0 = Math.max(heroEnd, top - 10), y1 = Math.min(mouthY0, bot + 10);
  mc.lineWidth = 1; mc.strokeStyle = rgba(MINT, .3); mc.beginPath();
  for (let y = y0; y <= y1; y += 6) { const px = stemX(y), py = y - top; y === y0 ? mc.moveTo(px, py) : mc.lineTo(px, py); }
  if (y1 < mouthY0) {} else mc.lineTo(stemX(mouthY0), mouthY0 - top);
  mc.stroke();
  const br = BR(), sx0 = stemX(mouthY0);
  if (mouthY0 < bot) {
    mc.strokeStyle = rgba(MINT, .2); mc.beginPath();
    br.forEach((dx, b) => { for (let t = 0; t <= 1.001; t += .05) { const px = sx0 + dx * (1 - (1 - t) * (1 - t)), py = mouthY0 + t * mouthH * BL[b] - top; t === 0 ? mc.moveTo(px, py) : mc.lineTo(px, py); } });
    mc.stroke();
  }
  // a station tick at the top of each section
  for (const y of secTops) {
    if (y < top - 20 || y > bot + 20) continue;
    const px = stemX(y), py = y - top;
    mc.strokeStyle = rgba(CU, .9); mc.fillStyle = BG; mc.beginPath(); mc.arc(px, py, 3.5, 0, TAU); mc.fill(); mc.stroke();
  }
  const pmx = mx, pmy = my, R = 34 * probeK, R2 = R * R, probe = probeLive && !reduce;
  mc.fillStyle = rgba(MINT, 1);
  const lo = Math.max(heroEnd, top - 40), hi = Math.min(mouthEnd, bot + 40);
  if (hi <= lo) return;
  for (const p of mParts) {
    if (!reduce) { p.y += p.sp * dt; p.age += dt; }
    let t = 0, done = false;
    if (p.y >= mouthY0) { t = (p.y - mouthY0) / mouthH; done = t > BL[p.b]; }
    if (p.y < lo - 60 || p.y > hi + 60 || done) { p.y = lo + Math.random() * (hi - lo); p.age = 0; continue; }
    let px, a;
    if (p.y < mouthY0) { px = stemX(p.y) + p.o * 2.2 + Math.sin(now * .003 + p.ph) * .8; a = .75; }
    else { px = sx0 + br[p.b] * (1 - (1 - t) * (1 - t)) + p.o * 2; a = .75 * (1 - t / BL[p.b]); }
    let py = p.y - top;
    if (probe) { const dx = px - pmx, dy = py - pmy, d2 = dx * dx + dy * dy; if (d2 < R2 && d2 > .01) { const d = Math.sqrt(d2), k = (R - d) * .9 / d; px += dx * k; py += dy * k; } }
    if (FX.shocks.length) { const q = shockAt(px, py, 2); px += q[0]; py += q[1]; } // margin coordinates are client coordinates
    mc.globalAlpha = a * Math.min(1, p.age * 3 + (reduce ? 1 : 0)); mc.fillRect(px, py, 1.5, 1.5);
  }
  mc.globalAlpha = 1;
}

/* ---------- hero exit: the pool spills into a stream that becomes the margin current ---------- */
const CARRY = { x: new Float32Array(200), y: new Float32Array(200), s: new Float32Array(200), n: 0, parts: [] };
function drawCarry(now, dt) {
  const { ox, oy, z, top: vt } = view, pr = JET.pool * z;
  // leaves the pool at its lower-left rim, sweeps to the left margin, then follows the stem down
  const x0 = ox - pr * .5, y0 = oy + vt + pr * JET.squash * .866, yEnd = heroEnd - scrollY, dy = yEnd - y0;
  if (dy < 60 || yEnd < -40) return;
  const yM = mobile ? y0 + dy * .2 : yEnd - dy * .1, xM = stemX(yM + scrollY), h = yM - y0, dx = x0 - xM;
  const x1 = x0 - dx * (mobile ? .5 : .28), y1 = y0 + h * (mobile ? .35 : .9), x2 = xM, y2 = yM - h * (mobile ? .6 : .36);
  const C = CARRY; let n = 0, acc = 0;
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, u = 1 - t, a = u * u * u, b = 3 * u * u * t, cc = 3 * u * t * t, d = t * t * t;
    C.x[n] = a * x0 + b * x1 + cc * x2 + d * xM; C.y[n] = a * y0 + b * y1 + cc * y2 + d * yM;
    if (n) acc += Math.hypot(C.x[n] - C.x[n - 1], C.y[n] - C.y[n - 1]); C.s[n++] = acc;
  }
  for (let y = yM + 6; n < 199; y += 6) {
    const yy = Math.min(y, yEnd); C.x[n] = stemX(yy + scrollY); C.y[n] = yy;
    acc += Math.hypot(C.x[n] - C.x[n - 1], C.y[n] - C.y[n - 1]); C.s[n++] = acc;
    if (yy >= yEnd) break;
  }
  C.n = n;
  const L = acc, g = EX.pre * EX.pre * (3 - 2 * EX.pre), reach = L * g;
  // the bed: a thin line like the margin stem, rising out of the pool
  const lg = mc.createLinearGradient(x0, y0, x0 - 30, y0 + 60);
  lg.addColorStop(0, rgba(MINT, 0)); lg.addColorStop(1, rgba(MINT, .3));
  mc.strokeStyle = lg; mc.lineWidth = 1; mc.beginPath(); mc.moveTo(C.x[0], C.y[0]);
  for (let i = 1; i < n; i++) {
    if (C.s[i] <= reach) { mc.lineTo(C.x[i], C.y[i]); continue; }
    const k = (reach - C.s[i - 1]) / (C.s[i] - C.s[i - 1]); mc.lineTo(lerp(C.x[i - 1], C.x[i], k), lerp(C.y[i - 1], C.y[i], k)); break;
  }
  mc.stroke();
  const want = mobile ? 60 : 110;
  if (C.parts.length !== want) C.parts = Array.from({ length: want }, () => ({ s: Math.random(), sp: 60 + Math.random() * 70, o: Math.random() * 2 - 1, ph: Math.random() * TAU }));
  const pmx = mx, pmy = my, R = 34 * probeK, R2 = R * R, probe = probeLive;
  mc.fillStyle = rgba(MINT, 1);
  for (const p of C.parts) {
    p.s += p.sp * dt / L; if (p.s >= 1) p.s -= 1;
    const sd = p.s * L; if (sd > reach) continue;
    let lo = 1, hi = n - 1; while (lo < hi) { const m = (lo + hi) >> 1; C.s[m] < sd ? lo = m + 1 : hi = m; }
    const k = (sd - C.s[lo - 1]) / Math.max(.001, C.s[lo] - C.s[lo - 1]), tx = C.x[lo] - C.x[lo - 1], ty = C.y[lo] - C.y[lo - 1], tl = Math.hypot(tx, ty) || 1;
    const off = p.o * 2.2 + Math.sin(now * .003 + p.ph) * .8;
    let px = lerp(C.x[lo - 1], C.x[lo], k) - ty / tl * off, py = lerp(C.y[lo - 1], C.y[lo], k) + tx / tl * off;
    if (probe) { const ddx = px - pmx, ddy = py - pmy, d2 = ddx * ddx + ddy * ddy; if (d2 < R2 && d2 > .01) { const d = Math.sqrt(d2), q = (R - d) * .9 / d; px += ddx * q; py += ddy * q; } }
    if (FX.shocks.length) { const q = shockAt(px, py, 2); px += q[0]; py += q[1]; }
    mc.globalAlpha = .75 * ss(0, 70, sd) * ss(reach, reach - 50, sd); mc.fillRect(px, py, 1.5, 1.5);
  }
  mc.globalAlpha = 1;
}

/* ---------- the pointer: the currents part around the mouse or a finger ---------- */
if (finePointer) {
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY; probeOn = true; probeSrc = "mouse"; probeK = 1;
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => { probeOn = false; mx = my = -1e4; });
}
function updateProbe() {
  const touch = probeSrc === "touch";
  // a lifted finger: the water closes over 300ms
  if (touch && TF.relT) { const k = 1 - (performance.now() - TF.relT) / 300; if (k <= 0) touchDone(); else probeK = TOUCH_K * k; }
  probeLive = probeOn;
}
// A dragging finger leaves the wake a mouse does, and a tap parts the water where it landed for a moment.
// Every listener is passive and nothing is ever cancelled, so scrolling, taps and the widgets behave as without them.
// The browser sends pointercancel the moment it takes a touch for scrolling; from there the finger is followed through touchmove.
const TF = { down: null, follow: false, pinned: false, tm: 0, relT: 0, pinY: 0, fingers: 0 };
const TOUCH_K = 1.2, UI = "a, button, input, label, select, textarea, [role=button]";
function touchAt(x, y) { mx = x; my = y; probeOn = true; probeSrc = "touch"; probeK = TOUCH_K; TF.relT = 0; }
function touchDone() { probeOn = probeLive = false; mx = my = -1e4; probeK = 1; probeSrc = ""; TF.relT = 0; }
function touchLift() {
  clearTimeout(TF.tm); TF.follow = TF.pinned = false;
  if (probeSrc !== "touch" || !probeOn || TF.relT) return;
  if (reduce) touchDone(); else TF.relT = performance.now();
}
function touchPin(x, y) {
  clearTimeout(TF.tm); TF.follow = false; TF.pinned = true; TF.pinY = scrollY;
  touchAt(x, y); updateProbe();
  TF.tm = setTimeout(touchLift, 900);
}
function touchMove(x, y) {
  const d = TF.down; if (!d) return;
  if (!d.drag && Math.hypot(x - d.x, y - d.y) > 8) { d.drag = true; if (TF.pinned) touchLift(); }
  if (d.drag && !reduce) { TF.follow = true; touchAt(x, y); }
}
function touchStop() { if (TF.follow) touchLift(); TF.down = null; }
const touchPtr = e => (e.pointerType === "touch" || e.pointerType === "pen") && e.isPrimary;
addEventListener("pointerdown", e => { if (touchPtr(e)) TF.down = { x: e.clientX, y: e.clientY, t: performance.now(), el: e.target, drag: false }; }, { passive: true });
addEventListener("pointermove", e => { if (touchPtr(e)) touchMove(e.clientX, e.clientY); }, { passive: true });
addEventListener("pointerup", e => {
  if (!touchPtr(e)) return;
  const d = TF.down; if (!d) return;
  const was = TF.follow; touchStop();
  if (was || d.drag || performance.now() - d.t > 350 || (d.el.closest && d.el.closest(UI))) return;
  touchPin(e.clientX, e.clientY);
}, { passive: true });
addEventListener("pointercancel", e => { if (!touchPtr(e) || !TF.down) return; TF.down.drag = true; if (!TF.fingers) touchStop(); }, { passive: true });
addEventListener("touchstart", e => { TF.fingers = e.touches.length; if (TF.fingers > 1) touchStop(); }, { passive: true });
addEventListener("touchmove", e => { if (e.touches.length === 1) touchMove(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
const touchEnd = e => { TF.fingers = e.touches.length; if (!TF.fingers) touchStop(); };
addEventListener("touchend", touchEnd, { passive: true }); addEventListener("touchcancel", touchEnd, { passive: true });
// the spot belongs to the page that was tapped: once the page moves under it, it goes
addEventListener("scroll", () => { if (TF.pinned && Math.abs(scrollY - TF.pinY) > 12) touchLift(); }, { passive: true });

/* ---------- sizing and the loop ---------- */
function resizeHero() {
  flowSync();
  W = cv.clientWidth; H = cv.clientHeight; dpr = Math.min(devicePixelRatio, 2);
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const m = innerWidth < 861;
  if (m !== mobile || !WD) { mobile = m; WD = buildWorld(); initParticles(); }
  layoutBeats(); cueFit(); computeCams();
}
// the copy changed height (fonts arrived): refit the beats and the cameras that depend on them
function refitHero() { layoutBeats(); cueFit(); computeCams(); }
let rsT = 0;
function relayout() { measure(); paintSections(); }
function onResize() {
  resizeHero(); sizeMargin();
  clearTimeout(rsT); rsT = setTimeout(() => { relayout(); if (reduce) staticDraw(); }, 180);
  if (reduce) staticDraw();
}
function staticDraw() { drawHero(0, 0, 0); drawMargin(0, 0); }

resizeHero(); sizeMargin(); measure();
addEventListener("resize", onResize);
document.fonts && document.fonts.ready.then(() => { refitHero(); relayout(); if (reduce) staticDraw(); });
addEventListener("load", () => { refitHero(); relayout(); if (reduce) staticDraw(); });
relayout();

/* ---------- the click wave ---------- */
// rings: the still circle that stands in for the wave under reduced motion
const FX = { rings: [], shocks: [] };
// Shockwave: a decelerating ring; when it reaches a point, that point gets a spring "kick":
// it eases out, comes back in with one small overshoot and settles (underdamped, zeta ~0.45).
const SHOCK = { dur: 3200, clamp: 18, wn: 8.4, zeta: .45 };
const SPR = (() => { const wd = SHOCK.wn * Math.sqrt(1 - SHOCK.zeta ** 2), dec = SHOCK.zeta * SHOCK.wn, tp = Math.atan(wd / dec) / wd; return { wd, dec, norm: 1 / (Math.exp(-dec * tp) * Math.sin(wd * tp)) }; })();
function shockR(t, touch) { const v0 = touch ? 700 : 900; return t <= 1 ? v0 * t - 150 * t * t : (v0 - 150) + (v0 - 300) * (t - 1); }
function shockHitT(dist, touch) { const v0 = touch ? 700 : 900, r1 = v0 - 150; return dist <= r1 ? (v0 - Math.sqrt(v0 * v0 - 600 * dist)) / 300 : 1 + (dist - r1) / (v0 - 300); }
function spring(tau) { return tau <= 0 ? 0 : Math.exp(-SPR.dec * tau) * Math.sin(SPR.wd * tau) * SPR.norm; }
// Displacement at a client point, summed over live shocks (origins in client coordinates).
function shockAt(cxp, cyp, gain = 1) {
  let ox = 0, oy = 0;
  for (const k of FX.shocks) {
    const dx = cxp - k.x, dy = cyp - k.y, dist = Math.hypot(dx, dy);
    if (dist < .5) continue;
    const tau = (fxNow - k.t0) / 1000 - shockHitT(dist, k.touch);
    if (tau <= 0 || tau > 2) continue;
    let A = (3 + 11 * Math.exp(-dist / 450)) * k.power;
    if (dist < 60) A = Math.min(A, 10);
    const a = A * spring(tau) * gain;
    ox += dx / dist * a; oy += dy / dist * a;
  }
  const m = Math.hypot(ox, oy), cap = SHOCK.clamp * gain;
  return m > cap ? [ox / m * cap, oy / m * cap] : [ox, oy];
}
// Targets: the nearest non-inline box around every piece of visible text, plus media and controls.
// Inline boxes ignore CSS translate, which is why links and labels did not move before.
function shockTargets() {
  const roots = [...document.querySelectorAll("main, #nav, footer, .skip, .cue")];
  const out = new Set(), big = el => { const r = el.getBoundingClientRect(); return r.width > innerWidth * .7 && r.height > innerHeight * .6; };
  const blockOf = el => { while (el && el !== document.body) { const d = getComputedStyle(el).display; if (d !== "inline" && d !== "contents") return el; el = el.parentElement; } return null; };
  for (const root of roots) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    for (let n; (n = walk.nextNode());) { const b = blockOf(n.parentElement); if (b) out.add(b); }
    root.querySelectorAll("svg, img, button, input, .btn, hr, .chip i, .reach .n, .fw-vis, .chan-vis").forEach(el => { const b = blockOf(el); if (b) out.add(b); });
    // framed components (cards, pills, boxes) move as one piece with their content
    root.querySelectorAll("*").forEach(el => {
      const cs = getComputedStyle(el);
      if (cs.display === "inline" || cs.display === "contents" || cs.position === "fixed") return;
      const framed = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderBottomWidth) > 0 && cs.borderTopStyle + cs.borderLeftStyle + cs.borderBottomStyle !== "nonenonenone";
      const filled = cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent";
      if ((framed || filled) && !big(el)) out.add(el);
    });
  }
  const pageOwned = el => el.style.translate && !shockLive.has(el); // e.g. hero beats animate their own translate
  for (const el of [...out]) if (pageOwned(el)) { out.delete(el); el.querySelectorAll("*").forEach(c => { if (getComputedStyle(c).display !== "inline") out.add(c); }); }
  const list = [...out].filter(el => !big(el) && el.tagName !== "CANVAS" && getComputedStyle(el).position !== "fixed" && !pageOwned(el));
  const set = new Set(list);
  // outermost wins: an element inside another target moves with it
  return list.filter(el => { for (let p = el.parentElement; p; p = p.parentElement) if (set.has(p)) return false; return true; });
}
let shockLive = new Set();
function shockFrame() {
  const next = new Map();
  for (const k of FX.shocks) for (const it of k.items) {
    const q = shockAt(it.x, it.y), cur = next.get(it) || [0, 0];
    next.set(it, [q[0], q[1]]);
  }
  const touched = new Set();
  for (const [it, q] of next) {
    const m = Math.hypot(q[0], q[1]);
    it.el.style.translate = m > .05 ? `${q[0].toFixed(2)}px ${q[1].toFixed(2)}px` : "";
    if (it.small) { const k = FX.shocks[FX.shocks.length - 1], side = Math.sign((it.x - k.x) * q[1] - (it.y - k.y) * q[0]) || 1; it.el.style.rotate = m > .05 && !k.touch ? `${(side * Math.min(.6, m / 14 * .6)).toFixed(3)}deg` : ""; }
    touched.add(it.el);
  }
  for (const el of shockLive) if (!touched.has(el)) { el.style.translate = ""; el.style.rotate = ""; }
  shockLive = touched;
}
function shockEnd() { for (const el of shockLive) { el.style.translate = ""; el.style.rotate = ""; } shockLive = new Set(); }
let fxNow = performance.now();
const fxc = document.createElement("canvas"); fxc.setAttribute("aria-hidden", "true");
fxc.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:24";
document.body.appendChild(fxc);
const fx = fxc.getContext("2d");
function fxSize() { const d = Math.min(devicePixelRatio, 2); fxc.width = innerWidth * d; fxc.height = innerHeight * d; fx.setTransform(d, 0, 0, d, 0, 0); }
fxSize(); addEventListener("resize", fxSize);
let fxRunning = false;
function fxFrame(now) {
  now = Math.max(now, performance.now()); fxNow = now;
  fx.clearRect(0, 0, innerWidth, innerHeight);
  FX.rings = FX.rings.filter(r => {
    const t = (now - r.t0) / 400; if (t >= 1) return false;
    fx.strokeStyle = rgba(MINT, (.35 * (1 - t)).toFixed(3)); fx.lineWidth = 1;
    fx.beginPath(); fx.arc(r.x, r.y, 120, 0, TAU); fx.stroke(); return true;
  });
  const hadShock = FX.shocks.length > 0;
  FX.shocks = FX.shocks.filter(k => now - k.t0 < SHOCK.dur);
  for (const k of FX.shocks) {
    const age = Math.max(0, now - k.t0) / 1000, r = shockR(age, k.touch), life = Math.max(0, 1 - (now - k.t0) / (SHOCK.dur * .7));
    if (life <= 0) continue;
    fx.lineWidth = 1;
    fx.strokeStyle = rgba(MINT, (.35 * life).toFixed(3)); fx.beginPath(); fx.arc(k.x, k.y, r, 0, TAU); fx.stroke();
    if (r > 90) { fx.strokeStyle = rgba(MINT, (.12 * life).toFixed(3)); fx.beginPath(); fx.arc(k.x, k.y, r - 90, 0, TAU); fx.stroke(); }
  }
  if (FX.shocks.length) shockFrame(); else if (hadShock) shockEnd();
  if (FX.rings.length || FX.shocks.length) requestAnimationFrame(fxFrame);
  else { fxRunning = false; fx.clearRect(0, 0, innerWidth, innerHeight); }
}
function fxStart() { if (!fxRunning) { fxRunning = true; requestAnimationFrame(fxFrame); } }
// on touch the effect waits for a real tap: a finger that starts a scroll must not set off a wave
let fxTap = null;
document.addEventListener("pointerdown", e => { if (e.pointerType === "touch" || e.pointerType === "pen") { fxTap = { x: e.clientX, y: e.clientY, t: performance.now() }; return; } fxClick(e); });
document.addEventListener("pointercancel", () => { fxTap = null; });
document.addEventListener("pointerup", e => {
  const d = fxTap; fxTap = null;
  if (d && performance.now() - d.t < 350 && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) fxClick(e);
});
function fxClick(e) {
  if (e.button > 0 || e.target.closest(UI)) return;
  const x = e.clientX, y = e.clientY, now = performance.now();
  if (reduce) { FX.rings.push({ x, y, t0: now }); fxStart(); return; }
  const sel = getSelection(); if (sel && String(sel).length) return;
  const last = FX.shocks[FX.shocks.length - 1]; if (last && now - last.t0 < 350) return;
  const touch = e.pointerType === "touch";
  shockEnd();
  const items = shockTargets().map(el => { const r = el.getBoundingClientRect(); return { el, x: r.left + r.width / 2, y: r.top + r.height / 2, small: el.matches("nav li, nav a, .btn, button, li, .chip, .tag") }; })
    .filter(it => it.y > -300 && it.y < innerHeight + 300);
  FX.shocks = touch ? [] : FX.shocks.slice(-1); // at most two waves at once, one on touch
  FX.shocks.push({ x, y, t0: now, power: touch ? .6 : 1, touch, items });
  fxStart();
}

// pre: 0..1 over the last stretch of the pinned run. x: 0..1 as the next section's top edge crosses the screen.
function exitState(r) {
  const fTop = fonteEl.getBoundingClientRect().top, D = Math.min(innerHeight * (mobile ? .05 : .22), storyRun * .1);
  EX.pre = clamp01((-r.top - (storyRun - D)) / D); EX.x = clamp01(1 - fTop / innerHeight);
  EX.by = D / 2 * EX.pre * EX.pre; // eases the chart up to scroll speed, so the pin lets go without a jolt
}
let S = 0, last = performance.now();
const nav = $("#nav");
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  const r = story.getBoundingClientRect();
  exitState(r);
  if (FLOW.mode === "side") { const hv = Math.min(H, innerHeight); if (Math.abs(hv - FLOW.hv) > .5) { FLOW.hv += (hv - FLOW.hv) * Math.min(1, dt * 9); computeCams(); } }
  const target = FLOW.on ? flowS(-r.top) : clamp01(-r.top / storyRun) * 4.6;
  S += (target - S) * Math.min(1, dt * 7);
  if (r.bottom > 0) { drawHero(now, dt, S); updateBeats(S); }
  drawMargin(now, dt);
  updateProbe();
  // Desktop, short window: as the hero lets go, the last text and the source's label ride up with the chart and reach the
  // header before the hero has gone. The header takes its ground from that moment, not only once the hero is past.
  const under = !mobile && !FLOW.on && !reduce && EX.pre > 0 && Math.min(view.lblY - 12, beats[4].getBoundingClientRect().top) < HEAD_H;
  nav.classList.toggle("solid", under || scrollY > pageTop(story) + storyRun);
  requestAnimationFrame(frame);
}
if (reduce) {
  staticDraw();
  // On a phone the still chart starts right under the header and the first text follows within the screen: both scroll up
  // into the header long before .8 of a screen, and printed over the logo and the buttons. There it takes its ground at once.
  addEventListener("scroll", () => { drawMargin(0, 0); nav.classList.toggle("solid", scrollY > (mobile ? 8 : innerHeight * .8)); }, { passive: true });
} else requestAnimationFrame(frame);

/* ---------- how much Fonte may do on its own: one tiered fountain, read through a single control ---------- */
// home: the tier the work lives in (1 routine, 2 owned areas, 3 the core). fx: where its float sits in that basin.
// lvl: what Fonte may do at each position (0 a person leads, 1 Fonte works with a person alongside, 2 on its own).
// Exactly three states, one wording each; a row's text always follows its level.
const V_EN = ["A person leads.", "Supervised.", "Merges on proof."];
// Proof in place, cumulative: no checks, then the gates of the verification section. Each stop answers one question
// (ASKS), which is the question about one kind of mistake (miss). One cause per state: with no checks a person
// leads; from the first stop on Fonte works supervised; a kind of work merges on its own from its own stop (at) on.
const STOPS_EN = ["None", "Rehearsal", "Regression", "Shadow", "Rings"], LAST = STOPS_EN.length - 1;
const ASKS_EN = ["No checks yet", "Does it run?", "Does what worked still work?", "Does real traffic agree?", "Is it safe live?"];
const TASKS = [
  { n: "Update a dependency", home: 1, fx: -34, at: 1, miss: "doesn’t build, deploy or start" },
  { n: "Fix a bug inside one service", home: 1, fx: 36, at: 2, miss: "breaks something that used to work" },
  { n: "Change a shared interface", home: 2, fx: 40, at: 3, miss: "breaks what depends on it" },
  { n: "Change shared infrastructure", home: 3, fx: -66, at: 4, miss: "does damage that only shows live" }
];
TASKS.forEach(t => { t.en = [t.n, t.miss]; t.lvl = STOPS_EN.map((_, s) => s === 0 ? 0 : s >= t.at ? 2 : 1); });
// the wording follows the page language: English is written here, Italian comes from the dictionary
let V_LVL, STOPS, ASKS, CAUGHT;
function fwLang() {
  V_LVL = T("fw.levels", V_EN); STOPS = T("fw.stops", STOPS_EN); ASKS = T("fw.asks", ASKS_EN);
  CAUGHT = T("fw.caught", STOPS_EN.map(n => `Caught by ${n}.`));
  const n = T("fw.tasks", null), m = T("fw.miss", null);
  TASKS.forEach((t, i) => { t.n = n ? n[i] : t.en[0]; t.miss = m ? m[i] : t.en[1]; t.text = t.lvl.map(l => V_LVL[l]); });
}
fwLang();
// The whole picture: dry with no checks; a basin fills once work that lives there merges on proof; a trickle shows
// where the next stop leads.
const REACH = [[.1, 0, 0], [1, .14, 0], [1, .3, 0], [1, 1, .14], [1, 1, .88]];
const FW = { stop: 1, hover: -1 };
const fwLive = $("#fw-live"), stopBtns = $$(".when button"), fwRows = $$(".fw-rows li"), fwAsk = $("#fw-ask");
// the thumb slides between the proof stops
function whenThumb() {
  const w = $(".when"), b = w.querySelector('[aria-pressed="true"]'); if (!b || !b.offsetWidth) return;
  w.style.setProperty("--tx", b.offsetLeft + "px"); w.style.setProperty("--tw", b.offsetWidth + "px"); w.classList.add("thumb");
}
// a line crossfades while the water starts to move, so text and picture change together
function fwText(el, txt, instant) {
  if (el._want === txt) return false;
  const had = el._want !== undefined; el._want = txt; clearTimeout(el._t);
  if (instant || reduce || !had) { el.textContent = txt; el.style.opacity = ""; return had; }
  el.style.opacity = 0; el._t = setTimeout(() => { el.textContent = txt; el.style.opacity = ""; }, 190);
  return true;
}
function fwRender(instant) {
  const s = FW.stop;
  stopBtns.forEach((b, i) => { b.setAttribute("aria-pressed", String(i === s)); b.classList.toggle("done", i > 0 && i < s); });
  whenThumb();
  fwAsk.textContent = ASKS[s];
  // every kind of work at this stop; the lines that just changed light up briefly
  fwRows.forEach((li, i) => {
    const changed = fwText(li.querySelector(".vd"), TASKS[i].text[s], instant);
    li.dataset.l = TASKS[i].lvl[s];
    if (changed && !instant && !reduce) { li.classList.remove("chg"); void li.offsetWidth; li.classList.add("chg"); }
  });
  tiersKick();
}
function fwStop(v, say) {
  const from = FW.stop; if (v === from || v < 0 || v > LAST) return;
  if (v > from) TS.surge = 1;
  FW.stop = v; fwRender();
  if (say) fwLive.textContent = `${T("fw.proof", "Proof in place")}: ${STOPS[v]}. ` + TASKS.filter(k => k.text[v] !== k.text[from]).map(k => `${k.n}: ${k.text[v]}`).join(" ");
}
addLangListener(() => { fwLang(); fwLive.textContent = ""; fwRender(true); });
stopBtns.forEach((b, i) => b.addEventListener("click", () => fwStop(i, true)));
// the stops behave as one stepped control: arrow keys move along it
$(".when").addEventListener("keydown", e => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], to = e.key === "Home" ? 0 : e.key === "End" ? LAST : d ? FW.stop + d : -1;
  if (to < 0 || to > LAST) return;
  e.preventDefault(); stopBtns[to].focus(); stopBtns[to].click();
});
// pointing at a line rings its float in the water
fwRows.forEach((li, i) => {
  const set = v => () => { if (FW.hover !== v) { FW.hover = v; if (reduce) tiersKick(); } };
  li.addEventListener("pointerenter", set(i)); li.addEventListener("pointerleave", set(-1));
});

// Tiered fountain, side view, in a 420 x 430 drawing space. Basins are line art; water is mint.
// Everything that moves is a damped spring or a falling body, so nothing pops when the proof changes.
const tcv = $("#tiers"), tc = tcv.getContext("2d"), TW = 420, TH = 430, TG = 900, JG = 520;
const BASINS = [
  { cx: 210, ry: 128, hw: 60, dp: 22, flat: 0, name: "ROUTINE" },
  { cx: 210, ry: 246, hw: 122, dp: 30, flat: 0, name: "OWNED AREAS" },
  { cx: 210, ry: 372, hw: 198, dp: 34, flat: 1, name: "THE CORE" }
];
const NOZ = BASINS[0].ry - 8;
// half width of a basin at depth y (bowls are quadratic curves, the base pool a shallow trough)
function bHalf(b, y) {
  const k = clamp01((y - b.ry) / b.dp);
  if (b.flat) return b.hw - 16 * k;
  return b.hw * Math.sqrt(1 - k);
}
// the inner wall of a basin under x
function wallY(b, x) {
  const d = Math.abs(x - b.cx); if (d >= b.hw) return b.ry;
  if (b.flat) return b.ry + b.dp * Math.min(1, (b.hw - d) / 16);
  const q = d / b.hw; return b.ry + b.dp * (1 - q * q);
}
function bPath(c, b) {
  c.beginPath(); c.moveTo(b.cx - b.hw, b.ry);
  if (b.flat) { c.lineTo(b.cx - b.hw + 16, b.ry + b.dp); c.lineTo(b.cx + b.hw - 16, b.ry + b.dp); c.lineTo(b.cx + b.hw, b.ry); }
  else c.quadraticCurveTo(b.cx, b.ry + 2 * b.dp, b.cx + b.hw, b.ry);
}
const surfY = (b, f) => b.ry + b.dp * (1 - f);
// lv: water level per basin (spring); hj: jet height (spring); seg: the sheets falling from the two upper
// rims, each a stretch of water between a head and a tail time; lit: eased highlight; fl/fh/fa: the floats.
const TS = { lv: [0, 0, 0], lvV: [0, 0, 0], hj: 0, hjV: 0, seg: [[], []], land: [null, null], lit: [0, 0, 0], fl: [0, 0, 0, 0], fh: [0, 0, 0, 0], fa: 0,
  jet: [], rip: [], surge: 0, run: false, last: 0, vis: false, w: 0, init: false, small: false };
// verification is the pressure: each proof stop lifts the jet, work that is still supervised at this stop stirs it less
function tJetH() { return [30, 60, 76, 92, 108][FW.stop] * (REACH[FW.stop][0] < 1 ? .62 : 1); }
// The pointer touches the water like a finger drawn through a stream: nothing parts and nothing breaks.
// A moving pointer drags the water near it sideways through a soft spring, so a sheet leans, lets go and
// settles; a still pointer does nothing. TP.o is that sideways lean, in drawing units.
const TP = { on: false, x: 0, y: 0, rx: 0, ry: 0, vx: 0, sp: 0, o: 0, ov: 0, rip: 0 };
let tQx = 0, tQy = 0;
// The click wave: where the drawing sits in the window and how many pixels one drawing unit is, set per frame while a wave is live.
let tShk = null;
function tShock(x, y, w) { const q = shockAt(tShk.l + x * tShk.s, tShk.t + y * tShk.s, 2 * w); q[0] /= tShk.s; q[1] /= tShk.s; return q; }
function tPointer(dt) {
  const r = tcv.getBoundingClientRect(), u = TW / Math.max(1, r.width), x = (mx - r.left) * u, y = (my - r.top) * u;
  const on = probeOn && !reduce && x > -24 && x < TW + 24 && y > -24 && y < TH + 24;
  if (on) {
    if (!TP.on) { TP.x = TP.rx = x; TP.y = TP.ry = y; TP.vx = TP.sp = 0; }
    const q = 1 / Math.max(dt, .004), k = Math.min(1, dt * 10), f = Math.min(1, dt * 16);
    TP.vx += (Math.max(-240, Math.min(240, (x - TP.rx) * q)) - TP.vx) * k;
    TP.sp += (Math.min(300, Math.hypot(x - TP.rx, y - TP.ry) * q) - TP.sp) * k;
    TP.x += (x - TP.x) * f; TP.y += (y - TP.y) * f; TP.rx = x; TP.ry = y;
  } else TP.vx = TP.sp = 0;
  TP.on = on;
  const tgt = Math.max(-9, Math.min(9, TP.vx * .05));
  TP.ov += (130 * (tgt - TP.o) - 12 * TP.ov) * dt; TP.o += TP.ov * dt;
  // crossing a surface leaves a small ripple behind the pointer
  TP.rip -= dt;
  if (on && TP.rip <= 0 && TP.sp > 30 && TS.rip.length < 16) for (let i = 0; i < 3; i++) {
    const b = BASINS[i]; if (TS.lv[i] < .06) continue;
    const sy = surfY(b, TS.lv[i]);
    if (Math.abs(TP.y - sy) < 8 && Math.abs(TP.x - b.cx) < bHalf(b, sy) - 9) { TS.rip.push({ x: TP.x, i, age: 0, s: .7 }); TP.rip = .28; }
  }
}
// a point on a stream of water, leaned by the pointer with a smooth falloff in both directions
function tP(x, y, amp) {
  tQx = x; tQy = y; if (!amp) return;
  if (Math.abs(TP.o) >= .03) { const dx = x - TP.x, dy = y - TP.y; tQx += amp * TP.o * Math.exp(-dx * dx / 1100 - dy * dy / 2400); }
  // the click wave moves the water too; like the lean, it fades to nothing where a sheet meets a rim or the jet leaves the nozzle
  if (tShk) { const q = tShock(x, y, Math.min(1, amp * 2)); tQx += q[0]; tQy += q[1]; }
}
function tJet(p, scatter) {
  const core = Math.random() < .58, v0 = Math.sqrt(2 * JG * Math.max(8, TS.hj));
  p.x = BASINS[0].cx + (Math.random() * 2 - 1) * 1.5; p.y = NOZ;
  p.vy = -v0 * (core ? .86 + Math.random() * .14 : .55 + Math.random() * .3);
  p.vx = (Math.random() * 2 - 1) * (core ? 6 : 24); p.s = .7 + Math.random() * .6; p.b = (Math.random() * 3) | 0;
  if (scatter) { const t = Math.random() * 2 * -p.vy / JG; p.x += p.vx * t; p.y += p.vy * t + .5 * JG * t * t; p.vy += JG * t; }
  return p;
}
function tSize() {
  const w = tcv.clientWidth; if (!w || w === TS.w) return; TS.w = w;
  const d = Math.min(devicePixelRatio, 2), h = w * TH / TW;
  tcv.width = Math.round(w * d); tcv.height = Math.round(h * d);
}
// where the sheet leaving basin i lands in the one below: on the water, or on the dry wall above it
function tLand(i) {
  const up = BASINS[i], lo = BASINS[i + 1], sy = surfY(lo, clamp01(TS.lv[i + 1])), vx = 15 + .13 * TS.hj;
  let T = Math.sqrt(2 * (lo.ry + lo.dp - up.ry) / TG);
  for (let k = 1; k <= 40; k++) { const t = T * k / 40, x = up.cx - up.hw - vx * t, y = up.ry + .5 * TG * t * t; if (y >= Math.min(sy, wallY(lo, x))) { T = t; break; } }
  const dx = up.hw + vx * T;
  return { T, vx, dx, y: Math.min(sy, wallY(lo, up.cx - dx)), sy, edge: bHalf(lo, sy) };
}
function tStep(dt) {
  const tgt = REACH[FW.stop], ease = (a, b, r) => a + (b - a) * Math.min(1, dt * r);
  if (!TS.init) { TS.init = true; TS.hj = tJetH(); TS.lv[0] = tgt[0]; }
  // jet height: a slightly soft spring, so a change of pressure arrives as a swell
  const hT = tJetH(); TS.hjV += (36 * (hT - TS.hj) - 9.6 * TS.hjV) * dt; TS.hj += TS.hjV * dt;
  TS.surge = Math.max(0, TS.surge - dt * 1.4);
  // sheets: open while the rim above is full and the proof reaches the basin below
  for (let i = 0; i < 2; i++) {
    const L = TS.land[i] = tLand(i), segs = TS.seg[i], on = TS.lv[i] > .9 && tgt[i] >= 1 && tgt[i + 1] > 0;
    let open = segs.find(q => q.open);
    if (on && !open) segs.push(open = { a: 0, b: 0, open: true, w: 0 });
    if (!on && open) open.open = false;
    if (open) open.w = ease(open.w, tgt[i + 1] >= .3 ? 1 : .4, 4);
    for (const q of segs) { q.b += dt; if (!q.open) q.a += dt; }
    TS.seg[i] = segs.filter(q => q.a < L.T);
    L.flow = 0; for (const q of TS.seg[i]) if (q.open && q.b >= L.T) L.flow = q.w;
  }
  // levels: critically damped; a lower basin only starts to rise once the sheet has reached it
  for (let i = 0; i < 3; i++) {
    const e = i === 0 || TS.land[i - 1].flow > 0 ? tgt[i] : 0, w = 8;
    TS.lvV[i] += (w * w * (e - TS.lv[i]) - 2 * w * TS.lvV[i]) * dt; TS.lv[i] = clamp01(TS.lv[i] + TS.lvV[i] * dt);
    TS.lit[i] = ease(TS.lit[i], TS.lv[i] > .04 ? 1 : 0, 5);
  }
  // floats light as the water arrives rather than on the click
  TS.fa = ease(TS.fa, 1, 6);
  for (let i = 0; i < 4; i++) { TS.fl[i] = ease(TS.fl[i], TASKS[i].lvl[FW.stop] / 2, 2.4); TS.fh[i] = ease(TS.fh[i], FW.hover === i ? 1 : 0, 8); }
  const drag = TP.on && Math.abs(TP.vx) > 6;
  const top = BASINS[0], sy0 = surfY(top, Math.max(.05, TS.lv[0]));
  for (const p of TS.jet) {
    // drops near a moving pointer drift along with it for a moment
    if (drag) { const dx = p.x - TP.x, dy = p.y - TP.y, g = Math.exp(-(dx * dx + dy * dy) / 800); if (g > .03) p.vx += (TP.vx * .32 - p.vx) * g * Math.min(1, dt * 7); }
    p.vy += JG * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.vy > 0 && p.y >= sy0) { if (TS.rip.length < 16 && Math.random() < .05) TS.rip.push({ x: p.x, i: 0, age: 0, s: .6 }); tJet(p, false); }
  }
  for (let i = 0; i < 2; i++) { const L = TS.land[i]; if (L.flow > 0 && L.dx <= L.edge + 2 && TS.rip.length < 16 && Math.random() < dt * 5) TS.rip.push({ x: BASINS[i].cx + (Math.random() < .5 ? -1 : 1) * L.dx, i: i + 1, age: 0, s: 1 }); }
  TS.rip = TS.rip.filter(r => (r.age += dt) < 1.1);
}
// one side of a sheet between its tail and head times, continuing down the dry wall to the water
function tSheet(c, i, side, q) {
  const up = BASINS[i], lo = BASINS[i + 1], L = TS.land[i], t0 = q.a, t1 = Math.min(q.b, L.T);
  if (t1 - t0 < .004) return false;
  c.beginPath();
  // a sheet still fed from the rim starts on the water just inside it and rolls over the lip
  if (t0 < .001) c.moveTo(up.cx + side * (up.hw - 9), up.ry + .8);
  for (let k = 0; k <= 22; k++) { const t = t0 + (t1 - t0) * k / 22; tP(up.cx + side * (up.hw + L.vx * t), up.ry + .5 * TG * t * t, Math.min(1, t * 9, (L.T - t) * 9)); const x = tQx, y = tQy; k || t0 >= .001 ? (k ? c.lineTo(x, y) : c.moveTo(x, y)) : c.quadraticCurveTo(up.cx + side * (up.hw - 3), up.ry - .6, x, y); }
  if (q.b >= L.T && L.dx > L.edge + 1) {
    const run = Math.min(1, (q.b - L.T) / .35), d1 = lerp(L.dx, L.edge, run);
    for (let k = 1; k <= 8; k++) { const d = lerp(L.dx, d1, k / 8); c.lineTo(lo.cx + side * d, Math.min(L.sy, wallY(lo, lo.cx + side * d)) - .6); }
  }
  return true;
}
function tDraw(now) {
  tSize(); const c = tc, k = tcv.width / TW;
  if (FX.shocks.length) { const r = tcv.getBoundingClientRect(); tShk = r.width ? { l: r.left, t: r.top, s: r.width / TW } : null; } else tShk = null;
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, tcv.width, tcv.height); c.setTransform(k, 0, 0, k, 0, 0);
  c.lineCap = "round"; c.lineJoin = "round";
  // columns
  c.strokeStyle = rgba(INK, .16); c.lineWidth = 1; c.beginPath();
  line(c, 205, BASINS[0].ry + BASINS[0].dp, 205, BASINS[1].ry + BASINS[1].dp); line(c, 215, BASINS[0].ry + BASINS[0].dp, 215, BASINS[1].ry + BASINS[1].dp);
  line(c, 202, BASINS[1].ry + BASINS[1].dp, 202, BASINS[2].ry + BASINS[2].dp); line(c, 218, BASINS[1].ry + BASINS[1].dp, 218, BASINS[2].ry + BASINS[2].dp);
  c.stroke();
  // water: a body that deepens downwards, and a surface that stirs where water arrives
  BASINS.forEach((b, i) => {
    const f = TS.lv[i]; if (f <= .004) return;
    const sy = surfY(b, f), hw = bHalf(b, sy), a = Math.min(1, f * 12), stir = i === 0 ? .8 : .35 + .7 * TS.land[i - 1].flow;
    const wave = x => reduce ? 0 : (Math.sin(x * .085 + now * .0032 + i * 2) * .7 + Math.sin(x * .19 - now * .0041) * .35) * stir * Math.min(1, (hw - Math.abs(x)) / 10);
    c.save(); bPath(c, b); c.closePath(); c.clip();
    const g = c.createLinearGradient(0, sy, 0, b.ry + b.dp); g.addColorStop(0, rgba(MINT, .26 * a)); g.addColorStop(1, rgba(MINT, .07 * a));
    c.fillStyle = g; c.beginPath(); c.moveTo(b.cx - b.hw, b.ry + b.dp + 2);
    for (let x = -b.hw; x <= b.hw; x += 4) c.lineTo(b.cx + x, sy + wave(x));
    c.lineTo(b.cx + b.hw, b.ry + b.dp + 2); c.fill(); c.restore();
    c.strokeStyle = rgba(MINT, .8 * a); c.lineWidth = 1.1; c.beginPath();
    for (let x = -hw; x <= hw; x += 3) { const y = sy + wave(x); x === -hw ? c.moveTo(b.cx + x, y) : c.lineTo(b.cx + x, y); }
    c.stroke();
  });
  // basins: dim while dry, lit once water reaches them
  const fs = Math.max(9.5, 9 / (TS.w / TW));
  c.font = `500 ${fs}px ${MONO}`; if ("letterSpacing" in c) c.letterSpacing = ".08em";
  BASINS.forEach((b, i) => {
    const lit = TS.lit[i];
    bPath(c, b); c.strokeStyle = rgba(INK, .17 + .33 * lit); c.lineWidth = 1.1; c.stroke();
    c.fillStyle = rgba(INK, .3 + .3 * lit);
    // labels sit off the left lip, above the rim, clear of the falling water; on narrow screens they stay inside the frame
    c.textAlign = "left";
    const nm = T("cv.tier." + i, b.name);
    if (i < 2) c.fillText(nm, Math.max(3, b.cx - b.hw - 9 - c.measureText(nm).width), b.ry - 7);
    else c.fillText(nm, b.cx - b.hw + 18, b.ry + b.dp + 17);
  });
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  // floats, one per kind of work: at rest on a dry floor until the water lifts them; hollow while a person
  // leads, a mint core once Fonte works alongside, solid mint once it merges on proof
  if (TS.fa > .01) TASKS.forEach((t, i) => {
    const b = BASINS[t.home - 1], x = b.cx + t.fx, lv = TS.lv[t.home - 1], rest = wallY(b, x) - 4.6, sy = lv > .004 ? surfY(b, lv) - 1.2 : 1e4;
    const y = Math.min(rest, sy + (reduce ? 0 : Math.sin(now * .0027 + i * 1.9) * .9 * clamp01((rest - sy) / 3)));
    const a1 = clamp01(TS.fl[i] * 2), a2 = clamp01(TS.fl[i] * 2 - 1), two = () => { c.strokeStyle = rgba(INK, .5 * (1 - a1)); c.stroke(); c.strokeStyle = rgba(MINT, a1); c.stroke(); };
    c.globalAlpha = TS.fa; c.lineWidth = 1.2;
    c.beginPath(); line(c, x, y - 4.4, x, y - 12.5); two();
    c.beginPath(); c.arc(x, y, 4.4, 0, TAU); c.fillStyle = BG; c.fill();
    if (a2 > .01) { c.fillStyle = rgba(MINT, a2); c.fill(); }
    two();
    if (a1 > .01 && a2 < .99) { c.beginPath(); c.arc(x, y, 1.7, 0, TAU); c.fillStyle = rgba(MINT, a1 * (1 - a2)); c.fill(); }
    if (TS.fh[i] > .01) { c.beginPath(); c.arc(x, y, 9, 0, TAU); c.strokeStyle = rgba(CU, .9 * TS.fh[i]); c.stroke(); }
    if (a2 > .01) { c.globalCompositeOperation = "lighter"; c.globalAlpha = .55 * a2 * TS.fa; c.drawImage(mistSprite, x - 14, y - 14, 28, 28); c.globalCompositeOperation = "source-over"; }
    c.globalAlpha = 1;
  });
  // nozzle
  c.strokeStyle = rgba(INK, .38); c.lineWidth = 1.1; c.beginPath(); line(c, 210, BASINS[0].ry + BASINS[0].dp - 6, 210, NOZ); c.stroke();
  // ripples on the surfaces
  for (const r of TS.rip) {
    const q = r.age / 1.1, rad = (2 + 15 * (1 - (1 - q) * (1 - q))) * r.s, b = BASINS[r.i], sy = surfY(b, TS.lv[r.i]);
    if (Math.abs(r.x - b.cx) + rad > bHalf(b, sy)) continue;
    c.strokeStyle = rgba(MINT, .5 * (1 - q) * (1 - q)); c.lineWidth = 1; c.beginPath(); c.ellipse(r.x, sy, rad, rad * .16, 0, 0, TAU); c.stroke();
  }
  c.globalCompositeOperation = "lighter";
  // sheets off the rims: a soft halo, the body of the water, and light running down it
  for (let i = 0; i < 2; i++) for (const q of TS.seg[i]) for (const side of [-1, 1]) {
    if (!tSheet(c, i, side, q)) continue;
    c.strokeStyle = rgba(MINT, .1 * q.w); c.lineWidth = 3 + 6 * q.w; c.stroke();
    c.strokeStyle = rgba(MINT, .3 + .25 * q.w); c.lineWidth = .9 + 1.7 * q.w; c.stroke();
    if (!reduce) { c.setLineDash([7, 13]); c.lineDashOffset = -((now * .11) % 20) - q.a * 110; c.strokeStyle = rgba(MINT, .75); c.lineWidth = .7 + .5 * q.w; c.stroke(); c.setLineDash([]); c.lineDashOffset = 0; }
  }
  // where a sheet meets the water: a breath of mist
  for (let i = 0; i < 2; i++) {
    const L = TS.land[i]; if (!L || L.flow <= 0) continue;
    for (const side of [-1, 1]) { const s = (20 + 3 * Math.sin(now * .006 + i + side)) * (.6 + .4 * L.flow); c.globalAlpha = .5 * L.flow; c.drawImage(mistSprite, BASINS[i].cx + side * L.dx - s / 2, L.y - s * .32, s, s * .5); }
  }
  // the jet: a solid heart, a glow, and crisp drops stretched along their motion
  const top = BASINS[0], hj = Math.max(0, TS.hj);
  const cg = c.createLinearGradient(0, NOZ, 0, NOZ - hj); cg.addColorStop(0, rgba(MINT, .5)); cg.addColorStop(.65, rgba(MINT, .16)); cg.addColorStop(1, rgba(MINT, 0));
  c.globalAlpha = 1; c.strokeStyle = cg; c.lineWidth = 3.2; c.beginPath(); c.moveTo(top.cx, NOZ); for (let k = 1; k <= 16; k++) { tP(top.cx, NOZ - hj * k / 16, .5 * Math.min(1, k / 5)); c.lineTo(tQx, tQy); } c.stroke();
  c.globalAlpha = .12; c.lineWidth = 11; c.stroke();
  c.globalAlpha = .1; { const s = 46; c.drawImage(mistSprite, top.cx - s / 2, NOZ - hj * .95 - s / 2, s, s); }
  if (TS.surge > 0) { const s = 26 + 60 * (1 - TS.surge); c.globalAlpha = .55 * TS.surge; c.drawImage(mistSprite, top.cx - s / 2, NOZ - hj * .4 - s / 2, s, s); }
  for (const p of TS.jet) { p.qx = p.x; p.qy = p.y; if (tShk) { const q = tShock(p.x, p.y, 1); p.qx += q[0]; p.qy += q[1]; } }
  for (const p of TS.jet) { const s = 6.5 * p.s; c.globalAlpha = .16; c.drawImage(dotSprite, p.qx - s / 2, p.qy - s / 2, s, s); }
  c.globalCompositeOperation = "source-over"; c.strokeStyle = rgba(MINT, 1); c.lineWidth = 1.25;
  for (let b = 0; b < 3; b++) {
    c.globalAlpha = [.4, .65, .92][b]; c.beginPath();
    for (const p of TS.jet) { if (p.b !== b) continue; let tx = p.vx * .024, ty = p.vy * .024; if (tx * tx + ty * ty < .2) { tx = .45; ty = 0; } c.moveTo(p.qx, p.qy); c.lineTo(p.qx - tx, p.qy - ty); }
    c.stroke();
  }
  c.globalAlpha = 1; c.lineCap = "butt";
}
function tLoop(now) {
  if (!TS.run) return;
  const dt = Math.min(.05, (now - TS.last) / 1000); TS.last = now;
  tPointer(dt); tStep(dt); tDraw(now);
  requestAnimationFrame(tLoop);
}
// Reduced motion: let the water settle unseen and draw one still frame.
function tStill() { for (let k = 0; k < 420; k++) tStep(1 / 60); tDraw(0); }
function tiersKick() {
  if (!TS.jet.length) { TS.hj = tJetH(); TS.jet = Array.from({ length: matchMedia("(max-width: 760px)").matches ? 150 : 230 }, () => tJet({}, true)); }
  if (reduce) { requestAnimationFrame(tStill); return; }
  if (TS.vis && !TS.run) { TS.run = true; TS.last = performance.now(); requestAnimationFrame(tLoop); }
}
new IntersectionObserver(es => { TS.vis = es[0].isIntersecting; if (!TS.vis) TS.run = false; else tiersKick(); }, { rootMargin: "100px" }).observe($("#rings"));
addEventListener("resize", () => { TS.w = 0; whenThumb(); if (reduce) tiersKick(); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(whenThumb);
fwRender(true);

/* ---------- verification: the release path as a charted channel ---------- */
// Items in reading order: the channel itself, four lock gates on it, two weather marks beside the water.
// An item opens on hover, focus or tap and stays open; each open gate raises the water beyond it by one sounding line.
const chEl = $("#chan"), chVis = chEl.querySelector(".chan-vis"), ccv = $("#chan-cv"), cc = ccv.getContext("2d"), chOl = chEl.querySelector("ol");
const chCap = $("#chan-cap"), chBack = $("#chan-back"), chSec = $("#verification"), chClose = $("#chan-close");
// the first entry only labels the source; the two marks share one line of text, kept outside the list
const chBeyond = $("#chan-beyond");
const CH_IT = $$("#chan ol :is(button, .chan-lbl)").map(b => { const li = b.closest("li"), p = li.querySelector("p"); return { li, b, get name() { return b.textContent; }, get text() { return p ? p.textContent : ""; } }; });
const CH_N = 80;
// t: place along the channel; off: distance from its centre line; g: sprung swing; e: eased level
const CH = { vert: null, w: 0, h: 0, L: 1, ox: 0, pad: 0, A: 20, B: 19, c: 165, fl: 1.7, bx: 0, t: [0, 0, 0, 0, 0, 0, 0], off: [0, 0, 0, 0, 0, 0, 0], pos: CH_IT.map(() => [0, 0]),
  open: CH_IT.map((_, i) => i === 0), g: CH_IT.map((_, i) => +(i === 0)), gv: CH_IT.map(() => 0), e: CH_IT.map((_, i) => +(i === 0)),
  pulse: [0, 0], ring: 0, back: 0, lit: false, cur: -1, hov: -1, parts: [], lv: new Float32Array(CH_N + 1), pass: new Float32Array(CH_N + 1), run: false, vis: false, last: 0, capT: 0 };
let cqx = 0, cqy = 0;
const chM = t => CH.A * (Math.sin(t * 5.2 + .6) * .7 + Math.sin(t * 11.3 + 2.1) * .3);
const chHW = t => CH.B * (1 + CH.fl * ss(CH.t[4], 1, t));
function chP(t, off) { const m = chM(t) + off; if (CH.vert) { cqx = CH.c + m; cqy = t * CH.L; } else { cqx = t * CH.L; cqy = CH.c + m; } }
function chLayout() {
  const v = reduce || innerWidth < 861;
  if (v !== CH.vert) { CH.vert = v; chEl.classList.toggle("ch-v", v); chEl.classList.toggle("ch-h", !v); CH_IT.forEach(it => { it.b.style.left = it.b.style.top = ""; it.b.classList.remove("ctr"); }); }
  if (v) {
    CH.ox = 12; CH.pad = 0; CH.w = 84; CH.h = chBeyond.offsetTop + chBeyond.offsetHeight - chOl.offsetTop; CH.L = CH.h; CH.A = 5; CH.B = 12; CH.c = 30; CH.fl = .35;
    CH_IT.forEach((it, i) => { CH.t[i] = (it.b.offsetTop - chOl.offsetTop + it.b.offsetHeight / 2) / CH.L; CH.off[i] = i > 4 ? 34 : 0; });
    // both marks hang beside their shared line, one under the other
    CH.t[6] = CH.t[5] + 54 / CH.L;
  } else {
    CH.ox = 0; CH.pad = 28; CH.w = chEl.clientWidth; CH.h = 300; CH.L = CH.w; CH.A = 27; CH.B = 21; CH.c = 165; CH.fl = 1.7;
    CH.t = [.02, .2, .4, .6, .8, .3, .63]; CH.off = [0, 0, 0, 0, 0, -92, 76];
    CH_IT.forEach((it, i) => {
      let x, y;
      if (i === 0) { chP(0, -(CH.B + 30)); x = -10; y = cqy; }
      else if (i < 5) { chP(CH.t[i], -(CH.B + 32)); x = cqx; y = cqy; }
      else { chP(CH.t[i], CH.off[i]); x = cqx + 12; y = cqy; }
      it.b.style.left = x.toFixed(1) + "px"; it.b.style.top = y.toFixed(1) + "px"; it.b.classList.toggle("ctr", i > 0 && i < 5);
    });
  }
  CH_IT.forEach((it, i) => { chP(CH.t[i], CH.off[i]); CH.pos[i][0] = cqx; CH.pos[i][1] = cqy; });
  const d = Math.min(devicePixelRatio, 2), cw = CH.w + CH.ox + CH.pad;
  // the drawing starts where the list does (the phone hint, when shown, sits above the list)
  chVis.style.top = v ? chOl.offsetTop + "px" : "";
  chVis.style.left = -CH.ox + "px"; chVis.style.width = cw + "px"; chVis.style.height = CH.h + "px";
  const pw = Math.round(cw * d), ph = Math.round(CH.h * d);
  if (ccv.width !== pw || ccv.height !== ph) { ccv.width = pw; ccv.height = ph; }
  // the line back to Fonte leaves the drawing at its top and runs on to the top of the section
  const up = chEl.getBoundingClientRect().top - chSec.getBoundingClientRect().top;
  CH.bx = v ? -8 : CH.w + 18;
  chBack.style.left = CH.bx + "px"; chBack.style.top = -up + "px"; chBack.style.height = up + "px";
  const n = Math.round(Math.max(150, Math.min(440, CH.L * .4)));
  if (CH.parts.length !== n) CH.parts = Array.from({ length: n }, () => ({ t: Math.random(), sp: 34 + Math.random() * 44, o: Math.random() * 2 - 1, r: Math.random(), ph: Math.random() * TAU }));
}
const chAll = () => CH.open[1] && CH.open[2] && CH.open[3] && CH.open[4];
function chStep(dt) {
  for (let i = 1; i < 7; i++) {
    const T = CH.open[i] ? 1 : 0;
    // the leaf swings on a spring with one small overshoot; the water behind it rises without any
    CH.gv[i] += (81 * (T - CH.g[i]) - 9.9 * CH.gv[i]) * dt; CH.g[i] += CH.gv[i] * dt;
    CH.e[i] += (T - CH.e[i]) * Math.min(1, dt * 3.2);
  }
  CH.pulse[0] = Math.max(0, CH.pulse[0] - dt * .5); CH.pulse[1] = Math.max(0, CH.pulse[1] - dt * .45);
  CH.ring = clamp01(CH.ring + (CH.open[4] ? dt * .7 : -dt * 2));
  CH.back = clamp01(CH.back + (chAll() && CH.e[4] > .9 ? dt * .5 : -dt * 2));
  for (const p of CH.parts) { p.t += p.sp * dt / CH.L; if (p.t > 1) p.t -= 1; }
}
function chDraw(now) {
  const c = cc, d = ccv.width / (CH.w + CH.ox + CH.pad), V = CH.vert, L = CH.L, N = CH_N, lv = CH.lv, tw = 46 / L;
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, ccv.width, ccv.height); c.setTransform(d, 0, 0, d, CH.ox * d, 0);
  c.lineCap = "round"; c.lineJoin = "round";
  // pass: how much water gets this far. A closed gate holds the flow back; it moves on only as the gate opens
  for (let j = 0; j <= N; j++) { const t = j / N; let s = 0, f = 1; for (let i = 1; i < 5; i++) { const k = ss(CH.t[i], CH.t[i] + tw, t); s += CH.e[i] * k; f *= 1 - k * (1 - CH.e[i]); } lv[j] = s; CH.pass[j] = f; }
  const fade = (col, a) => { const g = V ? c.createLinearGradient(0, 0, 0, L) : c.createLinearGradient(0, 0, L, 0); g.addColorStop(0, rgba(col, 0)); g.addColorStop(.05, rgba(col, a)); g.addColorStop(.93, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); return g; };
  const two = (e, a) => { c.strokeStyle = rgba(CU, a * (1 - clamp01(e))); c.stroke(); c.strokeStyle = rgba(MINT, a * clamp01(e)); c.stroke(); };
  // banks, and a faint towpath outside them
  for (const side of [-1, 1]) {
    c.beginPath(); for (let j = 0; j <= N; j++) { const t = j / N; chP(t, side * chHW(t)); j ? c.lineTo(cqx, cqy) : c.moveTo(cqx, cqy); }
    c.strokeStyle = fade(INK, .36); c.lineWidth = 1.1; c.stroke();
    c.beginPath(); for (let j = 0; j <= N; j++) { const t = j / N; chP(t, side * (chHW(t) + 7)); j ? c.lineTo(cqx, cqy) : c.moveTo(cqx, cqy); }
    c.setLineDash([2, 6]); c.strokeStyle = fade(INK, .13); c.lineWidth = 1; c.stroke(); c.setLineDash([]);
  }
  // sounding lines: one more pair inside the banks for each open gate upstream
  c.lineWidth = 1;
  const la = (j, k) => Math.round(clamp01(lv[j] - (k - 1)) * CH.pass[j] * (1 - ss(.84, .95, j / N)) * 10) / 10;
  for (let k = 1; k <= 4; k++) for (const side of [-1, 1]) {
    let j = 0;
    while (j < N) {
      const a = la(j + 1, k); if (a <= 0) { j++; continue; }
      let t = j / N; chP(t, side * chHW(t) * (.14 + .2 * k)); c.beginPath(); c.moveTo(cqx, cqy);
      while (j < N && la(j + 1, k) === a) { j++; t = j / N; chP(t, side * chHW(t) * (.14 + .2 * k)); c.lineTo(cqx, cqy); }
      c.strokeStyle = rgba(MINT, .24 * a); c.stroke();
    }
  }
  // past the last gate the channel widens: three arcs, the small ring first, then the wider one, then everyone
  const tR = CH.t[4];
  for (let q = 0; q < 3; q++) {
    const ta = tR + (1 - tR) * [.25, .45, .65][q], hw = chHW(ta), on = ss(q * .28, q * .28 + .35, CH.ring);
    chP(ta, -hw); const ax = cqx, ay = cqy; chP(ta + hw * .9 / L, 0); const mx2 = cqx, my2 = cqy; chP(ta, hw);
    c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo(mx2, my2, cqx, cqy);
    c.setLineDash([2, 4]); c.strokeStyle = rgba(INK, .2 * (1 - on)); c.lineWidth = 1; c.stroke(); c.setLineDash([]);
    if (on > .01) { c.strokeStyle = rgba(MINT, .7 * on); c.lineWidth = 1.1; c.stroke(); }
  }
  // the source
  chP(CH.t[0], 0); c.beginPath(); ring(c, cqx, cqy, 4.5); c.strokeStyle = rgba(MINT, .8); c.lineWidth = 1; c.stroke(); c.fillStyle = rgba(MINT, 1); c.beginPath(); c.arc(cqx, cqy, 1.6, 0, TAU); c.fill();
  // water
  const probe = probeLive && !reduce, rc = chEl.getBoundingClientRect(), pmx = mx - rc.left, pmy = my - rc.top, R = 34 * probeK, R2 = R * R;
  const w5 = 60 / L, w6 = 70 / L, sw = .22 * CH.e[5] + .5 * CH.pulse[0], gu = .16 * CH.e[6] + .85 * CH.pulse[1];
  c.fillStyle = rgba(MINT, 1);
  for (const p of CH.parts) {
    const t = p.t, jf = t * N, j = Math.min(N - 1, jf | 0), l = lerp(lv[j], lv[j + 1], jf - j), hw = chHW(t);
    const a = .8 * ss(CH.t[0], CH.t[0] + .05, t) * (1 - ss(.9, 1, t)) * clamp01((.3 + .175 * l - p.r) * 6) * lerp(CH.pass[j], CH.pass[j + 1], jf - j);
    if (a <= .01) continue;
    const d5 = (t - CH.t[5]) / w5, d6 = (t - CH.t[6]) / w6;
    let off = p.o * hw * Math.min(.92, .14 + .2 * l + sw * Math.exp(-d5 * d5)) + (reduce ? 0 : Math.sin(now * .003 + p.ph) * .8 + Math.sin(now * .013 + p.ph * 3 + t * 60) * gu * Math.exp(-d6 * d6) * hw * .45);
    off = Math.max(-hw + 1.5, Math.min(hw - 1.5, off));
    chP(t, off); let px = cqx, py = cqy;
    if (probe) { const dx = px - pmx, dy = py - pmy, d2 = dx * dx + dy * dy; if (d2 < R2 && d2 > .01) { const dd = Math.sqrt(d2), k = (R - dd) * .9 / dd; px += dx * k; py += dy * k; } }
    if (FX.shocks.length) { const q = shockAt(px + rc.left, py + rc.top, 2); px += q[0]; py += q[1]; } // the click wave reaches the channel too
    c.globalAlpha = a; c.fillRect(px - .75, py - .75, 1.5, 1.5);
  }
  c.globalAlpha = 1;
  // lock gates: two leaves that close against the flow and swing back along the banks
  for (let i = 1; i < 5; i++) {
    const t = CH.t[i], hw = chHW(t), g = CH.g[i], th = lerp(1.22, .1, g), len = (hw - 2.5) / Math.sin(1.22);
    for (const side of [-1, 1]) {
      c.beginPath(); chP(t - 7 / L, side * hw); c.moveTo(cqx, cqy); chP(t + 7 / L, side * hw); c.lineTo(cqx, cqy); c.strokeStyle = rgba(INK, .62); c.lineWidth = 2.2; c.stroke();
      chP(t, side * hw); const hx = cqx, hy = cqy, al = -Math.cos(th) * len, cr = -side * Math.sin(th) * len;
      c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + (V ? cr : al), hy + (V ? al : cr)); c.lineWidth = 1.9; two(CH.e[i], .95);
      c.beginPath(); c.arc(hx, hy, 2.2, 0, TAU); c.fillStyle = BG; c.fill(); c.lineWidth = 1; two(CH.e[i], .95);
    }
  }
  // weather marks, off the channel: a tide staff and a wind barb
  for (let i = 5; i < 7; i++) {
    const [x, y] = CH.pos[i], e = CH.e[i], g = CH.g[i], t = CH.t[i], s = Math.sign(CH.off[i]);
    chP(t, s * (chHW(t) + 11)); const bx = cqx, by = cqy; chP(t, CH.off[i] - s * 22);
    c.beginPath(); c.moveTo(bx, by); c.lineTo(cqx, cqy); c.setLineDash([1, 4]); c.strokeStyle = rgba(INK, .3); c.lineWidth = 1; c.stroke(); c.setLineDash([]);
    if (i === 5) {
      const yl = lerp(y + 10, y - 12, g);
      c.fillStyle = rgba(MINT, .16 * clamp01(e)); c.fillRect(x - 7, yl, 7, y + 15 - yl);
      c.beginPath(); line(c, x, y - 15, x, y + 15); for (let k = 0; k < 5; k++) line(c, x, y - 15 + k * 7.5, x + 4, y - 15 + k * 7.5);
      c.strokeStyle = rgba(INK, .5); c.lineWidth = 1; c.stroke();
      c.beginPath(); line(c, x - 8, yl, x + 1, yl); c.lineWidth = 1.9; two(e, .95);
    } else {
      const a = lerp(-.4, -1.15, g) + (reduce ? 0 : Math.sin(now * .011) * .2 * CH.pulse[1]), ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(a - 1.15), sb = Math.sin(a - 1.15);
      // beside the list the barb is shorter, so it stops short of the text column
      const bl = V ? 17 : 24;
      c.beginPath(); c.moveTo(x + ca * 4.5, y + sa * 4.5); c.lineTo(x + ca * bl, y + sa * bl);
      for (const f of [bl, bl - 6]) { c.moveTo(x + ca * f, y + sa * f); c.lineTo(x + ca * f + cb * (V ? 6 : 8), y + sa * f + sb * (V ? 6 : 8)); }
      c.lineWidth = 1.5; two(e, .95);
      c.beginPath(); ring(c, x, y, 4.5); c.lineWidth = 1.1; two(e, .95);
    }
  }
  // every gate open: a thin line runs back up toward Fonte
  if (CH.back > 0) {
    const pts = [], hwE = chHW(.97);
    chP(.97, -hwE - 4); const sx = cqx, sy = cqy, ex = CH.bx, ey = V ? sy - 46 : 0, qx = ex, qy = sy;
    for (let k = 0; k <= 20; k++) { const u = k / 20, w = 1 - u; pts.push(w * w * sx + 2 * w * u * qx + u * u * ex, w * w * sy + 2 * w * u * qy + u * u * ey); }
    if (V) for (let yy = ey - 12; yy > -12; yy -= 12) pts.push(ex, Math.max(0, yy));
    const n = Math.max(2, Math.ceil(clamp01(CH.back / .5) * pts.length / 2));
    c.beginPath(); c.moveTo(pts[0], pts[1]); for (let k = 1; k < n; k++) c.lineTo(pts[2 * k], pts[2 * k + 1]);
    c.setLineDash([5, 8]); c.lineDashOffset = reduce ? 0 : -(now * .01 % 13); c.strokeStyle = rgba(MINT, .6); c.lineWidth = 1; c.stroke(); c.setLineDash([]); c.lineDashOffset = 0;
  }
  chBack.style.setProperty("--b", clamp01((CH.back - .5) / .5).toFixed(3));
  const lit = CH.back >= 1; if (lit !== CH.lit) { CH.lit = lit; chClose.classList.toggle("on", lit); }
  c.lineCap = "butt";
}
function chLoop(now) {
  if (!CH.run) return;
  const dt = Math.min(.05, (now - CH.last) / 1000); CH.last = now;
  chStep(dt); chDraw(now);
  requestAnimationFrame(chLoop);
}
// Reduced motion: every change lands at once, in one still frame.
function chStill() { for (let i = 1; i < 7; i++) { CH.g[i] = CH.e[i] = CH.open[i] ? 1 : 0; CH.gv[i] = 0; } CH.ring = CH.open[4] ? 1 : 0; CH.back = chAll() ? 1 : 0; chDraw(0); }
function chKick() {
  if (reduce) { requestAnimationFrame(chStill); return; }
  if (CH.vis && !CH.run) { CH.run = true; CH.last = performance.now(); requestAnimationFrame(chLoop); }
}
function chSay(i, first) {
  if (CH.cur === i) return; CH.cur = i;
  const it = CH_IT[i], set = () => { const b = document.createElement("b"); b.className = "mono"; b.textContent = it.name; chCap.replaceChildren(b, it.text); chCap.style.opacity = ""; };
  clearTimeout(CH.capT);
  if (first || reduce || CH.vert) set(); else { chCap.style.opacity = 0; CH.capT = setTimeout(set, 190); }
}
function chOpen(i) {
  if (!i) return;
  if (!CH.open[i]) { CH.open[i] = true; CH_IT[i].b.setAttribute("aria-pressed", "true"); }
  // a mark lights the shared line instead of taking the caption
  if (i > 4) CH.pulse[i - 5] = 1; else chSay(i);
  chBeyond.classList.toggle("on", i > 4);
  chKick();
}
function chHit(e) {
  const r = chEl.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = -1, bd = 32 * 32;
  CH.pos.forEach((p, i) => { const q = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (q < bd) { bd = q; best = i; } });
  return best;
}
CH_IT.forEach((it, i) => {
  it.b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") chOpen(i); });
  it.b.addEventListener("focus", () => chOpen(i));
  it.b.addEventListener("click", () => chOpen(i));
  // beside the vertical channel the whole row opens its gate
  it.li.addEventListener("click", e => { if (CH.vert && !e.target.closest("button")) chOpen(i); });
});
// the drawing itself answers too: passing over a gate or a mark opens it
chEl.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const i = chHit(e); if (i !== CH.hov) { CH.hov = i; if (i >= 0) chOpen(i); } });
chEl.addEventListener("pointerleave", () => { CH.hov = -1; });
chEl.addEventListener("pointerdown", e => { if (e.pointerType === "mouse") return; const i = chHit(e); if (i >= 0) chOpen(i); });
new IntersectionObserver(es => { CH.vis = es[0].isIntersecting; if (!CH.vis) CH.run = false; else chKick(); }, { rootMargin: "100px" }).observe(chEl);
function chRelayout() { const h = chSec.offsetHeight; chLayout(); if (chSec.offsetHeight !== h) relayout(); if (reduce) chKick(); }
addEventListener("resize", chRelayout);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(chRelayout);
addEventListener("load", chRelayout);
chLayout(); relayout(); chKick();
// an open caption is rewritten in the new language
addLangListener(() => { const i = CH.cur; if (i > 0) { CH.cur = -1; chSay(i, true); } });

/* ---------- phone navigation: under 861px a line under the header names the section and opens the list ---------- */
const PN = { open: false, cur: -2 };
const pnRoot = document.documentElement, pnMq = matchMedia("(max-width: 860px)");
const pnBar = $("#pn-bar"), pnCur = $("#pn-cur"), pnList = $("#pn-list"), pnLinks = $$("#pn-list a"), pnSecs = pnLinks.map(a => $(a.getAttribute("href")));
// the desktop links (and the Contact button) that point at a section: marked by the same pass as the phone list
const navLinks = $$("#nav .bar a[href^='#']").filter(a => pnSecs.some(s => "#" + s.id === a.getAttribute("href")));
// current section, for phone and desktop alike: the last one whose top edge has passed under the header and the line; -1 during the hero
function secCur() {
  let c = -1; pnSecs.forEach((s, i) => { if (s.getBoundingClientRect().top <= 112) c = i; });
  // in a tall window (desktop, a tablet held upright) the last section is shorter than the screen and never reaches the header line, so the end of the page counts as that section
  if (c >= 0 && scrollY + innerHeight >= pnRoot.scrollHeight - 2) c = pnSecs.length - 1;
  return c;
}
function pnOpen(on, refocus) {
  on = on && pnMq.matches; if (on === PN.open) return;
  PN.open = on;
  pnList.classList.toggle("open", on);
  pnCur.setAttribute("aria-expanded", String(on));
  if (on) (pnLinks[PN.cur] || pnLinks[0]).focus({ preventScroll: true }); else if (refocus) pnCur.focus({ preventScroll: true });
}
function pnSync() {
  const c = secCur();
  if (c !== PN.cur) {
    PN.cur = c;
    const here = c >= 0 ? "#" + pnSecs[c].id : "";
    [...pnLinks, ...navLinks].forEach(a => { if (a.getAttribute("href") === here) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
    if (c >= 0) { pnCur.querySelector("b").textContent = pnLinks[c].querySelector("b").textContent; pnCur.querySelector("span").textContent = pnLinks[c].querySelector("span").textContent; pnCur.dataset.s = pnSecs[c].id; }
  }
  // the section's own label says the same thing: wait until it has scrolled under the header
  const k = c >= 0 && pnSecs[c].querySelector(".sec-k"), kb = k ? k.getBoundingClientRect().bottom : -1;
  const show = c >= 0 && kb < pnBar.getBoundingClientRect().bottom;
  pnBar.classList.toggle("on", show);
  if (!show && PN.open) pnOpen(false);
}
pnCur.addEventListener("click", () => pnOpen(!PN.open, true));
pnList.addEventListener("click", e => { if (e.target.closest("a")) pnOpen(false); }); // the link's own jump moves reading and focus order to the section
document.addEventListener("keydown", e => { if (e.key === "Escape" && PN.open) pnOpen(false, true); });
document.addEventListener("pointerdown", e => { if (PN.open && !e.target.closest("#pn-list, #pn-cur")) pnOpen(false); });
$("#nav").addEventListener("focusout", e => { if (PN.open && e.relatedTarget && !e.relatedTarget.closest("#pn-list, #pn-cur")) pnOpen(false); });
addEventListener("scroll", pnSync, { passive: true }); addEventListener("resize", pnSync);
pnMq.addEventListener("change", () => { if (!pnMq.matches) pnOpen(false); pnSync(); });
pnSync();
// the section line copies its text from the list: copy it again
addLangListener(() => { PN.cur = -2; pnSync(); });

// Turin local time in Contact: wall-clock time in Europe/Rome, refreshed on each minute boundary
const clockEl = $("#clock"), clockFmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
function clockDraw() {
  const now = new Date(), p = Object.fromEntries(clockFmt.formatToParts(now).map(x => [x.type, x.value]));
  // zone names differ between browsers, so derive CET or CEST from the offset itself
  const off = ((+p.hour * 60 + +p.minute) - (now.getUTCHours() * 60 + now.getUTCMinutes()) + 1440) % 1440;
  const t = document.createElement("time"); t.dateTime = p.hour + ":" + p.minute; t.textContent = p.hour + ":" + p.minute;
  clockEl.replaceChildren(T("clock.city", "Turin") + " \u00b7 ", t, off === 120 ? " CEST" : " CET");
  return now;
}
function clockTick() { const now = clockDraw(); setTimeout(clockTick, 60000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 50); }
clockTick(); addLangListener(clockDraw);

/* ---------- text links: the underline is a water surface that dips under the pointer ---------- */
if (!reduce) {
  const NS = "http://www.w3.org/2000/svg";
  let links = [];
  const menInit = el => {
    const cs = getComputedStyle(el);
    if (!/inline/.test(cs.display) || parseFloat(cs.paddingTop) > 4 || cs.borderTopStyle !== "none") return; // buttons and tap targets keep their own look
    const svg = document.createElementNS(NS, "svg"), path = document.createElementNS(NS, "path");
    svg.setAttribute("viewBox", "0 0 200 10"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
    for (const [k, v] of Object.entries({ fill: "none", stroke: "currentColor", "stroke-width": 1, "vector-effect": "non-scaling-stroke", d: "M0 3 L200 3" })) path.setAttribute(k, v);
    svg.appendChild(path); el.appendChild(svg); el.classList.add("men");
    const st = { el, svg, path, sag: 0, v: 0, t: 0, x: 100 };
    el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); st.x = (e.clientX - r.left) / r.width * 200; st.t = 4; menKick(); });
    el.addEventListener("pointerleave", () => { st.t = 0; menKick(); });
    el.addEventListener("focus", () => { st.x = 100; st.t = 3; menKick(); });
    el.addEventListener("blur", () => { st.t = 0; menKick(); });
    links.push(st);
  };
  const menAll = () => { links = []; $$("main a:not(.men), footer a:not(.men)").forEach(menInit); };
  menAll();
  // runs only while a surface is moving
  let on = false;
  function menKick() { if (!on) { on = true; requestAnimationFrame(menLoop); } }
  function menLoop() {
    let busy = false;
    for (const s of links) {
      if (!s.t && !s.v && !s.sag) continue;
      s.v = (s.v + (s.t - s.sag) * .12) * .8; s.sag += s.v;
      if (Math.abs(s.t - s.sag) < .01 && Math.abs(s.v) < .01) { s.sag = s.t; s.v = 0; } else busy = true;
      let d = "M0 3"; for (let i = 0; i <= 200; i += 8) d += ` L${i} ${(3 + s.sag * Math.exp(-((i - s.x) ** 2) / 1800)).toFixed(2)}`;
      s.path.setAttribute("d", d);
    }
    on = busy; if (busy) requestAnimationFrame(menLoop);
  }
  // a language switch rewrites the copy, links included: draw them again
  addLangListener(menAll);
}

// language toggle: every module above has registered its listener by now
langSeg.addEventListener("click", e => { const b = e.target.closest("button"); if (b) setLang(b.dataset.lng); });
})();

// a note for whoever opens the console
console.log("%cFabrizio De Cicco. IoT Infrastructure Architect & Lead DevOps Engineer.\nI build what you don’t see.\nThis site is static: HTML, CSS and a few canvases. No framework, no analytics, no cookies.\nThe code is public: github.com/fabrideci/fabrideci.github.io\nI answer email: fabri.deci@gmail.com", "font: 12px/1.6 monospace");
