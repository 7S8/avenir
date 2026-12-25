/*
  Living dotted pictures for the ecosystem steps.

  Each scene answers one question for every dot of a grid: how big is it right now?
  0 is nothing, 1 is a full dot; a negative number means the same in the accent colour.
  Colours come from CSS: `color` for the dots, `--accent` for the accent.
  Only the pictures on the screen (and, on a phone, in the open step) move, and only if the visitor has not asked for less motion.
*/
{
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, fract = v => v - Math.floor(v), TAU = Math.PI * 2;
  const hash = (a, b) => fract(Math.sin(a * 127.1 + b * 311.7) * 43758.5453);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let mouse = null;

  const SCENES = {
    // Space: a planet with a ring and a moon
    planet(W, H, t, step) {
      const r = Math.min(H * .36, W * .19), cx = W * .6, cy = H * .47, c = Math.cos(.26), s = Math.sin(.26), a = t * .9, A = r * 1.9, B = r * .46;
      const mx = Math.cos(a) * A, my = Math.sin(a) * B, moon = Math.max(step * 1.5, r * .2);
      return (x, y) => {
        const dx = x - cx, dy = y - cy, X = dx * c + dy * s, Y = dy * c - dx * s, d = Math.hypot(dx, dy) / r, e = Math.hypot(X / A, Y / B) || .01;
        const ring = Math.abs(e - 1) * e / Math.hypot(X / (A * A), Y / (B * B)) / step, m = Math.hypot(X - mx, Y - my) / moon; // distance to the ring in dots
        if (m < 1 && (Math.sin(a) > 0 || d > 1)) return -1;
        if (ring < .62 && (Y > 0 || d > 1.1)) return m < 1.7 ? 0 : -(.62 + .26 * Math.cos(Math.atan2(Y / B, X / A) - a));
        if (d < 1) return ring < 1.3 && Y > 0 ? 0 : clamp(1 - .4 * clamp((dx + dy) / r * .6 + .2) - .22 * (.5 + .5 * Math.sin(Y / r * 7 + t)));
        const star = hash(Math.round(x), Math.round(y));
        return star > .955 ? .24 + .24 * Math.sin(t * 2.4 + star * 900) : 0;
      };
    },
    // Pulse: a heartbeat drawn by a moving point
    pulse(W, H, t, step) {
      const mid = H * .52, amp = Math.min(H * .4, W * .42), head = fract(t * .22) * W * 1.25;
      const bump = (p, at, w) => Math.exp(-(((p - at) / w) ** 2));
      const line = x => { const p = fract(x / W * 1.5 + .12); return mid - amp * (.16 * bump(p, .22, .05) - .2 * bump(p, .4, .022) + 1 * bump(p, .47, .032) - .5 * bump(p, .55, .03) + .24 * bump(p, .75, .06)); };
      return (x, y) => {
        const a = line(x - step * .6), b = line(x + step * .6), off = Math.max(0, Math.min(a, b) - y, y - Math.max(a, b)) / step;
        const ago = fract((head - x) / (W * 1.25)), fresh = Math.exp(-ago * 3.2);
        if (off < .85) return ago < .1 ? -1 : .34 + .6 * fresh;
        return clamp(.3 - Math.abs(y - mid) / H * .55) * (.35 + .65 * fresh);
      };
    },
    // Vision: an eye that blinks and looks at the cursor
    eye(W, H, t, step, cv) {
      const cx = W / 2, cy = H * .46, a = W * .4, b = Math.min(W * .25, H * .4), beat = fract(t / 4.6) * 4.6;
      const open = beat < .3 ? Math.abs(Math.cos(beat / .3 * Math.PI)) : 1;
      let gx = Math.sin(t * .7) * .7 + Math.sin(t * .31) * .3, gy = Math.sin(t * .9) * .4;
      if (mouse) { const q = cv.getBoundingClientRect(), vx = mouse.x - q.left - cx, vy = mouse.y - q.top - cy, l = Math.hypot(vx, vy) || 1, k = Math.min(1, l / 160); gx = vx / l * k; gy = vy / l * k; }
      cv.gx = (cv.gx ?? gx) + (gx - (cv.gx ?? gx)) * .16; cv.gy = (cv.gy ?? gy) + (gy - (cv.gy ?? gy)) * .16;
      const ix = cx + cv.gx * a * .34, iy = cy + cv.gy * b * .26, r = b * .62;
      return (x, y) => {
        const k = 1 - ((x - cx) / a) ** 2; if (k <= -.08) return 0;
        const lid = b * Math.max(0, k) * open, d = Math.abs(y - cy) - lid;
        if (Math.abs(d) < step * .62) return 1;
        if (d > 0) { const lash = d / step; return y < cy && lash < 3.4 && open > .5 ? clamp(.42 - lash * .11) : 0; }
        const q = Math.hypot(x - ix, y - iy) / r;
        if (Math.hypot(x - ix + r * .3, y - iy + r * .32) < r * .2) return 0;
        if (q < .46) return 1;
        if (q < 1) return -(1 - .45 * Math.abs(q - .74) / .28);
        return q < 1.16 ? 0 : .2;
      };
    },
    // Local Chapters: cities light up one after another and send out waves
    signal(W, H, t, step) {
      const P = [[.26, .2], [.74, .36], [.3, .58], [.72, .78]].map(([a, b]) => [W * a, H * b]), R = Math.min(W, H) * .62, n = P.length, T = t * .55;
      return (x, y) => {
        let g = 0;
        for (let i = 0; i < n; i++) {
          const d = Math.hypot(x - P[i][0], y - P[i][1]), age = fract((T - i / n) / 1), hit = Math.exp(-age * 5);
          if (d < step * (1.25 + hit * 1.1)) return -1;
          if (d < step * (2.1 + hit * 1.1)) return 0;
          const w = (d - age * R) / (step * 1.7); g += Math.exp(-w * w) * (1 - age) ** 1.2;
          if (i < n - 1) { // the road to the next city, with a spark running along it
            const [ax, ay] = P[i], bx = P[i + 1][0] - ax, by = P[i + 1][1] - ay, f = clamp(((x - ax) * bx + (y - ay) * by) / (bx * bx + by * by));
            if (Math.hypot(x - ax - bx * f, y - ay - by * f) < step * .62) g = Math.max(g, .4 + .6 * Math.exp(-(((f - age * n) / .16) ** 2)));
          }
        }
        return clamp(Math.max(g, .13));
      };
    },
    // AVENIR Clubs: a crowd doing the wave
    crowd(W, H, t, step) {
      const u = Math.min(W / 2.1, H * .74), gap = u * .82, rows = Math.max(1, Math.min(5, Math.floor((H - u * .3) / gap))), cols = Math.ceil(W / u) + 1, F = [];
      for (let j = 0; j < rows; j++) for (let i = -1; i < cols; i++) {
        const up = Math.max(0, Math.sin(t * 1.9 - i * .8 - (rows - j) * .6)) ** 3;
        F.push([(i + (j % 2 ? .5 : 0)) * u + W / 2, H - u * .52 - j * gap - up * u * .2, u * .5, up > .5]);
      }
      return (x, y) => {
        for (const [cx, cy, r, lit] of F) { // front row first
          const dx = x - cx, dy = y - cy, h = Math.hypot(dx, dy + r * .3) / (r * .45), base = dy - r * 1.16, s = base < 0 ? Math.hypot(dx / (r * .84), base / (r * .84)) : Math.abs(dx) / (r * .84);
          const v = h < 1 ? 1 : s < 1 ? clamp(1 - .75 * clamp((dy - r * .32) / (r * 1.5)), .25) : 0;
          if (v) return lit ? -v : v;
          if (h < 1.34 || s < 1.14) return 0;
        }
        return 0;
      };
    },
  };

  function draw(cv, t) {
    const W = cv.clientWidth, H = cv.clientHeight; if (W < 40 || H < 40) return;
    const d = Math.min(2, devicePixelRatio || 1), w = Math.round(W * d), h = Math.round(H * d), x = cv.getContext("2d");
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; const c = getComputedStyle(cv); cv.ink = [c.color, c.getPropertyValue("--accent").trim() || c.color]; }
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H);
    const step = Math.max(5.6, Math.min(7.4, W / 36)) * (cv.dataset.scene === "planet" ? .8 : 1), f = (SCENES[cv.dataset.scene] || SCENES.planet)(W, H, t, step, cv), paths = [new Path2D(), new Path2D()];
    for (let j = 0, y = step / 2; y < H; y += step, j++) for (let px = j % 2 ? step : step / 2; px < W; px += step) {
      const v = f(px, y), r = Math.min(1, Math.abs(v)) * step * .47;
      if (r > .35) { const p = paths[v < 0 ? 1 : 0]; p.moveTo(px + r, y); p.arc(px, y, r, 0, 7); }
    }
    paths.forEach((p, i) => { x.fillStyle = cv.ink[i]; x.fill(p); });
  }

  const seen = new Set(); let raf = 0, last = 0;
  function frame(now) {
    raf = 0;
    if (now - last > 30) { last = now; for (const cv of seen) if (getComputedStyle(cv).visibility !== "hidden") draw(cv, now / 1000); }
    wake();
  }
  function wake() { if (!raf && seen.size && !document.hidden && !still.matches) raf = requestAnimationFrame(frame); }
  const view = new IntersectionObserver(es => { for (const e of es) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); wake(); });
  const sizes = new ResizeObserver(es => es.forEach(e => draw(e.target, still.matches ? 1.1 : performance.now() / 1000)));
  window.AVENIR_SCENES = {
    names: Object.keys(SCENES),
    scan() { view.disconnect(); sizes.disconnect(); seen.clear(); for (const cv of document.querySelectorAll("canvas[data-scene]")) { view.observe(cv); sizes.observe(cv); } },
  };
  addEventListener("visibilitychange", wake); still.addEventListener("change", wake);
  addEventListener("pointermove", e => { mouse = e.pointerType === "mouse" ? { x: e.clientX, y: e.clientY } : null; }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { mouse = null; });
}
