/*
  Small pink letters, "avenir avenir avenir", that flow like smoke behind the cursor or a finger.

  A small fluid simulation runs underneath: the pointer pushes it and pours in "ink",
  the ink drifts, swirls and thins out. Each 12 px cell holds one letter: the thicker
  the ink, the brighter the letter.

  The letters appear only in sections marked with data-symbols in index.html: add or
  remove that word to choose where. The canvas lies above the globe and below
  everything else, so it works on black sections; coloured ones cover it.

  The same ink colours the big word in the footer, canvas[data-word]: the logo is built
  of plus signs, and where the trail touches them they turn pink and thicker.
*/
{
  const COLOR = "#ff4fa3", CELL = 12, BRUSH = 28;    // symbol colour, cell and trail size in px
  const FADE = .958, DRAG = .885, PUSH = .22;         // ink and speed kept per step, how hard the pointer pushes
  const WORD = "avenir";                             // what the letters say

  const cv = document.getElementById("symbols"), x = cv.getContext("2d"), places = document.querySelectorAll("[data-symbols]");
  const SIGNS = "++xX**##%@", GREY = [201, 202, 209], HOT = [255, 46, 147]; // the big word: from rest to full ink
  const AFTERGLOW = .982;                            // how slowly the big word cools down

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  let W = 0, H = 0, D = 1, side = 0, atlas = null; // atlas: the letters in pink, below them in white
  let g = 8, nx = 0, ny = 0, u, v, ink, a, b, p, q, div; // simulation grid: speed (u, v), ink, pressure
  let raf = 0, last = 0, debt = 0, spot = null, goal = null;

  function size() {
    W = cv.clientWidth; H = cv.clientHeight; D = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(W * D); cv.height = Math.round(H * D); side = Math.round(CELL * D);
    atlas = document.createElement("canvas"); atlas.width = side * WORD.length; atlas.height = side * 2;
    const t = atlas.getContext("2d");
    t.textAlign = "center"; t.textBaseline = "middle";
    t.font = `700 ${side * .74}px ui-monospace, SFMono-Regular, Menlo, Consolas, "DejaVu Sans Mono", monospace`;
    [COLOR, "#fff"].forEach((color, j) => { t.fillStyle = color; [...WORD].forEach((c, i) => t.fillText(c, side * (i + .5), side * (j + .55))); });
    g = Math.max(7, Math.sqrt(W * H / 22000));
    nx = Math.ceil(W / g) + 2; ny = Math.ceil(H / g) + 2;
    [u, v, ink, a, b, p, q, div] = Array.from({ length: 8 }, () => new Float32Array(nx * ny));
  }

  // the big word: which cells the logo covers, and every sign in every colour
  const word = document.querySelector("canvas[data-word]"), wx = word.getContext("2d");
  let cell = 1, left = 0, spots = [], heat = null, level = null, signs = null;
  function build() {
    const w = word.clientWidth, N = SIGNS.length; if (!w) return;
    word.width = Math.round(w * D); word.height = Math.round(word.clientHeight * D);
    cell = Math.round(clamp(w / 128, 5, 10.5) * D);
    const cols = Math.floor(word.width / cell), rows = Math.floor(word.height / cell), { box, d } = window.AVENIR_SHAPES.word;
    const [bx, by, bw, bh] = box.split(" ").map(Number), sheet = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h }).getContext("2d");
    left = (word.width - cols * cell) >> 1;
    const t = sheet(cols, rows); t.setTransform(cols / bw, 0, 0, rows / bh, -bx * cols / bw, -by * rows / bh); t.fill(new Path2D(d), "evenodd");
    const cover = t.getImageData(0, 0, cols, rows).data;
    spots = []; for (let k = 0; k < cols * rows; k++) if (cover[k * 4 + 3] > 115) spots.push([k % cols, k / cols | 0]);
    heat = new Float32Array(spots.length); level = new Int8Array(spots.length).fill(-1);
    // each sign sits on a black square, so the small letters of the trail do not show through
    const s = sheet(cell * N, cell); s.fillStyle = "#08080a"; s.fillRect(0, 0, cell * N, cell);
    const type = size => { s.font = `700 ${size}px ui-monospace, SFMono-Regular, Menlo, Consolas, "DejaVu Sans Mono", monospace`; };
    s.textAlign = "center"; s.lineWidth = cell * .07; s.lineJoin = "round";
    [...SIGNS].forEach((c, i) => {
      const f = Math.min(1, i / (N - 3)), ink = m => [m.actualBoundingBoxLeft + m.actualBoundingBoxRight, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent];
      type(100); type(cell * 82 / Math.max(...ink(s.measureText(c)))); const m = s.measureText(c); // every sign fills its square
      s.fillStyle = s.strokeStyle = `rgb(${GREY.map((g, n) => Math.round(g + (HOT[n] - g) * f))})`;
      const at = [c, cell * (i + .5), cell / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2];
      s.fillText(...at); s.strokeText(...at);
    });
    signs = s.canvas; tint(1);
  }
  function tint(keep) {
    const r = word.getBoundingClientRect(), top = SIGNS.length - 1; let warm = false;
    for (let n = 0; n < spots.length; n++) {
      const X = left + spots[n][0] * cell, Y = spots[n][1] * cell;
      heat[n] = Math.max(heat[n] * keep, thick(r.left + (X + cell / 2) / D, r.top + (Y + cell / 2) / D));
      const l = Math.round(Math.min(1, heat[n] * 1.6) * top); if (l) warm = true;
      if (l !== level[n]) { level[n] = l; wx.drawImage(signs, l * cell, 0, cell, cell, X, Y, cell, cell); }
    }
    return warm;
  }

  // pour ink and push along the stretch the pointer has just travelled
  function pour(x0, y0, x1, y1) {
    const mx = x1 - x0, my = y1 - y0, len = Math.hypot(mx, my), r = BRUSH * 2.6, l2 = len * len || 1;
    const add = Math.min(1, .3 + len * .05), i0 = clamp(Math.floor((Math.min(x0, x1) - r) / g), 1, nx - 2), i1 = clamp(Math.ceil((Math.max(x0, x1) + r) / g), 1, nx - 2);
    const j0 = clamp(Math.floor((Math.min(y0, y1) - r) / g), 1, ny - 2), j1 = clamp(Math.ceil((Math.max(y0, y1) + r) / g), 1, ny - 2);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const cx = i * g, cy = j * g, f = clamp(((cx - x0) * mx + (cy - y0) * my) / l2, 0, 1);
      const w = Math.exp(-((cx - x0 - mx * f) ** 2 + (cy - y0 - my * f) ** 2) / (BRUSH * BRUSH)), k = j * nx + i;
      ink[k] = Math.min(1, ink[k] + add * w);
      u[k] = clamp(u[k] + mx * PUSH * w, -40, 40); v[k] = clamp(v[k] + my * PUSH * w, -40, 40);
    }
  }

  // carry a field along the flow
  function carry(from, to, keep) {
    for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
      const k = j * nx + i, sx = clamp(i - u[k] / g, 0, nx - 1.001), sy = clamp(j - v[k] / g, 0, ny - 1.001);
      const ix = sx | 0, iy = sy | 0, fx = sx - ix, fy = sy - iy, n = iy * nx + ix;
      to[k] = ((from[n] * (1 - fx) + from[n + 1] * fx) * (1 - fy) + (from[n + nx] * (1 - fx) + from[n + nx + 1] * fx) * fy) * keep;
    }
  }
  function step() {
    carry(u, a, DRAG); carry(v, b, DRAG); [u, a] = [a, u]; [v, b] = [b, v];
    // keep the flow from piling up: this is what makes it swirl
    p.fill(0);
    for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const k = j * nx + i; div[k] = .5 * (u[k + 1] - u[k - 1] + v[k + nx] - v[k - nx]); }
    for (let n = 0; n < 12; n++) {
      for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const k = j * nx + i; q[k] = (p[k - 1] + p[k + 1] + p[k - nx] + p[k + nx] - div[k]) * .25; }
      [p, q] = [q, p];
    }
    for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const k = j * nx + i; u[k] -= .5 * (p[k + 1] - p[k - 1]); v[k] -= .5 * (p[k + nx] - p[k - nx]); }
    carry(ink, a, FADE); [ink, a] = [a, ink];
  }
  function thick(px, py) {
    const sx = clamp(px / g, 0, nx - 1.001), sy = clamp(py / g, 0, ny - 1.001), i = sx | 0, j = sy | 0, fx = sx - i, fy = sy - j, k = j * nx + i;
    return (ink[k] * (1 - fx) + ink[k + 1] * fx) * (1 - fy) + (ink[k + nx] * (1 - fx) + ink[k + nx + 1] * fx) * fy;
  }

  // the word repeats along a row with a space after it, and each row is shifted like bricks
  const spell = (i, j) => (i + j * 3) % (WORD.length + 1);

  function paint(now) {
    x.clearRect(0, 0, cv.width, cv.height); x.fillStyle = COLOR;
    const zones = [...places].map(e => e.getBoundingClientRect()), beat = Math.floor(now / 100);
    let alive = false;
    for (let j = 0, y = CELL / 2; y < H + CELL; j++, y += CELL) {
      const open = Math.max(0, ...zones.map(z => Math.min(1, (y - z.top) / 90, (z.bottom - y) / 90))); // soft section edges
      for (let i = 0, px = CELL / 2; px < W + CELL; i++, px += CELL) {
        let d = thick(px, y); if (d < .012) continue;
        alive = true; d *= open; if (d < .012) continue;
        x.globalAlpha = .44 * d ** 1.7; x.fillRect(i * side, j * side, side, side);
        const k = spell(i, j); if (k === WORD.length) continue;
        const s = clamp((d - .02) / .1, 0, 1), noise = Math.sin(i * 127.1 + j * 311.7 + beat * 74.7) * 43758.5453;
        const glow = clamp(.3 + d * 1.6 + (noise - Math.floor(noise) - .5) * .14, 0, 1), hot = clamp((d - .55) / .4, 0, .9);
        x.globalAlpha = s * s * (3 - 2 * s) * glow; x.drawImage(atlas, k * side, 0, side, side, i * side, j * side, side, side);
        if (hot) { x.globalAlpha = hot; x.drawImage(atlas, k * side, side, side, side, i * side, j * side, side, side); }
      }
    }
    x.globalAlpha = 1;
    return alive;
  }

  function frame(now) {
    raf = 0;
    const passed = Math.min((now - last) * .06, 3); debt = Math.min(debt + passed, 3); last = now; // steps are 1/60 s on any screen
    while (debt >= 1) {
      debt--;
      if (goal) { const s = spot || goal; pour(s.x, s.y, goal.x, goal.y); spot = goal; goal = null; }
      step();
    }
    const lit = paint(now), warm = tint(AFTERGLOW ** passed);
    if (lit || warm || goal) wake(); else { u.fill(0); v.fill(0); ink.fill(0); debt = 0; }
  }
  function wake() { if (!raf && !document.hidden && !still.matches) { if (performance.now() - last > 200) { last = performance.now() - 17; } raf = requestAnimationFrame(frame); } }
  const lead = (px, py) => { if (![...places].some(e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < H; })) return; goal = { x: px, y: py }; wake(); };

  addEventListener("pointermove", e => { if (e.pointerType !== "touch") lead(e.clientX, e.clientY); }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { spot = null; });
  // touch events keep coming while the page scrolls, pointer events do not
  const finger = e => { const t = e.touches[0]; if (!t) return; if (e.type === "touchstart") spot = null; lead(t.clientX, t.clientY); };
  addEventListener("touchstart", finger, { passive: true });
  addEventListener("touchmove", finger, { passive: true });
  addEventListener("visibilitychange", wake);
  addEventListener("resize", () => { if (cv.clientWidth !== W || cv.clientHeight !== H) { size(); wake(); } });
  size(); new ResizeObserver(build).observe(word); wake();
}
