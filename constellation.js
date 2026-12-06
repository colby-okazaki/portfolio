// Hero background: a slowly drifting network of points, joined by thin lines when they're
// close, that reaches toward the cursor. Kept faint so the signature stays the focus.
(() => {
  const hero = document.querySelector(".hero"), cv = document.getElementById("bg"), cx = cv.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const R = 130;                       // link distance between points
  const mouse = { x: -1e4, y: -1e4 };
  let W = 0, H = 0, pts = [], visible = true;

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = Array.from({ length: Math.round(W * H / 14000) }, () => ({
      x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18,
    }));
    if (reduce) draw();
  }

  function draw() {
    cx.clearRect(0, 0, W, H);
    cx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < R) { cx.strokeStyle = `rgba(165,180,252,${.16 * (1 - d / R)})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < R * 1.4) { cx.strokeStyle = `rgba(165,180,252,${.35 * (1 - dm / (R * 1.4))})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(mouse.x, mouse.y); cx.stroke(); }
      cx.fillStyle = "rgba(237,237,238,.45)"; cx.beginPath(); cx.arc(a.x, a.y, 1.1, 0, 7); cx.fill();
    }
  }

  function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;                // paused once the hero is scrolled away
    for (const p of pts) { p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H; }
    draw();
  }

  hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -1e4; });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);
  new ResizeObserver(size).observe(hero);
  size();
  if (!reduce) requestAnimationFrame(loop);
})();
