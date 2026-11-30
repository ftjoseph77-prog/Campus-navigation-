// CAMPUS DATA
// Places with lat/lon = REAL GPS positions (from GPS Map Camera photos).
// Places with x,y     = SAMPLE positions (metres EAST / NORTH of the origin). Replace them with lat/lon later.
// To make a place real: delete its x,y and write lat and lon instead.
const CAMPUS = {
  name: "AJIET Campus Navigator",
  // Origin = CSE Department position. Sample x,y are measured from here.
  origin: { lat: 12.915214, lon: 74.828889 },
  places: [
    { id: "cse", name: "CSE Department (3rd Floor)", lat: 12.915214, lon: 74.828889 },   // REAL
    { id: "ece", name: "ECE Department (2nd Floor)", lat: 12.915212, lon: 74.828834 },   // REAL
    { id: "hostel", name: "Boys Hostel", x: 230, y: 170 }                                // SAMPLE
  ],
  // Walkable paths between places
  edges: [
    ["cse", "ece"], ["ece", "hostel"], ["cse", "hostel"]
  ]
};

// Convert real lat/lon places into x,y metres from the origin.
CAMPUS.places.forEach(p => {
  if (p.lat !== undefined) {
    p.y = (p.lat - CAMPUS.origin.lat) * 111320;
    p.x = (p.lon - CAMPUS.origin.lon) * 111320 * Math.cos(CAMPUS.origin.lat * Math.PI / 180);
  }
});

(function () {
  const byId = {};
  CAMPUS.places.forEach(p => (byId[p.id] = p));
  CAMPUS.byId = byId;
  const adj = {};
  CAMPUS.edges.forEach(([a, b]) => {
    const d = Math.hypot(byId[a].x - byId[b].x, byId[a].y - byId[b].y);
    (adj[a] = adj[a] || []).push([b, d]);
    (adj[b] = adj[b] || []).push([a, d]);
  });
  const R = Math.PI / 180;
  CAMPUS.ll = p => {
    const lat = CAMPUS.origin.lat + p.y / 111320;
    return { lat, lon: CAMPUS.origin.lon + p.x / (111320 * Math.cos(lat * R)) };
  };
  CAMPUS.hav = (a, b, c, d) => {
    const dl = (c - a) * R, dn = (d - b) * R;
    const h = Math.sin(dl / 2) ** 2 + Math.cos(a * R) * Math.cos(c * R) * Math.sin(dn / 2) ** 2;
    return 12742000 * Math.asin(Math.sqrt(h));
  };
  CAMPUS.bearing = (a, b, c, d) => {
    const y = Math.sin((d - b) * R) * Math.cos(c * R);
    const x = Math.cos(a * R) * Math.sin(c * R) - Math.sin(a * R) * Math.cos(c * R) * Math.cos((d - b) * R);
    return (Math.atan2(y, x) / R + 360) % 360;
  };
  CAMPUS.nearest = (lat, lon) => {
    let best = null;
    CAMPUS.places.forEach(p => {
      const q = CAMPUS.ll(p), d = CAMPUS.hav(lat, lon, q.lat, q.lon);
      if (!best || d < best.d) best = { id: p.id, d };
    });
    return best;
  };
  // Shortest walking route (Dijkstra). Returns { ids:[...], dist } or null.
  CAMPUS.route = (from, to) => {
    const dist = {}, prev = {}, todo = new Set(CAMPUS.places.map(p => p.id));
    CAMPUS.places.forEach(p => (dist[p.id] = Infinity));
    dist[from] = 0;
    while (todo.size) {
      let u = null;
      todo.forEach(i => { if (u === null || dist[i] < dist[u]) u = i; });
      if (dist[u] === Infinity) break;
      todo.delete(u);
      if (u === to) break;
      (adj[u] || []).forEach(([v, w]) => {
        if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; }
      });
    }
    if (dist[to] === Infinity) return null;
    const ids = [to];
    while (ids[0] !== from) ids.unshift(prev[ids[0]]);
    return { ids, dist: dist[to] };
  };
})();
