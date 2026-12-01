// Samarbejdsmodellen som netværk. Bygget på Adams udkast ("ShenGaia samarbejdsmodel.html").
// Ret tekster i NETVAERK herunder. Relationer mellem interessenter ligger i "relationer".
// both: true betyder en gensidig relation (pil i begge ender).

window.NETVAERK = {
  grupper: { supply: "Forsyningskæde", market: "Kapital og marked", doc: "Dokumentation", society: "Samfund" },

  centrum: {
    id: "shengaia", navn: "ShenGaia",
    sub: "Biokulbaseret gødning (BBF) og CO₂-kreditter i Asaba, Nigeria",
    tekst: [
      "Laver biokul af restprodukter fra palmeolieindustrien og blander det med gødning til en granuleret biokulbaseret gødning (BBF).",
      "Kulstoffet i biokullet kan sælges som CO₂-fjernelseskreditter.",
      "Indtægten fra kreditterne deles med landmænd og lokalsamfund gennem en fælles pulje."
    ]
  },

  interessenter: [
    { id: "inv", navn: "Investorer", linjer: ["Investorer"], gruppe: "market",
      sub: "Kapital til at bygge og skalere anlægget",
      bidrager: ["Kapital til etablering af anlægget (cirka 7,1 mio. kr. i budget v2.11)", "Eventuelt netværk og forretningserfaring"],
      fordel: ["Gør det muligt at skalere fra pilot til fuld produktion og dermed lagre mere CO₂"],
      faar: ["Afkast og ejerandel i en virksomhed med to indtægtsstrømme, BBF og CO₂-kreditter", "Klimaeffekt og social effekt, som de kan rapportere (impact)"] },

    { id: "co2", navn: "Købere af CO₂-kreditter", linjer: ["Købere af", "CO₂-kreditter"], gruppe: "market",
      sub: "Virksomheder med udledning, de ikke selv kan nedbringe",
      bidrager: ["Køb af CO₂-kreditter for den udledning, de ikke selv kan nedbringe yderligere", "En stabil indtægt, der gør det muligt at sælge BBF til konkurrencedygtige priser og at finansiere puljen", "Mulighed for langsigtede købsaftaler, som gør det lettere at skaffe investorer"],
      fordel: ["Kreditterne finansierer, at kulstof fjernes fra atmosfæren og lagres permanent i jorden"],
      faar: ["Certificerede CO₂-fjernelseskreditter, der kan bruges i deres klimaregnskab", "Fuld gennemsigtighed om hvor biomassen kom fra, hvem der fik gødningen, hvad der blev målt, og hvem der fik pengene", "En historie om social effekt i Nigeria, som de kan bruge i ESG-rapporteringen"],
      note: { label: "Krav fra ShenGaia", tekst: "Køberen reducerer først det, de kan, på egen banehalvdel. Kreditterne er et supplement." } },

    { id: "global", navn: "Global befolkning", linjer: ["Global", "befolkning"], gruppe: "society", kunModtager: true,
      sub: "Alle, der påvirkes af klimaforandringer",
      bidrager: ["Indirekte, gennem efterspørgslen efter klimahandling, som driver markedet for CO₂-kreditter"],
      fordel: ["CO₂ bliver fjernet fra atmosfæren og lagret i jorden i hundreder af år", "Mindre åben afbrænding af biomasse og dermed mindre luftforurening og udledning"],
      faar: ["Bidrag til at modvirke klimaforandringer"] },

    { id: "cert", navn: "Certificeringsorganer", linjer: ["Certificerings-", "organer"], gruppe: "doc",
      sub: "Fx Puro.earth eller Rainbow Standard",
      bidrager: ["Verificering af, at biokullet lagrer kulstof permanent, og af hvor meget, ud fra blandt andet H/Corg-forhold og sporing", "Udstedelse af de CO₂-kreditter, der kan sælges"],
      fordel: ["Sikrer, at kreditterne er reelle og ikke greenwashing"],
      faar: ["Betaling for certificering og verificering"] },

    { id: "bio", navn: "Leverandører af biomasse", linjer: ["Leverandører", "af biomasse"], gruppe: "supply",
      sub: "Hovedsageligt palmeoliebønder og -møller",
      bidrager: ["Biomasse til biokul, som normalt er et restprodukt og bliver brændt af", "Sporing af biomassen til dokumentation for CO₂-kreditter"],
      fordel: ["Når biomassen bliver til biokul, fastlåses kulstoffet, så det ikke vender tilbage til kulstofkredsløbet"],
      faar: ["Ekstra indtægt fra biomasse, der normalt bliver set som affald", "Adgang til BBF på egne marker og plantager", "En andel af puljen fra salget af CO₂-kreditter"] },

    { id: "lokal", navn: "Lokalsamfundet omkring anlægget", linjer: ["Lokalsamfundet", "om anlægget"], gruppe: "society",
      sub: "Naboer og arbejdskraft ved produktionen",
      bidrager: ["Arbejdskraft", "Accept af anlægget, altså en social licens til at drive det"],
      fordel: ["Mindre røg fra afbrænding af restbiomasse", "Lokale arbejdspladser"],
      faar: ["Jobs og indkomst", "En andel af puljen (5 % i det nuværende budget)"] },

    { id: "pool", navn: "Lokal landmandspulje", linjer: ["Lokal", "landmandspulje"], gruppe: "society",
      sub: "Organisation, der forvalter landmændenes andel af kreditsalget",
      bidrager: ["Forvalter og fordeler puljen fra salget af CO₂-kreditter til landmændene", "Bindeled mellem ShenGaia og landmændene, som skaber lokal legitimitet og tillid", "Kan samle sporingsdata ind fra landmændene"],
      fordel: ["Sikrer, at en del af værdien fra kreditterne ender lokalt, og at det sker gennemsigtigt"],
      faar: ["Midler at fordele", "En rolle og stemme i projektet"] },

    { id: "bbf", navn: "Købere af BBF", linjer: ["Købere af BBF"], gruppe: "supply",
      sub: "Landmænd i og omkring Asaba",
      bidrager: ["Fordeling af biokullet på deres marker", "Sporing af biokullet til dokumentation for CO₂-kreditter"],
      fordel: ["Biokullet lagres i jorden i hundreder til tusinder af år"],
      faar: ["Adgang til BBF af stabil og høj kvalitet til konkurrencedygtige priser", "En andel af puljen fra salget af CO₂-kreditter"] },

    { id: "feraj", navn: "Feraj Ventures", linjer: ["Feraj Ventures"], gruppe: "supply",
      sub: "Aftager og distributør",
      bidrager: ["Køber BBF af ShenGaia og sælger det videre gennem sit eksisterende net af forhandlere og landmænd", "Lokalkendskab til priser, landmændenes praksis og efterspørgsel", "Kontakt til landmænd, blandt andet til pilotforsøget", "Hjælp til at spore, hvor BBF ender, så det kan dokumenteres over for certificeringsorganet"],
      fordel: ["Landmændene kan købe BBF der, hvor de allerede handler, og ShenGaia slipper for at bygge sin egen salgskanal op"],
      faar: ["Et nyt produkt i sortimentet med indtjening pr. sæk", "En andel af puljen fra salget af CO₂-kreditter", "Et produkt, der kan skille sig ud fra konkurrenternes"] },

    { id: "uni", navn: "Universiteter", linjer: ["Universiteter"], gruppe: "doc",
      sub: "Dennis Osadebay University, med Dr Gabriel som kontakt",
      bidrager: ["Uafhængigt feltstudie af, om BBF klarer sig mindst lige så godt som konventionel NPK 15-15-15", "Analyser af jord og biokul", "Erfaring med at søge fonde i udlandet"],
      fordel: ["Troværdig, uafhængig dokumentation, som kreditkøbere, investorer og landmænd kan stole på"],
      faar: ["Finansieret forskning og mulighed for at publicere frit", "Praksisnært samarbejde, eventuelt med studerende"] },

    { id: "medfin", navn: "Medfinansierende virksomheder", linjer: ["Medfinansierende", "virksomheder"], gruppe: "market",
      sub: "Virksomheder, der støtter pilotforsøget",
      bidrager: ["Midler til pilotforsøget og universitetsstudiet", "Feedback på, om konceptet er troværdigt set med en kreditkøbers øjne"],
      fordel: ["Gør det muligt at dokumentere uafhængigt, at BBF virker, før der bygges i stor skala"],
      faar: ["Tidlig indsigt i og indflydelse på et projekt, de måske senere køber kreditter fra", "Adgang til resultaterne fra studiet"] }
  ],

  relationer: [
    { a: "bio", b: "bbf", both: true, tekst: "Overlap. Palmeoliebønder får også adgang til BBF på egne marker" },
    { a: "bio", b: "cert", tekst: "Sporing af biomassens oprindelse" },
    { a: "feraj", b: "bbf", tekst: "Sælger BBF til dem. De kender og stoler på forhandleren" },
    { a: "feraj", b: "uni", tekst: "Finder landmænd og leverer konkurrentens gødning til piloten" },
    { a: "bbf", b: "cert", tekst: "Sporing af, hvor biokullet ender i jorden" },
    { a: "pool", b: "bbf", tekst: "Udbetaler midler fra puljen" },
    { a: "pool", b: "bio", tekst: "Udbetaler midler fra puljen" },
    { a: "pool", b: "lokal", tekst: "Puljen kan finansiere fælles projekter" },
    { a: "cert", b: "co2", tekst: "Certificeringen er grundlaget for, at de tør købe" },
    { a: "uni", b: "co2", tekst: "Uafhængig dokumentation skaber tillid" },
    { a: "uni", b: "inv", tekst: "Uafhængig dokumentation skaber tillid" },
    { a: "uni", b: "bbf", tekst: "Uafhængig dokumentation skaber tillid" },
    { a: "medfin", b: "uni", tekst: "Finansierer studiet" },
    { a: "medfin", b: "co2", both: true, tekst: "Ofte de samme virksomheder, så de kan rykke fra den ene rolle til den anden" },
    { a: "co2", b: "pool", tekst: "Kreditsalget finansierer puljen" },
    { a: "co2", b: "inv", tekst: "Langsigtede købsaftaler gør det lettere at skaffe kapital" },
    { a: "co2", b: "global", tekst: "Klimaeffekten" }
  ]
};

