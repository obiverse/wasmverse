/* Search: one box for every job a reader hires it for.
     find the letter I remember   → titles weigh four times the body; typos are forgiven; the last word is a prefix
     learn about a subject        → books first, then letters; facets by wing; the Markov prior lifts the letters the library leans on
     know where to go next        → an empty box shows where you left off and where this letter's roads lead
     narrow or reorder            → in:rust, wing:finance, "must have", -without; sort by match, reading order, length, centrality
   Opens with ⌘K / Ctrl+K, "/", any [data-search-open], or ?q= on the page's address. Engine: js/search-engine.js. */
import * as E from './search-engine.js';
import { get as getEuler } from '../euler-shell.js';
import { WINGS, wingBlurb } from './wings.js';

const SORTS = [['match', 'Best match'], ['order', 'Reading order'], ['short', 'Shortest'], ['central', 'Most linked']];
let overlay, input, resultsEl, statusEl, chipsEl, sortEl;
const TRY = ['mobile money', 'proof of work', 'how a transistor works', 'start a business', 'prompt caching', 'mutex', 'tax in Kenya', 'lost wax'];
const RECENT = 'lv-recent-q';
const recent = () => { try { return JSON.parse(localStorage.getItem(RECENT)) || []; } catch { return []; } };
function remember(q) { q = q.trim(); if (q.length < 2) return; try { localStorage.setItem(RECENT, JSON.stringify([q, ...recent().filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 6))); } catch {} }
const pills = (qs) => `<div class="search-pills">${qs.map((q) => `<button type="button" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>`;
let state = { sort: 'match', wing: '', ex: false, here: false, shown: 30, browse: '' }, last = null, seq = 0, focusIdx = -1;
const here = () => new URLSearchParams(location.search).get('book');
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function createModal() {
  overlay = document.createElement('div');
  overlay.className = 'search-overlay';
  overlay.innerHTML = `
    <div class="search-modal" role="dialog" aria-modal="true" aria-label="Search the library">
      <div class="search-input-wrap">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>
        <input class="search-input" type="search" placeholder="Search every letter…" autocomplete="off" spellcheck="false" aria-label="Search every letter" aria-controls="search-results">
        <button class="search-kbd" type="button" aria-label="Close search">ESC</button>
      </div>
      <div class="search-bar"><div class="search-chips" id="search-chips"></div><div class="search-sort" id="search-sort" role="group" aria-label="Sort"></div></div>
      <div class="search-status" id="search-status" aria-live="polite"></div>
      <div class="search-results" id="search-results" role="listbox"></div>
      <div class="search-footer"><span>↑↓ move</span><span>⏎ open</span><span title="in:rust searches one book; &quot;exact words&quot; must all appear; -word leaves a word out">in:rust · "exact words" · -word</span><span>esc close</span></div>
    </div>`;
  document.body.appendChild(overlay);
  input = overlay.querySelector('.search-input');
  resultsEl = overlay.querySelector('#search-results');
  statusEl = overlay.querySelector('#search-status');
  chipsEl = overlay.querySelector('#search-chips');
  sortEl = overlay.querySelector('#search-sort');
  sortEl.innerHTML = SORTS.map(([k, t]) => `<button type="button" data-s="${k}">${t}</button>`).join('');
  overlay.addEventListener('click', (e) => { if (e.target === overlay || e.target.closest('.search-kbd')) close(); });
  sortEl.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (b) { state.sort = b.dataset.s; state.shown = 30; paint(); input.focus(); } });
  chipsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-chip]'); if (!b) return;
    const [k, v] = b.dataset.chip.split(':');
    if (k === 'wing') state.wing = state.wing === v ? '' : v; else if (k === 'ex') state.ex = !state.ex; else if (k === 'here') { state.here = !state.here; run(); return; }
    state.shown = 30; paint(); input.focus();
  });
  resultsEl.addEventListener('click', (e) => {
    const m = e.target.closest('[data-more]'), q = e.target.closest('[data-q]'), w = e.target.closest('[data-browse]');
    if (m) { e.preventDefault(); state.shown += 30; paint(); }
    else if (q) { input.value = q.dataset.q; input.focus(); run(); }
    else if (w) { e.preventDefault(); state.browse = w.dataset.browse; resultsEl.scrollTop = 0; empty(); input.focus(); }
    else if (e.target.closest('a')) { remember(input.value); close(); }
  });
  let t; input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 90); });
  input.addEventListener('keydown', (e) => {
    const items = resultsEl.querySelectorAll('a.search-result');
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); move(e.key === 'ArrowDown' ? 1 : -1, items); }
    else if (e.key === 'Enter') { e.preventDefault(); const f = resultsEl.querySelector('.search-result.focused') || items[0]; if (f) { remember(input.value); location.href = f.href; close(); } }
  });
}

export function open(text = '') {
  if (!overlay) createModal();
  overlay.classList.add('open'); document.documentElement.classList.add('search-open');
  input.value = text; state = { sort: 'match', wing: '', ex: false, here: false, shown: 30, browse: '' };
  setTimeout(() => { input.focus(); if (text) input.setSelectionRange(text.length, text.length); }, 40);
  E.load().then(run).catch((e) => { statusEl.textContent = 'The index could not be loaded (' + e.message + '). Offline, search works once it has been opened online.'; });
}
export function close() { if (!overlay) return; overlay.classList.remove('open'); document.documentElement.classList.remove('search-open'); input.blur(); }
export function toggle() { overlay?.classList.contains('open') ? close() : open(); }

async function run() {
  const text = input.value, my = ++seq;
  if (!E.catalogue()) return;
  if (!text.trim()) { last = null; empty(); return; }
  state.browse = '';
  const r = await E.query(text, { book: state.here ? here() : '', near: E.catalogue().books.findIndex((b) => b.id === here()) });
  if (my !== seq) return;
  last = r; state.shown = 30; focusIdx = -1; paint();
}

/* No query yet: the Markov chain's answers. Where you were; where this letter leads; where every road meets. */
function empty() {
  const m = E.catalogue(), out = [];
  chipsEl.innerHTML = ''; sortEl.hidden = true; statusEl.textContent = '';
  if (state.browse) return browse(state.browse);
  const eu = getEuler();
  try {
    const c = eu && eu.get_continue_info(); const info = c && JSON.parse(c);
    if (info?.bookId && info.bookId !== here()) {
      const b = m.books.find((x) => x.id === info.bookId), target = eu.get_scroll_target(info.bookId);
      const doc = b && m.docs.find((d) => d.b === m.books.indexOf(b) && d.k === 'l' && E.slug(d.t) === target);
      out.push(['Continue', [doc || m.docs[b.d]]]);
    }
  } catch {}
  const cur = here() && location.hash.slice(1);
  const at = cur && m.docs.find((d) => d.k === 'l' && m.books[d.b].id === here() && E.slug(d.t) === cur);
  if (at) {
    const next = m.docs[at.i + 1]?.b === at.b && m.docs[at.i + 1].k === 'l' ? [m.docs[at.i + 1]] : [];
    out.push(['From this letter', [...next, ...(at.n || []).map((i) => m.docs[i])]]);
  }
  const seen = new Set(); // the stationary distribution's peaks, one per book
  out.push(['Good places to start: the letters others lead to most', m.docs.filter((d) => d.k === 'l').sort((a, z) => z.r - a.r).filter((d) => !seen.has(d.b) && seen.add(d.b)).slice(0, 6)]);
  const r = recent();
  resultsEl.innerHTML = '<div class="search-empty search-intro">Type a word, a half-remembered title, or a question. Typos are forgiven.</div>'
    + (r.length ? '<div class="search-group">Your recent searches</div>' + pills(r) : '')
    + '<div class="search-group">Try</div>' + pills(TRY.slice(0, r.length ? 4 : 8))
    + '<div class="search-group">Browse by subject</div>' + subjects()
    + out.map(([h, ds]) => `<div class="search-group">${h}</div>` + ds.map((d) => card(d)).join('')).join('');
  fill([...resultsEl.querySelectorAll('[data-doc]')], []);
}

/* The wings as doors: each opens to its books, inside the window */
function subjects() {
  const m = E.catalogue(), n = new Map();
  m.books.forEach((b) => n.set(b.c, (n.get(b.c) || 0) + 1));
  return '<div class="search-subjects">' + [...WINGS.filter((c) => n.has(c)), ...[...n.keys()].filter((c) => !WINGS.includes(c))].map((c) =>
    `<a href="#" data-browse="${esc(c)}"><b>${esc(c)}</b><span>${esc(wingBlurb(c))}</span><i>${n.get(c)} ${n.get(c) === 1 ? 'book' : 'books'}</i></a>`).join('') + '</div>';
}
function browse(c) {
  const m = E.catalogue(), docs = m.books.filter((b) => b.c === c).map((b) => m.docs[b.d]);
  statusEl.textContent = '';
  resultsEl.innerHTML = `<a class="search-back" href="#" data-browse="">\u2190 All subjects</a><div class="search-group">${esc(c)}</div><p class="search-blurb">${esc(wingBlurb(c))}</p>`
    + docs.map((d) => card(d)).join('');
  fill([...resultsEl.querySelectorAll('[data-doc]')], []);
}

function paint() {
  if (!last) return empty();
  const m = E.catalogue(), { results, fixes, terms } = last;
  const pool = results.filter((r) => (!state.wing || m.books[r.doc.b].c === state.wing) && (!state.ex || r.doc.x));
  const letters = pool.filter((r) => r.doc.k === 'l'), top = letters[0]?.s || 0;
  // a book is offered only when its own description holds every word and answers nearly as well as its best letter
  const bookHits = state.sort === 'match' ? pool.filter((r) => r.doc.k === 'b' && r.all && r.s >= top * 0.6).slice(0, 3) : [];
  const by = { match: (a, z) => z.s - a.s, order: (a, z) => a.doc.i - z.doc.i, short: (a, z) => a.doc.m - z.doc.m || z.s - a.s, central: (a, z) => z.doc.r - a.doc.r }[state.sort];
  letters.sort(by);
  // facets: how the matches fall across the wings (counted before the wing filter, so every wing stays reachable)
  const wings = new Map(); for (const r of results) if (r.doc.k === 'l' && (!state.ex || r.doc.x)) { const c = m.books[r.doc.b].c; wings.set(c, (wings.get(c) || 0) + 1); }
  const exN = results.filter((r) => r.doc.x && (!state.wing || m.books[r.doc.b].c === state.wing)).length;
  chipsEl.innerHTML = (here() ? `<button type="button" data-chip="here" class="${state.here ? 'on' : ''}">This book</button>` : '')
    + [...wings].sort((a, z) => z[1] - a[1]).map(([c, n]) => `<button type="button" data-chip="wing:${esc(c)}" class="${state.wing === c ? 'on' : ''}">${esc(c)} <i>${n}</i></button>`).join('')
    + (exN ? `<button type="button" data-chip="ex" class="${state.ex ? 'on' : ''}">With exercise <i>${exN}</i></button>` : '');
  sortEl.hidden = false; sortEl.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.s === state.sort));
  const fix = fixes.length ? ` · showing ${fixes.map(([a, b]) => `<b>${esc(b)}</b> for “${esc(a)}”`).join(', ')}` : '';
  statusEl.innerHTML = pool.length ? `${letters.length.toLocaleString('en')} letter${letters.length === 1 ? '' : 's'}${fix}` : '';
  if (!pool.length) { resultsEl.innerHTML = `<div class="search-empty">Nothing for “${esc(input.value.trim())}”${state.wing || state.ex || state.here ? ' with these filters' : ''}. Try fewer words, or another way of saying it.</div><div class="search-group">Or try</div>${pills(TRY.slice(0, 5))}<div class="search-group">Browse by subject</div>${subjects()}`; return; }
  const shown = letters.slice(0, state.shown);
  resultsEl.innerHTML = (bookHits.length ? '<div class="search-group">Books</div>' + bookHits.map((r) => card(r.doc)).join('') + '<div class="search-group">Letters</div>' : '')
    + shown.map((r) => card(r.doc)).join('')
    + (letters.length > shown.length ? `<a class="search-more" href="#" data-more>Show ${Math.min(30, letters.length - shown.length)} more of ${letters.length - shown.length}</a>` : '');
  fill([...resultsEl.querySelectorAll('[data-doc]')], terms);
}

function card(d) {
  const m = E.catalogue(), b = m.books[d.b];
  const where = d.k === 'b' ? `${esc(b.c)} wing` : esc(b.t) + (d.p != null ? ` · ${esc(b.p[d.p])}` : '');
  const nl = d.k === 'b' ? (m.books[d.b + 1]?.d ?? m.docs.length) - b.d - 1 : 0;
  const facts = d.k === 'b' ? `<span class="search-facts">${nl} letters</span>` : `<span class="search-facts">${d.m} min${d.x ? ' · exercise' : ''}</span>`;
  return `<a class="search-result${d.k === 'b' ? ' is-book' : ''}" href="${E.href(d)}" data-doc="${d.i}" style="--acc:${esc(b.a)}" role="option">
    <div class="search-result-book"><i class="search-dot"></i>${where}${facts}</div>
    <div class="search-result-title">${mark(d.t)}</div>
    <div class="search-result-snippet"></div></a>`;
}

/* Abstracts first (one small file per book), then, for the first few, the sentence that best answers the query. */
function fill(els, terms) {
  const my = seq, m = E.catalogue();
  els.forEach((el) => { const d = m.docs[+el.dataset.doc]; E.gist(d).then((g) => { const s = el.querySelector('.search-result-snippet'); if (!s.dataset.best) s.innerHTML = mark(g); }); });
  if (!terms.length) return;
  setTimeout(() => {
    if (my !== seq) return;
    const seenBooks = new Set();
    for (const el of els.slice(0, 8)) {
      const d = m.docs[+el.dataset.doc]; if (d.k !== 'l') continue;
      if (!seenBooks.has(d.b) && seenBooks.size >= 3) continue; seenBooks.add(d.b);
      E.snippet(d, terms).then((s) => { if (s && my === seq) { const n = el.querySelector('.search-result-snippet'); n.dataset.best = 1; n.innerHTML = mark(s); } });
    }
  }, 250);
}

function mark(text) {
  let html = esc(text); const q = last?.q; if (!q) return html;
  const ws = q.groups.map((g) => g.w).filter((w) => w.length > 1).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!ws.length) return html;
  return html.replace(new RegExp(`\\b(${ws.join('|')})\\w*`, 'gi'), '<mark>$&</mark>');
}

function move(dir, items) {
  if (!items.length) return;
  items.forEach((el) => el.classList.remove('focused'));
  focusIdx = Math.max(0, Math.min(items.length - 1, focusIdx + dir));
  items[focusIdx].classList.add('focused'); items[focusIdx].scrollIntoView({ block: 'nearest' });
}

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); toggle(); return; }
  if (e.key === '/' && !e.target.closest('input, textarea, [contenteditable]')) { e.preventDefault(); open(); }
});
document.addEventListener('click', (e) => { const t = e.target.closest('[data-search-open]'); if (t) { e.preventDefault(); open(t.dataset.searchOpen || ''); } });
const q0 = new URLSearchParams(location.search).get('q');
if (q0) open(q0);
