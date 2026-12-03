/* ═══════════════════════════════════════════════
   BOOK — every treatise drawn as a physical book.

   spineHTML(book)  a cloth spine for the shelf; its width is its letter count
   coverHTML(book)  a lit hardcover for the reader's title page
   renderShelf()    the whole library on shelves, one wing after another

   One key light from the upper left, one palette per book (its accent),
   no images: a new book in manifest.json is on the shelf with no other work.
   ═══════════════════════════════════════════════ */
import { adinkraSVGs } from './adinkra.js';

export const WINGS = ['Archmage', 'Technology', 'Science', 'Finance', 'Building', 'Making', 'Creative', 'Sovereignty', 'Graphic Novel'];

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
const symbol = b => adinkraSVGs[b.symbol] || adinkraSVGs.nsoromma;

/** "Building a Software Firm (Founder's MBA)" → "Building a Software Firm" */
export const plainTopic = b => (b.category === 'Graphic Novel' || (b.letters || 0) < 10)
  ? b.title.replace(/\s+—.*$/, '')                       // a story or a product is known by its own name
  : (b.topic || b.title).replace(/\s*\(.*?\)\s*/g, ' ').trim();

export function spineSize(b) {
  if (b.category === 'Graphic Novel') return { w: 46, h: 250 };
  return {
    w: Math.round(Math.min(64, Math.max(27, 21 + (b.letters || 0) * 0.4))),
    h: 226 + (hash(b.id) % 6) * 11,
  };
}

export function spineHTML(b, { started = false, index = 0 } = {}) {
  const { w, h } = spineSize(b);
  const name = plainTopic(b);
  const size = name.length > 20 ? 'long' : name.length > 13 ? 'mid' : '';
  return `<a class="spine ${size}" href="read.html?book=${esc(b.id)}" data-book="${esc(b.id)}"
      style="--a:${esc(b.accent || '#c9a96e')};--w:${w}px;--h:${h}px;--i:${index}"
      aria-label="${esc(name)}: ${esc(b.title)}, ${b.letters} letters${started ? ', started' : ''}">
    <span class="spine-sym" aria-hidden="true">${symbol(b)}</span>
    <span class="spine-name">${esc(name)}</span>
    <span class="spine-n" aria-hidden="true">${b.letters}</span>
    ${started ? '<span class="spine-ribbon" aria-hidden="true"></span>' : ''}
  </a>`;
}

export function coverHTML(b) {
  return `<div class="book3d" style="--a:${esc(b.accent || '#c9a96e')}" aria-hidden="true">
    <div class="book3d-inner">
      <div class="book3d-front">
        <span class="book3d-sym">${symbol(b)}</span>
        <span class="book3d-topic">${esc(plainTopic(b))}</span>
        <span class="book3d-rule"></span>
        <span class="book3d-title">${esc(b.title)}</span>
        <span class="book3d-mark">Letterverse</span>
      </div>
      <div class="book3d-pages"></div>
      <div class="book3d-back"></div>
    </div>
    <div class="book3d-shadow"></div>
  </div>`;
}

/** Gentle pointer tilt for a cover: the book turns toward you. */
export function tiltCover(stage) {
  const inner = stage.querySelector('.book3d-inner');
  if (!inner || matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    inner.style.setProperty('--ry', `${-26 + x * 16}deg`);
    inner.style.setProperty('--rx', `${4 - y * 8}deg`);
  });
  stage.addEventListener('pointerleave', () => { inner.style.removeProperty('--ry'); inner.style.removeProperty('--rx'); });
}

/* ── the shelf ─────────────────────────────────── */
const GAP = 3, END = 16;

function sortedBooks(books) {
  const rank = c => { const i = WINGS.indexOf(c); return i < 0 ? WINGS.length : i; };
  return books.map((b, i) => [b, i]).sort((a, b) => rank(a[0].category) - rank(b[0].category) || a[1] - b[1]).map(x => x[0]);
}

