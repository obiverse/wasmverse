/* ═══════════════════════════════════════════════
   STARMAP — your reading draws a constellation.
   Every letter of the book is a star; the letters of a part are joined into
   one figure. Stars you have passed are lit, the one you are reading glows.
   It is the progress bar, the map, and a way to jump: tap a star.
   The book is a small spiral galaxy: you begin at its heart and travel outward,
   each letter an even step along the arm, each part an arc of it.
   ═══════════════════════════════════════════════ */
const NS = 'http://www.w3.org/2000/svg';
const W = 256, PAD = 12;

export function buildStarmap(root, chapters, onPick) {
  if (!root || !chapters.length) return { light() {} };
  const n = chapters.length;
  // an Archimedean spiral (r = r0 + kθ), stepped by equal arc lengths so the stars sit evenly along the arm
  const raw = []; let th = 0;
  for (let i = 0; i < n; i++) { const r = 2.2 + 0.9 * th; raw.push([r, th]); th += 1 / r * 4.2; }
  const rMax = raw[n - 1][0] || 1;
  const R = Math.min(W / 2 - PAD, 34 + Math.sqrt(n) * 10.5);
  const H = Math.round(R * 2 + PAD * 2);
  const cx = W / 2, cy = H / 2;
  const jitter = (i) => (((i * 2654435761) >>> 0) % 1000) / 1000 - 0.5;   // fixed, not random: the same sky each visit
  const pts = chapters.map((ch, i) => {
    const [r, t] = raw[i], rr = (r / rMax) * R;
    return { x: cx + Math.cos(t - Math.PI / 2) * rr + jitter(i) * 2.5, y: cy + Math.sin(t - Math.PI / 2) * rr * 0.92 + jitter(i + 7) * 2.5, ch };
  });

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `A map of the ${n} chapters of this book; lit stars are the ones you have reached`);
  const lines = [], stars = [];
  for (let i = 1; i < n; i++) {
    if ((pts[i].ch.part || '') !== (pts[i - 1].ch.part || '')) continue;     // a new part begins a new figure
    const l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', pts[i - 1].x); l.setAttribute('y1', pts[i - 1].y);
    l.setAttribute('x2', pts[i].x); l.setAttribute('y2', pts[i].y);
    l.dataset.to = i;
    svg.appendChild(l); lines.push(l);
  }
  pts.forEach((p, i) => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'star');
    g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    g.innerHTML = `<circle class="hit" r="8"/><circle class="glow" r="5.5"/><circle class="dot" r="1.9"/>`;
    const t = document.createElementNS(NS, 'title'); t.textContent = p.ch.title; g.appendChild(t);
    g.addEventListener('click', () => onPick(p.ch.id));
    svg.appendChild(g); stars.push(g);
  });

  const caption = document.createElement('p');
  caption.className = 'starmap-caption';
  root.replaceChildren(svg, caption);

  let at = -1;
  return {
    light(idx) {
      if (idx === at) return;
      at = idx;
      stars.forEach((s, i) => { s.classList.toggle('on', i <= idx); s.classList.toggle('here', i === idx); });
      lines.forEach((l) => l.classList.toggle('on', +l.dataset.to <= idx));
      const ch = chapters[idx];
      if (ch) caption.textContent = `${idx + 1} of ${n} · ${Math.round(((idx + 1) / n) * 100)}% of the way`;
    },
  };
}