(function () {
  const N = window.NETVAERK;
  const svg = document.getElementById("net");
  const panel = document.getElementById("net-panel");
  if (!svg || !panel) return;

  const SVGNS = "http://www.w3.org/2000/svg";
  const C = { x: 500, y: 400 }, RX = 375, RY = 305;
  const NW = 204, NH = 66, CW = 180, CH = 74;
  const NODES = N.interessenter, EDGES = N.relationer;
  const CENTER = Object.assign(N.centrum, { x: C.x, y: C.y });
  const byId = { shengaia: CENTER };
  NODES.forEach((n, i) => {
    const ang = (-90 + i * 360 / NODES.length) * Math.PI / 180;
    n.x = C.x + RX * Math.cos(ang); n.y = C.y + RY * Math.sin(ang);
    byId[n.id] = n;
  });

  const mk = (tag, attrs, parent) => {
    const e = document.createElementNS(SVGNS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  // Punkt på kanten af en boks i retning af (tx, ty)
  const clip = (n, tx, ty, hw, hh, pad) => {
    const dx = tx - n.x, dy = ty - n.y;
    const s = Math.min((hw + pad) / Math.abs(dx || 1e-6), (hh + pad) / Math.abs(dy || 1e-6));
    return { x: n.x + dx * s, y: n.y + dy * s };
  };

  const gE = document.getElementById("net-edges"), gN = document.getElementById("net-nodes");

  // Eger fra ShenGaia ud til hver interessent
  NODES.forEach(n => {
    const p1 = clip(C, n.x, n.y, CW / 2, CH / 2, 2), p2 = clip(n, C.x, C.y, NW / 2, NH / 2, 4);
    n.spoke = mk("path", { d: `M${p1.x},${p1.y} L${p2.x},${p2.y}`, class: "edge spoke", "marker-end": "url(#m-spoke)" }, gE);
  });

  // Relationer mellem interessenter som buer
  EDGES.forEach(e => {
    const A = byId[e.a], B = byId[e.b];
    const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
    const cx = mx + (mx - C.x) * 0.3, cy = my + (my - C.y) * 0.3;
    const p1 = clip(A, cx, cy, NW / 2, NH / 2, 3), p2 = clip(B, cx, cy, NW / 2, NH / 2, 5);
    e.path = mk("path", { d: `M${p1.x},${p1.y} Q${cx},${cy} ${p2.x},${p2.y}`, class: "edge inter", "marker-end": "url(#m-inter)" }, gE);
    if (e.both) e.path.setAttribute("marker-start", "url(#m-inter)");
  });

  function drawNode(n, w, h, cls) {
    const g = mk("g", { class: "nnode " + cls, tabindex: "0", role: "button", "aria-label": n.navn }, gN);
    mk("rect", { x: n.x - w / 2, y: n.y - h / 2, width: w, height: h, rx: 9 }, g);
    const lines = n.linjer || [n.navn];
    const lh = cls.includes("center") ? 24 : 21;
    lines.forEach((t, i) => {
      const tx = mk("text", { x: n.x, y: n.y + (i - (lines.length - 1) / 2) * lh + 5, "text-anchor": "middle" }, g);
      tx.textContent = t;
    });
    g.addEventListener("click", () => select(n.id));
    g.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); select(n.id); } });
    n.g = g;
  }
  NODES.forEach(n => drawNode(n, NW, NH, "g-" + n.gruppe));
  drawNode(CENTER, CW, CH, "center");

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const list = arr => "<ul>" + arr.map(x => `<li>${esc(x)}</li>`).join("") + "</ul>";

  function setMarkers(path, on, both) {
    const m = on ? "url(#m-on)" : (path.classList.contains("spoke") ? "url(#m-spoke)" : "url(#m-inter)");
    path.setAttribute("marker-end", m);
    if (both) path.setAttribute("marker-start", m);
  }

  function clearSel() {
    svg.classList.remove("has-sel");
    svg.querySelectorAll(".on, .sel").forEach(x => x.classList.remove("on", "sel"));
    NODES.forEach(n => setMarkers(n.spoke, false));
    EDGES.forEach(e => setMarkers(e.path, false, e.both));
  }

  function select(id) {
    clearSel();
    if (id === "shengaia") { renderCenter(); return; }
    const n = byId[id];
    svg.classList.add("has-sel");
    n.g.classList.add("on", "sel");
    CENTER.g.classList.add("on");
    n.spoke.classList.add("on"); setMarkers(n.spoke, true);
    const rels = EDGES.filter(e => e.a === id || e.b === id);
    rels.forEach(e => {
      e.path.classList.add("on"); setMarkers(e.path, true, e.both);
      byId[e.a === id ? e.b : e.a].g.classList.add("on");
    });

    let html = `<button class="back" type="button" data-go="shengaia">Nulstil</button>`;
    html += `<span class="chip g-${n.gruppe}">${N.grupper[n.gruppe]}</span><h3 class="p-title">${esc(n.navn)}</h3><p class="sub">${esc(n.sub)}</p>`;
    html += `<h4>Bidrager med</h4>${list(n.bidrager)}<h4>Fordel</h4>${list(n.fordel)}<h4>Får</h4>${list(n.faar)}`;
    if (n.kunModtager) html += `<p class="hint">Modtager kun. Der går ingen pil tilbage til ShenGaia.</p>`;
    if (n.note) html += `<div class="note"><b>${esc(n.note.label)}</b>${esc(n.note.tekst)}</div>`;
    if (rels.length) {
      html += `<h4>Påvirker og påvirkes af</h4><ul class="rel">`;
      rels.forEach(e => {
        const other = byId[e.a === id ? e.b : e.a];
        const dir = e.both ? "gensidig" : (e.a === id ? "påvirker" : "påvirkes af");
        html += `<li><span class="dir">${dir}</span> <button type="button" data-go="${other.id}">${esc(other.navn)}</button><br>${esc(e.tekst)}</li>`;
      });
      html += `</ul>`;
    }
    panel.innerHTML = html;
  }

  function renderCenter() {
    CENTER.g.classList.add("sel");
    panel.innerHTML = `<span class="chip center">Centrum</span><h3 class="p-title">ShenGaia</h3><p class="sub">${esc(CENTER.sub)}</p>`
      + `<h4>Forretningsmodel</h4>${list(CENTER.tekst)}`
      + `<h4>Interessenter</h4><ul class="rel">` + NODES.map(n => `<li><button type="button" data-go="${n.id}">${esc(n.navn)}</button><br><span class="dir">${esc(n.sub)}</span></li>`).join("") + `</ul>`
      + `<p class="hint">Klik på en boks i netværket eller et navn ovenfor for at se mere.</p>`;
  }

  panel.addEventListener("click", ev => {
    const b = ev.target.closest("[data-go]");
    if (!b) return;
    select(b.dataset.go);
    const g = byId[b.dataset.go].g;
    if (g && g.focus) g.focus({ preventScroll: true });
  });

  document.getElementById("toggle-inter").addEventListener("change", ev => {
    svg.classList.toggle("hide-inter", !ev.target.checked);
  });

  renderCenter();
})();
