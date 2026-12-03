/* The Letterverse sky (three.js): the library as a night sky that is also a true map of it.
 *   each star is a book: its size is its letter count, its colour the book's own
 *   each constellation is a wing, laid out on a golden-angle spiral (a sunflower's seeds)
 *   faint threads join a wing's books in order; gold threads are the "read next" paths across wings
 * Point at a star and it names itself; tap it and the book opens.
 * Build: (cd tools/sky && npm install && npm run build) → docs/js/sky.js
 * The page loads it only where it is cheap: a fine pointer, WebGL, no data saver, no slow network,
 * motion allowed. Everyone else gets the still (docs/art/sky-*.webp), photographed from this scene. */
import {
  AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute, Group, LineBasicMaterial,
  LineSegments, PerspectiveCamera, Points, Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from 'three';

const WINGS = ['Technology', 'Science', 'Finance', 'Building', 'Making', 'Creative', 'Sovereignty', 'Graphic Novel', 'Archmage'];   // the newest wing takes the outermost ring, so the older constellations keep their places
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** Where every book sits: wings on a tilted ring, books on a golden spiral inside each. */
function layout(books) {
  const wings = WINGS.map((name) => ({ name, books: books.filter((b) => b.category === name) })).filter((w) => w.books.length);
  const stars = [];
  wings.forEach((w, wi) => {
    const a = wi * 2.39996 + 0.6;                      // the golden angle again, between wings
    const r = 7 + Math.sqrt(wi + 0.5) * 5.6;
    const c = new Vector3(Math.cos(a) * r * 1.05, Math.sin(a) * r * 0.72, Math.sin(a * 2.3) * 6);
    w.center = c;
    const spread = 1.05 + Math.sqrt(w.books.length) * 0.2;    // a constellation, not a cloud
    w.books.forEach((b, i) => {
      const rr = spread * Math.sqrt(i + 0.6), t = i * GOLDEN + wi;
      stars.push({ book: b, wing: wi, pos: new Vector3(c.x + Math.cos(t) * rr, c.y + Math.sin(t) * rr * 0.8, c.z + Math.sin(t * 1.7) * 2.2) });
    });
  });
  return { wings, stars };
}

const lighten = (hex, k) => new Color(hex || '#c9a96e').lerp(new Color('#ffffff'), k);

const starVert = /* glsl */`
  attribute float size; attribute float phase; attribute vec3 color;
  uniform float uTime, uScale, uIntro, uHover;
  varying vec3 vColor; varying float vGlow;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.86 + 0.14 * sin(uTime * 1.3 + phase * 6.2831);
    float hot = (abs(phase - uHover) < 0.0001) ? 1.9 : 1.0;
    vColor = color; vGlow = twinkle * hot;
    gl_PointSize = size * uScale * twinkle * hot * uIntro / -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;
const starFrag = /* glsl */`
  varying vec3 vColor; varying float vGlow;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float core = smoothstep(0.3, 0.0, d);
    float halo = exp(-d * d * 4.2) * 0.95;
    float spike = (exp(-abs(gl_PointCoord.x - 0.5) * 40.0) + exp(-abs(gl_PointCoord.y - 0.5) * 40.0)) * exp(-d * 2.6) * 0.35;
    vec3 c = mix(vColor, vec3(1.0), core * 0.85);
    float i = clamp((core + halo + spike) * vGlow, 0.0, 1.0);
    gl_FragColor = vec4(c * i, i);                     // light, premultiplied: where there is none, the page shows
  }`;
const dustVert = /* glsl */`
  attribute float size; attribute float phase; uniform float uTime, uScale, uIntro; varying float vA;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vA = (0.45 + 0.55 * sin(uTime * 0.9 + phase * 40.0)) * uIntro;
    gl_PointSize = size * uScale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;
const dustFrag = /* glsl */`
  varying float vA;
  void main() { float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard; float i = (1.0 - d) * (1.0 - d) * vA; gl_FragColor = vec4(vec3(0.92, 0.9, 1.0) * i, i); }`;

