/* ═══════════════════════════════════════════════
   THE RACE — the home page's live demo.
   The same 64 shuffled numbers, two algorithms, one step each per tick.
   Rust compiled to WebAssembly (pkg/sorting-theater), drawn on canvas.
   Starts when you scroll to it; the still picture under reduced motion.
   ═══════════════════════════════════════════════ */
const SIZE = 64, PER_FRAME = 3;
const LANES = [{ algo: 0, name: 'Bubble sort' }, { algo: 3, name: 'Quicksort' }];

export async function mountRace(root) {
  const { default: init, SortingTheater } = await import(new URL('../pkg/sorting-theater/sorting_theater.js', import.meta.url).href);
  const wasm = await init();
  const lanes = LANES.map((l, i) => {
    const fig = root.querySelectorAll('.race-lane')[i];
    return { ...l, t: new SortingTheater(SIZE, l.algo), canvas: fig.querySelector('canvas'), count: fig.querySelector('[data-n]'), fig, doneAt: 0 };
  });
  const btn = document.getElementById('race-go');
  let raf = 0, steps = 0;

  const colors = () => {
    const cs = getComputedStyle(document.documentElement);
    return { bar: cs.getPropertyValue('--text-dim').trim() || '#8a8270', hi: cs.getPropertyValue('--gold-bright').trim() || '#e4c98a', done: '#4a9e6e' };
  };

  function draw(l, c) {
    const dpr = devicePixelRatio || 1, w = l.canvas.clientWidth, h = l.canvas.clientHeight;
    if (l.canvas.width !== Math.round(w * dpr)) { l.canvas.width = Math.round(w * dpr); l.canvas.height = Math.round(h * dpr); }
    const ctx = l.canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const data = new Uint32Array(wasm.memory.buffer, l.t.data_ptr(), SIZE);
    const a = l.t.highlight_a(), b = l.t.highlight_b(), done = l.t.is_done();
    const bw = w / SIZE;
    for (let i = 0; i < SIZE; i++) {
      const bh = (data[i] / SIZE) * (h - 6);
      ctx.fillStyle = done ? c.done : (i === a || i === b) ? c.hi : c.bar;
      ctx.globalAlpha = done || i === a || i === b ? 1 : 0.55;
      ctx.fillRect(i * bw + 0.5, h - bh, Math.max(1, bw - 1.5), bh);
    }
    ctx.globalAlpha = 1;
    l.count.textContent = (l.doneAt || steps).toLocaleString('en');
  }

  function frame() {
    const c = colors();
    for (let k = 0; k < PER_FRAME; k++) {
      steps++;
      for (const l of lanes) if (!l.doneAt) { l.t.step(); if (l.t.is_done()) { l.doneAt = steps; l.fig.classList.add('won'); } }
    }
    lanes.forEach((l) => draw(l, c));
    if (lanes.some((l) => !l.doneAt)) raf = requestAnimationFrame(frame);
    else { btn.textContent = 'Race again'; btn.disabled = false; }
  }

  function start() {
    cancelAnimationFrame(raf);
    steps = 0;
    lanes.forEach((l) => { l.t.reset(); l.doneAt = 0; l.fig.classList.remove('won'); });
    btn.textContent = 'Racing…'; btn.disabled = true;
    raf = requestAnimationFrame(frame);
  }

  const still = () => { const c = colors(); lanes.forEach((l) => draw(l, c)); };
  still();
  btn.hidden = false;
  btn.addEventListener('click', start);
  addEventListener('resize', () => { if (!btn.disabled) still(); });

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); start(); } }, { threshold: 0.5 });
    io.observe(root);
  }
}
