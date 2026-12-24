/*
  Pink symbols that flow like smoke behind the cursor or a finger.

  A small fluid simulation runs underneath: the pointer pushes it and pours in "ink",
  the ink drifts, swirls and thins out. Each 12 px cell shows a symbol: the thicker
  the ink, the denser the symbol.

  The symbols appear only in sections marked with data-symbols in index.html: add or
  remove that word to choose where. The canvas lies above the globe and below
  everything else, so it works on black sections; coloured ones cover it.
*/
{
  const COLOR = "#ff4fa3", CELL = 12, BRUSH = 23;    // symbol colour, cell and trail size in px
  const FADE = .95, DRAG = .885, PUSH = .22;         // ink and speed kept per step, how hard the pointer pushes
  const RAMP = " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

  const cv = document.getElementById("symbols"), x = cv.getContext("2d"), places = document.querySelectorAll("[data-symbols]");
  const still = matchMedia("(prefers-reduced-motion: reduce)"), touch = matchMedia("(hover: none)");
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  let W = 0, H = 0, D = 1, side = 0, atlas = null;
  let g = 8, nx = 0, ny = 0, u, v, ink, a, b, p, q, div; // simulation grid: speed (u, v), ink, pressure
  let raf = 0, last = 0, debt = 0, spot = null, goal = null, idleAt = performance.now() + 900, way = 0;

  function size() {
    W = cv.clientWidth; H = cv.clientHeight; D = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(W * D); cv.height = Math.round(H * D); side = Math.round(CELL * D);
    atlas = document.createElement("canvas"); atlas.width = side * RAMP.length; atlas.height = side;
    const t = atlas.getContext("2d");
    t.fillStyle = COLOR; t.textAlign = "center"; t.textBaseline = "middle";
    t.font = `700 ${side * .74}px ui-monospace, SFMono-Regular, Menlo, Consolas, "DejaVu Sans Mono", monospace`;
    [...RAMP].forEach((c, i) => t.fillText(c, side * (i + .5), side * .55));
    g = Math.max(7, Math.sqrt(W * H / 22000));
    nx = Math.ceil(W / g) + 2; ny = Math.ceil(H / g) + 2;
    [u, v, ink, a, b, p, q, div] = Array.from({ length: 8 }, () => new Float32Array(nx * ny));
  }

  // pour ink and push along the stretch the pointer has just travelled
  function pour(x0, y0, x1, y1, power = 1) {
    const mx = x1 - x0, my = y1 - y0, len = Math.hypot(mx, my), r = BRUSH * 2.6, l2 = len * len || 1;
    const add = Math.min(1, .3 + len * .05) * power, i0 = clamp(Math.floor((Math.min(x0, x1) - r) / g), 1, nx - 2), i1 = clamp(Math.ceil((Math.max(x0, x1) + r) / g), 1, nx - 2);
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

  function paint(now) {
    x.clearRect(0, 0, cv.width, cv.height); x.fillStyle = COLOR;
    const zones = [...places].map(e => e.getBoundingClientRect()), beat = Math.floor(now / 100);
    let alive = false;
    for (let j = 0, y = CELL / 2; y < H + CELL; j++, y += CELL) {
      const open = Math.max(0, ...zones.map(z => Math.min(1, (y - z.top) / 90, (z.bottom - y) / 90))); // soft section edges
      for (let i = 0, px = CELL / 2; px < W + CELL; i++, px += CELL) {
        let d = thick(px, y); if (d < .012) continue;
        alive = true; d *= open; if (d < .012) continue;
        x.globalAlpha = .22 * d ** 1.35; x.fillRect(i * side, j * side, side, side);
        const s = clamp((d - .02) / .1, 0, 1), noise = Math.sin(i * 127.1 + j * 311.7 + beat * 74.7) * 43758.5453;
        const c = Math.floor(clamp(d + (noise - Math.floor(noise) - .5) * .05, 0, .999) * RAMP.length);
        x.globalAlpha = s * s * (3 - 2 * s); x.drawImage(atlas, c * side, 0, side, side, i * side, j * side, side, side);
      }
    }
    x.globalAlpha = 1;
    return alive;
  }

  function frame(now) {
    raf = 0;
    debt = Math.min(debt + (now - last) * .06, 3); last = now; // steps are 1/60 s on any screen
    // on phones a quiet trail wanders over the first screen until it is scrolled away
    const roam = touch.matches && scrollY < H * .6;
    while (debt >= 1) {
      debt--;
      if (goal) { const s = spot || goal; pour(s.x, s.y, goal.x, goal.y); spot = goal; goal = null; }
      else if (roam && now > idleAt) {
        const at = t => [W * (.5 + .42 * Math.sin(t * .83)), H * (.42 + .3 * Math.sin(t * 1.27 + 1))];
        pour(...at(way), ...at(way + .022), .5); way += .022;
      }
      step();
    }
    if (paint(now) || goal || roam) wake(); else { u.fill(0); v.fill(0); ink.fill(0); debt = 0; }
  }
  function wake() { if (!raf && !document.hidden && !still.matches) { if (performance.now() - last > 200) { last = performance.now() - 17; } raf = requestAnimationFrame(frame); } }
  const lead = (px, py) => { goal = { x: px, y: py }; wake(); };

  addEventListener("pointermove", e => { if (e.pointerType !== "touch") lead(e.clientX, e.clientY); }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { spot = null; });
  // touch events keep coming while the page scrolls, pointer events do not
  const finger = e => { const t = e.touches[0]; if (!t) return; if (e.type === "touchstart") spot = null; idleAt = performance.now() + 1600; lead(t.clientX, t.clientY); };
  addEventListener("touchstart", finger, { passive: true });
  addEventListener("touchmove", finger, { passive: true });
  addEventListener("scroll", () => { if (touch.matches) wake(); }, { passive: true });
  addEventListener("visibilitychange", wake);
  addEventListener("resize", () => { if (cv.clientWidth !== W || cv.clientHeight !== H) { size(); wake(); } });
  size(); wake();
}
