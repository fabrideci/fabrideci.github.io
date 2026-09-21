// Mockup-only tweaks panel shared by the four world pages.
// Usage: <script src="tweaks.js" data-world="blueprint" data-accent="--red,--acc" data-dark="false" defer></script>
(() => {
  const me = document.currentScript;
  const world = me.dataset.world || "";
  const accentVars = (me.dataset.accent || "").split(",").map(s => s.trim()).filter(Boolean);
  const dark = me.dataset.dark === "true";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k, d) { try { return localStorage.getItem("fdc-tweak-" + k) || d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("fdc-tweak-" + k, v); } catch {} }
  };

  const ACCENTS = [
    { id: "vermilion", n: "Vermilion", c: "#d2452e", d: "#e0634c" },
    { id: "barbera", n: "Barbera", c: "#7a1f3d", d: "#b5476a" },
    { id: "ochre", n: "Ochre", c: "#b9822a", d: "#d19a45" },
    { id: "cobalt", n: "Cobalt", c: "#2b4bd6", d: "#6f86ee" },
    { id: "olive", n: "Olive", c: "#5f6f2e", d: "#97a85a" },
    { id: "ink", n: "Ink only", c: "", d: "" }
  ];
  const WORLDS = [
    { id: "blueprint", n: "Blueprint", href: "home-blueprint.html" },
    { id: "stipple", n: "Stipple", href: "home-stipple.html" },
    { id: "currents", n: "Currents", href: "home-currents.html" },
    { id: "vessels", n: "Vessels", href: "home-vessels.html" }
  ];
  const MARKS = [
    { id: "page", n: "Page's own" },
    { id: "fdc", n: "f(dc)", html: '<b style="font-weight:700">f</b><span style="font-weight:300">(</span><span style="font-weight:400">dc</span><span style="font-weight:300">)</span>', fav: '<tspan font-weight="700">f</tspan><tspan font-weight="300">(</tspan>' },
    { id: "arrow", n: "f(dc) \u2192", html: '<b style="font-weight:700">f</b><span style="font-weight:300">(dc)\u2009\u2192</span>', fav: '<tspan font-weight="700">f</tspan><tspan font-weight="300">\u2192</tspan>' },
    { id: "root", n: "fdc/", html: '<b style="font-weight:700">fdc</b><span style="font-weight:300">/</span>', fav: '<tspan font-weight="700">f</tspan><tspan font-weight="300">/</tspan>' },
    { id: "dim", n: "\u0192dc + dimension", html: '<span style="position:relative;display:inline-block;padding-bottom:5px"><span style="font-weight:300">\u0192</span><b style="font-weight:700">dc</b><svg viewBox="0 0 40 6" preserveAspectRatio="none" style="position:absolute;left:0;bottom:0;width:100%;height:6px;overflow:visible"><path d="M0.5 0 V6 M39.5 0 V6 M0.5 3 H39.5" stroke="currentColor" stroke-width="1" fill="none" vector-effect="non-scaling-stroke"/></svg></span>', fav: '<tspan font-weight="300">\u0192</tspan>' }
  ];
  const FIELDS = [
    { id: "off", n: "Off" },
    { id: "magnet", n: "Magnet + Ripple" },
    { id: "current", n: "Current" }
  ];

  const root = document.documentElement;
  const original = {};
  accentVars.forEach(v => { original[v] = getComputedStyle(root).getPropertyValue(v).trim(); });
  const ink = () => getComputedStyle(root).getPropertyValue("--ink").trim() || (dark ? "#e8e1d3" : "#16213a");

  let accentColor = "";
  function setAccent(id) {
    const a = ACCENTS.find(x => x.id === id) || ACCENTS[0];
    const col = a.id === "ink" ? ink() : (dark ? a.d : a.c);
    accentColor = col;
    accentVars.forEach(v => root.style.setProperty(v, col));
    store.set("accent", a.id);
    panel.querySelectorAll("[data-accent]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.accent === a.id)));
  }

  /* ---------- panel ---------- */
  const css = document.createElement("style");
  css.textContent = `
  .twk-btn{position:fixed;right:14px;bottom:14px;z-index:60;font:500 12px/1 "JetBrains Mono",monospace;letter-spacing:.06em;text-transform:uppercase;padding:10px 14px;border-radius:999px;border:1px solid rgba(128,128,128,.4);background:${dark ? "#e8e1d3" : "#16213a"};color:${dark ? "#0b1210" : "#f4f1ea"};cursor:pointer}
  .twk{position:fixed;right:14px;bottom:60px;z-index:60;width:min(300px,calc(100vw - 28px));background:${dark ? "#121c19" : "#fbfaf6"};color:${dark ? "#e8e1d3" : "#16213a"};border:1px solid rgba(128,128,128,.35);border-radius:14px;padding:14px;box-shadow:0 18px 50px rgba(0,0,0,.25);font:13px/1.4 "Instrument Sans",system-ui,sans-serif;display:none;max-height:calc(100vh - 80px);overflow:auto}
  .twk.open{display:block}
  .twk h4{margin:10px 0 6px;font:500 10px "JetBrains Mono",monospace;letter-spacing:.1em;text-transform:uppercase;opacity:.65}
  .twk h4:first-child{margin-top:0}
  .twk .row{display:flex;flex-wrap:wrap;gap:6px}
  .twk button{font:inherit;font-size:12px;padding:6px 10px;border-radius:999px;border:1px solid rgba(128,128,128,.35);background:transparent;color:inherit;cursor:pointer;display:inline-flex;gap:6px;align-items:center}
  .twk button[aria-pressed="true"]{border-color:currentColor;font-weight:600}
  .twk button i{width:12px;height:12px;border-radius:50%;display:inline-block}
  .twk a{color:inherit}
  .twk label{display:flex;gap:8px;align-items:center;cursor:pointer}
  .twk button[data-pick]::after{content:"\\2605";font-size:9px;opacity:.7;margin-left:2px}
  .twk .desc{font-size:12px;line-height:1.45;margin:6px 0 0;opacity:.85}
  .twk .demo{margin-top:6px;font-size:11px;padding:4px 9px}
  .twk-ghost{position:fixed;left:0;top:0;z-index:70;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;border:2px solid #fff;background:rgba(255,255,255,.25);box-shadow:0 0 0 2px rgba(0,0,0,.4);pointer-events:none;display:none}
  .twk-badge{position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:70;font:500 12px "JetBrains Mono",monospace;letter-spacing:.06em;text-transform:uppercase;background:rgba(0,0,0,.8);color:#fff;padding:8px 14px;border-radius:999px;display:none}
  .twk .lg{font-size:11px;opacity:.65;margin:8px 0 0}
  .twk-field{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:15;mix-blend-mode:${dark ? "screen" : "multiply"}}
  .twk-men{position:absolute;left:0;right:0;bottom:-4px;height:10px;width:100%;overflow:visible;pointer-events:none}
  .twk-men-on{text-decoration:none!important;position:relative}
  `;
  document.head.appendChild(css);

  const btn = document.createElement("button");
  btn.className = "twk-btn"; btn.type = "button"; btn.textContent = "Tweaks"; btn.setAttribute("aria-expanded", "false");
  const panel = document.createElement("div");
  panel.className = "twk"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Mockup tweaks");
  panel.innerHTML = `
    <h4>World</h4><div class="row">${WORLDS.map(w => w.id === world ? `<button type="button" aria-pressed="true">${w.n}</button>` : `<a href="${w.href}"><button type="button" aria-pressed="false" tabindex="-1">${w.n}</button></a>`).join("")}</div>
    <h4>Accent</h4><div class="row">${ACCENTS.map(a => `<button type="button" data-accent="${a.id}" aria-pressed="false"><i style="background:${a.id === "ink" ? "currentColor" : (dark ? a.d : a.c)}"></i>${a.n}</button>`).join("")}</div>
    <h4>Monogram</h4><div class="row">${MARKS.map(m => `<button type="button" data-mark="${m.id}" aria-pressed="false">${m.n}</button>`).join("")}</div>
    <h4>Interaction</h4><div class="row">${FIELDS.map(f => `<button type="button" data-field="${f.id}" aria-pressed="false">${f.n}</button>`).join("")}</div>
    <div id="twk-page"></div>
    <h4>Links</h4><label><input type="checkbox" id="twk-men"> Meniscus underlines</label>
    ${reduce ? '<p style="opacity:.7;margin:10px 0 0">Reduced motion is on: interactions stay off.</p>' : ""}`;
  document.body.append(btn, panel);
  btn.addEventListener("click", () => { const o = panel.classList.toggle("open"); btn.setAttribute("aria-expanded", String(o)); });
  panel.querySelectorAll("[data-accent]").forEach(b => b.addEventListener("click", () => setAccent(b.dataset.accent)));
  panel.querySelectorAll("[data-field]").forEach(b => b.addEventListener("click", () => setField(b.dataset.field)));
  panel.querySelectorAll("[data-mark]").forEach(b => b.addEventListener("click", () => setMark(b.dataset.mark)));
  const menBox = panel.querySelector("#twk-men");
  menBox.addEventListener("change", () => setMeniscus(menBox.checked));

  /* ---------- field: magnet + ripple, or current ---------- */
  const cv = document.createElement("canvas"); cv.className = "twk-field"; cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);
  const x = cv.getContext("2d");
  let scope = "all", skipHero = false, blocked = [], allowed = null, heroRect = null;
  function measureMask() {
    const pad = 10, vis = r => r.bottom > -40 && r.top < innerHeight + 40 && r.width > 0;
    blocked = []; allowed = null;
    if (scope === "open") document.querySelectorAll("main h1,main h2,main h3,main h4,main p,main li,main a,main button,main blockquote,main figure,main dl,main table,main .chip,main .mono,main label,footer *").forEach(el => {
      const r = el.getBoundingClientRect(); if (vis(r) && r.width < innerWidth * .9) blocked.push([r.left - pad, r.top - pad, r.right + pad, r.bottom + pad]);
    });
    if (scope === "ends") allowed = ["#story", "#contact", "footer"].map(q => document.querySelector(q)).filter(Boolean).map(el => el.getBoundingClientRect());
    const st = document.querySelector("#story"); heroRect = st ? st.getBoundingClientRect() : null;
  }
  setInterval(measureMask, 120); addEventListener("scroll", measureMask, { passive: true });
  const inR = (p, r) => p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
  function masked(p) {
    if (skipHero && heroRect && inR(p, heroRect)) return true;
    if (allowed && !allowed.some(r => inR(p, r))) return true;
    for (const b of blocked) if (p.x >= b[0] && p.x <= b[2] && p.y >= b[1] && p.y <= b[3]) return true;
    return false;
  }
  window.TWEAKS = { setScope(v) { scope = v; measureMask(); }, setSkipHero(v) { skipHero = v; measureMask(); } };
  let W = 0, H = 0, pts = [], mx = -999, my = -999, ripples = [], field = "off", scrollV = 0, lastY = scrollY, flow = 0, running = false;
  function size() {
    const d = Math.min(devicePixelRatio, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    pts = []; const g = W < 700 ? 30 : 34;
    for (let yy = g / 2; yy < H; yy += g) for (let xx = g / 2; xx < W; xx += g) pts.push({ x: xx, y: yy, a: 0, l: 4, e: 0 });
  }
  size(); addEventListener("resize", size);
  addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  addEventListener("pointerleave", () => { mx = my = -999; });
  document.addEventListener("pointerdown", e => {
    if (field !== "magnet") return;
    if (e.target.closest("a,button,input,label,select,textarea,[role=button],.twk")) return;
    ripples.push({ x: e.clientX, y: e.clientY, t: 0 });
  });
  addEventListener("scroll", () => { scrollV += scrollY - lastY; lastY = scrollY; }, { passive: true });

  function frame() {
    if (field === "off") { running = false; x.clearRect(0, 0, W, H); return; }
    x.clearRect(0, 0, W, H);
    const col = accentColor || ink();
    x.strokeStyle = col; x.lineWidth = 1.4;
    if (field === "current") { flow += scrollV * .15; scrollV *= .92; }
    const speed = Math.min(1, Math.abs(scrollV) / 40);
    for (const p of pts) {
      if (masked(p)) { p.e *= .8; continue; }
      let ta = 0, tl = 4, te = 0;
      if (field === "magnet") {
        const dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy);
        if (d < 150) { const k = 1 - d / 150; ta = Math.atan2(dy, dx); tl = 5 + k * 12; te = k; }
        for (const r of ripples) { const rd = Math.hypot(p.x - r.x, p.y - r.y), k = Math.exp(-((rd - r.t * 4) ** 2) / 260) * (1 - r.t / 140); ta += k * 1.3; tl += k * 8; te = Math.max(te, k); }
      } else {
        ta = 0; tl = 4 + speed * 14; te = speed;
      }
      p.a += (ta - p.a) * .14; p.l += (tl - p.l) * .14; p.e += (te - p.e) * .14;
      const ox = field === "current" ? ((flow * (0.6 + (p.y % 7) / 10)) % 34) : 0;
      const px = p.x + ox, py = p.y;
      x.globalAlpha = .16 + p.e * .8;
      x.beginPath(); x.moveTo(px - Math.cos(p.a) * p.l / 2, py - Math.sin(p.a) * p.l / 2); x.lineTo(px + Math.cos(p.a) * p.l / 2, py + Math.sin(p.a) * p.l / 2); x.stroke();
    }
    x.globalAlpha = 1;
    ripples.forEach(r => r.t++); ripples = ripples.filter(r => r.t < 140);
    requestAnimationFrame(frame);
  }
  function setField(id) {
    field = reduce ? "off" : id; store.set("field", id);
    panel.querySelectorAll("[data-field]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.field === id)));
    if (field !== "off" && !running) { running = true; requestAnimationFrame(frame); }
    if (field === "off") x.clearRect(0, 0, W, H);
  }

  /* ---------- meniscus underlines on text links ---------- */
  let menOn = false, menLinks = [];
  function setMeniscus(on) {
    menOn = on && !reduce; menBox.checked = on; store.set("men", on ? "1" : "0");
    menLinks.forEach(l => { l.el.classList.remove("twk-men-on"); l.svg.remove(); }); menLinks = [];
    if (!menOn) return;
    document.querySelectorAll("main a, footer a").forEach(el => {
      if (el.closest(".twk") || el.querySelector("svg,img,canvas") || !el.textContent.trim()) return;
      const cs = getComputedStyle(el);
      if (cs.display !== "inline" && !/inline/.test(cs.display)) return;
      if (parseFloat(cs.paddingTop) > 4 || cs.borderTopStyle !== "none") return; // skip button-like links
      el.classList.add("twk-men-on");
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "twk-men"); svg.setAttribute("viewBox", "0 0 200 10"); svg.setAttribute("preserveAspectRatio", "none");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("fill", "none"); path.setAttribute("stroke", "currentColor"); path.setAttribute("stroke-width", "1"); path.setAttribute("vector-effect", "non-scaling-stroke");
      svg.appendChild(path); el.appendChild(svg);
      const st = { el, svg, path, sag: 0, v: 0, t: 0, x: 100 };
      el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); st.x = (e.clientX - r.left) / r.width * 200; st.t = 4; });
      el.addEventListener("pointerleave", () => { st.t = 0; });
      el.addEventListener("focus", () => { st.x = 100; st.t = 3; }); el.addEventListener("blur", () => { st.t = 0; });
      menLinks.push(st);
    });
    (function loop() {
      if (!menOn) return;
      for (const s of menLinks) {
        s.v += (s.t - s.sag) * .12; s.v *= .8; s.sag += s.v;
        let d = "M0 3"; for (let i = 0; i <= 200; i += 8) d += ` L${i} ${(3 + s.sag * Math.exp(-((i - s.x) ** 2) / (2 * 30 * 30))).toFixed(2)}`;
        s.path.setAttribute("d", d);
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- monogram in the nav + favicon ---------- */
  const brand = document.querySelector("a.brand");
  const brandOriginal = brand ? brand.innerHTML : "";
  const favLink = document.querySelector('link[rel~="icon"]') || Object.assign(document.head.appendChild(document.createElement("link")), { rel: "icon" });
  function setMark(id) {
    const m = MARKS.find(x => x.id === id) || MARKS[0];
    store.set("mark", m.id);
    panel.querySelectorAll("[data-mark]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mark === m.id)));
    if (!brand) return;
    if (m.id === "page") { brand.innerHTML = brandOriginal; return; }
    brand.innerHTML = `<span class="twk-mark" style="font-family:'Bricolage Grotesque',sans-serif;font-size:20px;letter-spacing:-.04em;line-height:1">${m.html}</span><span style="font-weight:500;margin-left:10px;opacity:.8">Fabrizio De Cicco</span>`;
    const bg = dark ? "#0b1210" : "#f4f1ea", fg = dark ? "#e8e1d3" : "#16213a";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${bg}"/><text x="32" y="46" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-size="44" fill="${fg}" letter-spacing="-2">${m.fav}</text></svg>`;
    favLink.href = "data:image/svg+xml," + encodeURIComponent(svg);
  }

  /* ---------- console note (chosen detail D1) ---------- */
  console.log("%cFabrizio De Cicco. Infrastructure architect, Turin.\nI build the systems behind the last metre.\nThis site is static: HTML, CSS, one canvas. No framework, no tracking.\nThe source is public: github.com/fabrideci/fabrideci.github.io\nI answer email: fabri.deci@gmail.com", "font: 12px/1.6 monospace");

  /* ---------- demo helpers: a ghost cursor and a status badge ---------- */
  const ghost = Object.assign(document.createElement("div"), { className: "twk-ghost" });
  const badge = Object.assign(document.createElement("div"), { className: "twk-badge" });
  document.body.append(ghost, badge);
  let demoId = 0;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const cancelDemo = () => { demoId++; ghost.style.display = "none"; badge.style.display = "none"; };
  addEventListener("wheel", cancelDemo, { passive: true }); addEventListener("touchstart", cancelDemo, { passive: true });
  function say(t) { badge.textContent = t; badge.style.display = t ? "block" : "none"; }
  async function sweep(path, ms, id) {
    ghost.style.display = "block";
    const t0 = performance.now();
    while (id === demoId) {
      const k = Math.min(1, (performance.now() - t0) / ms), f = k * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), u = f - i;
      const x = path[i][0] + (path[i + 1][0] - path[i][0]) * u, y = path[i][1] + (path[i + 1][1] - path[i][1]) * u;
      ghost.style.transform = `translate(${x}px, ${y}px)`;
      const ev = new PointerEvent("pointermove", { clientX: x, clientY: y, pointerType: "mouse", bubbles: true });
      (document.elementFromPoint(x, y) || document.body).dispatchEvent(ev);
      if (k >= 1) break;
      await new Promise(requestAnimationFrame);
    }
    ghost.style.display = "none";
    if (id === demoId) { const ev = new PointerEvent("pointermove", { clientX: -9999, clientY: -9999, pointerType: "mouse", bubbles: true }); document.body.dispatchEvent(ev); }
  }
  async function scrollTween(to, ms, id) {
    const from = scrollY, t0 = performance.now();
    while (id === demoId) {
      const k = Math.min(1, (performance.now() - t0) / ms);
      scrollTo(0, from + (to - from) * k);
      if (k >= 1) break;
      await new Promise(requestAnimationFrame);
    }
  }
  const demoKit = { sweep, scrollTween, say, wait, alive: id => id === demoId, start: () => (cancelDemo(), demoId) };
  window.TWEAKS.demo = demoKit;

  /* ---------- page-specific live options (window.TWEAK_OPTIONS) ---------- */
  const pageOpts = window.TWEAK_OPTIONS || [];
  const pageHost = panel.querySelector("#twk-page");
  pageOpts.forEach(o => {
    const wrap = document.createElement("div");
    wrap.innerHTML = `<h4>${o.n}</h4><div class="row">${o.choices.map(([id, n]) => `<button type="button" data-opt="${o.id}" data-v="${id}" aria-pressed="false"${id === o.pick ? " data-pick" : ""}>${n}</button>`).join("")}</div><p class="desc"></p>${o.demo ? '<button type="button" class="demo">Replay demo</button>' : ""}`;
    pageHost.appendChild(wrap);
    let cur = o.pick;
    const runDemo = () => { if (o.demo && !reduce) { const id = demoKit.start(); o.demo(cur, demoKit, id).catch(e => console.error(e)).finally(() => { if (demoKit.alive(id)) say(""); }); } };
    const set = (v, play) => {
      cur = v; store.set("opt-" + world + "-" + o.id, v);
      wrap.querySelectorAll("[data-opt]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
      wrap.querySelector(".desc").textContent = (o.desc && o.desc[v]) || "";
      try { o.apply(v); } catch (e) { console.error(e); }
      if (play) runDemo();
    };
    wrap.querySelectorAll("[data-opt]").forEach(b => b.addEventListener("click", () => set(b.dataset.v, true)));
    const rb = wrap.querySelector(".demo"); if (rb) rb.addEventListener("click", runDemo);
    set(store.get("opt-" + world + "-" + o.id, o.pick), false);
  });
  if (pageOpts.length) pageHost.insertAdjacentHTML("beforeend", '<p class="lg">\u2605 Fable pick</p>');

  setMark(store.get("mark", "fdc"));
  setAccent(store.get("accent", me.dataset.defaultAccent || "vermilion"));
  setField(store.get("field", me.dataset.defaultField || "magnet"));
  setMeniscus(store.get("men", "1") === "1");
})();
