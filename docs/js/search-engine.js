/* The search engine: reads the catalogue built by tools/search.mjs and answers queries on the device.
   load()            the catalogue (meta.json, ~70 KB gzipped), once
   query(text, opt)  ranked documents: BM25 over the drawers the query needs, times the Markov prior
   gist(doc)         a card's abstract (g/<book>.json, fetched per book on display)
   snippet(doc, q)   the best sentence for this query, from the book itself (fetched; the service worker keeps it)
   rankBooks(text)   the shelf's order for a query: each book scored by its card and its three best letters */
import { fold, stem, words } from './search-terms.js';

const BASE = new URL('../search/', import.meta.url);
const K1 = 1.2, B = 0.75, PRIOR = 0.35;
const INTENT = new Set('learn learning understand understanding intro introduction tutorial guide basics beginner beginners explain explained teach work works working'.split(' '));
let meta, metaP; const drawers = new Map(), gists = new Map(), books = new Map();

export function load() {
  return metaP ||= fetch(new URL('meta.json', BASE)).then((r) => { if (!r.ok) throw new Error('search index ' + r.status); return r.json(); })
    .then((m) => { meta = m; m.docs.forEach((d, i) => { d.i = i; }); return m; })
    .catch((e) => { metaP = null; throw e; });
}
export const catalogue = () => meta;
const drawer = (k) => {
  if (!meta.shards.includes(k)) return Promise.resolve({});
  if (!drawers.has(k)) drawers.set(k, fetch(new URL(`t/${k}.json`, BASE)).then((r) => r.json()).catch(() => { drawers.delete(k); return {}; }));
  return drawers.get(k);
};
function postings(s) { // "doc.tf,doc.tf" with doc as a base-36 delta
  const out = []; let d = 0;
  for (const p of s.split(',')) { const [a, f] = p.split('.'); d += parseInt(a, 36); out.push([d, parseInt(f, 36)]); }
  return out;
}

/* Damerau-free edit distance, capped: a typo is one or two keys from the word meant. */
function near(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); best = Math.min(best, cur[j]); }
    if (best > max) return false; prev = cur;
  }
  return prev[b.length] <= max;
}

/* The query language, small on purpose: words; "quoted words" must all appear; -word must not;
   in:rust (a book id or a word of its title); wing:finance. The last word, still being typed, is a prefix. */
export function parse(text) {
  const q = { groups: [], must: [], not: [], books: [], wings: [], raw: text };
  const live = !/\s$/.test(text);
  const toks = [...text.matchAll(/(-?)"([^"]*)"?|(\S+)/g)];
  toks.forEach((m, i) => {
    if (m[2] != null) { for (const w of words(m[2])) { q.groups.push({ w, prefix: false }); q.must.push(q.groups.length - 1); } return; }
    let t = m[3]; const op = t.match(/^(in|book|wing):(.+)$/i);
    if (op) { (op[1].toLowerCase() === 'wing' ? q.wings : q.books).push(fold(op[2])); return; }
    const neg = t.startsWith('-') && t.length > 1; if (neg) t = t.slice(1);
    for (const w of words(t)) neg ? q.not.push(w) : q.groups.push({ w, prefix: live && i === toks.length - 1 });
  });
  // "learn rust", "how do transistors work": words of intent say what the reader wants, not what the letter is about
  const kept = q.groups.filter((g, i) => g.prefix || q.must.includes(i) || !INTENT.has(g.w));
  if (kept.length && kept.length < q.groups.length) { q.must = q.must.map((i) => kept.indexOf(q.groups[i])); q.groups = kept; }
  return q;
}

async function expand(g) { // a query word → the index terms it stands for, each with a weight
  const s = stem(g.w), k = s.slice(0, 2), dr = await drawer(k);
  const found = [];
  if (dr[s]) found.push([s, 1]);
  // a word still being typed stands for its completions, the nearer in length the stronger ("sor" → sort before sortingtheater)
  if (g.prefix && g.w.length >= 2) for (const t in dr) {
    if (t === s || t.includes('_')) continue;
    if (t.startsWith(g.w.length > s.length ? s : g.w)) found.push([t, 0.8 * Math.sqrt(g.w.length / t.length)]);
    else if (!dr[s] && t.length >= 5 && g.w.startsWith(t) && g.w.length - t.length <= 2) found.push([t, 0.9]); // "lightnin" is on its way to the stem "lightn"
  }
  if (found.length) return { found: found.sort((a, z) => z[1] - a[1] || dr[z[0]].length - dr[a[0]].length).slice(0, 16).map(([t, w]) => [t, w, dr[t]]) };
  if (s.length < 4) return { found: [] };
  const max = s.length > 7 ? 2 : 1; // nothing under that word: the nearest word in the same drawer, the commonest if tied
  let best = null;
  for (const t in dr) if (near(s, t, max) && (!best || dr[t].length > dr[best].length)) best = t;
  return best ? { found: [[best, 0.9, dr[best]]], fixed: best } : { found: [] };
}

