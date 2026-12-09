/* =========================================================
   THE WOK — interactions (vanilla JS, no framework)
   ========================================================= */
(() => {
"use strict";
const D = window.WOK;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const rupee = n => "₹" + n.toLocaleString("en-IN");
const isMobile = () => matchMedia("(max-width:820px)").matches;
const pad = n => String(n).padStart(2, "0");
let VH = innerHeight, VW = innerWidth;
let preShown = false, extraPre = "";

/* ---------- shared bits ---------- */
const LOGO = `<svg viewBox="0 0 136 100" aria-hidden="true">
  <defs><linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8431b"/><stop offset=".6" stop-color="#ff8a1f"/><stop offset="1" stop-color="#ffc21a"/></linearGradient></defs>
  <text x="3" y="33" font-family="Anton,Impact,sans-serif" font-size="29" fill="currentColor">THE</text>
  <text x="0" y="95" font-family="Anton,Impact,sans-serif" font-size="64" fill="currentColor">W</text>
  <g class="flame"><path d="M64 60c-12-6-14-18-6-28 1 6 4 8 7 8-2-9 3-18 11-22-3 8 1 13 5 18 4 5 4 12-2 17 2-5 0-9-3-11 0 6-4 10-8 11 2-4 1-7-2-9-2 4-4 8-2 16z" fill="url(#fl)"/></g>
  <path d="M44 62a21 21 0 0 0 42 0z" fill="currentColor"/>
  <path d="M84 60 L128 22" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>
  <text x="86" y="95" font-family="Anton,Impact,sans-serif" font-size="64" fill="currentColor">K</text>
</svg>`;
$$(".logo").forEach(el => el.innerHTML = LOGO);

const plate = (img, tone = "#c86a2a", extra = "") =>
  `<div class="plate" style="--tone:${tone}" ${extra}><div class="plate__food"><img src="${img}" alt="" loading="lazy" decoding="async" onerror="this.remove()"></div></div>`;
const imgTag = (src, alt = "", lazy = true) =>
  `<img src="${src}" alt="${alt}" ${lazy ? 'loading="lazy"' : ""} decoding="async" onerror="this.style.opacity=0">`;

// SVG filter for the brush splash
document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute"><filter id="brush"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="28"/></filter></svg>`);

/* ---------- ticker ---------- */
const tk = $("#ticker");
const items = D.ticker.map(t => `<span>${t}</span>`).join("");
tk.innerHTML = items + items + items + items;

/* ---------- embers (canvas) ---------- */
function embers(canvas, { count = 60, area = 1 } = {}) {
  const ctx = canvas.getContext("2d");
  let w, h, run = true, parts = [];
  const spr = document.createElement("canvas"); spr.width = spr.height = 32;
  const sc = spr.getContext("2d"); const g = sc.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, "rgba(255,200,90,1)"); g.addColorStop(.3, "rgba(255,120,30,.7)"); g.addColorStop(1, "rgba(255,60,0,0)");
  sc.fillStyle = g; sc.fillRect(0, 0, 32, 32);
  const size = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
  const spawn = p => Object.assign(p, { x: Math.random() * w, y: h + Math.random() * h * .3, vy: .4 + Math.random() * 1.4, vx: (Math.random() - .5) * .5, s: 4 + Math.random() * 10, life: 0, max: 200 + Math.random() * 300, ph: Math.random() * 6 });
  size(); addEventListener("resize", size);
  for (let i = 0; i < count; i++) { const p = spawn({}); p.y = Math.random() * h; parts.push(p); }
  const io = new IntersectionObserver(e => { run = e[0].isIntersecting; if (run) loop(); });
  io.observe(canvas);
  function loop() {
    if (!run) return;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    for (const p of parts) {
      p.life++; p.y -= p.vy; p.x += p.vx + Math.sin((p.life + p.ph * 50) * .03) * .4;
      const a = Math.sin(Math.PI * p.life / p.max);
      if (p.life > p.max || p.y < -20) spawn(p);
      ctx.globalAlpha = clamp(a, 0, 1) * area;
      ctx.drawImage(spr, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
    }
    requestAnimationFrame(loop);
  }
  loop();
  return { stop() { run = false; io.disconnect(); } };
}

/* ---------- loader ---------- */
const loaderFx = embers($("#loaderEmbers"), { count: 70 });
let loaded = false;
const finishLoad = () => {
  if (loaded) return; loaded = true;
  $("#loader").classList.add("done");
  document.body.classList.remove("is-loading");
  setTimeout(() => { loaderFx.stop(); $("#loader").remove(); }, 900);
  heroGo(0, true);
};
addEventListener("load", () => setTimeout(finishLoad, 1500));
setTimeout(finishLoad, 4500); // never block on slow images

/* =========================================================
   1. HERO — rotating table
   ========================================================= */
const table = $("#heroTable"), wrap = $("#tableWrap"), splash = $("#splash"), ingsEl = $("#ings");
const S = D.signature, N = S.length, STEP = 360 / N;
let cur = 0, rot = 0;
S.forEach((d, i) => {
  table.insertAdjacentHTML("beforeend", `<div class="tdish" data-i="${i}" style="--a:${i * STEP}deg">${plate(d.img, d.tone)}</div>`);
});
$("#heroDashes").innerHTML = S.map(() => "<i></i>").join("");
const activeAngle = () => isMobile() ? -90 : 180;
function setRot(r, anim = true) {
  table.classList.toggle("dragging", !anim);
  rot = r; table.style.setProperty("--rot", r + "deg");
}
function heroGo(i, first = false) {
  cur = ((i % N) + N) % N;
  let target = activeAngle() - cur * STEP;
  target += Math.round((rot - target) / 360) * 360;   // shortest spin
  setRot(target);
  const d = S[cur];
  $$(".tdish").forEach(el => el.classList.toggle("active", +el.dataset.i === cur));
  $$("#heroDashes i").forEach((el, k) => el.classList.toggle("on", k === cur));
  $("#heroIdx").textContent = pad(cur + 1);
  $("#heroCat").textContent = d.cat;
  const t = $("#heroTitle");
  t.classList.remove("in");
  t.innerHTML = `<span class="w1"><span class="ln">${d.name[0]}</span></span><span class="w2"><span class="ln">${d.name[1]}</span></span>`;
  requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add("in")));
  $("#heroDesc").textContent = d.desc;
  $("#heroNotes").textContent = "";
  $("#heroPrice").textContent = rupee(d.price);
  $("#heroVeg").className = "vegmark" + (d.veg ? " veg" : "");
  splash.classList.remove("on"); void splash.offsetWidth;
  setTimeout(() => splash.classList.add("on"), first ? 300 : 50);
  closeIngs();
}
function closeIngs() { ingsEl.classList.remove("on"); $$(".ing", ingsEl).forEach(e => e.style.transform = "translate(-50%,-50%) scale(.2)"); }
const ING_COL = { chilli: "#c4261b", peanut: "#c9934e", cashew: "#e5c48a", garlic: "#f1ead8", star: "#6a2e14", sesame: "#efe0b8", spring: "#6fae3d", ginger: "#d9b061", pepper: "#7a2716", truffle: "#2b2420", mango: "#f5a915", lime: "#8fc23d", mint: "#3f9a3e", lychee: "#f2d6d0", pomelo: "#f3c4a8", egg: "#f7d35b", prawn: "#f08a5d", plum: "#6b1d2a", cucumber: "#5f9a43", bok: "#7bbf4a", pak: "#7bbf4a", xo: "#b5401f", vinegar: "#3b1f12", pork: "#d9a77a", chilli_oil: "#c4261b" };
const ingColor = n => { const k = n.toLowerCase(); for (const key in ING_COL) if (k.includes(key.split("_")[0])) return ING_COL[key]; return "#d07a3a"; };
function openIngs() {
  const d = S[cur];
  $("#heroNotes").textContent = d.notes;
  ingsEl.innerHTML = d.ing.map(n => `<div class="ing"><i style="background:radial-gradient(circle at 35% 30%,#fff6,${ingColor(n)} 55%)"></i>${n}</div>`).join("");
  const D0 = wrap.offsetWidth, R = D0 * .2;
  const base = isMobile() ? 90 : 0;                    // fan out away from table edge
  const chips = $$(".ing", ingsEl);
  ingsEl.classList.add("on");
  chips.forEach((c, k) => {
    const a = (base - 80 + (160 / Math.max(1, chips.length - 1)) * k) * Math.PI / 180 + Math.PI;
    const x = Math.cos(a) * R * -1, y = Math.sin(a) * R * -1;
    requestAnimationFrame(() => { c.style.transitionDelay = k * 60 + "ms"; c.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1)`; });
  });
}
$("#prevDish").onclick = () => heroGo(cur - 1);
$("#nextDish").onclick = () => heroGo(cur + 1);
$("#viewDish").onclick = () => ingsEl.classList.contains("on") ? closeIngs() : openIngs();
table.addEventListener("click", e => {
  const el = e.target.closest(".tdish"); if (!el || moved) return;
  const i = +el.dataset.i; i === cur ? $("#viewDish").click() : heroGo(i);
});
// drag to rotate
let dragging = false, moved = false, startA = 0, startRot = 0;
const angleAt = e => { const r = wrap.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
wrap.addEventListener("pointerdown", e => { dragging = true; moved = false; startA = angleAt(e); startRot = rot; wrap.classList.add("drag"); });
addEventListener("pointermove", e => {
  if (!dragging) return;
  let d = angleAt(e) - startA; if (d > 180) d -= 360; if (d < -180) d += 360;
  if (Math.abs(d) > 2) { moved = true; closeIngs(); splash.classList.remove("on"); }
  if (moved) setRot(startRot + d, false);
});
addEventListener("pointerup", () => {
  if (!dragging) return; dragging = false; wrap.classList.remove("drag");
  if (moved) { const i = Math.round((activeAngle() - rot) / STEP); heroGo(i); setTimeout(() => moved = false, 50); }
});
// keyboard
addEventListener("keydown", e => { if (scrollY < VH * .6) { if (e.key === "ArrowRight") heroGo(cur + 1); if (e.key === "ArrowLeft") heroGo(cur - 1); } });

// open-now pill from real hours
function openStatus() {
  const now = new Date(), day = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
  const toM = s => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  const check = (d, offset) => { const h = D.hours[d]; if (!h) return null; let o = toM(h[0]), c = toM(h[1]); if (c <= o) c += 1440; const m = mins + offset; return m >= o && m < c ? h[1] : null; };
  const until = check(day, 0) || check((day + 6) % 7, 1440);
  const el = $("#openNow");
  if (until) { el.classList.remove("closed"); el.lastElementChild.textContent = `Open now · until ${until}`; }
  else { el.classList.add("closed"); const t = D.hours[day] || D.hours[(day + 1) % 7]; el.lastElementChild.textContent = t ? `Closed now · opens ${t[0]}` : "Closed today"; }
}
openStatus(); setInterval(openStatus, 60000);

/* =========================================================
   2. SET YOUR OWN TABLE
   ========================================================= */
const order = new Map();                 // id -> qty
const dishById = id => D.dishes.find(d => d.id === id);
const SPOTS = [[50, 23], [77, 40], [23, 40], [70, 74], [30, 74], [50, 52], [50, 84], [84, 66], [16, 66]];
let activeTab = D.tabs[0];
$("#tabs").innerHTML = D.tabs.map(t => `<button data-t="${t}">${t}</button>`).join("");
function renderTabs() { $$("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.t === activeTab)); }
function renderList() {
  renderTabs();
  $("#dishList").innerHTML = D.dishes.filter(d => d.tab === activeTab).map((d, k) => `
    <div class="dishrow" style="animation-delay:${k * 60}ms">
      <div class="thumb">${plate(d.img)}${order.get(d.id) ? `<span class="badge">${order.get(d.id)}</span>` : ""}</div>
      <div><h4>${d.name}<i class="${d.veg ? "veg" : ""}"></i></h4><p>${d.desc}</p></div>
      <span class="pr">${rupee(d.price)}</span>
      <button class="add" data-id="${d.id}" aria-label="Add ${d.name}">+</button>
    </div>`).join("");
}
$("#tabs").onclick = e => { const b = e.target.closest("button"); if (!b) return; activeTab = b.dataset.t; renderList(); };
$("#dishList").onclick = e => { const b = e.target.closest(".add"); if (b) add(b.dataset.id); };
function add(id) {
  order.set(id, (order.get(id) || 0) + 1);
  renderTable(id); renderTicket(); renderList();
}
function remove(id) {
  const q = (order.get(id) || 0) - 1; q > 0 ? order.set(id, q) : order.delete(id);
  renderTable(); renderTicket(); renderList();
}
function renderTable(bumpId) {
  const el = $("#myTable");
  const ids = [...order.keys()];
  const existing = new Map($$(".placed", el).map(p => [p.dataset.id, p]));
  existing.forEach((p, id) => { if (!order.has(id)) p.remove(); });
  ids.forEach((id, k) => {
    const [x, y] = SPOTS[k % SPOTS.length];
    let p = existing.get(id);
    if (!p) {
      const d = dishById(id);
      el.insertAdjacentHTML("beforeend", `<div class="placed" data-id="${id}">${plate(d.img)}<span class="qty"></span></div>`);
      p = el.lastElementChild;
    } else if (id === bumpId) { p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump"); }
    p.style.left = x + "%"; p.style.top = y + "%";
    const q = order.get(id), qEl = $(".qty", p);
    qEl.textContent = "×" + q; qEl.style.display = q > 1 ? "" : "none";
  });
  $(".woodtable__empty", el).style.display = ids.length ? "none" : "";
}
function orderTotal() { let t = 0, n = 0; order.forEach((q, id) => { t += dishById(id).price * q; n += q; }); return { t, n }; }
function renderTicket() {
  const { t, n } = orderTotal();
  $("#tCount").textContent = n;
  const tt = $("#tTotal"); tt.textContent = rupee(t); tt.classList.remove("pop"); void tt.offsetWidth; tt.classList.add("pop");
  $("#tLines").innerHTML = n ? [...order].map(([id, q]) => { const d = dishById(id);
    return `<div class="tline"><span>${q > 1 ? `<em>${q}×</em>` : ""}${d.name}</span><b>${rupee(d.price * q)}</b><button data-id="${id}" aria-label="Remove one">−</button></div>`; }).join("")
    : `<p class="ticket__empty">Your table is empty. Add a dish.</p>`;
  updatePreorder();
}
$("#tLines").onclick = e => { const b = e.target.closest("button"); if (b) remove(b.dataset.id); };
$("#tClear").onclick = () => { order.clear(); renderTable(); renderTicket(); renderList(); };
$("#orderWithBooking").onclick = () => { updatePreorder(true); $("#booking").scrollIntoView({ behavior: "smooth" }); };
// start with a few plates so the table looks set (as in the original)
["xlb", "xlb", "xlb", "kungpao", "kungpao", "wontons", "dandan", "mango", "mango"].forEach(id => order.set(id, (order.get(id) || 0) + 1));
renderList(); renderTable(); renderTicket();

$("#cravings").innerHTML = D.cravings.map(c => `<button class="crave" data-tab="${c.tab}"><div class="im">${imgTag(c.img, c.label)}</div><b>${c.label}</b><small>${c.tab.startsWith("c") || c.tab === "menu" ? "At the bar" : c.tab}</small></button>`).join("");
$("#cravings").onclick = e => {
  const b = e.target.closest(".crave"); if (!b) return;
  const t = b.dataset.tab;
  if (t === "cocktails") return $("#cocktails").scrollIntoView({ behavior: "smooth" });
  if (t === "menu") return $("#menu").scrollIntoView({ behavior: "smooth" });
  activeTab = t; renderList(); $("#table").scrollIntoView({ behavior: "smooth" });
};

/* =========================================================
   3. KITCHEN combos + lazy media
   ========================================================= */
$("#combos").innerHTML = D.combos.map(c => `
  <article class="combo">
    <div class="combo__im">${imgTag(c.img, c.name)}<span class="combo__tag">${c.tag}</span><span class="combo__kind">${c.kind}</span><span class="combo__rate">${c.rating} ★<span>${c.count}</span></span></div>
    <div class="combo__b"><h4>${c.name}</h4><p class="sub">${c.sub}</p>
      <div class="combo__pr"><s>${rupee(c.old)}</s><b>${rupee(c.price)}</b><em>Save ${rupee(c.old - c.price)}</em></div>
      <button class="combo__btn" data-combo="${c.name}">Add to my booking</button></div>
  </article>`).join("");
$("#combos").onclick = e => { const b = e.target.closest(".combo__btn"); if (!b) return; extraPre = b.dataset.combo; updatePreorder(true); $("#booking").scrollIntoView({ behavior: "smooth" }); };

// media blocks: poster with ken-burns + optional real video, loaded only near the viewport
$$("[data-video]").forEach(el => {
  const v = D.videos[el.dataset.video];
  el.insertAdjacentHTML("afterbegin", `<div class="media-bg" style="background-image:url('${v.poster}')"></div>`);
  if (el.classList.contains("media-steam")) el.insertAdjacentHTML("beforeend", `<div class="steamfx">${[0, 1, 2, 3, 4, 5].map(k => `<i style="left:${10 + k * 14}%;animation-delay:${k * 1.1}s"></i>`).join("")}</div>`);
  if (el.classList.contains("media-fire")) { el.insertAdjacentHTML("beforeend", `<canvas class="firefx"></canvas>`); embers($(".firefx", el), { count: 40, area: .9 }); }
  let vid = null;
  const io = new IntersectionObserver(([en]) => {
    if (en.isIntersecting && !vid) {
      vid = document.createElement("video");
      Object.assign(vid, { muted: true, loop: true, playsInline: true, autoplay: true, preload: "metadata", className: "media-video" });
      vid.src = (isMobile() || navigator.connection?.saveData) ? v.mobile : v.src;
      vid.style.opacity = 0;
      vid.onerror = () => { vid.remove(); };
      vid.onloadeddata = () => { vid.style.transition = "opacity .6s"; vid.style.opacity = 1; };
      el.insertBefore(vid, el.children[1]);
    }
    if (vid && vid.isConnected) en.intersectionRatio > .15 ? vid.play().catch(() => {}) : vid.pause();
  }, { rootMargin: "600px 0px", threshold: [0, .15] });
  io.observe(el);
});

/* =========================================================
   4. DINING strips
   ========================================================= */
const stripsEl = $("#strips");
stripsEl.innerHTML = D.strips.map((s, i) => `<div class="strip${i === 1 ? " open" : ""}" data-i="${i}">${imgTag(s.img, s.name)}<span class="strip__v">${s.name}</span><div class="strip__t"><small>The Wok</small><b>${s.name}</b></div></div>`).join("");
const strips = $$(".strip", stripsEl);
const openStrip = i => strips.forEach((s, k) => s.classList.toggle("open", k === i));
let tapLockY = null;
strips.forEach((s, i) => {
  s.addEventListener("mouseenter", () => { if (!isMobile()) openStrip(i); });
  s.addEventListener("click", () => { openStrip(i); if (isMobile()) tapLockY = scrollY; });
});
function stripsOnScroll() {
  if (!isMobile()) return;
  if (tapLockY !== null) { if (Math.abs(scrollY - tapLockY) < VH / 3) return; tapLockY = null; }
  const line = VH * .55;
  strips.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.top < line && r.bottom > line && !s.classList.contains("open")) openStrip(i); });
}

/* =========================================================
   5. MENU BOOK — scroll-driven page turns
   ========================================================= */
const book = $("#book"), CH = D.book;
const listPage = (c, pn) => `<div class="pg-list">
  <div class="hd"><span class="cn">${c.cn}</span><div><small>Chapter ${["I", "II", "III", "IV", "V"][CH.indexOf(c)]}</small><h4>${c.title}</h4></div><span class="seal">${c.cn[0]}</span></div>
  <div class="wave"></div><p class="tag">${c.line}</p>
  ${c.items.map(([n, d, p, v]) => `<div class="mi"><span class="vm${v ? " v" : ""}"></span><span class="n">${n}</span><span class="p">₹${p}</span><span class="d">${d}</span></div>`).join("")}
  <p class="legend"><span class="vm v" style="display:inline-block;width:8px;height:8px;border:1px solid #3fb44a"></span>Veg <span style="display:inline-block;width:8px;height:8px;border:1px solid #e8431b"></span>Non-veg · ₹, taxes extra</p>
  <span class="pn">${pad(pn)}</span></div>`;
const photoPage = c => `<div class="pg-photo">${imgTag(c.img, c.title)}<div class="cap"><b>${c.photoTitle}</b><span>${c.photoSub}</span></div></div>`;
const T = D.tasting;
const pages = [
  [`<div class="page cover"><div class="logo"></div><h3>The Menu</h3><p>Chinese Kitchen by the Sea</p></div>`,
   `<div class="page back pg-welcome"><div class="ph">${imgTag(CH[0].img)}</div><div class="cn">镬气</div><h4>Welcome to <span>The Wok</span></h4><p>Wok hei is the smoky breath a seasoned wok gives food only at full fire. Everything on these pages is cooked for it: fast, hot, and to order.</p>
    <div class="toc">${CH.map((c, k) => `<p><i>${c.cn}</i>${c.title}<span></span>${pad(3 + k * 2)}</p>`).join("")}</div><span class="pn">02</span></div>`],
];
CH.forEach((c, k) => {
  const back = k < CH.length - 1 ? `<div class="page back">${photoPage(CH[k + 1])}</div>`
    : `<div class="page back pg-tasting"><div class="cn">${T.cn}</div><h4>${T.title[0]} <span>${T.title[1]}</span><br>${T.title[2]}</h4><ul>${T.items.map(i => `<li>${i}</li>`).join("")}</ul><p class="price">${rupee(T.price)}</p><span class="rb">Reserve the tasting</span><span class="pn">${pad(4 + k * 2)}</span></div>`;
  pages.push([`<div class="page">${listPage(c, 3 + k * 2)}</div>`, back]);
});
pages.push([`<div class="page pg-thanks"><div class="cn">谢谢</div><div class="logo"></div><p>Thank you for dining with us. Ask your server about tonight's wok specials and the tea pairing.</p></div>`,
            `<div class="page back backcover"></div>`]);
book.innerHTML = `<div class="book__base l"></div><div class="book__base"></div>` +
  pages.map(([f, b], i) => `<div class="leaf" data-i="${i}">${f.replace('class="page', 'class="page front')}${b}</div>`).join("") + `<span class="ribbonmark"></span>`;
$$(".leaf .page", book).forEach(p => p.insertAdjacentHTML("beforeend", `<span class="shade"></span>`));
$$(".logo", book).forEach(el => el.innerHTML = LOGO);
const leaves = $$(".leaf", book), TURNS = leaves.length - 1;   // never turn the back cover
const chipNames = ["Cover", ...CH.map(c => c.chip), "Tasting"];
$("#bookChips").innerHTML = chipNames.map((n, i) => `<button data-p="${i}">${n}</button>`).join("");
const bookSec = $("#menu");
let bTop = 0, bSpan = 1, bp = 0, bpTarget = 0, lastBp = -1;
function measureBook() { bTop = bookSec.offsetTop; bSpan = bookSec.offsetHeight - VH; }
function bookScrollTo(p) { scrollTo({ top: bTop + (p / TURNS) * bSpan * .96 + 2, behavior: "smooth" }); }
$("#bookChips").onclick = e => { const b = e.target.closest("button"); if (b) bookScrollTo(+b.dataset.p); };
$("#bookPrev").onclick = () => bookScrollTo(clamp(Math.round(bpTarget) - 1, 0, TURNS));
$("#bookNext").onclick = () => bookScrollTo(clamp(Math.round(bpTarget) + 1, 0, TURNS));
function renderBook() {
  bpTarget = clamp((scrollY - bTop) / bSpan, 0, 1) * TURNS / .96;
  bpTarget = clamp(bpTarget, 0, TURNS);
  bp += (bpTarget - bp) * .09;
  if (Math.abs(bpTarget - bp) < .0005) bp = bpTarget;
  if (Math.abs(bp - lastBp) < .0003) return;
  lastBp = bp;
  const ts = leaves.map((_, i) => ease(clamp((bp - i - .1) / .8, 0, 1)));
  const firstUnturned = ts.findIndex(t => t < 1);
  leaves.forEach((lf, i) => {
    const t = ts[i];
    let z, vis = true;
    if (t > 0 && t < 1) z = 200;
    else if (t === 0) { z = 100 - i; vis = i <= firstUnturned + 1; }
    else { z = i; vis = i >= firstUnturned - 2; }
    const lift = Math.sin(Math.PI * t);
    lf.style.zIndex = z;
    lf.style.visibility = vis ? "visible" : "hidden";
    lf.style.transform = (t === 0 || t === 1) ? `rotateY(${-180 * t}deg)` : `translateZ(${lift * 40}px) rotateY(${-180 * t}deg) skewY(${lift * -1.5}deg)`;
    lf.children[0].lastElementChild.style.setProperty("--sh", clamp(t * 1.4, 0, .6));
    lf.children[1].lastElementChild.style.setProperty("--sh", clamp((1 - t) * 1.4, 0, .6));
  });
  const pw = book.offsetWidth / 2;
  book.style.setProperty("--shift", Math.round(lerp(-pw / 2, 0, ts[0])) + "px");
  book.classList.toggle("open", ts[0] > .5);
  const on = clamp(Math.round(bp), 0, TURNS);
  $$("#bookChips button").forEach((b, i) => b.classList.toggle("on", i === on));
}

/* =========================================================
   6. BOOKING
   ========================================================= */
const bState = { date: null, time: null, zone: null, guests: 2 };
$("#bPhotos").insertAdjacentHTML("afterbegin", D.bookingPhotos.map((p, i) => `<div class="bp${i ? "" : " on"}" style="background-image:url('${p}')"></div>`).join(""));
let bpi = 0; setInterval(() => { const ps = $$("#bPhotos .bp"); ps[bpi].classList.remove("on"); bpi = (bpi + 1) % ps.length; ps[bpi].classList.add("on"); }, 4500);
const days = [...Array(12)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() + k); return d; });
const DN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
$("#bDates").innerHTML = days.map((d, k) => `<button type="button" class="chip" data-k="${k}" ${D.hours[d.getDay()] ? "" : "disabled"}><small>${k === 0 ? "Today" : DN[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join("");
$("#bTimes").innerHTML = D.times.map(t => `<button type="button" class="chip" data-t="${t}">${t}</button>`).join("");
$("#bZones").innerHTML = D.zones.map(z => `<button type="button" class="zone" data-z="${z.name}">${imgTag(z.img, z.name)}<span>${z.name}</span></button>`).join("");
const flash = id => { const e = $(id); e.classList.remove("flash"); void e.offsetWidth; e.classList.add("flash"); };
function syncTicket() {
  const d = bState.date != null ? days[bState.date] : null;
  $("#tkDate").textContent = d ? `${DN[d.getDay()]}, ${d.getDate()} ${MN[d.getMonth()]}` : "—";
  $("#tkTime").textContent = bState.time || "—";
  $("#tkGuests").textContent = bState.guests;
  $("#tkSeat").textContent = bState.zone || "—";
  $$("#bDates .chip").forEach(c => c.classList.toggle("on", +c.dataset.k === bState.date));
  $$("#bTimes .chip").forEach(c => c.classList.toggle("on", c.dataset.t === bState.time));
  $$("#bZones .zone").forEach(c => c.classList.toggle("on", c.dataset.z === bState.zone));
  $("#gVal").textContent = bState.guests;
  $("#bTicket").classList.remove("stamped");
}
$("#bDates").onclick = e => { const c = e.target.closest(".chip"); if (!c || c.disabled) return; bState.date = +c.dataset.k; syncTicket(); flash("#tkDate"); };
$("#bTimes").onclick = e => { const c = e.target.closest(".chip"); if (!c) return; bState.time = c.dataset.t; syncTicket(); flash("#tkTime"); };
$("#bZones").onclick = e => { const c = e.target.closest(".zone"); if (!c) return; bState.zone = c.dataset.z; syncTicket(); flash("#tkSeat"); };
$("#gMinus").onclick = () => { bState.guests = clamp(bState.guests - 1, 1, 20); syncTicket(); flash("#tkGuests"); };
$("#gPlus").onclick = () => { bState.guests = clamp(bState.guests + 1, 1, 20); syncTicket(); flash("#tkGuests"); };
bState.date = days.findIndex(d => D.hours[d.getDay()]); bState.time = D.times[2];
syncTicket();
function updatePreorder(show) {
  if (show) preShown = true;
  const el = $("#preorder"); if (!preShown) return;
  const { t, n } = orderTotal();
  const names = [...order].map(([id, q]) => `${q > 1 ? q + "× " : ""}${dishById(id).name}`);
  if (extraPre) names.unshift(extraPre);
  el.hidden = !n && !extraPre;
  el.textContent = `Pre-order · ${rupee(t)} · ${names.slice(0, 4).join(", ")}${names.length > 4 ? ` +${names.length - 4} more` : ""}`;
}
$("#bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#bName").value.trim(), phone = $("#bPhone").value.replace(/\D/g, "");
  let err = "";
  if (bState.date == null || !bState.time) err = "Pick a date and a time.";
  else if (!bState.zone) err = "Choose where you'd like to sit.";
  else if (name.length < 2) err = "Tell us your name.";
  else if (phone.length < 7) err = "Add a phone number so we can confirm.";
  $("#bErr").textContent = err;
  if (err) return;
  $("#bTicket").classList.add("stamped");
  const btn = $("#bookForm .btn-yellow");
  btn.innerHTML = `Requested — we'll call you ✓`;
  if (isMobile()) $("#bTicket").style.display = "block";
});

