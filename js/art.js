/* Small dotted pictures for the cards and the footer. Colour comes from CSS `color`. */
{
  const LAND = window.AVENIR_LAND, S = window.AVENIR_SHAPES;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  // f(x, y) gives dot size 0..1 for a point in CSS pixels
  const half = (x, W, H, step, f) => {
    x.beginPath();
    for (let j = 0, y = step / 2; y < H; y += step, j++)
      for (let i = 0, px = (j % 2 ? step : step / 2); px < W; px += step) {
        const r = clamp(f(px, y)) * step * .47;
        if (r > .35) { x.moveTo(px + r, y); x.arc(px, y, r, 0, 7); }
      }
    x.fill();
  };

  const ART = {
    world(x, W, H) {
      const rows = LAND.slice(2, 32), cols = 78, s = Math.max(W / cols, H / rows.length * .82), off = 5 + (cols - W / s) * .62, top = (H - rows.length * s) * .5;
      x.beginPath();
      rows.forEach((row, j) => { for (let i = 0; i < 90; i++) if (row[i] === "1") { const px = (i - off + .5) * s, y = top + (j + .5) * s; if (px > -s && px < W + s) { x.moveTo(px + s * .4, y); x.arc(px, y, s * .4, 0, 7); } } });
      x.fill();
      x.fillStyle = "#fff"; x.beginPath();
      for (const [lon, lat] of [[13, 52], [77, 43], [31, 30], [-74, 40], [104, 1], [36, -1], [139, 36], [-46, -23]]) {
        const px = (Math.round((lon + 178) / 4) - off + .5) * s, y = top + (Math.round((84 - lat) / 4) - 2 + .5) * s;
        x.moveTo(px + s * .95, y); x.arc(px, y, s * .95, 0, 7);
      }
      x.fill();
    },
    people(x, W, H) {
      const u = Math.min(H * .56, W * .3), step = Math.max(7, u / 21);
      const P = [[0, .2, 1], [-1.42, .34, .86], [1.42, .34, .86], [-2.7, .47, .76], [2.7, .47, .76]].map(([a, b, k]) => [W / 2 + a * u, H * b, u * k]);
      half(x, W, H, step, (px, y) => {
        for (const [cx, cy, r] of P) {
          const dx = px - cx, head = Math.hypot(dx, y - cy) / (r * .36), base = cy + r * 1.36;
          const body = y < base ? Math.hypot(dx / (r * .86), (y - base) / (r * .9)) : Math.abs(dx) / (r * .86);
          if (head < 1) return .98 - .55 * clamp((dx + (y - cy)) / r + .25);
          if (body < 1) return .98 - .55 * clamp(dx / r * .8 + (y - base) / r * .35 + .35);
          if (head < 1.25 || body < 1.12) return 0;
        }
        return 0;
      });
    },
    pins(x, W, H) {
      const u = Math.min(H * .3, W * .145), step = Math.max(6.5, u / 11);
      const P = [[W * .5, H * .84, u * 1.2], [W * .16, H * .66, u * .78], [W * .84, H * .6, u * .7]];
      half(x, W, H, step, (px, y) => {
        for (const [cx, by, r] of P) {
          const cy = by - r * 1.55, d = Math.hypot(px - cx, y - cy) / r;
          if (d < .36) return 0;
          if (d < 1) return .98 - .45 * clamp((px - cx) / r * .6 + .2);
          if (y > cy && y < by) { const w = r * .86 * (1 - (y - cy) / (by - cy)) + step * .3; if (Math.abs(px - cx) < w) return .92 - .4 * clamp((px - cx) / r + .2); }
          if (d < 1.2) return 0;
        }
        let g = 0;
        for (const [cx, by, r] of P) { const e = Math.hypot((px - cx) / r, (y - by) / (r * .34)); if (e > .55 && e < 2.5) g = Math.max(g, (.5 + .5 * Math.cos(e * 7.4)) * .5 * (1 - e / 2.6)); }
        return g;
      });
    },
    ripple(x, W, H) {
      const step = Math.max(9, Math.min(W, H) / 32), cx = W * .5, cy = H * .6, k = Math.min(W * .3, H * .62);
      half(x, W, H, step, (px, y) => {
        const d = Math.hypot((px - cx) / k, (y - cy) / (k * .46)), w = .5 + .5 * Math.cos(d * 8.4);
        return d < .13 ? 1 : clamp(w * 1.15 * Math.exp(-d * .34) - .05);
      });
    },
    peak(x, W, H) {
      const [bx, by, bw, bh] = S.mark.box.split(" ").map(Number), k = Math.min(W * .8 / bw, H * .92 / bh), p = new Path2D(S.mark.d), ox = (W - bw * k) / 2, oy = H - bh * k;
      const c = document.createElement("canvas").getContext("2d");
      half(x, W, H, Math.max(7, k * 5.2), (px, y) => c.isPointInPath(p, (px - ox) / k + bx, (y - oy) / k + by, "evenodd") ? .95 : .14);
    },
    wordmark(x, W, H, cv) {
      const [bx, by, bw] = S.word.box.split(" ").map(Number), k = W / bw, p = new Path2D(S.word.d), c = document.createElement("canvas").getContext("2d");
      const step = Math.max(3.4, W / 170), m = cv.pointer, hot = [];
      half(x, W, H, step, (px, y) => {
        if (!c.isPointInPath(p, px / k + bx, y / k + by, "evenodd")) return 0;
        const near = m ? clamp(1 - Math.hypot(px - m.x, y - m.y) / (W * .11)) : 0;
        if (near > .05) { hot.push([px, y, near]); return 0; }
        return .72;
      });
      x.fillStyle = "#ff2e93"; x.beginPath();
      for (const [a, b, n] of hot) { const r = step * (.34 + .16 * n); x.moveTo(a + r, b); x.arc(a, b, r, 0, 7); }
      x.fill();
    },
  };

  const paint = cv => {
    const W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
    const d = Math.min(2, devicePixelRatio || 1), x = cv.getContext("2d");
    cv.width = W * d; cv.height = H * d; x.scale(d, d); x.fillStyle = getComputedStyle(cv).color;
    (ART[cv.dataset.art] || ART.peak)(x, W, H, cv);
  };
  const sizes = new ResizeObserver(es => es.forEach(e => paint(e.target)));
  window.AVENIR_ART = {
    names: ["world", "people", "pins", "ripple", "peak"],
    scan() { sizes.disconnect(); for (const cv of document.querySelectorAll("canvas[data-art]")) sizes.observe(cv); },
  };
  if (matchMedia("(hover:hover)").matches) {
    const cv = document.querySelector('[data-art="wordmark"]');
    cv.addEventListener("pointermove", e => { const b = cv.getBoundingClientRect(); cv.pointer = { x: e.clientX - b.left, y: e.clientY - b.top }; paint(cv); });
    cv.addEventListener("pointerleave", () => { cv.pointer = null; paint(cv); });
  }
}
