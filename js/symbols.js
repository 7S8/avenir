/*
  Symbols that light up under the cursor or a finger and fade away.
  Every grid cell has a heat from 0 to 1: the hotter it is, the denser the symbol.
  The canvas lies above the globes and section colours, and below all text and cards.
*/
{
  const cv = document.getElementById("symbols"), x = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)"), touch = matchMedia("(hover: none)");
  const RAMP = "'`^\",:;Il!i~+_?][}{1)(|tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&";
  const CW = 15, CH = 17, REACH = 92, FADE = 2.1;
  // section class -> [outer symbol, hot symbol, cell]
  const TONES = { dark: ["#ff2e93", "#ff9ccb", "#ff2e93"], soft: ["#ff2e93", "#c4005f", "#ff2e93"], chrome: ["#ff2e93", "#d10067", "#ff2e93"], join: ["#ffc9e0", "#ffffff", "#ffffff"] };

  let W = 0, H = 0, cols = 0, rows = 0, heat = new Float32Array(0), seed = heat, raf = 0, last = 0, from = null, idleAt = performance.now() + 900, way = 0;

  function size() {
    W = cv.clientWidth; H = cv.clientHeight;
    const d = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(W * d); cv.height = Math.round(H * d);
    x.setTransform(d, 0, 0, d, 0, 0);
    x.font = `600 13px ui-monospace, "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace`; x.textAlign = "center"; x.textBaseline = "middle";
    cols = Math.ceil(W / CW); rows = Math.ceil(H / CH);
    heat = new Float32Array(cols * rows); seed = Float32Array.from(heat, Math.random);
  }

  // warm the cells around a point
  function warm(px, py, power, reach) {
    const a = Math.max(0, Math.floor((px - reach) / CW)), b = Math.min(cols - 1, Math.floor((px + reach) / CW));
    const c = Math.max(0, Math.floor((py - reach) / CH)), e = Math.min(rows - 1, Math.floor((py + reach) / CH));
    for (let j = c; j <= e; j++) for (let i = a; i <= b; i++) {
      const k = j * cols + i, d = Math.hypot((i + .5) * CW - px, (j + .5) * CH - py) / (reach * (.8 + .4 * seed[k]));
      if (d < 1) heat[k] = Math.max(heat[k], power * (1 - d) ** 1.25);
    }
  }
  function trail(px, py, power = 1, reach = REACH) {
    if (still.matches) return;
    const f = from || { x: px, y: py }, n = Math.min(40, Math.max(1, Math.ceil(Math.hypot(px - f.x, py - f.y) / 12)));
    for (let i = 1; i <= n; i++) warm(f.x + (px - f.x) * i / n, f.y + (py - f.y) * i / n, power, reach);
    from = { x: px, y: py }; wake();
  }

  function draw(now) {
    raf = 0;
    const dt = Math.min(.05, (now - last) / 1000), cool = Math.exp(-dt * FADE); last = now;
    // on phones a quiet spark wanders over the first screen until it is scrolled away
    const roam = touch.matches && !still.matches && scrollY < H * .6;
    if (roam && now > idleAt) {
      way += dt; const px = W * (.5 + .46 * Math.sin(way * .83)), py = H * (.42 + .3 * Math.sin(way * 1.27 + 1));
      warm(px, py, .8, 74);
    }
    x.clearRect(0, 0, W, H);
    const zones = [...document.querySelectorAll(".band, .join")].map(e => { const r = e.getBoundingClientRect(); return [r.top, r.bottom, e.classList.contains("join") ? "join" : e.classList.contains("soft") ? "soft" : "chrome"]; });
    const beat = Math.floor(now / 110); let alive = false;
    for (let j = 0; j < rows; j++) {
      const y = (j + .5) * CH; let tone = null;
      for (let i = 0; i < cols; i++) {
        const k = j * cols + i, h = heat[k]; if (h < .012) { heat[k] = 0; continue; }
        alive = true; heat[k] = h * cool;
        tone ||= TONES[(zones.find(z => y >= z[0] && y < z[1]) || [0, 0, "dark"])[2]];
        const flick = ((seed[k] * 97 + beat * (.3 + seed[k])) % 1) * .16 - .08, v = Math.max(0, Math.min(1, h * 1.12 + flick * (h > .1)));
        const px = (i + .5) * CW;
        if (h > .42) { x.globalAlpha = (h - .42) * .62; x.fillStyle = tone[2]; x.fillRect(i * CW, j * CH, CW - 1, CH - 1); }
        x.globalAlpha = Math.min(1, .22 + h * 1.15); x.fillStyle = h > .6 ? tone[1] : tone[0];
        x.fillText(RAMP[Math.round(v * (RAMP.length - 1))], px, y + 1);
      }
    }
    x.globalAlpha = 1;
    if (alive || roam) wake();
  }
  function wake() { if (!raf && !document.hidden) { if (performance.now() - last > 200) last = performance.now(); raf = requestAnimationFrame(draw); } }

  addEventListener("pointermove", e => { if (e.pointerType !== "touch") trail(e.clientX, e.clientY); }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { from = null; });
  // touch events keep coming while the page scrolls, pointer events do not
  const finger = e => { const t = e.touches[0]; if (!t) return; if (e.type === "touchstart") from = null; idleAt = performance.now() + 1600; trail(t.clientX, t.clientY); };
  addEventListener("touchstart", finger, { passive: true });
  addEventListener("touchmove", finger, { passive: true });
  addEventListener("scroll", () => { if (touch.matches) wake(); }, { passive: true });
  addEventListener("visibilitychange", wake);
  addEventListener("resize", () => { if (cv.clientWidth !== W || cv.clientHeight !== H) { size(); wake(); } });
  size(); wake();
}