/* =========================================================
   7. COCKTAIL REEL + jelly ribbon + typewriter
   ========================================================= */
const track = $("#reelTrack");
track.innerHTML = D.cocktails.map((c, i) => `<div class="cock" style="--tilt:${i % 2 ? 3 : -3}deg;--dy:${i % 3 === 0 ? 30 : i % 3 === 1 ? 0 : 50}px"><span class="cock__n">${pad(i + 1)}</span><div class="cock__im">${imgTag(c.img, c.name)}</div><p class="cock__t">${c.name}</p></div>`).join("");
const cocks = $$(".cock", track);
const reel = $("#cocktails");
let rTop = 0, rSpan = 1, rx = 0, rMax = 0, lastP = -1;
function measureReel() { rTop = reel.offsetTop; rSpan = reel.offsetHeight - VH; rMax = Math.max(0, track.scrollWidth - VW); }
function renderReel() {
  const y = scrollY;
  if (y < rTop - VH || y > rTop + rSpan + VH) return;
  const hold = VH * .25;
  const p = clamp((y - rTop - hold) / (rSpan - 2 * hold), 0, 1);
  const target = -p * rMax;
  const prev = rx;
  rx += (target - rx) * .1;
  const vel = rx - prev;
  track.style.transform = `translate3d(${rx.toFixed(1)}px,0,0)`;
  cocks.forEach((c, i) => c.style.setProperty("--tilt", ((i % 2 ? 3 : -3) + clamp(vel * .25, -8, 8)).toFixed(2) + "deg"));
  if (Math.abs(p - lastP) > .001) {
    lastP = p;
    const idx = clamp(Math.floor(p * 8) + 1, 1, 8);
    $("#reelCount").textContent = `${pad(idx)} / 08`;
    $("#reelFill").style.width = Math.max(12.5, p * 100) + "%";
  }
}
// typewriter
(function typer() {
  const el = $("#typeWord"); let wi = 0, ci = D.typeWords[0].length, del = true, hold = 1600;
  function step() {
    const w = D.typeWords[wi];
    if (del) { ci--; el.textContent = w.slice(0, ci); if (ci <= 0) { del = false; wi = (wi + 1) % D.typeWords.length; } setTimeout(step, 45); }
    else { const nw = D.typeWords[wi]; ci++; el.textContent = nw.slice(0, ci); if (ci >= nw.length) { del = true; setTimeout(step, hold); } else setTimeout(step, 85); }
  }
  setTimeout(step, hold);
})();
// jelly ribbon
const jSvg = $("#jellySvg"), jPath = $("#jellyPath"), jBand = $("#jellyBand"), jText = $("#jellyText");
jText.textContent = Array(6).fill(D.ribbon.join("  ◆  ") + "  ◆  ").join("");
let jOff = 0, jSeg = 0, mouse = { x: -999, y: 0, vx: 0 }, jRun = false;
const jPts = 28;
$("#jelly").addEventListener("pointermove", e => { const r = jSvg.getBoundingClientRect(); mouse.vx = e.clientX - r.left - mouse.x; mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
$("#jelly").addEventListener("pointerleave", () => mouse.x = -999);
new IntersectionObserver(([e]) => { jRun = e.isIntersecting; if (jRun) jelly(performance.now()); }).observe($("#jelly"));
function smooth(pts) { let d = `M${pts[0][0]},${pts[0][1]}`; for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; d += ` Q${pts[i][0]},${pts[i][1]} ${mx},${my}`; } const l = pts[pts.length - 1]; return d + ` L${l[0]},${l[1]}`; }
const jY = []; for (let i = 0; i < jPts; i++) jY.push(0);
function jelly(t) {
  if (!jRun) return;
  const W = jSvg.clientWidth, H = jSvg.clientHeight, mid = H / 2, band = isMobile() ? 20 : 27;
  const pts = [];
  for (let i = 0; i < jPts; i++) {
    const x = -120 + (W + 240) * i / (jPts - 1);
    let y = mid + Math.sin(t * .0012 + i * .45) * (H * .1) + Math.sin(t * .0007 + i * .2) * (H * .05);
    const dx = x - mouse.x, f = Math.exp(-(dx * dx) / (2 * 90 * 90));
    const target = (mouse.y - mid) * .55 * f;
    jY[i] += (target - jY[i]) * .12;
    y += jY[i];
    pts.push([x, y]);
  }
  const c = smooth(pts);
  const top = smooth(pts.map(([x, y]) => [x, y - band])), bot = smooth(pts.slice().reverse().map(([x, y]) => [x, y + band]));
  jBand.setAttribute("d", top + " L" + bot.slice(1) + " Z");
  jPath.setAttribute("d", smooth(pts.map(([x, y]) => [x, y + 8])));
  if (!jSeg) { try { jSeg = jText.parentNode.getComputedTextLength() / 6; } catch { jSeg = 1600; } }
  jOff = (jOff + 1.1) % (jSeg || 1600);
  jText.setAttribute("startOffset", -jOff);
  requestAnimationFrame(jelly);
}

/* =========================================================
   8. OFFERS slider
   ========================================================= */
$("#offerSlides").innerHTML = D.offers.map(o => `
  <div class="offer"><p class="offer__brand">THE WOK<small>CHINESE KITCHEN</small></p>
    <div class="offer__txt"><p class="offer__script">${o.script}</p><p class="offer__big">${o.big}</p><p class="offer__sub">${o.sub}</p><p class="offer__day">${o.day}</p>
      <div class="offer__row"><a href="#booking" class="offer__btn">Order now</a><p class="offer__del"><b>24/7</b>Home delivery</p></div></div>
    <div class="offer__dish">${plate(o.img, "#c86a2a", 'style="--D:700px"')}</div>
    <div class="offer__badge"><span>UP TO<br>SAVE <b>${o.save}</b>OFF</span></div>
    <p class="offer__web">${D.brand.web.toUpperCase()}</p></div>`).join("");
$("#offDots").innerHTML = D.offers.map((_, i) => `<button aria-label="Offer ${i + 1}"></button>`).join("");
let oi = 0, oTimer;
function showOffer(i) {
  oi = (i + D.offers.length) % D.offers.length;
  $$(".offer").forEach((o, k) => o.classList.toggle("on", k === oi));
  $$("#offDots button").forEach((b, k) => { b.classList.remove("on"); if (k === oi) { void b.offsetWidth; b.classList.add("on"); } });
  clearTimeout(oTimer); oTimer = setTimeout(() => showOffer(oi + 1), 5000);
}
$("#offPrev").onclick = () => showOffer(oi - 1);
$("#offNext").onclick = () => showOffer(oi + 1);
$("#offDots").onclick = e => { const b = e.target.closest("button"); if (b) showOffer([...b.parentNode.children].indexOf(b)); };
let ox0 = null; $(".offers__card").addEventListener("pointerdown", e => ox0 = e.clientX);
$(".offers__card").addEventListener("pointerup", e => { if (ox0 == null) return; const d = e.clientX - ox0; if (Math.abs(d) > 40) showOffer(oi + (d < 0 ? 1 : -1)); ox0 = null; });
showOffer(1);

/* =========================================================
   9. NIGHTS strip
   ========================================================= */
const nCard = n => `<div class="ncard"><div class="ncard__im">${imgTag(n.img, n.name)}<span class="ncard__day">${n.day}</span></div>
  <div class="ncard__bar"><b>${n.name}</b><i>↗</i></div><div class="ncard__det"><div><p>When <b>${n.when}</b></p><p>${n.desc}</p></div></div></div>`;
const nTrack = $("#nightsTrack");
nTrack.innerHTML = D.nights.map(nCard).join("") + D.nights.map(nCard).join("");
const setNight = c => { $$(".ncard", nTrack).forEach(x => x.classList.toggle("on", x === c)); nTrack.classList.toggle("paused", !!c); };
nTrack.addEventListener("mouseover", e => { if (!isMobile()) setNight(e.target.closest(".ncard")); });
nTrack.addEventListener("mouseleave", () => { if (!isMobile()) setNight(null); });
nTrack.addEventListener("click", e => { const c = e.target.closest(".ncard"); setNight(c && c.classList.contains("on") && isMobile() ? null : c); });

/* =========================================================
   10. FIRE & STEAM wipe + outline marquees
   ========================================================= */
const fsFrame = $("#fsFrame"), fsHandle = $("#fsHandle");
let fsTouched = false, fsDrag = false;
const setX = x => fsFrame.style.setProperty("--x", clamp(x, 3, 97) + "%");
const fsMove = e => { const r = fsFrame.getBoundingClientRect(); setX((e.clientX - r.left) / r.width * 100); };
fsHandle.addEventListener("pointerdown", e => { fsTouched = fsDrag = true; fsHandle.setPointerCapture(e.pointerId); });
fsHandle.addEventListener("pointermove", e => fsDrag && fsMove(e));
fsHandle.addEventListener("pointerup", () => fsDrag = false);
fsFrame.addEventListener("pointerdown", e => { if (e.target.closest("a,button,.fs__handle")) return; fsTouched = true; fsMove(e); });
let fsRun = false;
new IntersectionObserver(([e]) => { fsRun = e.isIntersecting; if (fsRun) fsAuto(performance.now()); }).observe(fsFrame);
function fsAuto(t) { if (!fsRun || fsTouched) return; setX(50 + Math.sin(t * .0007) * 38); requestAnimationFrame(fsAuto); }
const marquees = $$(".outline-marquee");

/* =========================================================
   NAV, mobile menu, 3D modal, footer
   ========================================================= */
const navMap = { home: "home", table: "home", kitchen: "kitchen", dining: "kitchen", menu: "menu", booking: "menu", cocktails: "cocktails", offers: "cocktails", nights: "cocktails", firesteam: "kitchen" };
const secs = Object.keys(navMap).map(id => document.getElementById(id));
function renderNav() {
  const y = scrollY + VH * .4; let curSec = "home";
  secs.forEach(s => { if (s.offsetTop <= y) curSec = navMap[s.id]; });
  $$(".nav__links a").forEach(a => a.classList.toggle("active", a.dataset.sec === curSec));
  $("#navProgress").style.width = (scrollY / (document.documentElement.scrollHeight - VH) * 100) + "%";
}
$("#burger").onclick = () => $("#mnav").classList.toggle("open");
$$("#mnav a").forEach(a => a.onclick = () => $("#mnav").classList.remove("open"));

// 3D venue picker
const ZPOS = { "Bar counter": [4, 6, 40, 26], "Terrace": [52, 6, 44, 40], "Lounge": [4, 40, 40, 54], "Sunset deck": [52, 54, 44, 40] };
$("#venueFloor").innerHTML = D.zones.map(z => { const [l, t, w, h] = ZPOS[z.name] || [0, 0, 30, 30];
  const tabs = [...Array(4)].map((_, k) => `<span class="vtable" style="left:${15 + (k % 2) * 50}%;top:${20 + Math.floor(k / 2) * 45}%"></span>`).join("");
  return `<div class="vzone" data-z="${z.name}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%">${tabs}<label>${z.name}</label></div>`; }).join("");
let vPick = null, vrz = -20, vDrag = null;
$("#venueFloor").onclick = e => { const z = e.target.closest(".vzone"); if (!z) return; vPick = z.dataset.z; $$(".vzone").forEach(v => v.classList.toggle("on", v === z)); $("#v3dPick").textContent = "Selected: " + vPick; };
$("#venue").addEventListener("pointerdown", e => vDrag = { x: e.clientX, r: vrz });
addEventListener("pointermove", e => { if (!vDrag) return; vrz = vDrag.r + (e.clientX - vDrag.x) * .3; $("#venue").style.setProperty("--rz", vrz + "deg"); $("#venueFloor").style.setProperty("--rz", vrz + "deg"); });
addEventListener("pointerup", () => vDrag = null);
const open3d = e => { e && e.preventDefault(); $("#modal3d").hidden = false; };
$$("[data-open3d]").forEach(b => b.addEventListener("click", open3d));
$("#close3d").onclick = () => $("#modal3d").hidden = true;
$("#modal3d").onclick = e => { if (e.target.id === "modal3d") $("#modal3d").hidden = true; };
$("#v3dGo").onclick = () => { if (vPick) { bState.zone = vPick; syncTicket(); } $("#modal3d").hidden = true; $("#booking").scrollIntoView({ behavior: "smooth" }); };

$("#fAddr").textContent = D.brand.address;
$("#fMail").textContent = D.brand.email; $("#fMail").href = "mailto:" + D.brand.email;
$("#fPhone").textContent = D.brand.phone;
$("#yr").textContent = new Date().getFullYear();
$("#fHours").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<p><span>${DN[d]}</span><span>${D.hours[d] ? D.hours[d].join(" – ") : "Closed"}</span></p>`).join("");

// reveal-on-scroll
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), { threshold: .15 });
$$(".combo").forEach((c, i) => { c.style.transitionDelay = i * 90 + "ms"; rio.observe(c); });
$$(".dining h2,.dining .lead,.strips,.offers__card,.nights__head,.footer__box,.bcard").forEach(el => { el.classList.add("rv"); rio.observe(el); });

/* ---------- one rAF loop for scroll-linked work ---------- */
function measure() { VH = innerHeight; VW = innerWidth; measureBook(); measureReel(); lastBp = -1; }
let resizeT; addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(() => { measure(); heroGo(cur); }, 150); });
addEventListener("scroll", stripsOnScroll, { passive: true });
measure();
function frame() {
  renderBook(); renderReel(); renderNav();
  const y = scrollY;
  marquees.forEach(m => { const r = m.getBoundingClientRect(); if (r.bottom < -100 || r.top > VH + 100) return;
    const inner = m.firstElementChild, w = inner.scrollWidth / 2 || 1, v = +m.dataset.dir * y * .45;
    inner.style.transform = `translate3d(${(((v % w) + w) % w - w).toFixed(1)}px,0,0)`; });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
