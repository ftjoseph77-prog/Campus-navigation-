<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AJIET Campus Map</title>
<style>
:root{--maroon:#8b1a2b;--teal:#14a38b;--bg:#f4f1ee;--ink:#1d1d1f;--mut:#6b6b70;--line:#d8d3ce}
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:var(--bg);color:var(--ink)}
.wrap{max-width:720px;margin:0 auto;padding:12px}
.row{display:flex;gap:8px;margin-bottom:8px}
select{flex:1;min-width:0;padding:11px;border-radius:10px;border:1px solid var(--line);font-size:15px;background:#fff}
button{border:0;border-radius:10px;padding:11px 16px;font-size:15px;font-weight:600;color:#fff;background:var(--teal)}
button.alt{background:var(--maroon)}
.chips{display:flex;gap:6px;overflow-x:auto;margin:4px 0 8px;padding-bottom:2px}
.chip{background:#fff;color:var(--ink);border:1px solid var(--line);padding:6px 13px;border-radius:99px;font-size:13px;white-space:nowrap}
.chip.on{background:var(--maroon);color:#fff;border-color:var(--maroon)}
#mapbox{position:relative;background:#eaf0ee;border-radius:16px;overflow:hidden;touch-action:none;height:58vh;min-height:320px;border:1px solid var(--line)}
svg{width:100%;height:100%;display:block}
.zoom{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px}
.zoom button{width:40px;height:40px;padding:0;font-size:20px;background:#fff;color:var(--ink);border:1px solid var(--line);box-shadow:0 1px 4px #0002}
#card{display:none;margin-top:10px;background:#fff;border-radius:14px;padding:12px;border:1px solid var(--line);gap:12px}
#card.show{display:flex}
#card img{width:92px;height:122px;object-fit:cover;border-radius:10px;flex:none}
#card h3{margin:0 0 2px;font-size:16px}
#card p{margin:0 0 10px;color:var(--mut);font-size:13px}
#card .b{display:flex;gap:8px;flex-wrap:wrap}
#card button{padding:8px 12px;font-size:13px}
#res{margin-top:10px;background:#fff;border-radius:14px;padding:14px;border:1px solid var(--line);display:none}
#res h2{margin:0 0 8px;color:var(--maroon);font-size:19px}
#res ol{margin:0;padding-left:20px;line-height:1.5}
.legend{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--mut);margin-top:8px}
.legend i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;vertical-align:-1px}
</style>
</head>
<body>
<div class="wrap">
  <div class="row"><select id="from"></select><select id="to"></select></div>
  <div class="row"><button id="go">Find route</button><button id="swap" class="alt">Swap</button></div>
  <div class="chips" id="chips"></div>
  <div id="mapbox">
    <svg id="svg"></svg>
    <div class="zoom"><button id="zi">+</button><button id="zo">−</button><button id="fit" style="font-size:13px">Fit</button></div>
  </div>
  <div class="legend" id="legend"></div>
  <div id="card"></div>
  <div id="res"></div>
</div>
<script src="campus-map.js"></script>
<script>
const C = CAMPUS, P = C.places, NS = 'http://www.w3.org/2000/svg';
const FL = [['all', 'All'], [0, 'Ground'], [1, '1st'], [2, '2nd'], [3, '3rd'], [4, '4th']];
const COL = ['#6d6d75', '#c47f00', '#14a38b', '#2d6cdf', '#8b1a2b'];
const fl = p => p.floor || 0;
const fname = p => ['Ground floor', '1st floor', '2nd floor', '3rd floor', '4th floor'][fl(p)];
const short = n => n.replace(/\s*\(.*?\)/g, '');
const svg = document.getElementById('svg');
let vb = { x: 0, y: 0, w: 100, h: 100 }, floor = 'all', route = null, sel = null;
const $ = id => document.getElementById(id);
const sy = p => -p.y;

// ---------- controls ----------
const names = [...P].sort((a, b) => a.name.localeCompare(b.name));
['from', 'to'].forEach(id => { $(id).innerHTML = names.map(p => `<option value="${p.id}">${p.name}</option>`).join(''); });
$('from').value = 'gate'; $('to').value = 'lib';
$('chips').innerHTML = FL.map(f => `<button class="chip${f[0] === 'all' ? ' on' : ''}" data-f="${f[0]}">${f[1]}</button>`).join('');
$('legend').innerHTML = COL.map((c, i) => `<span><i style="background:${c}"></i>${['Ground', '1st', '2nd', '3rd', '4th'][i]}</span>`).join('');
$('chips').onclick = e => {
  const b = e.target.closest('.chip'); if (!b) return;
  floor = b.dataset.f === 'all' ? 'all' : +b.dataset.f;
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
  draw();
};
$('go').onclick = () => {
  route = C.route($('from').value, $('to').value);
  showRoute(); fitIds(route ? route.ids : null); draw();
};
$('swap').onclick = () => { const f = $('from').value; $('from').value = $('to').value; $('to').value = f; $('go').onclick(); };
$('fit').onclick = () => { fitIds(route ? route.ids : null); draw(); };
$('zi').onclick = () => zoomAt(1.5, null);
$('zo').onclick = () => zoomAt(1 / 1.5, null);

// ---------- view helpers ----------
function size() { const r = svg.getBoundingClientRect(); return { w: r.width || 360, h: r.height || 400, l: r.left, t: r.top }; }
function fitIds(ids) {
  let list = ids ? ids.map(i => C.byId[i]) : P;
  if (!ids) { // main-building area: ignore far outliers (gate, hostel)
    const med = a => [...a].sort((p, q) => p - q)[a.length >> 1], mx = med(P.map(p => p.x)), my = med(P.map(sy));
    list = P.filter(p => Math.hypot(p.x - mx, sy(p) - my) < 130);
  }
  const xs = list.map(p => p.x), ys = list.map(sy);
  let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const s = size(), pad = ids ? 55 : 25;
  let w = Math.max(x1 - x0, 60) + pad * 2, h = Math.max(y1 - y0, 60) + pad * 2;
  const k = Math.max(w / s.w, h / s.h);
  w = k * s.w; h = k * s.h;
  vb = { x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - h / 2, w, h };
}
function zoomAt(f, c) {
  const s = size(), ppm = s.w / vb.w;
  const cx = c ? vb.x + (c.x - s.l) / ppm : vb.x + vb.w / 2, cy = c ? vb.y + (c.y - s.t) / ppm : vb.y + vb.h / 2;
  const nw = Math.min(Math.max(vb.w / f, 25), 1500), k = nw / vb.w;
  const fx = c ? (c.x - s.l) / s.w : .5, fy = c ? (c.y - s.t) / s.h : .5;
  vb = { x: cx - fx * nw, y: cy - fy * vb.h * k, w: nw, h: vb.h * k };
  draw();
}

// ---------- drawing ----------
function el(n, a, parent) { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); (parent || svg).appendChild(e); return e; }
function draw() {
  svg.innerHTML = '';
  const s = size(), ppm = s.w / vb.w, u = 1 / ppm;
  svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  const onRoute = new Set(route ? route.ids : []);
  if (route) {
    const pts = route.ids.map(i => `${C.byId[i].x},${sy(C.byId[i])}`).join(' ');
    el('polyline', { points: pts, fill: 'none', stroke: '#fff', 'stroke-width': 8 * u, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    el('polyline', { points: pts, fill: 'none', stroke: '#14a38b', 'stroke-width': 4.5 * u, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  }
  const shown = P.filter(p => floor === 'all' || fl(p) === floor || onRoute.has(p.id));
  // dots
  shown.forEach(p => {
    const dim = floor !== 'all' && fl(p) !== floor;
    const big = onRoute.has(p.id) || (sel && sel.id === p.id);
    el('circle', { cx: p.x, cy: sy(p), r: (big ? 7 : 5) * u, fill: COL[fl(p)], stroke: '#fff', 'stroke-width': 1.8 * u, opacity: dim ? .35 : 1 });
  });
  if (route) {
    const a = C.byId[route.ids[0]], b = C.byId[route.ids[route.ids.length - 1]];
    el('circle', { cx: a.x, cy: sy(a), r: 10 * u, fill: 'none', stroke: '#14a38b', 'stroke-width': 3 * u });
    el('circle', { cx: b.x, cy: sy(b), r: 10 * u, fill: 'none', stroke: '#8b1a2b', 'stroke-width': 3 * u });
  }
  // labels: start/end first, then route, then selected, then the rest; skip any that would overlap
  const placed = [], ends = route ? [route.ids[0], route.ids[route.ids.length - 1]] : [];
  const rank = p => ends.includes(p.id) ? 0 : onRoute.has(p.id) ? 1 : (sel && sel.id === p.id) ? 2 : 3;
  [...shown].sort((p, q) => rank(p) - rank(q)).forEach(p => {
    const t = short(p.name), w = t.length * 6.3 + 6, h = 15, r = rank(p) < 3;
    const px = (p.x - vb.x) * ppm, py = (sy(p) - vb.y) * ppm;
    const free = b => !placed.some(q => b.x0 < q.x1 && b.x1 > q.x0 && b.y0 < q.y1 && b.y1 > q.y0);
    const right = { x0: px + 9, x1: px + 9 + w, y0: py - h / 2, y1: py + h / 2 };
    const left = { x0: px - 9 - w, x1: px - 9, y0: py - h / 2, y1: py + h / 2 };
    let box = null, anchor = 'start';
    if (right.x1 < s.w - 2 && free(right)) box = right;
    else if (left.x0 > 2 && free(left)) { box = left; anchor = 'end'; }
    if (!box) return;
    placed.push(box);
    const x = p.x + (anchor === 'start' ? 9 : -9) * u, y = sy(p) + 4 * u;
    const st = { x, y, 'text-anchor': anchor, 'font-size': 11.5 * u, 'font-weight': r ? 700 : 500, 'font-family': 'system-ui,sans-serif' };
    el('text', { ...st, fill: 'none', stroke: '#eaf0ee', 'stroke-width': 3.2 * u, 'stroke-linejoin': 'round' }).textContent = t;
    el('text', { ...st, fill: r ? '#8b1a2b' : '#2a2a2e' }).textContent = t;
  });
}

// ---------- results + card ----------
function showRoute() {
  const r = $('res');
  if (!route) { r.style.display = 'block'; r.innerHTML = '<h2>No route found</h2>'; return; }
  const m = Math.round(route.dist), mins = Math.max(1, Math.round(m / 1.25 / 60));
  let steps = '';
  for (let i = 0; i < route.ids.length - 1; i++) {
    const a = C.byId[route.ids[i]], b = C.byId[route.ids[i + 1]];
    const d = Math.round(Math.hypot(a.x - b.x, a.y - b.y));
    const up = fl(b) - fl(a);
    steps += `<li>${up ? (up > 0 ? 'Go up to the ' : 'Go down to the ') + fname(b).toLowerCase() + ' · ' : 'Walk '}<b>${short(a.name)}</b> → <b>${short(b.name)}</b> (about ${Math.max(d, 1)} m)</li>`;
  }
  r.style.display = 'block';
  r.innerHTML = `<h2>${m} m · about ${mins} min walk</h2><ol>${steps}</ol>`;
}
function showCard(p) {
  sel = p;
  const c = $('card');
  c.className = 'show';
  c.innerHTML = (p.photo ? `<img src="${p.photo}" alt="">` : '') +
    `<div><h3>${p.name}</h3><p>${fname(p)}</p><div class="b"><button data-s="from">From here</button><button class="alt" data-s="to">To here</button></div></div>`;
  c.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    $(b.dataset.s).value = p.id;
    if ($('from').value !== $('to').value) $('go').onclick();
  };
  draw();
}

// ---------- touch: pan, pinch, tap ----------
const ptr = new Map(); let down = null, lastDist = 0;
svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); down = { x: e.clientX, y: e.clientY, t: Date.now(), moved: false }; lastDist = 0; });
svg.addEventListener('pointermove', e => {
  if (!ptr.has(e.pointerId)) return;
  const prev = ptr.get(e.pointerId), s = size(), ppm = s.w / vb.w;
  ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptr.size === 1) {
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) down.moved = true;
    vb.x -= (e.clientX - prev.x) / ppm; vb.y -= (e.clientY - prev.y) / ppm; draw();
  } else if (ptr.size === 2) {
    down.moved = true;
    const [a, b] = [...ptr.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
    if (lastDist) zoomAt(d / lastDist, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    lastDist = d;
  }
});
function up(e) {
  const was = ptr.size; ptr.delete(e.pointerId); lastDist = 0;
  if (was === 1 && down && !down.moved && Date.now() - down.t < 500) tap(e.clientX, e.clientY);
}
svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', e => { ptr.delete(e.pointerId); });
svg.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, { x: e.clientX, y: e.clientY }); }, { passive: false });
function tap(cx, cy) {
  const s = size(), ppm = s.w / vb.w;
  let best = null, bd = 18;
  P.forEach(p => {
    if (floor !== 'all' && fl(p) !== floor) return;
    const d = Math.hypot((p.x - vb.x) * ppm + s.l - cx, (sy(p) - vb.y) * ppm + s.t - cy);
    if (d < bd) { bd = d; best = p; }
  });
  if (best) showCard(best);
}
window.addEventListener('resize', () => { fitIds(route ? route.ids : null); draw(); });
fitIds(null); draw();
</script>
</body>
</html>