export async function query(text, opt = {}) {
  await load();
  const q = parse(text), N = meta.docs.length;
  const bookOk = (b) => (!q.books.length || q.books.some((x) => meta.books[b].id === x || fold(meta.books[b].t).includes(x)))
    && (!q.wings.length || q.wings.some((x) => fold(meta.books[b].c).startsWith(x)))
    && (!opt.book || meta.books[b].id === opt.book);
  const ex = await Promise.all(q.groups.map(expand));
  const score = new Float64Array(N), hits = new Uint8Array(N), seen = new Uint8Array(N);
  const fixes = [];
  ex.forEach((e, gi) => {
    if (e.fixed) fixes.push([q.groups[gi].w, e.fixed]);
    // a word and its completions or correction are one term: their weighted frequencies add, and their rarity is the union's,
    // so a rare completion ("rustdoc") cannot outrank the word itself ("rust")
    const tf = new Float64Array(N); let df = 0;
    for (const [, w, s] of e.found) for (const [d, f] of postings(s)) { if (!tf[d]) df++; tf[d] += w * f; }
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5)), best = new Float64Array(N);
    for (let d = 0; d < N; d++) if (tf[d]) { const L = meta.docs[d].l / meta.avg; best[d] = idf * tf[d] * (K1 + 1) / (tf[d] + K1 * (1 - B + B * L)); }
    for (let d = 0; d < N; d++) if (best[d]) { score[d] += best[d]; hits[d]++; if (q.must.includes(gi)) seen[d]++; }
  });
  // adjacent query words that the index knows as a phrase ("proof of work") add the phrase's own score on top
  for (let i = 1; i < q.groups.length; i++) {
    const a = stem(q.groups[i - 1].w), b = stem(q.groups[i].w), k = a + '_' + b, dr = await drawer(a.slice(0, 2));
    if (!dr[k]) continue;
    const ps = postings(dr[k]), idf = Math.log(1 + (N - ps.length + 0.5) / (ps.length + 0.5));
    for (const [d, f] of ps) { const L = meta.docs[d].l / meta.avg; score[d] += 1.5 * idf * f * (K1 + 1) / (f + K1 * (1 - B + B * L)); }
  }
  const nots = new Set();
  for (const w of q.not) { const dr = await drawer(stem(w).slice(0, 2)); if (dr[stem(w)]) for (const [d] of postings(dr[stem(w)])) nots.add(d); }
  const G = q.groups.length, out = [], phrase = q.groups.length > 1 ? q.groups.map((g) => g.w).join(' ') : '';
  for (let d = 0; d < N; d++) {
    const doc = meta.docs[d];
    if (!bookOk(doc.b) || nots.has(d) || seen[d] < q.must.length) continue;
    if (G && !hits[d]) continue;
    if (!G && !(q.books.length || q.wings.length || opt.book)) continue;
    const coord = G ? (hits[d] / G) ** 2 : 1; // a letter with every word beats one with many of a single word
    const shelf = G && doc.k === 'l' ? hits[meta.books[doc.b].d] / G : 0; // a letter whose whole book is about the query stands on its book
    let s = (G ? score[d] * coord : 1) * (1 + PRIOR * doc.r) * (1 + 0.4 * shelf);
    if (G) { const t = (doc.tw ||= words(doc.t).join(' ')); if (phrase && t.includes(phrase)) s *= 1.6; else if (q.groups.every((g) => t.includes(g.w.slice(0, 4)))) s *= 1.2; } // the title remembered
    if (opt.near != null && doc.b === opt.near) s *= 1.15;
    out.push({ doc, s, all: hits[d] === G });
  }
  out.sort((a, z) => z.s - a.s || a.doc.i - z.doc.i);
  return { q, results: out, fixes, terms: ex.flatMap((e) => e.found.map(([t]) => t)) };
}

export async function rankBooks(text) {
  const { results } = await query(text);
  const by = new Map();
  for (const r of results) { const e = by.get(r.doc.b) || { card: 0, top: [] }; r.doc.k === 'b' ? (e.card = r.s) : e.top.length < 3 && e.top.push(r.s); by.set(r.doc.b, e); }
  return [...by].map(([b, e]) => [meta.books[b].id, e.card + e.top.reduce((a, s) => a + s, 0), e.top.length]).sort((a, z) => z[1] - a[1]);
}

export async function gist(doc) {
  const b = meta.books[doc.b];
  if (!gists.has(b.id)) gists.set(b.id, fetch(new URL(`g/${b.id}.json`, BASE)).then((r) => r.json()).catch(() => { gists.delete(b.id); return []; }));
  return (await gists.get(b.id))[doc.i - b.d] || '';
}

/* The best sentence of a letter for these terms: the one that holds the most of them, earliest if tied. */
export async function snippet(doc, terms) {
  if (doc.k !== 'l' || !terms.length) return '';
  const b = meta.books[doc.b];
  if (!books.has(b.id)) books.set(b.id, fetch(new URL(`../${b.f}`, import.meta.url)).then((r) => r.text()).catch(() => { books.delete(b.id); return ''; }));
  const md = await books.get(b.id); if (!md) return '';
  const head = md.split('\n').findIndex((l) => l.replace(/^#{2,3}\s+/, '').trim() === doc.t && /^#{2,3} /.test(l));
  if (head < 0) return '';
  const body = []; for (const l of md.split('\n').slice(head + 1)) { if (/^#{2,3} (Letter \d+|Part |Epilogue|Preface)/.test(l)) break; body.push(l); }
  const text = body.join(' ').replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ').replace(/[*_`#>]/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ');
  const want = new Set(terms); let best = '', bn = 0;
  for (const s of text.split(/(?<=[.!?])\s+(?=[A-Z"“])/)) {
    const n = new Set(words(s).map(stem).filter((t) => want.has(t))).size;
    if (n > bn) { bn = n; best = s; }
  }
  best = best.replace(/^(My )?dear reader,\s*/i, '');
  return best.length > 240 ? best.slice(0, 240).replace(/\s\S*$/, '') + '…' : best;
}

export const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');
// absolute, so a result opens the reader from any page (the front door, a book's page in books/, the reader)
export const href = (doc) => { const b = meta.books[doc.b].id; return new URL(doc.k === 'b' ? `../read.html?book=${b}` : `../read.html?book=${b}#${slug(doc.t)}`, import.meta.url).href; };