/** Pack items into rows no wider than `max`; a bookend never ends a row alone. */
function pack(items, max) {
  const rows = [[]]; let used = 0;
  items.forEach((it, i) => {
    const need = it.w + (it.end && items[i + 1] ? items[i + 1].w + GAP : 0);
    if (used && used + need > max) { rows.push([]); used = 0; }
    rows[rows.length - 1].push(it); used += it.w + GAP;
  });
  return rows;
}

export function renderShelf(root, manifest, { isStarted = () => false } = {}) {
  const books = sortedBooks(manifest.books);
  const items = []; let wing = null;
  books.forEach((b, i) => {
    if (b.category !== wing) {
      wing = b.category;
      items.push({ end: true, w: END, html: `<span class="bookend" aria-hidden="true"><span class="plaque">${esc(wing)}</span></span>` });
    }
    items.push({ w: spineSize(b).w, html: spineHTML(b, { started: isStarted(b.id), index: i }) });
  });

  const n = books.length, letters = books.reduce((s, b) => s + (b.letters || 0), 0);
  const idle = `${n} treatises, ${letters.toLocaleString('en')} letters. ${matchMedia('(hover: none)').matches ? 'Tap' : 'Point at'} a spine.`;
  root.innerHTML = `<nav class="shelf-case" aria-label="Every book in the library"></nav><p class="shelf-caption" aria-live="polite">${idle}</p>`;
  const kase = root.querySelector('.shelf-case'), caption = root.querySelector('.shelf-caption');
  const byId = Object.fromEntries(books.map(b => [b.id, b]));

  let lastW = 0;
  const layout = () => {
    const width = kase.clientWidth;
    if (width === lastW) return;
    lastW = width;
    const single = width < 640;  // phones: one long shelf you swipe
    const rows = single ? [items] : pack(items, width - 24);
    kase.classList.toggle('single', single);
    kase.innerHTML = rows.map(r => `<div class="shelf-row"><div class="shelf-books">${r.map(it => it.html).join('')}</div></div>`).join('');
  };
  layout();
  requestAnimationFrame(() => root.classList.add('lit'));
  setTimeout(() => root.classList.add('settled'), 2600);
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(layout, 150); });

  const show = e => {
    const s = e.target.closest?.('.spine'); if (!s) return;
    const b = byId[s.dataset.book];
    caption.innerHTML = `<b style="color:${esc(b.accent)}">${esc(plainTopic(b))}</b><span>${esc(b.title)} &middot; ${b.letters} letters</span>`;
  };
  kase.addEventListener('pointerover', show);
  kase.addEventListener('focusin', show);
  kase.addEventListener('pointerleave', () => { caption.textContent = idle; });
}

/* ── words a seeker would use: shared by the book pages and seo.config.mjs ── */
const MAX_TITLE = 60;
/** The book page's h1 and title: what the reader will learn, in plain words. */
export function headline(b) {
  if (b.headline) return b.headline;
  if (b.category === 'Graphic Novel' || (b.letters || 0) < 10) return b.title.replace(/\s+—.*$/, '');
  const t = plainTopic(b);
  for (const h of [`Learn ${t} from First Principles`, `${t} from First Principles`, t]) if (h.length <= MAX_TITLE) return h;
  return t;
}
/** 70–170 characters, whole sentences where possible, all of it shown on the page. */
export function summary(b) {
  const d = (b.description || '').trim();
  let out = '';
  for (const s of d.match(/[^.!?]+[.!?]+(\s|$)/g) || [d]) {
    if ((out + s).trim().length > 170) break;
    out += s;
  }
  out = out.trim();
  if (out.length >= 70) return out;
  if (d.length <= 170) return d.length >= 70 ? d : `${d} ${b.letters} free letters, in the manner of Euler.`;
  return d.slice(0, 168).replace(/[\s,;:—-]+\S*$/, '') + '…';
}
