/* Pixel quest, played live in the page.
   The film is code: each scene builds its picture in HTML and SVG and redraws it from the time alone.
   This small runtime gives the scenes the few helpers they use, renders them at 1920x1080 inside a shadow root
   (so the page's styles and the film's never mix), scales the stage to its box, and follows the film's own
   soundtrack as its clock, so picture and music stay together. */
(function () {
  'use strict';
  var W1 = 1920, H1 = 1080;
  var BASE_CSS = "#stage { --ground:#F6E7CC; --main:#1D6B45; --second:#13283A; --accent:#FFB02E; color:var(--second); font-family:var(--sans, system-ui, sans-serif);\n  --night:color-mix(in srgb, var(--main) 42%, var(--second)); --wall:var(--main); --wall2:color-mix(in srgb, var(--main) 60%, var(--second)); --wall3:color-mix(in srgb, var(--main) 86%, var(--ground));\n  --check:color-mix(in srgb, var(--ground) 87%, var(--second)); --glass:color-mix(in srgb, var(--ground) 60%, var(--main)); --glass2:color-mix(in srgb, var(--ground) 82%, var(--main));\n  --px-o:var(--second); --px-w:var(--ground); --px-v:var(--ground); --px-y:var(--accent); --px-j:var(--accent);\n  --px-p:color-mix(in srgb, color-mix(in srgb, var(--ground) 78%, var(--accent)) 90%, var(--second)); --px-q:color-mix(in srgb, color-mix(in srgb, var(--ground) 76%, var(--accent)) 79%, var(--second)); --px-r:color-mix(in srgb, color-mix(in srgb, var(--ground) 70%, var(--accent)) 65%, var(--second));\n  --px-P:color-mix(in srgb, color-mix(in srgb, var(--accent) 55%, var(--ground)) 62%, var(--second)); --px-Q:color-mix(in srgb, color-mix(in srgb, var(--accent) 55%, var(--ground)) 50%, var(--second)); --px-R:color-mix(in srgb, color-mix(in srgb, var(--accent) 50%, var(--ground)) 38%, var(--second));\n  --px-h:color-mix(in srgb, var(--second) 86%, var(--accent)); --px-i:color-mix(in srgb, var(--second) 64%, var(--accent)); --px-b:color-mix(in srgb, var(--second) 80%, var(--accent)); --px-e:color-mix(in srgb, var(--second) 55%, var(--accent)); --px-m:color-mix(in srgb, var(--px-r) 60%, var(--second));\n  --px-s:color-mix(in srgb, var(--main) 48%, var(--ground)); --px-t:color-mix(in srgb, var(--main) 70%, var(--ground)); --px-u:color-mix(in srgb, var(--main) 28%, var(--ground)); --px-x:color-mix(in srgb, var(--ground) 84%, var(--second));\n  --px-n:color-mix(in srgb, var(--second) 76%, var(--ground)); --px-k:color-mix(in srgb, var(--second) 92%, var(--accent));\n  --px-f:color-mix(in srgb, var(--accent) 72%, var(--ground)); --px-g:color-mix(in srgb, var(--accent) 72%, var(--second)); --px-c:var(--main); --px-V:var(--accent); --px-W:color-mix(in srgb, var(--accent) 70%, var(--second));\n  --px-z:color-mix(in srgb, var(--second) 72%, var(--main)); --px-Z:color-mix(in srgb, var(--second) 55%, var(--main));\n  --px-d:color-mix(in srgb, var(--accent) 45%, var(--second)); --px-D:color-mix(in srgb, var(--accent) 28%, var(--second)); --px-G:color-mix(in srgb, var(--ground) 70%, var(--main));\n  --px-S:#A9C8E8; --px-T:#7FA3C8; --px-U:#C9DDF0 }\n.ground { position:absolute; inset:0; background:var(--ground) }\n.words { position:absolute; margin:0; display:flex; flex-direction:column; gap:20px } .words > * { margin:0 }\n.line { font-family:var(--display, var(--sans, system-ui, sans-serif)); font-size:72px; line-height:1.25 } .sub { font-size:44px }\n.art { position:absolute; inset:0; width:100%; height:100%; overflow:visible; shape-rendering:crispEdges }\n.layer { position:absolute; inset:0; transform-origin:960px 540px }\n.pix { font-family:var(--display, var(--sans, system-ui, sans-serif)); letter-spacing:2px; line-height:1.4 }\n.ghost { opacity:0 }\n.box { position:absolute; left:58px; right:58px; bottom:44px; height:330px; box-sizing:border-box; background:var(--second); border:8px solid var(--ground); box-shadow:0 0 0 8px var(--second), 0 14px 0 8px rgba(0,0,0,.18); border-radius:12px; display:flex; gap:40px; padding:30px 44px; transform-origin:960px 100% }\n.box-por { height:100%; aspect-ratio:1; flex:none; box-sizing:border-box; background:var(--night); border:5px solid var(--px-x); border-radius:6px; overflow:hidden }\n.box-por svg { width:100%; height:100%; display:block; shape-rendering:crispEdges }\n.box-txt { flex:1; min-width:0; color:var(--ground); display:flex; flex-direction:column; gap:16px; padding-right:40px }\n.box-name { font-family:var(--display, var(--sans, system-ui, sans-serif)); font-size:40px; color:var(--accent); letter-spacing:2px }\n.box-say { margin:0; font-size:54px; line-height:1.3; font-weight:400 }\n.box-next { position:absolute; right:30px; bottom:20px; color:var(--accent); font-size:30px; font-family:var(--display, var(--sans, system-ui, sans-serif)) }\n.chip { position:absolute; background:var(--second); color:var(--ground); border:6px solid var(--ground); box-shadow:0 0 0 6px var(--second); border-radius:8px; padding:14px 24px }";
  var SCENES = [{"id": "title", "dur": 2.5}, {"id": "listen", "dur": 4}, {"id": "zoe", "dur": 3.5}, {"id": "tom", "dur": 3}, {"id": "priya", "dur": 4}, {"id": "fix", "dur": 3.5}, {"id": "encounter", "dur": 12.5}, {"id": "teach", "dur": 6}, {"id": "stats", "dur": 6}, {"id": "end", "dur": 4.5}];
  function SHARED() {
// A pixel office at 320x180, drawn once and staged by every scene. One game pixel is 6 px on the stage.
// Sprites are letter grids; each letter is a CSS color (--px-<letter>) mixed from the film's four colors.
window.W = {
  grid(w, h) { const G = []; for (let y = 0; y < h; y++) G.push(new Array(w).fill(null)); return G; },
  api(G) {
    const Wd = G[0].length, Ht = G.length;
    const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < Wd && y < Ht) G[y][x] = c; };
    return { G, P: set,
      R: (x, y, w, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) set(i, j, c); },
      E: (cx, cy, rx, ry, c) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const dx = (x + .5 - cx) / rx, dy = (y + .5 - cy) / ry; if (dx * dx + dy * dy <= 1) set(x, y, c); } },
      L: (pts, c) => pts.forEach(p => set(p[0], p[1], c)),
      // one dark pixel of outline around the whole figure
      contour: () => { const add = []; for (let y = 0; y < Ht; y++) for (let x = 0; x < Wd; x++) { if (G[y][x]) continue; if ([[1,0],[-1,0],[0,1],[0,-1]].some(d => { const X = x + d[0], Y = y + d[1]; return X >= 0 && Y >= 0 && X < Wd && Y < Ht && G[Y][X] && G[Y][X] !== 'o' && G[Y][X] !== 'y'; })) add.push([x, y]); } add.forEach(p => { G[p[1]][p[0]] = 'o'; }); } };
  },
  // A grid becomes one path per color, each row merged into runs: a 48-pixel figure costs about twenty elements.
  svg(G) {
    const runs = {};
    G.forEach((row, y) => { let x = 0; while (x < row.length) { const c = row[x]; if (!c) { x++; continue; } let e = x; while (e < row.length && row[e] === c) e++; (runs[c] = runs[c] || []).push('M' + x + ' ' + y + 'h' + (e - x) + 'v1h' + (x - e) + 'z'); x = e; } });
    return Object.keys(runs).map(c => '<path d="' + runs[c].join('') + '" style="fill:var(--px-' + c + ')"/>').join('');
  },
  sprite(G, x, y, s, cls) { return '<g class="' + cls + '" transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + W.svg(G) + '</g>'; },
  // Jonathan, 32x48: slicked-back hair, a small bun high at the back with an orange band, collar beard, open sage shirt over a cream tee.
  hero(view, step, point) {
    const A = W.api(W.grid(32, 48)), { R, E, P, L } = A;
    if (view === 'side') {
      if (step === 1) { R(13, 38, 6, 2, 'n'); R(10, 39, 3, 6, 'n'); R(8, 44, 5, 2, 'k'); R(17, 39, 3, 6, 'n'); R(17, 44, 6, 2, 'k'); }
      else if (step === 2) { R(12, 38, 7, 2, 'n'); R(12, 39, 3, 7, 'n'); R(15, 39, 3, 6, 'n'); R(11, 45, 5, 2, 'k'); R(15, 44, 6, 2, 'k'); }
      else { R(12, 38, 7, 8, 'n'); R(15, 38, 1, 8, 'k'); R(12, 45, 8, 2, 'k'); }
    } else {
      const jg = step === 1 ? -1 : 0, jd = step === 2 ? -1 : 0;
      R(11, 38 + jg, 4, 8, 'n'); R(17, 38 + jd, 4, 8, 'n'); R(10, 45 + jg, 5, 2, 'k'); R(17, 45 + jd, 5, 2, 'k');
    }
    R(9, 21, 14, 17, 'S'); R(9, 21, 2, 17, 'T'); R(21, 21, 2, 17, 'U'); R(13, 21, 6, 17, 'v'); R(13, 21, 1, 17, 'x');
    L([[12, 21], [12, 22], [13, 23], [19, 21], [19, 22], [18, 23]], 'U');
    if (view === 'side') {
      if (point) { R(15, 23, 11, 3, 'S'); R(15, 25, 11, 1, 'T'); R(26, 23, 3, 3, 'p'); P(29, 23, 'p'); }
      else { R(14, 23, 4, 11, 'S'); R(14, 23, 1, 11, 'T'); R(14, 34, 4, 3, 'p'); }
    } else { R(6, 22, 3, 12, 'S'); R(6, 22, 1, 12, 'T'); R(23, 22, 3, 12, 'S'); R(25, 22, 1, 12, 'T'); R(6, 34, 3, 3, 'p'); R(23, 34, 3, 3, 'p'); }
    R(14, 18, 4, 4, 'q');
    if (view === 'side') {
      E(16.5, 11.5, 6, 7.5, 'p'); R(19, 9, 4, 8, 'p'); P(23, 13, 'p'); P(23, 12, 'p');
      R(14, 12, 2, 3, 'q'); P(15, 13, 'r');
      R(10, 4, 12, 4, 'h'); R(9, 6, 4, 6, 'h'); R(10, 7, 5, 2, 'i');
      E(8.5, 4.5, 3.2, 3, 'h'); P(7, 3, 'i'); P(8, 5, 'i'); R(10, 5, 1, 3, 'j');
      P(20, 10, 'o'); P(21, 10, 'o'); R(19, 8, 4, 1, 'h');
      R(18, 15, 5, 1, 'b'); R(16, 16, 7, 3, 'b'); R(16, 16, 2, 1, 'p'); P(21, 16, 'm'); P(22, 16, 'm');
      A.contour(); return A.G;
    }
    E(15.5, 11.5, 6, 7.8, 'p'); R(20, 7, 2, 11, 'q');
    R(8, 10, 2, 4, 'p'); R(22, 10, 2, 4, 'q'); P(8, 11, 'q'); P(23, 11, 'r');
    R(13, 1, 6, 2, 'h'); P(14, 1, 'i'); R(14, 3, 4, 1, 'j');
    R(10, 3, 12, 3, 'h'); R(9, 5, 3, 3, 'h'); R(20, 5, 3, 3, 'h'); P(10, 8, 'h'); P(21, 8, 'h'); P(22, 8, 'h');
    L([[12, 4], [13, 4], [17, 4], [18, 4]], 'i'); P(22, 9, 'i'); P(23, 9, 'h');
    R(11, 9, 3, 1, 'h'); R(18, 9, 3, 1, 'h');
    R(12, 11, 2, 1, 'o'); R(18, 11, 2, 1, 'o'); P(11, 11, 'w'); P(20, 11, 'w');
    P(16, 13, 'q'); P(16, 14, 'r'); P(15, 14, 'q');
    R(13, 15, 6, 1, 'b'); R(12, 17, 1, 2, 'b'); R(19, 17, 1, 2, 'b'); R(13, 17, 6, 3, 'b'); R(14, 20, 4, 1, 'b');
    P(14, 16, 'm'); P(15, 16, 'm'); P(16, 16, 'm'); P(17, 16, 'm'); P(18, 15, 'm');
    A.contour(); return A.G;
  },
  // His dialogue portrait, 64x64.
  portrait() {
    const A = W.api(W.grid(64, 64)), { R, E, P, L } = A;
    E(32, 70, 30, 16, 'S'); R(4, 56, 56, 8, 'S'); R(4, 56, 8, 8, 'T'); R(52, 56, 8, 8, 'U');
    R(25, 52, 14, 12, 'v'); R(25, 52, 2, 12, 'x');
    L([[22, 51], [23, 52], [24, 53], [25, 54], [26, 55], [41, 51], [40, 52], [39, 53], [38, 54], [37, 55]], 'U');
    R(28, 44, 9, 10, 'q'); R(28, 44, 9, 3, 'r');
    E(32, 30, 13, 17, 'p'); R(40, 20, 4, 22, 'q'); E(41, 32, 3, 9, 'q');
    E(18.5, 31, 3, 5, 'p'); E(45.5, 31, 3, 5, 'q'); P(18, 30, 'q'); P(18, 31, 'q'); P(46, 30, 'r'); P(46, 31, 'r');
    E(32, 7.5, 6, 3, 'h'); P(30, 6, 'i'); P(33, 6, 'i'); R(27, 9, 10, 1, 'j');
    E(32, 15, 14, 7, 'h'); R(18, 15, 3, 10, 'h'); R(43, 15, 3, 9, 'h'); E(32, 22.5, 10.5, 5.5, 'p');
    L([[24, 12], [25, 11], [26, 11], [27, 10], [28, 10], [36, 10], [37, 10], [38, 11], [39, 11]], 'i');
    L([[22, 15], [23, 14], [41, 14], [42, 15]], 'i');
    E(46, 22, 2, 2, 'h'); P(47, 25, 'h'); P(46, 26, 'i'); P(45, 24, 'i');
    R(23, 23, 7, 2, 'h'); P(22, 24, 'h'); R(35, 22, 7, 2, 'h'); P(42, 23, 'h');
    R(24, 28, 6, 3, 'w'); R(35, 28, 6, 3, 'w'); R(26, 28, 3, 3, 'e'); R(37, 28, 3, 3, 'e'); P(27, 29, 'o'); P(38, 29, 'o'); P(26, 28, 'w'); P(37, 28, 'w');
    R(24, 27, 6, 1, 'o'); R(35, 27, 6, 1, 'o'); P(23, 28, 'o'); P(41, 28, 'o'); R(25, 31, 4, 1, 'q'); R(36, 31, 4, 1, 'q');
    L([[33, 31], [33, 32], [33, 33], [34, 34], [34, 35]], 'q'); R(30, 36, 6, 1, 'q'); P(35, 36, 'r');
    R(27, 38, 11, 1, 'b'); P(26, 39, 'b'); P(38, 39, 'b');
    R(29, 41, 7, 1, 'm'); P(28, 40, 'm'); P(27, 39, 'm'); P(36, 40, 'm'); P(37, 39, 'm'); P(38, 38, 'm'); R(30, 40, 5, 1, 'w'); P(39, 37, 'q'); P(26, 38, 'q');
    R(26, 42, 13, 5, 'b'); R(28, 47, 9, 2, 'b'); R(30, 49, 5, 1, 'b');
    R(21, 38, 2, 5, 'b'); R(42, 38, 2, 5, 'b'); R(22, 43, 4, 3, 'b'); R(39, 43, 4, 3, 'b');
    R(29, 41, 7, 1, 'p');
    A.contour(); return A.G;
  },
  portraitSvg(cls) { return '<svg class="' + cls + '" viewBox="0 0 64 64">' + W.svg(W.portrait()) + '</svg>'; },
  // Seen from behind, over the shoulder, 48x72: the bun and its band, the neat nape, the shirt.
  back() {
    const A = W.api(W.grid(48, 72)), { R, E, P, L } = A;
    R(15, 52, 8, 16, 'n'); R(26, 52, 8, 16, 'n'); R(14, 67, 10, 4, 'k'); R(25, 67, 10, 4, 'k');
    E(24, 40, 16, 13, 'S'); R(8, 34, 32, 19, 'S'); R(8, 34, 9, 19, 'U'); R(31, 34, 9, 19, 'T'); E(11, 35, 4, 3, 'U');
    R(23, 34, 1, 19, 'T'); L([[17, 40], [18, 44], [18, 48]], 'T'); L([[30, 40], [29, 44], [29, 48]], 'U');
    R(4, 34, 6, 18, 'S'); R(4, 34, 2, 18, 'U'); R(38, 34, 6, 18, 'T'); R(42, 34, 2, 18, 'T'); R(4, 51, 6, 4, 'p'); R(38, 51, 6, 4, 'q');
    R(17, 29, 14, 6, 'U'); R(17, 29, 14, 1, 'v');
    R(19, 21, 10, 9, 'p'); R(25, 21, 4, 9, 'q'); R(19, 28, 10, 1, 'q');
    R(13, 12, 3, 6, 'p'); R(32, 12, 3, 6, 'q'); P(13, 14, 'q'); P(34, 14, 'r');
    E(24, 15, 10, 9, 'h'); R(15, 15, 18, 6, 'h'); R(16, 21, 16, 1, 'i');
    // comb lines: four even, unbroken strokes from the nape up to the bun, with a soft sheen between them
    R(20, 9, 8, 11, 'h'); [-7, -2.5, 2.5, 7].forEach(k => { for (let y = 7; y <= 20; y++) P(Math.round(24 + k * (y - 5) / 15), y, 'i'); });
    R(18, 10, 2, 8, 'h'); R(28, 10, 2, 8, 'h');
    E(24, 3.5, 4.2, 3.4, 'h'); P(23, 2, 'i'); P(25, 2, 'i'); R(21, 6, 7, 1, 'j'); R(22, 7, 5, 1, 'j');
    A.contour(); return A.G;
  },
  // A colleague, 32x56 with room for a "!" above. Three different people: hair, skin, clothes and props all differ.
  // They look a little to their right, at Jonathan, never into the lens.
  npc(kind, o) {
    o = o || {};
    const A = W.api(W.grid(32, 56)), { R, E, P } = A, y = 8;
    // zoe (sales), tom (trade shows) and priya (management) are the film's own cast; the older three stay for reuse
    const look = { zoe: 'sofia', tom: 'malik', priya: 'ines' }[kind] || kind;
    const sk = { sofia: ['p', 'q', 'r'], malik: ['P', 'Q', 'R'], ines: ['q', 'r', 'R'] }[look];
    const top = { zoe: ['f', 'g'], tom: ['c', 'z'], priya: ['z', 'Z'], sofia: ['f', 'g'], malik: ['n', 'k'], ines: ['z', 'Z'] }[kind];
    const hair = { sofia: 'e', malik: 'h', ines: 'i' }[look];
    R(11, y + 38, 4, 8, 'n'); R(17, y + 38, 4, 8, 'n'); R(10, y + 45, 5, 2, 'k'); R(17, y + 45, 5, 2, 'k');
    R(9, y + 21, 14, 17, top[0]); R(9, y + 21, 2, 17, top[1]);
    if (look === 'sofia') { R(13, y + 21, 6, 3, 'v'); P(16, y + 24, 'v'); }
    if (kind === 'malik') { R(9, y + 22, 4, 16, 'V'); R(19, y + 22, 4, 16, 'V'); R(9, y + 30, 4, 2, 'x'); R(19, y + 30, 4, 2, 'x'); R(9, y + 22, 1, 16, 'W'); }
    if (kind === 'tom') { R(13, y + 21, 6, 2, 'v'); R(15, y + 23, 2, 6, 'j'); R(13, y + 29, 6, 4, 'v'); R(14, y + 30, 4, 1, 'n'); }
    if (look === 'ines') { R(14, y + 21, 4, 7, 'v'); P(13, y + 27, 'Z'); P(18, y + 27, 'Z'); R(15, y + 31, 2, 2, 'j'); }
    R(6, y + 22, 3, 12, top[0]); R(6, y + 34, 3, 3, sk[1]);
    if (o.thumb) { R(24, y + 13, 3, 9, top[0]); R(23, y + 9, 4, 4, sk[0]); R(24, y + 6, 2, 3, sk[0]); }
    else { R(23, y + 22, 3, 12, top[0]); R(23, y + 34, 3, 3, sk[1]); }
    R(14, y + 18, 4, 4, sk[2]);
    E(15.5, y + 11.5, 6, 7, sk[0]); R(20, y + 7, 1, 9, sk[1]);
    if (look === 'sofia') { R(9, y + 3, 14, 4, hair); R(8, y + 5, 3, 11, hair); R(21, y + 5, 3, 11, hair); }
    if (kind === 'sofia') { R(9, y + 2, 14, 1, 'o'); R(7, y + 9, 2, 4, 'o'); R(23, y + 9, 2, 4, 'o'); R(8, y + 13, 3, 1, 'o'); }
    if (kind === 'zoe') { R(10, y + 2, 10, 1, hair); R(20, y + 4, 3, 2, 'j'); R(8, y + 15, 3, 2, hair); R(21, y + 15, 3, 2, hair); }
    if (kind === 'malik') { R(10, y + 5, 12, 2, hair); R(9, y + 6, 2, 4, hair); R(21, y + 6, 2, 4, hair); R(9, y + 1, 14, 5, 'c'); R(4, y + 5, 7, 2, 'c'); R(15, y + 2, 4, 2, 'V'); R(12, y + 17, 8, 2, 'b'); }
    if (kind === 'tom') { R(9, y + 2, 14, 5, hair); R(8, y + 4, 2, 6, hair); R(22, y + 4, 2, 6, hair); [10, 13, 16, 19].forEach(x => P(x, y + 2, 'i')); R(12, y + 17, 8, 2, 'b'); R(11, y + 15, 1, 2, 'b'); R(20, y + 15, 1, 2, 'b'); }
    if (look === 'ines') { R(9, y + 3, 14, 4, hair); R(8, y + 5, 2, 8, hair); R(21, y + 4, 3, 4, hair); R(23, y + 7, 3, 13, hair); R(22, y + 6, 2, 2, 'j'); }
    R(11, y + 9, 3, 1, hair); R(18, y + 9, 3, 1, hair);
    R(11, y + 11, 3, 2, 'w'); R(18, y + 11, 3, 2, 'w'); R(11, y + 11, 1, 2, 'o'); R(18, y + 11, 1, 2, 'o');
    if (look === 'ines') { R(10, y + 10, 5, 1, 'o'); R(17, y + 10, 5, 1, 'o'); P(10, y + 11, 'o'); P(14, y + 11, 'o'); P(17, y + 11, 'o'); P(21, y + 11, 'o'); R(15, y + 11, 2, 1, 'o'); }
    P(15, y + 14, sk[2]); P(14, y + 14, sk[1]);
    R(14, y + 16, 3, 1, 'm'); P(13, y + 15, 'm'); P(17, y + 15, 'm');
    A.contour();
    if (o.bang) { R(14, 0, 4, 5, 'y'); R(14, 6, 4, 2, 'y'); }
    return A.G;
  },
  // The office: cream checker floor, green wall with a fine stripe, windows full of sky. zoom = the close, over-the-shoulder framing.
  room(id, zoom, extra) {
    const h = zoom ? 92 : 46;
    const wins = zoom ? [[-10, 14, 92, 58], [238, 14, 92, 58]] : [[22, 22, 42, 20], [86, 22, 42, 20], [234, 22, 42, 20]];
    let s = '<defs><pattern id="' + id + '-chk" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" style="fill:var(--ground)"/><rect width="8" height="8" style="fill:var(--check)"/><rect x="8" y="8" width="8" height="8" style="fill:var(--check)"/></pattern>' +
      '<pattern id="' + id + '-wall" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" style="fill:var(--wall)"/><rect x="7" width="1" height="8" style="fill:var(--wall3)"/></pattern></defs>' +
      '<g class="' + id + '-room"><rect width="320" height="180" fill="url(#' + id + '-chk)"/><rect width="320" height="' + h + '" fill="url(#' + id + '-wall)"/>' +
      '<rect y="' + (h - 4) + '" width="320" height="4" style="fill:var(--wall2)"/><rect y="' + h + '" width="320" height="2" style="fill:color-mix(in srgb, var(--second) 18%, transparent)"/>';
    wins.forEach(w => {
      s += '<rect x="' + w[0] + '" y="' + w[1] + '" width="' + w[2] + '" height="' + w[3] + '" style="fill:var(--ground)"/><rect x="' + (w[0] + 3) + '" y="' + (w[1] + 3) + '" width="' + (w[2] - 6) + '" height="' + (w[3] - 6) + '" style="fill:var(--glass)"/>' +
        '<rect x="' + (w[0] + w[2] / 2 - 1) + '" y="' + w[1] + '" width="2" height="' + w[3] + '" style="fill:var(--ground)"/><path d="M' + (w[0] + 6) + ' ' + (w[1] + w[3] - 8) + 'l10 -10h4l-10 10z M' + (w[0] + w[2] / 2 + 5) + ' ' + (w[1] + w[3] - 7) + 'l8 -8h3l-8 8z" style="fill:var(--glass2)"/>' +
        '<rect x="' + (w[0] - 2) + '" y="' + (w[1] + w[3]) + '" width="' + (w[2] + 4) + '" height="3" style="fill:var(--wall2)"/>';
    });
    return s + (extra || '') + '</g>';
  },
  // A desk, its top at y: wood with a dark lip and two legs.
  desk(x, y, w) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="5" style="fill:var(--px-d)"/><rect x="' + x + '" y="' + (y + 5) + '" width="' + w + '" height="2" style="fill:var(--px-D)"/>' +
      '<rect x="' + (x + 3) + '" y="' + (y + 7) + '" width="3" height="14" style="fill:var(--px-D)"/><rect x="' + (x + w - 6) + '" y="' + (y + 7) + '" width="3" height="14" style="fill:var(--px-D)"/>' +
      '<rect x="' + (x + 2) + '" y="' + (y + 21) + '" width="' + (w - 4) + '" height="2" style="fill:color-mix(in srgb, var(--second) 14%, transparent)"/>';
  },
  // A screen on a stand, its foot on y. The inner rect (cls + "-face") is what a scene lights.
  screen(x, y, w, h, cls) {
    return '<g class="' + cls + '"><rect x="' + (x + w / 2 - 2) + '" y="' + (y - 5) + '" width="4" height="5" style="fill:var(--px-o)"/><rect x="' + (x + w / 2 - 6) + '" y="' + (y - 1) + '" width="12" height="2" style="fill:var(--px-o)"/>' +
      '<rect x="' + x + '" y="' + (y - 5 - h) + '" width="' + w + '" height="' + h + '" style="fill:var(--px-o)"/><rect class="' + cls + '-face" x="' + (x + 2) + '" y="' + (y - 3 - h) + '" width="' + (w - 4) + '" height="' + (h - 4) + '" style="fill:var(--night)"/></g>';
  },
  // A walk cycle for the side view: six frames a second.
  step(t, moving) { return moving ? 1 + (Math.floor(t * 6) % 2) : 0; },
  // Letter-by-letter typing: the whole line stays laid out, the rest is invisible, so nothing reflows as it types.
  typer(kit, el, cps) {
    const full = el.textContent;
    return (t, t0) => { const n = Math.max(0, Math.min(full.length, Math.floor((t - t0) * cps))); el.innerHTML = kit.esc(full.slice(0, n)) + '<span class="ghost">' + kit.esc(full.slice(n)) + '</span>'; return n >= full.length; };
  },
  // Little plus-shaped glints that swell and fade on their own clocks.
  glints(kit, n, seed, x, y, w, h, cls) {
    const r = kit.rng(seed), list = Array.from({ length: n }, () => ({ x: x + r() * w, y: y + r() * h, ph: r() * 6.28, sp: 2 + r() * 2 }));
    return {
      markup: '<g class="' + cls + '">' + list.map(p => '<g transform="translate(' + p.x.toFixed(0) + ' ' + p.y.toFixed(0) + ')"><rect x="-1" y="0" width="3" height="1" style="fill:var(--accent)"/><rect x="0" y="-1" width="1" height="3" style="fill:var(--accent)"/></g>').join('') + '</g>',
      bind(g) { list.forEach((p, i) => { p.el = g.children[i]; }); },
      render(t, k) { for (const p of list) p.el.style.opacity = ((0.5 + 0.5 * Math.sin(t * p.sp + p.ph)) * (k === undefined ? 1 : k)).toFixed(2); },
    };
  },

  // Over Jonathan's shoulder: the colleague large across the desk, his back and bun in the near left corner.
  // props: what sits on the wall behind them. Returns the markup and a render(t) for the shot's life.
  shot(kit, id, kind, props, nameLine, sayLine) {
    const { seg, eio, eob, lerp } = kit;
    const el = kit.h('<div class="ground"><div class="layer ' + id + '-far"><svg class="art" viewBox="0 0 320 180">' + W.room(id, true, props) + '</svg></div>' +
      '<div class="layer ' + id + '-mid"><svg class="art" viewBox="0 0 320 180"><g class="' + id + '-who">' + W.sprite(W.npc(kind), 112, 4, 3, id + '-npc') + '</g>' +
        '<g transform="translate(160 28)">' + W.bang(id + '-mark') + '</g>' +
        '<rect x="40" y="110" width="250" height="10" style="fill:var(--px-d)"/><rect x="40" y="120" width="250" height="4" style="fill:var(--px-D)"/><rect x="40" y="124" width="250" height="60" style="fill:color-mix(in srgb, var(--px-D) 70%, var(--second))"/></svg></div>' +
      '<div class="layer ' + id + '-near"><svg class="art" viewBox="0 0 320 180">' + W.sprite(W.back(), -38, 30, 3, id + '-back') + '</svg></div>' +
      '<div class="box ' + id + '-box"><div class="box-txt"><span class="box-name">' + nameLine + '</span><p class="box-say ' + id + '-say">' + sayLine + '</p></div><span class="box-next ' + id + '-next">&#9660;</span></div></div>');
    kit.stage.append(el);
    const q = (s) => kit.stage.querySelector(s);
    const o = { far: q('.' + id + '-far'), mid: q('.' + id + '-mid'), near: q('.' + id + '-near'), who: q('.' + id + '-who'), mark: q('.' + id + '-mark'), next: q('.' + id + '-next'), box: q('.' + id + '-box') };
    o.type = W.typer(kit, q('.' + id + '-say'), 38);
    o.render = (t) => {
      const push = eio(seg(t, 0, kit.dur));
      o.far.style.transform = 'scale(' + lerp(1.02, 1.04, push) + ')';
      o.mid.style.transform = 'scale(' + lerp(1.0, 1.045, push) + ')';
      o.near.style.transform = 'translateX(' + lerp(0, -18, push) + 'px) scale(' + (1.02 + 0.01 * Math.sin(t * 2.1)) + ')';
      const done = o.type(t, 0.45);
      const talk = !done && t > 0.45;
      o.who.setAttribute('transform', 'translate(0 ' + (talk ? (Math.floor(t * 4) % 2) * 1 : (Math.floor(t * 1.5) % 2) * 0.5) + ')');
      const m = seg(t, 0.1, 0.45);
      o.mark.style.transform = 'scale(' + (m > 0 ? eob(m, 1.9) * 2.2 : 0) + ') translateY(' + Math.round(Math.sin(t * 5)) + 'px)';
      o.mark.style.opacity = 1 - seg(t, 1.6, 2.0);
      o.next.style.opacity = done && Math.floor(t * 2) % 2 === 0 ? 1 : 0;
    };
    return o;
  },
};

  }
  var CODE = {
    "title": function (kit) {
const { seg, eo, eio, eob, lerp } = kit;
kit.scene('title', {
  init(kit) {
    // glints only above the words and below them, around the little hero: never across a line of text
    this.gl = W.glints(kit, 7, 7, 14, 3, 292, 8, 'title-glints');
    this.gl2 = W.glints(kit, 10, 9, 14, 100, 292, 40, 'title-glints2');
    const strip = '<defs><pattern id="title-chk" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" style="fill:var(--ground)"/><rect width="8" height="8" style="fill:var(--check)"/><rect x="8" y="8" width="8" height="8" style="fill:var(--check)"/></pattern>' +
      '<pattern id="title-dots" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" style="fill:var(--night)"/><rect x="2" y="2" width="1" height="1" style="fill:color-mix(in srgb, var(--ground) 14%, var(--night))"/></pattern></defs>' +
      '<rect width="320" height="180" fill="url(#title-dots)"/><rect y="148" width="320" height="32" fill="url(#title-chk)"/><rect y="146" width="320" height="2" style="fill:var(--wall2)"/>' +
      '<rect x="138" y="149" width="44" height="3" style="fill:color-mix(in srgb, var(--second) 22%, transparent)"/>';
    kit.stage.append(kit.h('<div class="ground">' +
      '<div class="layer title-back"><svg class="art" viewBox="0 0 320 180">' + strip + this.gl.markup + this.gl2.markup + '</svg></div>' +
      '<div class="layer title-mid"><svg class="art" viewBox="0 0 320 180">' + W.sprite(W.hero('front', 0), 144, 102, 1, 'title-hero') + '</svg></div>' +
      '<div class="words title-words" style="left:100px;right:100px;top:90px;align-items:center;text-align:center;gap:26px">' +
        '<h1 class="line pix title-name" style="font-size:80px;color:var(--ground)">JONATHAN GONCALVES</h1>' +
        '<p class="sub title-role" style="font-size:60px;color:var(--ground)">Sales &amp; AI tool builder</p>' +
        '<p class="sub title-proof" style="font-size:46px;color:var(--accent)">10+ years in sales · about €0.9M ARR · 10+ AI-built tools</p>' +
        '<p class="pix title-start" style="font-size:34px;color:var(--ground);margin-top:10px">PRESS START</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.gl.bind(q('.title-glints')); this.gl2.bind(q('.title-glints2'));
    Object.assign(this, { back: q('.title-back'), mid: q('.title-mid'), name: q('.title-name'), start: q('.title-start'), hero: q('.title-hero'), words: q('.title-words') });
  },
  render(t) {
    // the first frame is the thumbnail: name, role and proof are all there at t = 0
    const push = eio(seg(t, 0, 2.5));
    this.back.style.transform = 'scale(' + lerp(1.0, 1.02, push) + ')';
    this.mid.style.transform = 'scale(' + lerp(1.0, 1.035, push) + ')';
    this.words.style.transform = 'translateY(' + lerp(0, -6, push) + 'px)';
    const on = t > 1.9 || Math.floor(t * 2) % 2 === 0;
    this.start.style.opacity = on ? 1 : 0.25;
    this.start.style.transform = 'scale(' + (t > 1.9 ? lerp(1, 1.14, eob(seg(t, 1.9, 2.3), 1.8)) : 1) + ')';
    this.start.style.color = t > 1.9 ? 'var(--accent)' : 'var(--ground)';
    this.hero.setAttribute('transform', 'translate(144 ' + (102 - (Math.floor(t * 2) % 2)) + ')');
    this.gl.render(t); this.gl2.render(t);
  },
});

    },
    "listen": function (kit) {
const { seg, eo, eio, eob, lerp, clamp01 } = kit;
Object.assign(W, {
  // The quest marker over a colleague's head: a fat yellow "!" with a dark rim, its foot at (0,0).
  bang(cls) {
    const A = W.api(W.grid(8, 12)), { R } = A;
    R(2, 1, 4, 6, 'y'); R(2, 8, 4, 3, 'y'); A.contour();
    return '<g class="' + cls + '"><g transform="translate(-4 -12)">' + W.svg(A.G) + '</g></g>';
  },
  // The whole office at a glance: three desks, three colleagues at work, boxes, a clock and a plant.
  office(id) {
    const boxes = '<rect x="206" y="70" width="16" height="14" style="fill:var(--px-d)"/><rect x="206" y="70" width="16" height="2" style="fill:var(--px-f)"/><rect x="213" y="72" width="2" height="12" style="fill:var(--px-D)"/>' +
      '<rect x="224" y="74" width="14" height="10" style="fill:var(--px-d)"/><rect x="224" y="74" width="14" height="2" style="fill:var(--px-f)"/>';
    const clock = '<g class="' + id + '-clock" transform="translate(0 16)"><rect x="176" y="10" width="16" height="16" style="fill:var(--ground)"/><rect x="177" y="11" width="14" height="14" style="fill:var(--px-x)"/><rect x="183" y="13" width="2" height="6" style="fill:var(--second)"/><rect class="' + id + '-hand" x="183" y="17" width="6" height="2" style="fill:var(--second);transform-origin:184px 18px"/></g>';
    const plant = '<rect x="296" y="90" width="14" height="14" style="fill:var(--px-d)"/><rect x="296" y="90" width="14" height="2" style="fill:var(--px-D)"/><path d="M303 90 l-9 -16 l5 2 l4 -14 l4 14 l5 -2 l-9 16z" style="fill:var(--main)"/><path d="M303 90 l-3 -12 l3 -6 l3 6z" style="fill:var(--px-t)"/>';
    return clock + plant;
  },
  officeFront(id) {
    return W.desk(142, 84, 54) + W.screen(176, 84, 18, 11, id + '-scr1') + W.desk(200, 84, 42) + W.desk(254, 84, 52) +
      '<rect x="262" y="78" width="18" height="6" style="fill:var(--px-o)"/><rect class="' + id + '-scr3-face" x="263" y="79" width="16" height="4" style="fill:var(--night)"/><rect x="260" y="83" width="22" height="1" style="fill:var(--px-o)"/>' +
      '<rect x="206" y="70" width="16" height="14" style="fill:var(--px-d)"/><rect x="206" y="70" width="16" height="2" style="fill:var(--px-f)"/><rect x="213" y="72" width="2" height="12" style="fill:var(--px-D)"/>' +
      '<rect x="224" y="74" width="14" height="10" style="fill:var(--px-d)"/><rect x="224" y="74" width="14" height="2" style="fill:var(--px-f)"/>';
  },
});
kit.scene('listen', {
  init(kit) {
    const who = [['zoe', 150], ['tom', 206], ['priya', 262]];
    kit.stage.append(kit.h('<div class="ground"><div class="layer listen-cam"><svg class="art" viewBox="0 0 320 180">' + W.room('listen', false, W.office('listen')) +
      who.map((w, i) => '<g class="listen-npc' + i + '">' + W.sprite(W.npc(w[0]), w[1], 44, 1, 'listen-' + w[0]) + '</g>').join('') +
      W.officeFront('listen') +
      who.map((w, i) => '<g class="listen-bang' + i + '" transform="translate(' + (w[1] + 16) + ' 50)">' + W.bang('listen-mark' + i) + '</g>').join('') +
      '<rect class="listen-shadow" y="108" width="22" height="3" style="fill:color-mix(in srgb, var(--second) 20%, transparent)"/>' +
      '<g class="listen-walk"></g></svg></div>' +
      '<div class="box listen-box"><div class="box-por">' + W.portraitSvg('listen-por') + '</div><div class="box-txt"><span class="box-name">JONATHAN</span><p class="box-say listen-say">First, I listen. Show me what slows your team down.</p></div><span class="box-next listen-next">&#9660;</span></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.frames = [0, 1, 2].map(k => W.svg(W.hero('side', k)));
    Object.assign(this, { cam: q('.listen-cam'), walk: q('.listen-walk'), shadow: q('.listen-shadow'), box: q('.listen-box'), next: q('.listen-next'), hand: q('.listen-hand'),
      npcs: [0, 1, 2].map(i => q('.listen-npc' + i)), bangs: [0, 1, 2].map(i => q('.listen-mark' + i)), scr: [q('.listen-scr1-face'), q('.listen-scr3-face')] });
    this.type = W.typer(kit, q('.listen-say'), 34);
    this.last = -1;
  },
  render(t) {
    // the wide shot sits closer in, on the people rather than the empty floor
    this.cam.style.transformOrigin = '1450px 540px';
    this.cam.style.transform = 'scale(' + lerp(1.25, 1.27, eio(seg(t, 0, 5))) + ')';
    const p = eo(seg(t, 0, 1.9)), x = Math.round(lerp(-34, 72, p)), moving = t < 1.85;
    const f = W.step(t, moving);
    if (f !== this.last) { this.walk.innerHTML = this.frames[f]; this.last = f; }
    this.walk.setAttribute('transform', 'translate(' + x + ' 62)');
    this.shadow.setAttribute('x', x + 5);
    this.npcs.forEach((n, i) => n.setAttribute('transform', 'translate(0 ' + (Math.floor(t * 2 + i * 0.7) % 2) + ')'));
    this.bangs.forEach((b, i) => { const k = seg(t, 2.0 + i * 0.3, 2.35 + i * 0.3); b.style.transform = 'scale(' + (k > 0 ? eob(k, 1.9) : 0) + ') translateY(' + Math.round(Math.sin(t * 5 + i) * 1) + 'px)'; });
    this.scr.forEach((s, i) => { s.style.opacity = 0.75 + 0.25 * Math.sin(t * 3 + i * 2); });
    if (this.hand) this.hand.style.transform = 'rotate(' + (t * 40) + 'deg)';
    const b = seg(t, 0.9, 1.35);
    this.box.style.transform = 'translateY(' + lerp(420, 0, eob(b, 1.4)) + 'px)';
    const done = this.type(t, 1.35);
    this.next.style.opacity = done && Math.floor(t * 2) % 2 === 0 ? 1 : 0;
  },
});

    },
    "zoe": function (kit) {
const { seg, eo, eob, lerp } = kit;
Object.assign(W, {
  // A PDF as a pixel sheet: cream page, folded corner, a coloured band and a few lines of text. Top-left at (x, y).
  pdf(x, y, w, h, cls) {
    return '<g class="' + cls + '"><rect x="' + (x - 1) + '" y="' + (y - 1) + '" width="' + (w + 2) + '" height="' + (h + 2) + '" style="fill:var(--px-o)"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="fill:var(--ground)"/>' +
      '<rect x="' + (x + w - 5) + '" y="' + y + '" width="5" height="5" style="fill:var(--px-x)"/><rect x="' + x + '" y="' + (y + 3) + '" width="' + Math.round(w * 0.55) + '" height="4" style="fill:var(--accent)"/>' +
      [0, 1, 2].map(i => '<rect x="' + (x + 3) + '" y="' + (y + 10 + i * 4) + '" width="' + (w - 8 - i * 3) + '" height="1" style="fill:var(--px-n)"/>').join('') + '</g>';
  },
});
kit.scene('zoe', {
  init(kit) {
    this.o = W.shot(kit, 'zoe', 'zoe', '', 'ZOE &middot; SALES', 'Client wants two more plants. That’s PDF number five.');
    // the sheet she holds up beside her face, and the pile that grows on the desk, one new PDF per beat
    const held = '<g class="zoe-held">' + W.pdf(184, 48, 22, 28, 'zoe-sheet') + '<rect x="182" y="66" width="5" height="6" style="fill:var(--px-p)"/><rect x="182" y="66" width="5" height="1" style="fill:var(--px-o)"/></g>';
    const pile = [0, 1, 2, 3, 4].map(i => '<g class="zoe-p' + i + '">' + W.pdf(222 + (i % 2) * 3, 102 - i * 7, 34, 6, 'zoe-pdf' + i) + '</g>').join('');
    kit.stage.querySelector('.zoe-mid svg').insertAdjacentHTML('beforeend', held + pile);
    this.held = kit.stage.querySelector('.zoe-held');
    this.pile = [0, 1, 2, 3, 4].map(i => kit.stage.querySelector('.zoe-p' + i));
  },
  render(t) {
    this.o.render(t);
    this.held.setAttribute('transform', 'translate(0 ' + (Math.round(Math.sin(t * 5) * 0.8)) + ') rotate(' + (2 * Math.sin(t * 2.3)).toFixed(2) + ' 195 62)');
    this.pile.forEach((p, i) => {
      const k = seg(t, 0.35 + i * 0.4, 0.6 + i * 0.4);
      p.setAttribute('transform', 'translate(0 ' + lerp(-60, 0, eob(k, 1.4)).toFixed(1) + ')');
      p.style.opacity = k > 0 ? 1 : 0;
    });
  },
});

    },
    "tom": function (kit) {
const { seg, eo, eob, lerp } = kit;
kit.scene('tom', {
  init(kit) {
    // a trade-show stand: a striped banner behind him and, up in the corner, the signal that isn't there
    const banner = '<rect x="0" y="8" width="96" height="70" style="fill:var(--ground)"/>' + [0, 1, 2, 3, 4, 5].map(i => '<rect x="' + (i * 16) + '" y="8" width="8" height="70" style="fill:color-mix(in srgb, var(--main) 22%, var(--ground))"/>').join('') +
      '<rect x="0" y="78" width="96" height="4" style="fill:var(--wall2)"/><rect x="22" y="26" width="52" height="30" style="fill:var(--main)"/><rect x="28" y="32" width="18" height="18" style="fill:var(--accent)"/><rect x="50" y="34" width="20" height="3" style="fill:var(--ground)"/><rect x="50" y="41" width="14" height="3" style="fill:var(--ground)"/>';
    const signal = '<g class="tom-signal"><rect x="262" y="8" width="52" height="40" style="fill:var(--second)"/>' +
      [0, 1, 2, 3].map(i => '<rect x="' + (270 + i * 9) + '" y="' + (38 - i * 6) + '" width="6" height="' + (6 + i * 6) + '" style="fill:color-mix(in srgb, var(--ground) 30%, var(--second))"/>').join('') +
      '<path d="M268 42 L308 12" style="stroke:var(--accent);stroke-width:4;fill:none;shape-rendering:auto"/></g>';
    this.o = W.shot(kit, 'tom', 'tom', banner + signal, 'TOM &middot; TRADE SHOW', 'No signal. I’m writing the leads on my hand.');
    // his raised hand, palm out, covered in notes; the notes write themselves in, line after line
    const ink = [[192, 40, 12], [191, 44, 14], [192, 48, 10], [191, 52, 13], [193, 56, 9], [192, 60, 12], [186, 32, 2], [190, 30, 2], [194, 30, 2], [198, 31, 2]];
    const hand = '<g class="tom-hand"><rect x="190" y="64" width="16" height="50" style="fill:var(--px-c)"/><rect x="190" y="64" width="3" height="50" style="fill:var(--px-z)"/>' +
      '<rect x="187" y="36" width="20" height="30" style="fill:var(--px-P)"/>' + [0, 1, 2, 3].map(i => '<rect x="' + (188 + i * 5) + '" y="' + (24 + (i % 3 ? 0 : 3)) + '" width="4" height="14" style="fill:var(--px-P)"/>').join('') +
      '<rect x="181" y="46" width="7" height="5" style="fill:var(--px-P)"/><rect x="206" y="38" width="2" height="28" style="fill:var(--px-Q)"/>' +
      ink.map((l, i) => '<rect class="tom-ink' + i + '" x="' + l[0] + '" y="' + l[1] + '" width="' + l[2] + '" height="1.4" style="fill:var(--second)"/>').join('') + '</g>';
    kit.stage.querySelector('.tom-mid svg').insertAdjacentHTML('beforeend', hand);
    this.hand = kit.stage.querySelector('.tom-hand');
    this.ink = ink.map((_, i) => kit.stage.querySelector('.tom-ink' + i));
    this.signal = kit.stage.querySelector('.tom-signal');
  },
  render(t) {
    this.o.render(t);
    const up = eob(seg(t, 0.5, 0.95), 1.5);
    this.hand.setAttribute('transform', 'translate(0 ' + lerp(70, 0, up).toFixed(1) + ') rotate(' + (2 * Math.sin(t * 3)).toFixed(2) + ' 197 70)');
    this.ink.forEach((el, i) => { el.style.opacity = t > 0.9 + i * 0.12 ? 1 : 0; });
    this.signal.style.opacity = 0.75 + 0.25 * Math.sin(t * 4);
  },
});

    },
    "priya": function (kit) {
const { seg, eo, eob, lerp } = kit;
kit.scene('priya', {
  init(kit) {
    // two screens on the wall, one each side, that never agree
    const scr = (x) => '<rect x="' + x + '" y="0" width="84" height="38" style="fill:var(--px-o)"/><rect x="' + (x + 3) + '" y="2" width="78" height="33" style="fill:var(--night)"/>' +
      '<rect x="' + (x + 36) + '" y="38" width="12" height="5" style="fill:var(--px-o)"/>';
    this.o = W.shot(kit, 'priya', 'priya', scr(14) + scr(222), 'PRIYA &middot; MANAGEMENT', 'The sheet says 11. The CRM says 15. Which one do I trust?');
    const far = kit.stage.querySelector('.priya-far');
    far.insertAdjacentHTML('beforeend',
      '<div class="priya-n priya-n0" style="position:absolute;left:102px;top:24px;width:480px;display:flex;align-items:center;justify-content:center;gap:24px"><span class="pix" style="font-size:28px;color:var(--px-x)">SHEET</span><span class="pix" style="font-size:110px;color:var(--accent)">11</span></div>' +
      '<div class="priya-n priya-n1" style="position:absolute;left:1350px;top:24px;width:480px;display:flex;align-items:center;justify-content:center;gap:24px"><span class="pix" style="font-size:28px;color:var(--px-x)">CRM</span><span class="pix" style="font-size:110px;color:var(--accent)">15</span></div>');
    kit.stage.querySelector('.priya-mid').insertAdjacentHTML('beforeend', '<span class="pix priya-q" style="position:absolute;left:908px;top:14px;font-size:110px;color:var(--accent);text-shadow:6px 6px 0 var(--second)">?</span>');
    this.n = [kit.stage.querySelector('.priya-n0'), kit.stage.querySelector('.priya-n1')];
    this.q = kit.stage.querySelector('.priya-q');
  },
  render(t) {
    this.o.render(t);
    // she looks at one screen, then the other, then back again
    const flip = Math.floor(t / 0.7) % 2 === 1;
    const who = this.o.who, base = who.getAttribute('transform');
    if (flip) who.setAttribute('transform', 'translate(320 0) scale(-1 1) ' + base);
    this.n[0].style.opacity = flip ? 0.45 : 1; this.n[1].style.opacity = flip ? 1 : 0.45;
    const k = seg(t, 1.9, 2.2);
    this.q.style.opacity = k > 0 ? 1 : 0;
    this.q.style.transform = 'scale(' + (k > 0 ? eob(k, 1.8) : 0) + ') translateY(' + Math.round(Math.sin(t * 4) * 4) + 'px) rotate(' + (6 * Math.sin(t * 2.5)).toFixed(1) + 'deg)';
  },
});

    },
    "fix": function (kit) {
const { seg, eo, eio, eob, lerp } = kit;
kit.scene('fix', {
  init(kit) {
    // back in the office: the three of them watch him, a small sweat drop each, and he sums it up
    const who = [['zoe', 150], ['tom', 206], ['priya', 262]];
    kit.stage.append(kit.h('<div class="ground"><div class="layer fix-cam"><svg class="art" viewBox="0 0 320 180">' + W.room('fix', false, W.office('fix')) +
      who.map((w, i) => '<g class="fix-npc' + i + '">' + W.sprite(W.npc(w[0]), w[1], 44, 1, 'fix-' + w[0]) + '<rect class="fix-drop' + i + '" x="' + (w[1] + 24) + '" y="54" width="2" height="3" style="fill:var(--glass2)"/></g>').join('') +
      W.officeFront('fix') +
      '<rect x="74" y="108" width="22" height="3" style="fill:color-mix(in srgb, var(--second) 20%, transparent)"/>' + W.sprite(W.hero('side', 0), 72, 62, 1, 'fix-hero') + '</svg></div>' +
      '<div class="box fix-box"><div class="box-por">' + W.portraitSvg('fix-por') + '</div><div class="box-txt"><span class="box-name">JONATHAN</span><p class="box-say fix-say">Same problem everywhere: things typed twice. Let’s fix that.</p></div><span class="box-next fix-next">&#9660;</span></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.fix-cam'), hero: q('.fix-hero'), next: q('.fix-next'), npcs: [0, 1, 2].map(i => q('.fix-npc' + i)), drops: [0, 1, 2].map(i => q('.fix-drop' + i)) });
    this.type = W.typer(kit, q('.fix-say'), 40);
  },
  render(t) {
    this.cam.style.transformOrigin = '1450px 540px';
    this.cam.style.transform = 'scale(' + lerp(1.25, 1.28, eio(seg(t, 0, 3.5))) + ')';
    // a determined little nod on "Let's fix that"
    const nod = Math.sin(Math.PI * seg(t, 1.5, 1.9));
    this.hero.setAttribute('transform', 'translate(72 ' + (62 + Math.round(nod * 2)) + ')');
    this.npcs.forEach((n, i) => n.setAttribute('transform', 'translate(0 ' + (Math.floor(t * 2 + i * 0.7) % 2) + ')'));
    this.drops.forEach((d, i) => { const k = ((t * 0.8 + i * 0.33) % 1); d.setAttribute('transform', 'translate(0 ' + (k * 8).toFixed(1) + ')'); d.style.opacity = t < 1.6 ? (1 - k) : 0; });
    const done = this.type(t, 0.1);
    this.next.style.opacity = done && Math.floor(t * 2) % 2 === 0 ? 1 : 0;
  },
});

    },
    "encounter": function (kit) {
const { seg, eo, ei, eio, eob, lerp, clamp01 } = kit;
Object.assign(W, {
  // The three tools as pixel items, 24x24 each.
  item(kind) {
    const A = W.api(W.grid(24, 24)), { R, E, P, L } = A;
    if (kind === 'quote') {
      R(4, 2, 15, 20, 'v'); R(4, 2, 15, 2, 'x'); R(17, 4, 2, 18, 'x');
      R(6, 6, 9, 1, 'n'); R(6, 9, 11, 1, 'n'); R(6, 12, 8, 1, 'n');
      L([[6, 17], [7, 16], [8, 17], [9, 18], [10, 16], [11, 15], [12, 17], [13, 16]], 'o');
      E(17, 18, 3.2, 3.2, 'y'); P(17, 18, 'g'); R(16, 21, 2, 3, 'g');
    }
    if (kind === 'app') {
      R(6, 1, 12, 22, 'o'); R(7, 3, 10, 16, 'G'); R(9, 20, 6, 1, 'x');
      R(8, 6, 8, 5, 'v'); R(9, 7, 3, 3, 'f'); R(13, 7, 2, 1, 'n'); R(13, 9, 2, 1, 'n');
      R(8, 13, 8, 2, 'y');
      R(18, 4, 2, 3, 'U'); R(20, 2, 2, 5, 'U'); R(22, 0, 2, 7, 'U'); L([[17, 8], [18, 7], [19, 6], [20, 5], [21, 4], [22, 3], [23, 2]], 'y');
    }
    if (kind === 'hub') {
      for (let i = 0; i < 9; i++) R(11 - i, 2 + i, 2 + i * 2, 1, 'c');
      R(3, 11, 18, 11, 'v'); R(3, 11, 18, 1, 'x');
      R(5, 14, 4, 8, 'y'); R(10, 14, 4, 8, 'T'); R(15, 14, 4, 8, 'f');
      P(8, 18, 'o'); P(13, 18, 'o'); P(18, 18, 'o'); R(2, 22, 20, 1, 'D');
    }
    A.contour(); return A.G;
  },
  // COPY-PASTE: a grumpy heap of PDFs and sticky notes standing on two giant keys. Its feet are at (0,0).
  heap(kit, cls, part) {
    const r = kit.rng(5), c = ['var(--ground)', 'var(--accent)', 'var(--px-f)', 'var(--px-U)', 'var(--px-u)'];
    let s = '<g class="' + cls + '">';
    // the two keys it stands on (drawn alone, so they can stay put)
    if (part === 'keys') { [[-32, 'C'], [6, 'V']].forEach(k => { s += '<rect x="' + k[0] + '" y="-24" width="26" height="24" style="fill:var(--px-o)"/><rect x="' + (k[0] + 2) + '" y="-22" width="22" height="20" style="fill:color-mix(in srgb, var(--ground) 70%, var(--second))"/><rect x="' + (k[0] + 4) + '" y="-21" width="18" height="15" style="fill:var(--ground)"/>'; }); return s + '</g>'; }
    // two short legs, only seen once it steps off its keys
    s += '<g class="' + cls + '-legs"><rect x="-12" y="-24" width="5" height="22" style="fill:var(--second)"/><rect x="7" y="-24" width="5" height="22" style="fill:var(--second)"/><rect x="-15" y="-3" width="9" height="3" style="fill:var(--second)"/><rect x="6" y="-3" width="9" height="3" style="fill:var(--second)"/></g>';
    // the heap itself, sheet over sheet
    for (let i = 0; i < 10; i++) {
      const w = 18 + Math.round(r() * 14), h = 7 + Math.round(r() * 5), x = -30 + Math.round(r() * (52 - w)) + (i % 2 ? 4 : -4), y = -24 - Math.round(i * 2.8) - h;
      s += '<rect x="' + (x - 1) + '" y="' + (y - 1) + '" width="' + (w + 2) + '" height="' + (h + 2) + '" style="fill:var(--px-o)"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="fill:' + c[i % c.length] + '"/>' +
        (i % 3 === 0 ? '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + (w - 8) + '" height="1" style="fill:var(--px-n)"/>' : '');
    }
    // its face, on a big sheet at the front: cross brows, small eyes, a sulky mouth
    s += '<rect x="-17" y="-62" width="34" height="26" style="fill:var(--px-o)"/><rect x="-16" y="-61" width="32" height="24" style="fill:var(--ground)"/>' +
      '<g class="' + cls + '-face"><rect x="-10" y="-52" width="5" height="4" style="fill:var(--second)"/><rect x="5" y="-52" width="5" height="4" style="fill:var(--second)"/><rect x="-9" y="-51" width="1" height="1" style="fill:var(--ground)"/><rect x="6" y="-51" width="1" height="1" style="fill:var(--ground)"/>' +
      '<path d="M-12 -57 l8 3 M12 -57 l-8 3" style="stroke:var(--second);stroke-width:2;fill:none"/><path d="M-6 -41 q6 -5 12 0" style="stroke:var(--second);stroke-width:2;fill:none"/></g>' +
      // the carton it packs, held against its front
      '<g class="' + cls + '-box" style="transform-origin:0 -22px"><rect x="-16" y="-34" width="32" height="20" style="fill:var(--px-o)"/><rect x="-15" y="-33" width="30" height="18" style="fill:var(--px-d)"/><rect x="-15" y="-33" width="30" height="3" style="fill:var(--px-f)"/><rect x="-2" y="-30" width="4" height="15" style="fill:var(--px-D)"/><rect x="-19" y="-28" width="4" height="6" style="fill:var(--ground)"/><rect x="15" y="-28" width="4" height="6" style="fill:var(--ground)"/></g></g>';
    return s;
  },
});
kit.scene('encounter', {
  init(kit) {
    const r = kit.rng(19);
    this.rain = Array.from({ length: 30 }, (_, i) => ({ at: [4.35, 5.65, 6.95][i % 3] + r() * 0.3, x: 196 + r() * 64, vx: (r() - 0.5) * 70, up: 20 + r() * 30, c: ['var(--accent)', 'var(--px-f)', 'var(--ground)', 'var(--px-U)'][i % 4] }));
    this.sheets = Array.from({ length: 5 }, (_, i) => ({ x: 214 + i * 5, y: 50 + i * 5 }));
    const bg = '<defs><pattern id="enc-dots" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" style="fill:var(--night)"/><rect x="2" y="2" width="1" height="1" style="fill:color-mix(in srgb, var(--ground) 14%, var(--night))"/></pattern>' +
      '<pattern id="enc-chk" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" style="fill:var(--ground)"/><rect width="8" height="8" style="fill:var(--check)"/><rect x="8" y="8" width="8" height="8" style="fill:var(--check)"/></pattern></defs>' +
      '<rect width="320" height="180" fill="url(#enc-dots)"/><rect y="92" width="320" height="88" fill="url(#enc-chk)"/><rect y="90" width="320" height="2" style="fill:var(--wall2)"/>' +
      // the door it will leave by
      '<rect x="280" y="40" width="38" height="74" style="fill:var(--px-o)"/><rect class="enc-gap" x="283" y="43" width="32" height="71" style="fill:var(--second)"/><g class="enc-door" style="transform-origin:283px 0"><rect x="283" y="43" width="32" height="71" style="fill:var(--px-d)"/><rect x="287" y="48" width="24" height="26" style="fill:var(--px-D)"/><rect x="287" y="80" width="24" height="28" style="fill:var(--px-D)"/><rect x="309" y="76" width="3" height="3" style="fill:var(--accent)"/></g>' +
      '<rect x="180" y="110" width="96" height="4" style="fill:color-mix(in srgb, var(--second) 22%, transparent)"/>';
    const team = [['zoe', 84], ['tom', 106], ['priya', 128]];
    kit.stage.append(kit.h('<div class="ground"><div class="layer enc-cam"><svg class="art" viewBox="0 0 320 180">' + bg +
      team.map((m, i) => '<g class="enc-mate' + i + '">' + W.sprite(W.npc(m[0]), m[1], 46, 0.8, 'enc-' + m[0]) + '</g>').join('') +
      '<g class="enc-keysg">' + W.heap(kit, 'enc-kk', 'keys') + '</g>' +
      '<defs><clipPath id="enc-clip"><rect x="-20" y="0" width="318" height="180"/></clipPath></defs><g clip-path="url(#enc-clip)"><g class="enc-mon"><g class="enc-body">' + W.heap(kit, 'enc-heap', 'body') + '</g></g></g>' +
      '<g class="enc-glow" style="opacity:0"><rect x="184" y="79" width="38" height="35" style="fill:none;stroke:var(--accent);stroke-width:2"/><rect x="234" y="79" width="38" height="35" style="fill:none;stroke:var(--accent);stroke-width:2"/></g>' +
      '<g class="enc-sheets">' + this.sheets.map(() => '<rect width="8" height="6" style="fill:var(--ground);stroke:var(--second);stroke-width:.6"/>').join('') + '</g>' +
      '<g class="enc-rain">' + this.rain.map(p => '<rect width="4" height="4" style="fill:' + p.c + '"/>').join('') + '</g>' +
      W.sprite(W.back(), 24, 50, 1.35, 'enc-hero') + '</svg>' +
      '<div class="enc-keys" style="position:absolute;left:0;top:0;width:1920px;height:1080px">' +
        '<span class="pix enc-k enc-kc" style="position:absolute;left:1154px;top:540px;width:132px;text-align:center;font-size:64px;color:var(--second)">C</span>' +
        '<span class="pix enc-k enc-kv" style="position:absolute;left:1450px;top:540px;width:132px;text-align:center;font-size:64px;color:var(--second)">V</span></div>' +
      team.map((m, i) => '<span class="pix enc-lv enc-lv' + i + '" style="position:absolute;left:' + (m[1] * 6 - 18) + 'px;top:222px;font-size:24px;color:var(--accent);background:var(--second);border:4px solid var(--accent);border-radius:6px;padding:6px 10px">LV 2</span>').join('') + '</div>' +
      '<div class="chip enc-hud" style="left:60px;top:40px;display:flex;flex-direction:column;gap:14px;padding:20px 30px;white-space:nowrap">' +
        '<span class="pix" style="font-size:40px;color:var(--accent)">COPY-PASTE</span>' +
        '<div style="display:flex;align-items:center;gap:18px"><span style="font-size:40px">Time wasted</span><span class="enc-bar" style="display:flex;gap:5px">' + Array.from({ length: 10 }, () => '<i style="display:block;width:30px;height:40px;background:var(--accent);border:3px solid var(--ground)"></i>').join('') + '</span></div></div>' +
      '<div class="box enc-box" style="gap:30px;padding:30px 40px">' +
        '<div class="box-txt enc-msgs" style="position:relative;padding-right:0">' +
          '<div class="enc-card" style="position:absolute;right:0;top:-10px;width:240px;display:flex;flex-direction:column;align-items:center;gap:10px">' +
            '<div style="position:relative;width:150px;height:150px">' + ['quote', 'app', 'hub'].map((k, i) => '<svg class="enc-ic' + i + '" viewBox="0 0 24 24" style="position:absolute;inset:0;width:150px;height:150px;shape-rendering:crispEdges">' + W.svg(W.item(k)) + '</svg>').join('') + '</div>' +
            '<span class="pix" style="font-size:26px;color:var(--accent);text-align:center;line-height:1.5">BUILT WITH AI</span></div>' +
          '<p class="box-say enc-m enc-m0" style="position:absolute;inset:0">COPY-PASTE blocks the way!</p>' +
          '<p class="box-say enc-m enc-m1" style="position:absolute;inset:0">You listened to 3 teams. You found its weak spot: data typed twice.</p>' +
          '<p class="box-say enc-m enc-m2" style="position:absolute;inset:0;padding-right:240px">You built: Quotes clients sign online.</p>' +
          '<p class="box-say enc-m enc-m3" style="position:absolute;inset:0;padding-right:240px">You built: Offline trade-show app.</p>' +
          '<p class="box-say enc-m enc-m4" style="position:absolute;inset:0;padding-right:240px">You built: One hub, one number.</p>' +
          '<p class="box-say enc-m enc-m5" style="position:absolute;inset:0">Your team learned it. Team LEVEL UP!</p>' +
          '<p class="box-say enc-m enc-m6" style="position:absolute;inset:0">COPY-PASTE retired.</p></div>' +
        '<div class="enc-menu" style="flex:none;width:560px;border-left:6px solid var(--ground);padding-left:36px;display:grid;grid-template-columns:1fr 1fr;align-content:center;row-gap:44px;column-gap:20px">' +
          ['LISTEN', 'BUILD', 'TEACH', 'RUN'].map((o, i) => '<span class="enc-opt enc-o' + i + '" style="position:relative;padding-left:46px;font-family:var(--display, var(--sans, system-ui, sans-serif));font-size:36px;color:var(--ground)"><b class="enc-cur enc-c' + i + '" style="position:absolute;left:0;top:0;color:var(--accent);font-weight:400">&#9654;</b>' + o + '</span>').join('') + '</div></div></div>'));
    const q = (s) => kit.stage.querySelector(s), qa = (s) => [...kit.stage.querySelectorAll(s)];
    Object.assign(this, { cam: q('.enc-cam'), mon: q('.enc-mon'), body: q('.enc-body'), glow: q('.enc-glow'), door: q('.enc-door'), box: q('.enc-box'), keys: qa('.enc-k'),
      segs: [...q('.enc-bar').children], card: q('.enc-card'), ics: [0, 1, 2].map(i => q('.enc-ic' + i)),
      mates: [0, 1, 2].map(i => q('.enc-mate' + i)), lvs: [0, 1, 2].map(i => q('.enc-lv' + i)), opts: [0, 1, 2, 3].map(i => q('.enc-o' + i)), curs: [0, 1, 2, 3].map(i => q('.enc-c' + i)),
      keysg: q('.enc-keysg'), legs: q('.enc-heap-legs'), face: q('.enc-heap-face'), carton: q('.enc-heap-box'), msgs: qa('.enc-m'), sheetEls: [...q('.enc-sheets').children], rainEls: [...q('.enc-rain').children] });
    this.types = this.msgs.map(m => W.typer(kit, m, 46));
    this.at = [0.15, 1.95, 4.3, 5.6, 6.9, 8.5, 10.1];
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 12.5))) + ')';
    // the message box: one line at a time, typed in
    let cur = 0; this.at.forEach((a, i) => { if (t >= a) cur = i; });
    this.msgs.forEach((m, i) => { m.style.opacity = i === cur ? 1 : 0; if (i === cur) this.types[i](t, this.at[i]); });
    // the menu: the cursor rests on a choice, the choice lights up when taken; RUN is never picked
    const pick = t < 4.0 ? 0 : (t < 8.2 ? 1 : 2), taken = [[1.7, 2.0], [4.05, 4.3], [8.25, 8.5]][pick];
    const blink = Math.floor(t * 2.5) % 2 === 0 || t > 10;
    this.curs.forEach((c, i) => { c.style.opacity = i === pick && t < 10 ? (blink ? 1 : 0.2) : 0; });
    this.opts.forEach((o, i) => { const on = i === pick && t >= taken[0] && t < taken[1] + 0.6; o.style.color = on ? 'var(--accent)' : (i === 3 ? 'color-mix(in srgb, var(--ground) 55%, var(--second))' : 'var(--ground)'); });
    // the gauge: full, then three segments go with each tool built, then the last with the team
    const left = t < 4.4 ? 10 : t < 5.7 ? 7 : t < 7.0 ? 4 : t < 9.3 ? 1 : 0;
    this.segs.forEach((s, i) => { s.style.background = i < left ? 'var(--accent)' : 'transparent'; });
    // the heap: rises in, grumbles, shows its weak spot, sags, packs, and walks out of the door
    const rise = eob(seg(t, -0.4, 0.6), 1.6), sag = eio(seg(t, 10.0, 10.4)), walk = eio(seg(t, 10.75, 12.45));
    const breathe = 1 + 0.03 * Math.sin(t * 4);
    const moving = t > 10.75 && t < 12.45, hop = moving ? -Math.abs(Math.sin(t * 11)) * 2 : 0;
    this.keysg.setAttribute('transform', 'translate(228 112) scale(' + (1.3 * rise).toFixed(3) + ')');
    this.mon.setAttribute('transform', 'translate(' + (228 + walk * 112).toFixed(1) + ' ' + (112 + hop).toFixed(1) + ')');
    this.body.setAttribute('transform', 'scale(' + (1.3 * rise * (1 - 0.15 * sag)).toFixed(3) + ' ' + (1.3 * rise * breathe * (1 - 0.3 * sag)).toFixed(3) + ')');
    this.legs.style.opacity = t > 10.6 ? 1 : 0;
    this.legs.setAttribute('transform', moving && Math.floor(t * 8) % 2 ? 'translate(0 -2)' : '');
    this.face.style.opacity = t > 10.6 ? 0 : 1;
    this.keys.forEach(k => { k.style.opacity = rise; });
    this.glow.style.opacity = (t > 2.6 && t < 3.9) ? (0.5 + 0.5 * Math.sin((t - 2.6) * 8)) : 0;
    this.door.style.transform = 'scaleX(' + lerp(1, 0.15, eo(seg(t, 10.5, 10.9))) + ')';
    // the last sheets fly into the carton
    this.sheetEls.forEach((el, i) => {
      const s = this.sheets[i], k = eio(seg(t, 10.15 + i * 0.08, 10.5 + i * 0.08));
      const x = lerp(s.x, 222 + i * 3, k), y = lerp(s.y, 86, k) - Math.sin(Math.PI * k) * 18;
      el.setAttribute('x', x.toFixed(1)); el.setAttribute('y', y.toFixed(1)); el.style.opacity = k > 0 && k < 1 ? 1 : 0;
    });
    const ck = seg(t, 10.0, 10.3);
    this.carton.style.opacity = ck > 0 ? 1 : 0;
    this.carton.style.transform = 'scale(' + (ck > 0 ? eob(ck, 1.7) : 0) + ')';
    // sticky notes rain off it with each tool
    this.rainEls.forEach((el, i) => {
      const p = this.rain[i], k = Math.max(0, t - p.at);
      el.setAttribute('x', (p.x + p.vx * k).toFixed(1)); el.setAttribute('y', Math.min(114, 60 - p.up * k + 120 * k * k).toFixed(1));
      el.style.opacity = t > p.at ? Math.max(0, 1 - k / 1.4) : 0;
    });
    // the tool card, one tool after the other
    const card = t > 4.3 && t < 8.3;
    this.card.style.opacity = card ? Math.min(eo(seg(t, 4.3, 4.6)), 1 - seg(t, 8.0, 8.3)) : 0;
    const which = t < 5.6 ? 0 : t < 6.9 ? 1 : 2;
    this.ics.forEach((e, i) => { e.style.opacity = i === which ? 1 : 0; e.style.transform = 'scale(' + (i === which ? eob(seg(t, [4.3, 5.6, 6.9][i], [4.6, 5.9, 7.2][i]), 1.8) : 1) + ')'; });
    // the team steps up behind him
    this.mates.forEach((m, i) => { const k = seg(t, 8.7 + i * 0.2, 9.0 + i * 0.2); m.style.opacity = k > 0 ? 1 : 0; m.setAttribute('transform', 'translate(0 ' + lerp(16, 0, eob(k, 1.6)).toFixed(1) + ')'); });
    this.lvs.forEach((l, i) => { const k = seg(t, 9.1 + i * 0.2, 9.4 + i * 0.2); l.style.opacity = k > 0 ? 1 : 0; l.style.transform = 'scale(' + (k > 0 ? eob(k, 1.8) : 0) + ')'; });
  },
});

    },
    "teach": function (kit) {
const { seg, eo, eio, eob, lerp } = kit;
kit.scene('teach', {
  init(kit) {
    const mon = '<rect x="146" y="98" width="8" height="8" style="fill:var(--px-o)"/><rect x="138" y="104" width="24" height="3" style="fill:var(--px-o)"/>' +
      '<rect x="118" y="58" width="64" height="42" style="fill:var(--px-o)"/><rect x="121" y="61" width="58" height="36" style="fill:var(--night)"/><rect x="121" y="61" width="58" height="5" style="fill:var(--main)"/>' +
      [0, 1, 2].map(i => '<rect class="teach-f' + i + '" x="126" y="' + (70 + i * 7) + '" width="30" height="4" style="fill:var(--px-x);transform-origin:126px 0"/>').join('') +
      '<rect x="126" y="90" width="48" height="4" style="fill:color-mix(in srgb, var(--ground) 20%, var(--night))"/><rect class="teach-bar" x="126" y="90" width="48" height="4" style="fill:var(--accent);transform-origin:126px 0"/>' +
      '<path class="teach-check" d="M156 74 l5 5 l10 -12 l3 3 l-13 15 l-8 -8z" style="fill:var(--accent);transform-origin:164px 78px"/>' +
      '<path class="teach-cursor" d="M0 0 v9 l2 -2 l2 4 l2 -1 l-2 -4 h3z" style="fill:var(--ground);stroke:var(--second);stroke-width:.6"/>';
    kit.stage.append(kit.h('<div class="ground"><div class="layer teach-cam"><svg class="art" viewBox="0 0 320 180">' + W.room('teach', true, '') +
      '<g class="teach-sofia">' + W.sprite(W.npc('zoe'), 178, 12, 2, 'teach-sofia-a') + '</g><g class="teach-sofia2">' + W.sprite(W.npc('zoe', { thumb: true }), 178, 12, 2, 'teach-sofia-b') + '</g>' +
      '<rect x="90" y="106" width="170" height="8" style="fill:var(--px-d)"/><rect x="90" y="114" width="170" height="3" style="fill:var(--px-D)"/><rect x="90" y="117" width="170" height="70" style="fill:color-mix(in srgb, var(--px-D) 70%, var(--second))"/>' +
      mon + '<g class="teach-hero"></g></svg></div>' +
      '<div class="box teach-box1"><div class="box-por">' + W.portraitSvg('teach-por') + '</div><div class="box-txt"><span class="box-name">JONATHAN</span><p class="box-say teach-say1">Let me show you once.</p></div></div>' +
      '<div class="box teach-box2"><div class="box-txt"><span class="box-name">ZOE &middot; SALES</span><p class="box-say teach-say2">Got it. I’ll show the others.</p></div><span class="box-next teach-next">&#9660;</span></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.frames = { point: W.svg(W.hero('side', 0, true)), s0: W.svg(W.hero('side', 0)), s1: W.svg(W.hero('side', 1)), s2: W.svg(W.hero('side', 2)) };
    Object.assign(this, { cam: q('.teach-cam'), hero: q('.teach-hero'), sofia: q('.teach-sofia'), sofia2: q('.teach-sofia2'), f: [0, 1, 2].map(i => q('.teach-f' + i)), bar: q('.teach-bar'), check: q('.teach-check'), cursor: q('.teach-cursor'),
      box1: q('.teach-box1'), box2: q('.teach-box2'), next: q('.teach-next') });
    this.type1 = W.typer(kit, q('.teach-say1'), 30);
    this.type2 = W.typer(kit, q('.teach-say2'), 34);
    this.last = '';
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.04, eio(seg(t, 0, 5.5))) + ')';
    // Jonathan points and walks her through it, then steps back out of the way
    const away = eio(seg(t, 2.3, 3.2)), moving = t > 2.3 && t < 3.15;
    const key = t < 2.3 ? 'point' : (moving ? 's' + W.step(t, true) : 's0');
    if (key !== this.last) { this.hero.innerHTML = '<g transform="' + (moving ? 'translate(64 0) scale(-2 2)' : 'scale(2)') + '">' + this.frames[key] + '</g>'; this.last = key; }
    this.hero.setAttribute('transform', 'translate(' + Math.round(lerp(66, 6, away)) + ' 28)');
    // first pass: his demo fills the form; second pass: she runs it herself and it lands
    const demo = (i) => seg(t, 0.6 + i * 0.4, 0.9 + i * 0.4);
    const redo = (i) => seg(t, 2.8 + i * 0.25, 3.0 + i * 0.25);
    this.f.forEach((el, i) => { const k = t < 2.4 ? demo(i) : (t < 2.6 ? 1 - seg(t, 2.4, 2.6) : redo(i)); el.style.transform = 'scaleX(' + eo(k) + ')'; });
    const bar = t < 2.4 ? seg(t, 1.8, 2.2) : seg(t, 3.4, 3.8);
    this.bar.style.transform = 'scaleX(' + (t >= 2.4 && t < 2.6 ? 0 : eo(bar)) + ')';
    const ok = seg(t, 3.8, 4.1);
    this.check.style.transform = 'scale(' + (ok > 0 ? eob(ok, 1.8) : 0) + ')';
    const cx = t < 2.4 ? lerp(150, 132 + 20 * Math.sin(t * 2), seg(t, 0.4, 0.8)) : lerp(170, 140 + 16 * Math.sin(t * 2.4), seg(t, 2.7, 3.0));
    const cy = t < 2.4 ? 72 + 14 * seg(t, 0.6, 1.8) : 72 + 14 * seg(t, 2.8, 3.5);
    this.cursor.setAttribute('transform', 'translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')');
    this.cursor.style.opacity = t < 3.8 ? 1 : 0;
    const thumb = t > 4.0;
    this.sofia.style.opacity = thumb ? 0 : 1; this.sofia2.style.opacity = thumb ? 1 : 0;
    this.sofia.setAttribute('transform', 'translate(0 ' + (Math.floor(t * 1.5) % 2) + ')');
    this.sofia2.setAttribute('transform', 'translate(0 ' + (-Math.round(2 * Math.sin(Math.PI * seg(t, 4.0, 4.3)))) + ')');
    const sw = seg(t, 2.2, 2.5);
    this.box1.style.opacity = 1 - sw;
    this.box1.style.transform = 'translateY(' + lerp(420, 0, eob(seg(t, -0.2, 0.25), 1.4)) + 'px)';
    this.box2.style.opacity = sw;
    this.type1(t, 0.25);
    const done = this.type2(t, 2.55);
    this.next.style.opacity = done && Math.floor(t * 2) % 2 === 0 ? 1 : 0;
  },
});

    },
    "stats": function (kit) {
const { seg, eo, eio, eob, lerp } = kit;
kit.scene('stats', {
  init(kit) {
    this.gl = W.glints(kit, 12, 41, 4, 4, 312, 172, 'stats-glints');
    // the year is set in the pixel display face: in the text face its 5 reads like an S
    const rows = [['~€0.9M', 'ARR signed since', '2025'], ['250+', 'deals'], ['10+', 'AI-built tools'], ['370+', 'automated test suites']];
    kit.stage.append(kit.h('<div class="ground" style="background:var(--night)"><svg class="art stats-sky" viewBox="0 0 320 180">' + this.gl.markup + '</svg>' +
      '<div class="stats-panel" style="position:absolute;left:70px;right:70px;top:60px;bottom:60px;background:var(--second);border:8px solid var(--ground);box-shadow:0 0 0 8px var(--second), inset 0 0 0 6px var(--second), inset 0 0 0 10px var(--main);border-radius:14px">' +
        '<div style="position:absolute;left:70px;top:90px;width:400px;display:flex;flex-direction:column;align-items:center;gap:26px">' +
          '<div class="stats-por" style="width:360px;height:360px;background:var(--night);border:6px solid var(--px-x);border-radius:8px;overflow:hidden">' + W.portraitSvg('stats-face').replace('<svg ', '<svg style="width:100%;height:100%;display:block;shape-rendering:crispEdges" ') + '</div>' +
          '<span class="pix" style="font-size:40px;color:var(--ground)">JONATHAN</span><span style="font-size:44px;color:var(--px-x);text-align:center">Sales &amp; AI tool builder</span></div>' +
        '<p class="pix stats-head" style="position:absolute;left:500px;top:80px;margin:0;font-size:48px;color:var(--ground)">STATUS</p>' +
        '<div class="words stats-rows" style="left:500px;top:190px;right:50px;gap:34px">' +
          rows.map((r, i) => '<div class="stats-row' + i + '" style="display:flex;align-items:baseline;gap:36px;padding:10px 0 14px;border-bottom:4px solid color-mix(in srgb, var(--ground) 14%, var(--second))"><span class="pix stats-v' + i + '" style="flex:none;width:480px;font-size:76px;color:var(--accent);font-variant-numeric:tabular-nums">' + r[0] + '</span><span style="font-size:46px;color:var(--ground);line-height:1.15">' + r[1] + (r[2] ? ' <span class="pix" style="font-size:46px;letter-spacing:2px;color:var(--ground)">' + r[2] + '</span>' : '') + '</span></div>').join('') + '</div></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.gl.bind(q('.stats-glints'));
    Object.assign(this, { panel: q('.stats-panel'), head: q('.stats-head'), por: q('.stats-por'), rows: rows.map((_, i) => q('.stats-row' + i)), v250: q('.stats-v1'), v370: q('.stats-v3') });
  },
  render(t) {
    const open = seg(t, -0.4, 0.3);
    this.panel.style.transform = 'scaleY(' + lerp(0.02, 1, eo(open)) + ') scale(' + lerp(1, 1.02, eio(seg(t, 0.3, 6))) + ')';
    this.head.style.opacity = eo(seg(t, 0.2, 0.5));
    this.por.style.transform = 'translateY(' + (Math.floor(t * 1.5) % 2 ? -3 : 0) + 'px)';
    // one line every beat and a half, then a slow pass of light over each figure in turn
    this.rows.forEach((r, i) => {
      const k = seg(t, 0.5 + i * 0.75, 0.95 + i * 0.75);
      r.style.opacity = eo(k); r.style.transform = 'translateX(' + lerp(50, 0, eo(k)) + 'px)';
      const glow = Math.max(0, Math.sin(Math.PI * seg(t, 3.4 + i * 0.55, 4.2 + i * 0.55)));
      r.style.borderBottomColor = 'color-mix(in srgb, var(--accent) ' + Math.round(glow * 100) + '%, color-mix(in srgb, var(--ground) 14%, var(--second)))';
    });
    kit.count(this.v250, t, 1.3, 2.1);
    kit.count(this.v370, t, 2.8, 3.6);
    this.gl.render(t, 0.7);
  },
});

    },
    "end": function (kit) {
const { seg, eo, eio, eob, lerp } = kit;
kit.scene('end', {
  init(kit) {
    // glints stay below the words, around the little hero
    this.gl = W.glints(kit, 14, 77, 10, 98, 300, 46, 'end-glints');
    const bg = '<defs><pattern id="end-chk" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" style="fill:var(--ground)"/><rect width="8" height="8" style="fill:var(--check)"/><rect x="8" y="8" width="8" height="8" style="fill:var(--check)"/></pattern>' +
      '<pattern id="end-dots" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" style="fill:var(--night)"/><rect x="2" y="2" width="1" height="1" style="fill:color-mix(in srgb, var(--ground) 14%, var(--night))"/></pattern></defs>' +
      '<rect width="320" height="180" fill="url(#end-dots)"/><rect y="150" width="320" height="30" fill="url(#end-chk)"/><rect y="148" width="320" height="2" style="fill:var(--wall2)"/><rect x="146" y="151" width="28" height="3" style="fill:color-mix(in srgb, var(--second) 22%, transparent)"/>';
    kit.stage.append(kit.h('<div class="ground"><div class="layer end-back"><svg class="art" viewBox="0 0 320 180">' + bg + this.gl.markup + '<g class="end-hero">' + W.sprite(W.hero('front', 0), 144, 104, 1, 'end-jon') + '</g></svg></div>' +
      '<div class="words end-words" style="left:80px;right:80px;top:70px;align-items:center;text-align:center;gap:28px">' +
        '<p class="pix end-motto" style="font-size:58px;color:var(--ground)">Listen. Build. Teach.</p>' +
        '<p class="end-talk" style="font-size:92px;color:var(--accent);line-height:1.1">Let’s talk.</p>' +
        '<p class="end-open" style="font-size:46px;color:var(--ground);line-height:1.2;max-width:1600px">Open to AI enablement, automation, RevOps and GTM engineering roles</p>' +
        '<p class="end-url" style="font-size:66px;font-weight:600;color:var(--second);background:var(--ground);border:6px solid var(--accent);border-radius:12px;padding:16px 40px">goncalves-jonathan.github.io/portfolio</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.gl.bind(q('.end-glints'));
    Object.assign(this, { back: q('.end-back'), hero: q('.end-hero'), motto: q('.end-motto'), talk: q('.end-talk'), url: q('.end-url') });
  },
  render(t) {
    this.back.style.transform = 'scale(' + lerp(1, 1.03, eio(seg(t, 0, 5))) + ')';
    kit.TextFx.fadeFromRight(this.motto, t, -0.2, { stagger: 0.18 });
    const a = seg(t, 0.15, 0.55), b = seg(t, 0.3, 0.75);
    this.talk.style.opacity = eo(a); this.talk.style.transform = 'scale(' + lerp(0.8, 1, eob(a, 1.6)) + ')';
    this.url.style.opacity = eo(b); this.url.style.transform = 'translateY(' + lerp(30, 0, eo(b)) + 'px)';
    this.hero.setAttribute('transform', 'translate(0 ' + (-Math.round(4 * Math.abs(Math.sin(Math.PI * seg(t, 0.2, 0.6)))) - (Math.floor(t * 2) % 2)) + ')');
    this.gl.render(t);
  },
});

    }
  };

  // ---------- helpers the scenes use ----------
  var clamp01 = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var seg = function (t, a, b) { return clamp01((t - a) / (b - a)); };
  var lerp = function (a, b, x) { return a + (b - a) * x; };
  var eo = function (x) { x = clamp01(x); return 1 - Math.pow(1 - x, 3); };
  var ei = function (x) { x = clamp01(x); return x * x * x; };
  var eio = function (x) { x = clamp01(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  var eob = function (x, s) { x = clamp01(x); s = s === undefined ? 1.4 : s; var c3 = s + 1; return 1 + c3 * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
  var rng = function (seed) { var a = (seed * 2654435761) >>> 0 || 1; return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var h = function (html) { var tp = document.createElement('template'); tp.innerHTML = html.trim(); return tp.content.childElementCount === 1 ? tp.content.firstElementChild : tp.content; };
  // a figure counts up from half its value to the words written in the markup, then shows them exactly
  var count = function (el, t, t0, t1) {
    if (el.__final === undefined) el.__final = el.textContent;
    var f = el.__final, m = f.match(/^([^0-9]*)([0-9][0-9.,]*)(.*)$/);
    if (!m || t >= t1) { if (el.textContent !== f) el.textContent = f; return; }
    var raw = m[2], dec = (raw.split('.')[1] || '').length, num = parseFloat(raw.replace(/,/g, ''));
    var v = num * (0.5 + 0.5 * eo(seg(t, t0, t1)));
    el.textContent = m[1] + v.toFixed(dec) + m[3];
  };
  var TextFx = {
    fadeFromRight: function (el, t, t0, o) {
      o = o || {}; var st = o.stagger === undefined ? 0.11 : o.stagger, d = o.dur || 0.5, dx = o.dx === undefined ? 28 : o.dx;
      if (!el.__words) { var w = el.textContent.split(' '); el.innerHTML = w.map(function (x) { return '<span style="display:inline-block;white-space:pre">' + esc(x) + '</span>'; }).join(' '); el.__words = Array.prototype.slice.call(el.children); }
      el.__words.forEach(function (s, i) { var p = eo(seg(t, t0 + i * st, t0 + i * st + d)); s.style.opacity = p; s.style.transform = 'translateX(' + ((1 - p) * dx).toFixed(1) + 'px)'; });
    }
  };
  var HELP = { seg: seg, lerp: lerp, clamp01: clamp01, eo: eo, ei: ei, eio: eio, eob: eob, rng: rng, esc: esc, h: h, count: count, TextFx: TextFx };
  var TOTAL = SCENES.reduce(function (a, s) { return a + s.dur; }, 0);

  var STAGE_CSS = ':host{display:block;position:relative;overflow:hidden;contain:layout paint}' +
    '.vp{position:absolute;inset:0;overflow:hidden}' +
    '#stage{--display:"Press Start 2P",ui-monospace,monospace;--sans:"Pixelify Sans",system-ui,sans-serif;position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden;transform-origin:0 0;line-height:normal;-webkit-font-smoothing:antialiased}' +
    '.scene{position:absolute;inset:0;overflow:hidden}';

  function mount(host, opts) {
    opts = opts || {};
    var root = host.shadowRoot || host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + STAGE_CSS + BASE_CSS + '</style><div class="vp"><div id="stage"></div></div>';
    var stage = root.getElementById('stage');
    // the scenes' code: the shared drawings first, then each scene in film order
    var defs = {};
    var modKit = Object.assign({}, HELP, { scene: function (id, def) { defs[id] = def; } });
    SHARED();
    SCENES.forEach(function (s) { CODE[s.id](modKit); });
    var start = 0;
    var parts = SCENES.map(function (s) {
      var el = document.createElement('div'); el.className = 'scene'; el.style.display = 'none'; stage.appendChild(el);
      var p = { id: s.id, start: start, dur: s.dur, el: el, k: Object.assign({}, HELP, { stage: el, dur: s.dur, start: start, W: W1, H: H1 }), def: Object.assign({}, defs[s.id]) };
      start += s.dur; return p;
    });
    var fit = function () {
      var w = host.clientWidth, hh = host.clientHeight, sc = Math.min(w / W1, hh / H1);
      stage.style.transform = 'translate(' + ((w - W1 * sc) / 2) + 'px,' + ((hh - H1 * sc) / 2) + 'px) scale(' + sc + ')';
    };
    var ro = new ResizeObserver(fit); ro.observe(host); fit();
    var cur = null;
    function render(t) {
      t = Math.max(0, Math.min(TOTAL - 0.001, t));
      var p = parts[parts.length - 1];
      for (var i = 0; i < parts.length; i++) if (t < parts[i].start + parts[i].dur) { p = parts[i]; break; }
      if (cur !== p) { if (cur) cur.el.style.display = 'none'; p.el.style.display = ''; cur = p; }
      p.def.render.call(p.def, t - p.start, p.k);
    }
    var ready = parts.reduce(function (pr, p) { return pr.then(function () { return p.def.init ? p.def.init.call(p.def, p.k) : null; }); }, Promise.resolve())
      .then(function () { render(opts.at || 0); });

    // the soundtrack is the clock; if it cannot play, a plain timer takes over
    var audio = new Audio(); audio.preload = opts.preloadAudio ? 'auto' : 'metadata'; audio.src = opts.audio; audio.muted = true; audio.loop = true;
    var useTimer = false, timerStart = 0, timerAt = 0, playing = false, raf = 0, listeners = [];
    var now = function () { return useTimer ? (playing ? (timerAt + (performance.now() - timerStart) / 1000) % TOTAL : timerAt) : audio.currentTime; };
    function tick() { if (!playing) return; var t = now(); render(t); listeners.forEach(function (f) { f(t); }); raf = requestAnimationFrame(tick); }
    var ctl = {
      total: TOTAL, ready: ready,
      play: function () {
        if (playing) return Promise.resolve();
        playing = true;
        var go = function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
        if (useTimer) { timerStart = performance.now(); go(); return Promise.resolve(); }
        var r = audio.play();
        return (r && r.then ? r : Promise.resolve()).then(go, function () { useTimer = true; timerAt = audio.currentTime || 0; timerStart = performance.now(); go(); });
      },
      pause: function () { if (!playing) return; if (useTimer) timerAt = now(); playing = false; audio.pause(); cancelAnimationFrame(raf); },
      seek: function (t) {
        t = Math.max(0, Math.min(TOTAL, t));
        // a server without byte ranges cannot seek the soundtrack: the picture then follows a plain timer
        var canSeek = audio.seekable && audio.seekable.length && audio.seekable.end(audio.seekable.length - 1) >= Math.min(t, audio.duration || t) - 0.05;
        if (!useTimer && !canSeek) { useTimer = true; audio.pause(); }
        if (useTimer) { timerAt = t; timerStart = performance.now(); } else audio.currentTime = t;
        render(t); listeners.forEach(function (f) { f(t); });
      },
      get time() { return now(); }, get playing() { return playing; },
      get muted() { return audio.muted; }, set muted(v) { audio.muted = !!v; if (!v && useTimer) { useTimer = false; audio.currentTime = timerAt; if (playing) { audio.play().catch(function () { useTimer = true; }); } } },
      onTime: function (f) { listeners.push(f); },
      render: render
    };
    return ctl;
  }
  window.PixelFilm = { mount: mount, total: TOTAL };
})();
