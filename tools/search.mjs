// The library's search index, built once here so a reader's device never has to read 11 MB to answer a query.
//   node tools/search.mjs           writes docs/search/ (run by tools/books.mjs)
//   node tools/search.mjs --check   exits 1 if docs/search/ is stale
//
// First principles, the card catalogue:
//   docs/search/meta.json   one card per document (a book's overview, or one letter): title, book, part, minutes,
//                           exercise, its Markov centrality, and the letters it sends the reader to.
//   docs/search/g/<id>.json each card's abstract (a letter's opening line), one file per book, fetched on display.
//   docs/search/t/<xx>.json the drawers: every term, under its first two letters, with its postings list
//                           (which documents hold it, how strongly). A query opens only the drawers it needs.
// Ranking (docs/js/search.js): BM25 over these postings, times a prior from a Markov chain, the stationary
// distribution of a reader who walks the library: on to the next letter, along a cross-reference
// ("Letters on the Rhetoric of Clarity", "Letter 12"), to a book the manifest says comes next, or anywhere at all.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { terms } from '../docs/js/search-terms.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(ROOT, 'docs'), OUT = join(DOCS, 'search');
const manifest = JSON.parse(readFileSync(join(DOCS, 'books/manifest.json'), 'utf8'));
const W_TITLE = 4, W_PART = 2, WPM = 230;