export function mountSky(root, manifest, { href = (b) => `books/${b.id}.html`, still = false } = {}) {
  const canvas = root.querySelector('canvas');
  const labels = root.querySelector('.sky-labels');
  const tip = root.querySelector('.sky-tip');
  const renderer = new WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 1, 400);
  const sky = new Group(); scene.add(sky);
  const { wings, stars } = layout(manifest.books);

  // stars
  const n = stars.length, pos = [], col = [], size = [], phase = [];
  stars.forEach((s, i) => {
    pos.push(s.pos.x, s.pos.y, s.pos.z);
    const c = lighten(s.book.accent, 0.22); col.push(c.r, c.g, c.b);
    size.push(120 + Math.sqrt(s.book.letters || 8) * 42);
    phase.push((i + 0.5) / n);
  });
  const sg = new BufferGeometry();
  sg.setAttribute('position', new Float32BufferAttribute(pos, 3));
  sg.setAttribute('color', new Float32BufferAttribute(col, 3));
  sg.setAttribute('size', new Float32BufferAttribute(size, 1));
  sg.setAttribute('phase', new Float32BufferAttribute(phase, 1));
  const uniforms = { uTime: { value: 0 }, uScale: { value: 1 }, uIntro: { value: still ? 1 : 0 }, uHover: { value: -1 } };
  sky.add(new Points(sg, new ShaderMaterial({ vertexShader: starVert, fragmentShader: starFrag, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending })));

  // dust: the far stars that are not books
  const dp = [], ds = [], dph = [];
  for (let i = 0; i < 1400; i++) {
    const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, r = 60 + Math.random() * 110;
    const q = Math.sqrt(1 - u * u);
    dp.push(Math.cos(t) * q * r * 1.6, u * r * 0.8, Math.sin(t) * q * r - 60);
    ds.push(18 + Math.random() * 40); dph.push(Math.random());
  }
  const dg = new BufferGeometry();
  dg.setAttribute('position', new Float32BufferAttribute(dp, 3));
  dg.setAttribute('size', new Float32BufferAttribute(ds, 1));
  dg.setAttribute('phase', new Float32BufferAttribute(dph, 1));
  scene.add(new Points(dg, new ShaderMaterial({ vertexShader: dustVert, fragmentShader: dustFrag, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending })));

  // threads: each wing in order (faint), then the "read next" paths (gold)
  const byId = Object.fromEntries(stars.map((s) => [s.book.id, s]));
  const inner = [], paths = [];
  // a constellation's figure is a tree: each book joins the nearest book already drawn (no crossings, no web)
  wings.forEach((w) => w.books.forEach((b, i) => {
    if (!i) return;
    const c = byId[b.id].pos;
    const a = w.books.slice(0, i).map((x) => byId[x.id].pos).reduce((m, p) => (p.distanceToSquared(c) < m.distanceToSquared(c) ? p : m));
    inner.push(a.x, a.y, a.z, c.x, c.y, c.z);
  }));
  stars.forEach((s) => (s.book.next || []).forEach((id) => { const t = byId[id]; if (t && t.wing !== s.wing) paths.push(s.pos.x, s.pos.y, s.pos.z, t.pos.x, t.pos.y, t.pos.z); }));
  const line = (arr, color, opacity) => { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(arr, 3)); return new LineSegments(g, new LineBasicMaterial({ color, transparent: true, opacity, blending: AdditiveBlending, depthWrite: false })); };
  const innerLines = line(inner, 0xc8d0ff, 0.26), pathLines = line(paths, 0xe4c98a, 0.04);
  sky.add(innerLines, pathLines);

  // the constellations' names, in HTML so they are crisp and in the page's own type
  labels.innerHTML = wings.map((w) => `<span>${w.name}</span>`).join('');
  const labelEls = [...labels.children];
  const wingLow = wings.map((w) => w.books.reduce((m, b) => Math.min(m, byId[b.id].pos.y), Infinity));

  let W = 1, H = 1, visible = true, raf = 0, hovered = -1, t0 = performance.now(), last = t0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const resize = () => {
    W = root.clientWidth; H = root.clientHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    uniforms.uScale.value = H * renderer.getPixelRatio() * 0.011;
    // the sky sits to the right on wide screens, behind the words on narrow ones
    sky.position.x = W > 900 ? 17 : 0;
  };
  resize();
  addEventListener('resize', resize);

  const v = new Vector3();
  const project = (p) => { v.copy(p).applyMatrix4(sky.matrixWorld).project(camera); return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H, z: v.z }; };

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000;
    uniforms.uTime.value = t;
    if (!still) uniforms.uIntro.value = Math.min(1, uniforms.uIntro.value + dt * 0.7);
    pointer.x += (pointer.tx - pointer.x) * 0.04; pointer.y += (pointer.ty - pointer.y) * 0.04;
    sky.rotation.y = still ? 0.12 : Math.sin(t * 0.05) * 0.22 + pointer.x * 0.12;
    sky.rotation.x = still ? -0.08 : Math.sin(t * 0.037) * 0.06 - pointer.y * 0.08;
    camera.position.set(pointer.x * 3, pointer.y * 2, 74);
    camera.lookAt(pointer.x * 2, 0, 0);
    sky.updateMatrixWorld(); camera.updateMatrixWorld();
    innerLines.material.opacity = 0.26 * uniforms.uIntro.value;
    pathLines.material.opacity = (0.035 + 0.025 * Math.sin(t * 0.8)) * uniforms.uIntro.value;
    wings.forEach((w, i) => {
      const p = project(new Vector3(w.center.x, wingLow[i] - 2.6, w.center.z));
      labelEls[i].style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, 0)`;
      labelEls[i].style.opacity = String(0.85 * uniforms.uIntro.value);
    });
    if (hovered >= 0) placeTip();
    renderer.render(scene, camera);
    if (!still && visible) raf = requestAnimationFrame(frame);
  }

  function placeTip() {
    const p = project(stars[hovered].pos);
    const flip = p.x > W - 320;                         // near the right edge, the card opens to the left
    tip.style.transform = `translate(${Math.round(p.x)}px, ${Math.round(p.y)}px)${flip ? ' translate(calc(-100% - 36px), 0)' : ''}`;
  }
  function pick(x, y) {
    let best = -1, bd = 34 * 34;
    stars.forEach((s, i) => { const p = project(s.pos); const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function setHover(i) {
    if (i === hovered) return;
    hovered = i;
    uniforms.uHover.value = i >= 0 ? (i + 0.5) / n : -1;
    canvas.style.cursor = i >= 0 ? 'pointer' : '';
    if (i < 0) { tip.hidden = true; return; }
    const b = stars[i].book;
    tip.innerHTML = `<b>${b.topic && b.category !== 'Graphic Novel' && b.letters >= 10 ? b.topic.replace(/\s*\(.*?\)\s*/g, ' ').trim() : b.title}</b><i>${b.title}</i><small>${b.letters} letters &middot; ${b.category}</small>`;
    tip.style.setProperty('--a', b.accent);
    tip.hidden = false; placeTip();
  }
  root.addEventListener('pointermove', (e) => {
    const r = root.getBoundingClientRect();
    pointer.tx = (e.clientX - r.left) / r.width - 0.5; pointer.ty = (e.clientY - r.top) / r.height - 0.5;
    if (e.target.closest('a,button')) return setHover(-1);
    setHover(pick(e.clientX - r.left, e.clientY - r.top));
  });
  root.addEventListener('pointerleave', () => { pointer.tx = pointer.ty = 0; setHover(-1); });
  root.addEventListener('click', (e) => { if (hovered >= 0 && !e.target.closest('a,button')) location.href = href(stars[hovered].book); });

  if (still) { frame(performance.now()); return { renderer }; }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting && !document.hidden; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(frame); }).observe(root);
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(frame); });
  raf = requestAnimationFrame(frame);
  return { renderer };
}
