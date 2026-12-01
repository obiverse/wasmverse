/* ═══════════════════════════════════════════════
   THE SILICON LABS — three things to touch in "Letters on the Thinking Sand".
   silicon-mosfet  turn the gate, watch the channel open and the electrons flow
   silicon-wafer   choose a die size and a defect density; see which dies live (3D where the device can)
   silicon-simt    four big cores race a thousand small ones over the same picture
   All drawn on a 2D canvas, light enough for a phone. The wafer borrows three.js (js/wafer3d.js)
   only on a capable device, and falls back to the same picture in 2D.
   ═══════════════════════════════════════════════ */
const GOLD = '#c9a96e', BRIGHT = '#e4c98a', TEAL = '#48a6a6', RED = '#cd5c5c', DIM = '#9e9684', BLUE = '#8fb8de';
const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
const slider = (id, label, min, max, step, value, unit = '') => `
  <label class="lab-slider" for="${id}"><span>${label}</span>
    <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">
    <output for="${id}">${value}${unit}</output></label>`;

/* ── 1. the transistor as a tap ─────────────────── */
export function initMosfetLab(panel) {
  const c = panel.querySelector('.demo-content');
  c.innerHTML = `
    <div class="demo-canvas-wrap"><canvas width="640" height="320"></canvas></div>
    <div class="demo-controls lab-sliders">${slider('mf-vg', 'Gate voltage', 0, 3, 0.05, 0, ' V')}</div>
    <div class="demo-stats"></div>`;
  const cv = c.querySelector('canvas'), ctx = cv.getContext('2d'), vg = c.querySelector('#mf-vg'), out = c.querySelector('output'), stats = c.querySelector('.demo-stats');
  const VT = 0.7, K = 180;                      // threshold volt, µA/V²: a small, well-behaved transistor
  const electrons = Array.from({ length: 26 }, (_, i) => ({ t: i / 26, y: Math.random() }));
  let V = 0, last = performance.now();
  function current(v) { return v <= VT ? 0 : K * (v - VT) ** 2; }
  function draw(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const W = cv.width, H = cv.height, bg = css('--bg-elevated') || '#0f0f1a';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const on = Math.max(0, Math.min(1, (V - VT) / (3 - VT)));
    // the body
    ctx.fillStyle = '#5e5470'; ctx.fillRect(60, 150, 520, 140);
    // source and drain, n-type
    ctx.fillStyle = TEAL; ctx.fillRect(90, 150, 130, 50); ctx.fillRect(420, 150, 130, 50);
    // depletion: a pale band that thins as the gate pulls
    ctx.fillStyle = `rgba(255,255,255,${0.10 - on * 0.08})`; ctx.fillRect(220, 150, 200, 34);
    // the channel, lit by the gate
    if (V > VT) { const g = ctx.createLinearGradient(0, 150, 0, 150 + 8 + on * 14); g.addColorStop(0, `rgba(159,208,255,${0.25 + on * 0.75})`); g.addColorStop(1, 'rgba(159,208,255,0)'); ctx.fillStyle = g; ctx.fillRect(220, 150, 200, 8 + on * 14); }
    // the oxide and the gate
    ctx.fillStyle = 'rgba(223,238,255,0.85)'; ctx.fillRect(220, 140, 200, 10);
    ctx.fillStyle = V > VT ? BRIGHT : GOLD; ctx.fillRect(220, 96, 200, 44);
    // contacts
    ctx.fillStyle = '#b9bcc4'; ctx.fillRect(140, 60, 30, 90); ctx.fillRect(470, 60, 30, 90); ctx.fillRect(305, 50, 30, 46);
    // field lines from the gate when it is charged: the pull is the whole idea
    if (V > 0) { ctx.strokeStyle = `rgba(228,201,138,${0.15 + 0.5 * V / 3})`; ctx.lineWidth = 1; for (let i = 0; i < 9; i++) { const x = 232 + i * 22; ctx.beginPath(); ctx.moveTo(x, 141); ctx.lineTo(x, 150 + 4 + on * 10); ctx.stroke(); } }
    // electrons: in the channel they run; below threshold they mill about in the source
    const I = current(V), speed = 0.02 + (I / current(3)) * 0.5;
    ctx.fillStyle = '#dff2ff';
    electrons.forEach((e) => {
      if (V > VT) { e.t += speed * dt * 4; if (e.t > 1) e.t -= 1; const x = 100 + e.t * 440; const inCh = x > 220 && x < 420; const y = inCh ? 153 + e.y * (4 + on * 10) : 160 + e.y * 30; ctx.globalAlpha = inCh ? 1 : 0.6; ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
      else { e.t += (Math.random() - 0.5) * 0.01; e.t = Math.max(0, Math.min(0.26, e.t)); ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(100 + e.t * 440, 160 + e.y * 30, 2.4, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    });
    // labels
    ctx.fillStyle = DIM; ctx.font = '12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('source', 155, 215); ctx.fillText('drain', 485, 215); ctx.fillText('gate', 380, 118); ctx.fillText('p-type body', 320, 275);
    ctx.fillStyle = V > VT ? BLUE : DIM; ctx.fillText(V > VT ? 'channel: open' : 'channel: closed', 320, 180 + 20);
    out.textContent = V.toFixed(2) + ' V';
    stats.innerHTML = V <= VT
      ? `Gate <span>${V.toFixed(2)} V</span> is under the threshold (${VT} V). The tap is shut: no path joins source to drain, and the current is <span>0 µA</span>.`
      : `Gate <span>${V.toFixed(2)} V</span> pulls electrons up under the oxide. The channel carries about <span>${Math.round(I)} µA</span>. The hand on the gate never touches the water.`;
    if (panel.isConnected) requestAnimationFrame(draw);
  }
  vg.addEventListener('input', () => { V = +vg.value; });
  requestAnimationFrame(draw);
}

/* ── 2. the wafer and the yield ─────────────────── */
export async function initWaferLab(panel) {
  const c = panel.querySelector('.demo-content');
  c.innerHTML = `
    <div class="demo-canvas-wrap wafer-stage"><canvas width="640" height="480"></canvas></div>
    <div class="demo-controls lab-sliders">
      ${slider('wf-die', 'Die side', 4, 30, 1, 12, ' mm')}
      ${slider('wf-d', 'Defects per cm²', 0.02, 1.0, 0.02, 0.2)}
      <button class="demo-btn" id="wf-again">Scatter again</button>
    </div>
    <div class="demo-stats"></div>`;
  const cv = c.querySelector('canvas'), ctx = cv.getContext('2d');
  const die = c.querySelector('#wf-die'), dens = c.querySelector('#wf-d'), outs = c.querySelectorAll('output'), stats = c.querySelector('.demo-stats');
  const R = 150;                                  // mm: a 300 mm wafer
  const EDGE = 3;                                 // mm of unusable rim
  let seed = 7, dies = [], defects = [];
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  function layout() {
    const s = +die.value, D = +dens.value, areaCm2 = Math.PI * R * R / 100;
    // defects fall where they will: a Poisson count, scattered uniformly
    let n = 0; const L = Math.exp(-D * areaCm2); let p = 1; do { n++; p *= rnd(); } while (p > L); n--;
    defects = Array.from({ length: n }, () => { let x, y; do { x = (rnd() * 2 - 1) * R; y = (rnd() * 2 - 1) * R; } while (x * x + y * y > R * R); return [x, y]; });
    dies = [];
    const k = Math.ceil(R / s);
    for (let i = -k; i < k; i++) for (let j = -k; j < k; j++) {
      const x = i * s, y = j * s;
      const corners = [[x, y], [x + s, y], [x, y + s], [x + s, y + s]];
      if (corners.some(([a, b]) => Math.hypot(a, b) > R - EDGE)) continue;
      const bad = defects.some(([a, b]) => a >= x && a < x + s && b >= y && b < y + s);
      dies.push({ x, y, s, bad });
    }
    const good = dies.filter((d) => !d.bad).length, A = (s * s) / 100;
    outs[0].textContent = s + ' mm'; outs[1].textContent = D.toFixed(2);
    stats.innerHTML = `<span>${dies.length}</span> dies fit · <span>${good}</span> good · yield <span>${dies.length ? Math.round(good / dies.length * 100) : 0}%</span> · the model says e<sup>−A·D</sup> = e<sup>−${A.toFixed(2)}·${D.toFixed(2)}</sup> ≈ <span>${Math.round(Math.exp(-A * D) * 100)}%</span>${s >= 20 ? ' · a big die is a big target' : ''}`;
  }
  function draw2d() {
    const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2, sc = (Math.min(W, H) / 2 - 16) / R;
    ctx.fillStyle = css('--bg-elevated') || '#0f0f1a'; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(cx - 60, cy - 80, 10, cx, cy, R * sc); g.addColorStop(0, '#9fb0c8'); g.addColorStop(1, '#4a5670');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * sc, 0, 7); ctx.fill();
    dies.forEach((d) => { ctx.fillStyle = d.bad ? RED : '#2f3a52'; ctx.fillRect(cx + d.x * sc + 0.5, cy + d.y * sc + 0.5, d.s * sc - 1, d.s * sc - 1); });
    ctx.fillStyle = BRIGHT; defects.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(cx + x * sc, cy + y * sc, 1.8, 0, 7); ctx.fill(); });
  }
  // three.js where it is cheap; the same wafer, tilted in the light, that the reader can turn
  let three = null;
  const capable = matchMedia('(min-width: 761px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
    && !(navigator.connection && (navigator.connection.saveData || /2g|3g/.test(navigator.connection.effectiveType || '')))
    && (() => { try { const t = document.createElement('canvas'); return !!t.getContext('webgl2'); } catch { return false; } })();
  if (capable) {
    try { const m = await import('./wafer3d.js'); three = m.mountWafer(c.querySelector('.wafer-stage'), { R, EDGE }); cv.hidden = true; } catch (e) { console.warn('wafer3d fell back to 2D:', e); three = null; cv.hidden = false; }
  }
  const render = () => { layout(); if (three) three.update(dies, defects); else draw2d(); };
  die.addEventListener('input', render); dens.addEventListener('input', render);
  c.querySelector('#wf-again').addEventListener('click', () => { seed = (Date.now() & 0xffff) | 1; render(); });
  render();
}

/* ── 3. four big cores against a thousand small ones ── */
export function initSimtLab(panel) {
  const c = panel.querySelector('.demo-content');
  c.innerHTML = `
    <div class="simt-race">
      <div><p class="simt-title">CPU · 4 cores</p><canvas width="320" height="180" data-side="cpu"></canvas><p class="simt-sub" data-sub="cpu"></p></div>
      <div><p class="simt-title">GPU · 1,024 lanes</p><canvas width="320" height="180" data-side="gpu"></canvas><p class="simt-sub" data-sub="gpu"></p></div>
    </div>
    <div class="demo-controls">
      <button class="demo-btn primary" id="st-go">Race</button>
      <button class="demo-btn" id="st-reset">Reset</button>
      <label class="lab-check"><input type="checkbox" id="st-branch"> every pixel takes a different path</label>
    </div>
    <div class="demo-stats"></div>`;
  const W = 96, H = 54;                                 // the picture: 5,184 pixels, each its own small sum
  const cpu = c.querySelector('[data-side=cpu]'), gpu = c.querySelector('[data-side=gpu]'), stats = c.querySelector('.demo-stats');
  const sub = { cpu: c.querySelector('[data-sub=cpu]'), gpu: c.querySelector('[data-sub=gpu]') };
  const branch = c.querySelector('#st-branch');
  // the work: a plasma, the same formula for every pixel (what a fragment shader does)
  const shade = (i) => { const x = (i % W) / W, y = Math.floor(i / W) / H; const v = Math.sin(x * 9 + y * 4) + Math.sin(Math.hypot(x - 0.5, y - 0.5) * 18) + Math.cos(y * 11 - x * 3); return (v + 3) / 6; };
  const colour = (v) => `hsl(${Math.round(30 + v * 180)}, 70%, ${Math.round(35 + v * 30)}%)`;
  const CPU_CORES = 4, CPU_SPEED = 1.5;                // a big core: deep pipeline, high clock: 1.5 pixels per core per tick
  const GPU_LANES = 1024, GPU_SPEED = 1 / 6;           // a small lane: a ninth of a core's pace, but a thousand of them
  const WARP = 32;
  let done = { cpu: 0, gpu: 0 }, tick = 0, running = false, acc = { cpu: 0, gpu: 0 };
  function paint(cv, n) {
    const ctx = cv.getContext('2d'); ctx.fillStyle = css('--bg-elevated') || '#0f0f1a'; ctx.fillRect(0, 0, cv.width, cv.height);
    const sx = cv.width / W, sy = cv.height / H;
    for (let i = 0; i < n; i++) { ctx.fillStyle = colour(shade(i)); ctx.fillRect((i % W) * sx, Math.floor(i / W) * sy, sx + 0.5, sy + 0.5); }
  }
  function step() {
    if (!running) return;
    tick++;
    const total = W * H;
    // CPU: each core finishes CPU_SPEED pixels a tick, branches or not (it predicts and reorders)
    acc.cpu += CPU_CORES * CPU_SPEED; done.cpu = Math.min(total, Math.floor(acc.cpu));
    // GPU: a warp moves in lockstep; when its 32 pixels take different paths it runs each path in turn, so half the lanes wait
    const divergence = branch.checked ? 0.45 : 1;
    acc.gpu += GPU_LANES * GPU_SPEED * divergence; done.gpu = Math.min(total, Math.floor(acc.gpu));
    paint(cpu, done.cpu); paint(gpu, done.gpu);
    sub.cpu.textContent = `${Math.round(done.cpu / total * 100)}% · ${done.cpu.toLocaleString()} pixels`;
    sub.gpu.textContent = `${Math.round(done.gpu / total * 100)}% · ${done.gpu.toLocaleString()} pixels · ${GPU_LANES / WARP} warps${branch.checked ? ', diverging' : ' in lockstep'}`;
    const lead = done.gpu / Math.max(1, done.cpu);
    stats.innerHTML = `Tick <span>${tick}</span>. Each big core is <span>${CPU_SPEED / GPU_SPEED}×</span> faster than a lane; there are <span>${GPU_LANES / CPU_CORES}×</span> more lanes. ${branch.checked ? 'With every pixel on its own path, the warps stall: ' : 'With one path for all, the loom runs full: '}the GPU is <span>${lead.toFixed(1)}×</span> ahead.`;
    if (done.cpu < total || done.gpu < total) requestAnimationFrame(step); else running = false;
  }
  const reset = () => { running = false; done = { cpu: 0, gpu: 0 }; acc = { cpu: 0, gpu: 0 }; tick = 0; paint(cpu, 0); paint(gpu, 0); sub.cpu.textContent = sub.gpu.textContent = ''; stats.innerHTML = `${(W * H).toLocaleString()} pixels, the same small sum for each. Who finishes first?`; };
  c.querySelector('#st-go').addEventListener('click', () => { if (running) return; if (done.cpu >= W * H) reset(); running = true; step(); });
  c.querySelector('#st-reset').addEventListener('click', reset);
  reset();
}