/* The reader's parser contract (js/reader.js): same chapters, same anchor ids. */
function chapters(md) {
  const out = []; let cur = null, part = '', fence = false;
  for (const line of md.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; if (cur) cur.lines.push(line); continue; }
    if (!fence && /^## Part \w+:/.test(line)) part = line.replace(/^## /, '').trim();
    if (!fence && (/^### Letter \d+/.test(line) || /^## Preface/.test(line) || /^## Epilogue/.test(line))) {
      if (cur) out.push(cur);
      const title = line.replace(/^#{2,3}\s+/, '').trim();
      cur = { title, id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, ''), part, lines: [] };
    } else if (cur) cur.lines.push(line);
  }
  if (cur) out.push(cur);
  return out;
}
const plain = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*_>#|]/g, ' ').replace(/\/\/! (task|check|hint|expect):/g, ' ');
function gist(lines) { // the letter's first real sentence or two: what the card says when the query gives no better line
  let fence = false;
  for (const l of lines) {
    if (/^\s*(```|~~~)/.test(l)) { fence = !fence; continue; }
    const t = plain(l).replace(/\s+/g, ' ').trim().replace(/^(My )?dear reader,\s*/i, '');
    if (fence || !t || /^Dear Reader,?$/.test(t) || /^[-=]{3,}$/.test(t) || /^\d+\.|^- /.test(l.trim())) continue;
    return t.length > 190 ? t.slice(0, 190).replace(/\s\S*$/, '') + '…' : t;
  }
  return '';
}

const docs = [], post = new Map(), pairs = new Map(); // term → Map(doc → weighted tf); word pair → the same
const bump = (map, k, d, w) => { let m = map.get(k); if (!m) map.set(k, m = new Map()); m.set(d, (m.get(d) || 0) + w); };
const add = (d, text, w) => {
  for (const line of text.split(/[.!?;:\n]+/)) { // pairs never cross a sentence
    const ts = terms(line);
    ts.forEach((t, i) => { bump(post, t, d, w); if (i) bump(pairs, ts[i - 1] + '_' + t, d, w); });
  }
};
const titleToBook = [], letterIdx = [], parts = [], gists = []; // graph, and what each book's cards share
for (const [bi, b] of manifest.books.entries()) {
  const md = readFileSync(join(DOCS, b.file), 'utf8'), chs = chapters(md);
  const d0 = docs.length, ps = [], gs = [b.description || b.subtitle || ''];
  docs.push({ b: bi, k: 'b', t: b.title, l: 0 });
  const head = [b.title, b.topic, b.headline, b.category].filter(Boolean).join(' ');
  const over = [b.subtitle, b.description].join(' '); // its letters speak for themselves; a card is only what the book says it is
  add(d0, head, W_TITLE); add(d0, over, 1);
  docs[d0].l = W_TITLE * terms(head).length + terms(over).length; // its true length, so a card does not win on brevity
  titleToBook.push([b.title.replace(/^Letters on (the )?/, '').toLowerCase(), bi]);
  const ids = [];
  for (const c of chs) {
    const d = docs.length, body = c.lines.join('\n'), words = plain(body).split(/\s+/).filter(Boolean).length;
    const ex = /```\w+-exercise/.test(body) ? 1 : 0;
    const part = c.part.replace(/^Part \w+: /, ''); if (part && !ps.includes(part)) ps.push(part);
    docs.push({ b: bi, k: 'l', t: c.title, p: ps.indexOf(part), m: Math.max(1, Math.round(words / WPM)), x: ex, l: 0, body });
    gs.push(gist(c.lines));
    const tt = terms(c.title.replace(/^Letter \d+: /, '')).length, pt = terms(c.part).length, bt = terms(plain(body)).length;
    add(d, c.title.replace(/^Letter \d+: /, ''), W_TITLE); add(d, c.part.replace(/^Part \w+: /, ''), W_PART); add(d, plain(body), 1);
    docs[d].l = W_TITLE * tt + W_PART * pt + bt;
    ids.push(d);
  }
  letterIdx.push({ d0, ids }); parts.push(ps); gists.push(gs);
}

/* The Markov chain: a reader at a letter goes on to the next (weight 2) or follows a cross-reference (weight 1 each),
   and with probability 0.15 jumps anywhere at all. A book's card leads into its first letter. Power iteration to the stationary π. */
const N = docs.length, out = Array.from({ length: N }, () => new Map());
const link = (a, c, w) => { if (a !== c) out[a].set(c, (out[a].get(c) || 0) + w); };
const named = titleToBook.sort((a, z) => z[0].length - a[0].length);
for (const [bi, { d0, ids }] of letterIdx.entries()) {
  link(d0, ids[0], 1);
  for (const nx of manifest.books[bi].next || []) { const j = manifest.books.findIndex((x) => x.id === nx); if (j >= 0) link(ids[ids.length - 1], letterIdx[j].d0, 0.5); }
  ids.forEach((d, i) => {
    if (ids[i + 1] != null) link(d, ids[i + 1], 2);
    const body = docs[d].body;
    for (const m of body.matchAll(/Letters? on (the )?([A-Z][\w'’-]*(?: [A-Z][\w'’-]*| of| and| the){0,5})/g)) {
      const name = m[2].toLowerCase(); const hit = named.find(([t]) => name.startsWith(t));
      if (hit && hit[1] !== bi) link(d, letterIdx[hit[1]].d0, 1);
    }
    for (const m of body.matchAll(/\bLetters? (\d{1,3})\b/g)) { const j = ids.find((x) => docs[x].t.startsWith(`Letter ${m[1]}:`)); if (j != null) link(d, j, 1); }
  });
}
let pi = new Float64Array(N).fill(1 / N);
for (let it = 0; it < 60; it++) {
  const nx = new Float64Array(N).fill(0.15 / N); let dangling = 0;
  for (let a = 0; a < N; a++) {
    const tot = [...out[a].values()].reduce((s, w) => s + w, 0);
    if (!tot) { dangling += pi[a]; continue; }
    for (const [c, w] of out[a]) nx[c] += 0.85 * pi[a] * w / tot;
  }
  for (let a = 0; a < N; a++) nx[a] += 0.85 * dangling / N;
  pi = nx;
}
const pmax = Math.max(...pi);
docs.forEach((d, i) => {
  d.r = +(pi[i] / pmax).toFixed(4);
  const next = docs[i + 1]?.k === 'l' && docs[i + 1].b === d.b ? i + 1 : -1; // "where this letter sends you", beyond the obvious next
  d.n = [...out[i]].filter(([c]) => c !== next).sort((a, z) => z[1] - a[1] || pi[z[0]] - pi[a[0]]).slice(0, 3).map(([c]) => c);
  delete d.body;
});

/* Phrases, found by the word-level Markov chain: a pair is a phrase when the chance of the second word after the first,
   P(b | a), is far above its chance anywhere, P(b): pointwise mutual information log2 P(a,b) / P(a)P(b) ≥ 3, seen ≥ 5 times.
   "proof of work", "mobile money", "double entry" become terms of their own, so word order counts where it matters. */
const freq = new Map(); let T = 0;
for (const [t, m] of post) { let c = 0; for (const f of m.values()) c += f; freq.set(t, c); T += c; }
let phrases = 0;
for (const [k, m] of pairs) {
  let c = 0; for (const f of m.values()) c += f;
  if (c < 5) continue;
  const [a, b] = k.split('_');
  if (Math.log2(c * T / (freq.get(a) * freq.get(b))) < 3) continue;
  post.set(k, m); phrases++;
}
pairs.clear();

/* The drawers. Postings: "doc.tf" with doc as a delta from the last, both base 36; sorted so output is stable. */
const avg = docs.reduce((s, d) => s + d.l, 0) / N;
const shards = {};
for (const t of [...post.keys()].sort()) {
  const k = t.slice(0, 2); const ps = [...post.get(t)].sort((a, z) => a[0] - z[0]);
  let last = 0; (shards[k] ||= {})[t] = ps.map(([d, f]) => { const s = (d - last).toString(36) + '.' + f.toString(36); last = d; return s; }).join(',');
}
const books = manifest.books.map((b, i) => ({ id: b.id, t: b.title, c: b.category || 'Other', a: b.accent || '#c9a96e', f: b.file, d: letterIdx[i].d0, p: parts[i] }));
docs.forEach((d) => { if (d.k === 'b') { delete d.p; delete d.m; delete d.x; } if (!d.n.length) delete d.n; if (!d.x) delete d.x; if (d.p === -1) delete d.p; });
const meta = JSON.stringify({ v: 1, avg: +avg.toFixed(1), shards: Object.keys(shards).sort(), books, docs });
// the abstracts: one small file per book, opened only when one of its cards is on screen
const files = { 'meta.json': meta, ...Object.fromEntries(manifest.books.map((b, i) => [`g/${b.id}.json`, JSON.stringify(gists[i])])),
  ...Object.fromEntries(Object.entries(shards).map(([k, v]) => [`t/${k}.json`, JSON.stringify(v)])) };

const hash = (s) => createHash('sha1').update(s).digest('hex');
const have = () => { const m = {}; if (!existsSync(OUT)) return m; for (const f of readdirSync(OUT, { recursive: true })) if (String(f).endsWith('.json')) m[String(f)] = hash(readFileSync(join(OUT, String(f)), 'utf8')); return m; };
const now = have(), want = Object.fromEntries(Object.entries(files).map(([f, s]) => [f, hash(s)]));
const stale = Object.keys(want).filter((f) => now[f] !== want[f]).concat(Object.keys(now).filter((f) => !(f in want)));
if (process.argv.includes('--check')) { if (stale.length) { console.log(`search: ${stale.length} stale files, run  node tools/search.mjs`); process.exit(1); } process.exit(0); }
for (const d of ['t', 'g']) { rmSync(join(OUT, d), { recursive: true, force: true }); mkdirSync(join(OUT, d), { recursive: true }); }
for (const [f, s] of Object.entries(files)) writeFileSync(join(OUT, f), s);
const kb = (n) => (n / 1024).toFixed(0) + ' KB';
const sizes = Object.values(files).map((s) => Buffer.byteLength(s));
console.log(`search: ${N} documents, ${(post.size - phrases).toLocaleString('en')} terms, ${phrases.toLocaleString('en')} phrases, ${Object.keys(shards).length} drawers; meta ${kb(sizes[0])}, largest drawer ${kb(Math.max(...sizes.slice(1 + manifest.books.length)))}, all ${kb(sizes.reduce((a, b) => a + b))}`);
