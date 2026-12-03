// CAMPUS DATA - AJIET Campus Navigator
// Places with lat/lon = REAL GPS positions (copy from Google Maps / GPS Map Camera).
// Places with x,y     = SAMPLE positions. None left: all sample places are parked under PENDING until real GPS is known.
// To make a place real: delete its x,y and write lat and lon instead.
// To add a place: add one line in "places", then add its walking links in "edges".
const CAMPUS = {
  name: "AJIET Campus Navigator",
  // PLACEHOLDER origin = Boys Hostel for now. Change to the real Main Gate lat/lon when you have it.
  origin: { lat: 12.915812, lon: 74.829925 },
  places: [
    { id: "gate", name: "Main Gate", lat: 12.916529, lon: 74.83091, photo: "photos/gate.jpg" },  // REAL (GPS photo, 3 Dec 2026)
    { id: "parking", name: "Parking (Two-wheelers)", lat: 12.915448, lon: 74.828516 },  // REAL
    { id: "canteen", name: "Canteen (2nd Floor)", floor: 2, lat: 12.915296, lon: 74.828914, photo: "photos/canteen.jpg" },  // REAL
    { id: "lib", name: "Library & Information Centre (A-020)", floor: 0, lat: 12.915373, lon: 74.828877 },  // REAL
    { id: "cse", name: "CSE Department (3rd Floor)", floor: 3, lat: 12.915188, lon: 74.828766, photo: "photos/cse.jpg" },  // REAL
    { id: "ece", name: "ECE Department (2nd Floor)", floor: 2, lat: 12.91528, lon: 74.829105, photo: "photos/ece.jpg" },  // REAL
    { id: "mech", name: "Mechanical Department (B-204, Block B, 2nd Floor)", floor: 2, lat: 12.914815, lon: 74.828578, photo: "photos/mech.jpg" },  // REAL
    { id: "civil", name: "Civil Department (B-301, Block B, 3rd Floor)", floor: 3, lat: 12.914777, lon: 74.828763, photo: "photos/civil.jpg" },  // REAL
    { id: "hostel", name: "Boys Hostel", lat: 12.915812, lon: 74.829925 },  // REAL
    // ---- REAL GPS: Main building, GROUND FLOOR (from GPS Map Camera photos, 3 Dec 2026) ----
    { id: "entrance", name: "Main Building Entrance (Steps)", lat: 12.915346, lon: 74.828536 },
    { id: "lobby", name: "Entrance Lobby (Security)", lat: 12.915386, lon: 74.828786 },
    { id: "corridor", name: "Ground Floor Corridor", lat: 12.915279, lon: 74.828522 },
    { id: "principal", name: "Principal's Office (A-001)", floor: 0, lat: 12.915237, lon: 74.828885 },
    { id: "seminar1", name: "Seminar Hall - 1 (1st Floor)", floor: 1, lat: 12.915195, lon: 74.828919 },
    { id: "chem", name: "Department of Chemistry (1st Floor)", floor: 1, lat: 12.915216, lon: 74.828951 },
    { id: "xerox", name: "Xerox / Print (A-019)", floor: 0, lat: 12.915334, lon: 74.828888 },
    { id: "academic", name: "Academic Section (A-003)", floor: 0, lat: 12.915224, lon: 74.828782 },
    { id: "swlab1", name: "Software Lab - 1", lat: 12.915226, lon: 74.828652 },
    { id: "exam", name: "Examination Section", floor: 0, lat: 12.915198, lon: 74.828658 },
    { id: "evlab", name: "CAED Lab (Engineering Visualization)", floor: 0, lat: 12.915209, lon: 74.828633 },
    { id: "placement", name: "Training & Placement Department (Ground Floor)", floor: 0, lat: 12.915429, lon: 74.828312 },
    { id: "vtuext", name: "VTU Extension Centre (A-013)", lat: 12.915029, lon: 74.828268 },
    { id: "stationary", name: "Stationary", lat: 12.915171, lon: 74.828232 },
    { id: "vtudig", name: "VTU Digital Valuation Centre", floor: 0, lat: 12.915138, lon: 74.828226 },
    { id: "account", name: "Account Section", lat: 12.915133, lon: 74.82824 },
    // ---- REAL GPS: upper floors and departments (GPS Map Camera photos, 3 Dec 2026) ----
    { id: "math", name: "Department of Mathematics (1st Floor)", floor: 1, lat: 12.915172, lon: 74.828475, photo: "photos/math.jpg" },
    { id: "physics", name: "Department of Physics (2nd Floor)", floor: 2, lat: 12.915179, lon: 74.828569, photo: "photos/physics.jpg" },
    { id: "cplab", name: "Computer Programming Laboratory (2nd Floor)", floor: 2, lat: 12.914678, lon: 74.82743, photo: "photos/cplab.jpg" },
    { id: "analog", name: "Analog Circuit / Linear ICs Lab (ECE)", lat: 12.915042, lon: 74.828561, photo: "photos/analog.jpg" },
    { id: "beelab", name: "Basic Electrical Engineering Lab", lat: 12.915048, lon: 74.828623, photo: "photos/beelab.jpg" },
    { id: "declab", name: "Digital Electronics Lab / Radio Club (2nd Floor)", lat: 12.915086, lon: 74.828781, photo: "photos/declab.jpg" },
    { id: "microp", name: "Microprocessor Lab (ECE, 3rd Floor)", floor: 3, lat: 12.915407, lon: 74.829128, photo: "photos/microp.jpg" },
    { id: "sem2", name: "Seminar Hall - 2 (A-226)", floor: 2, lat: 12.915269, lon: 74.829119, photo: "photos/sem2.jpg" },
    { id: "aids", name: "Dept. of Artificial Intelligence & Data Science (3rd Floor)", floor: 3, lat: 12.915346, lon: 74.829008, photo: "photos/aids.jpg" },
    { id: "interview", name: "Placement Interview Room (A-302)", floor: 3, lat: 12.915193, lon: 74.828723 },
    // ---- REAL GPS: Block B + front view (GPS Map Camera photos, 3 Dec 2026) ----
    { id: "aimllab", name: "AIML Lab (Block B, 2nd Floor)", floor: 2, lat: 12.91513, lon: 74.828811, photo: "photos/aimllab.jpg" },
    { id: "geology", name: "Engineering Geology Laboratory (Block B, 1st Floor)", floor: 1, lat: 12.914739, lon: 74.828586, photo: "photos/geology.jpg" },
    { id: "yoga", name: "Yoga Hall (B-313, Block B, 3rd Floor)", floor: 3, lat: 12.914838, lon: 74.828831, photo: "photos/yoga.jpg" },
    { id: "mba", name: "Department of MBA (Block B, 4th Floor)", floor: 4, lat: 12.914733, lon: 74.828517, photo: "photos/mba.jpg" },
    { id: "semb405", name: "Seminar Hall (B-405, Block B, 4th Floor)", floor: 4, lat: 12.914723, lon: 74.828479, photo: "photos/semb405.jpg" },
    { id: "mca", name: "MCA Staff Room (Block B, 4th Floor)", floor: 4, lat: 12.914703, lon: 74.828596, photo: "photos/mca.jpg" },
    { id: "frontview", name: "College Front View (Main Building)", lat: 12.91571, lon: 74.829006, photo: "photos/frontview.jpg" },
    // "photo" = signboard photo (folder: photos/). 
    // Add more places here, e.g.:
    // { id: "girlshostel", name: "Girls Hostel", lat: 12.xxxxxx, lon: 74.xxxxxx },
  ],
  // ---- PENDING: no real GPS yet, so NOT shown on the map or used for routes. ----
  // To add one: copy its line into "places" above with real lat/lon, then add its walking links in "edges".
  //   { id: "admin", name: "Admin Block", lat: 12.xxxxxx, lon: 74.xxxxxx },
  //   { id: "aud", name: "Auditorium", lat: 12.xxxxxx, lon: 74.xxxxxx },
  //   { id: "aiml", name: "AIML Department", lat: 12.xxxxxx, lon: 74.xxxxxx },
  //   { id: "ground", name: "Sports Ground", lat: 12.xxxxxx, lon: 74.xxxxxx },
  //   { id: "girlshostel", name: "Girls Hostel", lat: 12.xxxxxx, lon: 74.xxxxxx },
  //   (also missing: Admission Centre)
  // Walkable paths between places
  edges: [
    // Entrance side and block links (only real places)
    ["lib", "cse"], ["canteen", "cse"], ["cse", "ece"], ["cse", "civil"], ["ece", "mech"],
    ["gate", "hostel"],
    // Ground floor of the main building (walking links)
    ["parking", "entrance"], ["entrance", "corridor"], ["entrance", "lobby"], ["lobby", "academic"],
    ["corridor", "evlab"], ["evlab", "swlab1"], ["evlab", "exam"], ["swlab1", "exam"], ["swlab1", "academic"],
    ["academic", "principal"], ["principal", "seminar1"], ["seminar1", "chem"], ["principal", "xerox"], ["xerox", "lib"],
    ["corridor", "placement"], ["placement", "vtuext"], ["placement", "stationary"], ["vtuext", "stationary"],
    ["stationary", "vtudig"], ["vtudig", "account"], ["principal", "cse"],
    // Ground floor: Maths, Physics and Canteen
    ["corridor", "math"], ["corridor", "physics"], ["math", "physics"], ["canteen", "xerox"],
    // 2nd floor (ECE side) - assumed corridor links
    ["ece", "sem2"], ["sem2", "microp"], ["ece", "aids"], ["aids", "declab"], ["declab", "beelab"], ["beelab", "analog"],
    // 3rd floor
    ["cse", "interview"],
    // Computer Programming Lab is in a separate wing - assumed link, check on site
    ["cplab", "vtudig"],
    // Block B (assumed links - check on site) and front view
    ["corridor", "geology"], ["geology", "mech"], ["mech", "civil"], ["civil", "yoga"], ["yoga", "mba"],
    ["mba", "semb405"], ["mba", "mca"], ["semb405", "mca"], ["declab", "aimllab"],
    ["frontview", "lobby"], ["frontview", "parking"], ["gate", "frontview"]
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
    const d = Math.hypot(byId[a].x - byId[b].x, byId[a].y - byId[b].y)
      + 15 * Math.abs((byId[a].floor || 0) - (byId[b].floor || 0)); // stairs: 15 m per floor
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
