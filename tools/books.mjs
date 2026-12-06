// One page per book, from docs/books/manifest.json and each book's markdown:
//   node tools/books.mjs        writes docs/books/<id>.html, the home page's static list of books,
//                               then runs tools/seo.mjs (heads, sitemap, llms.txt, lastmod) and tools/search.mjs (the search index)
// Why static pages: link previews (WhatsApp) and most crawlers never run JavaScript, so read.html?book=x
// looked like one empty page to them. Each book page carries its own share card, contents and opening text.
// Share-card pictures: sh tools/og/build.sh (slower; needs Chrome).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { coverHTML, headline, plainTopic, WINGS } from '../docs/js/book.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(ROOT, 'docs');
const manifest = JSON.parse(readFileSync(join(DOCS, 'books/manifest.json'), 'utf8'));
const byId = Object.fromEntries(manifest.books.map((b) => [b.id, b]));
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* The reader's own parser contract (js/reader.js parseTreatise): same chapters, same anchor ids. */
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

/* Plain prose from markdown: no code, figures, tables, lists or headings; inline marks removed. */
const inline = (s) => esc(s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/__([^_]+)__/g, '$1')
  .replace(/(^|\W)[*_]([^*_]+)[*_](?=\W|$)/g, '$1$2').replace(/<[^>]+>/g, '')).trim();
function opening(ch, limit = 1100) {
  const paras = []; let buf = [], fence = false, html = 0, len = 0;
  const flush = () => { const t = buf.join(' ').trim(); buf = []; if (t) { paras.push(inline(t)); len += t.length; } };
  for (const line of ch.lines) {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; flush(); continue; }
    if (fence) continue;
    if (/^\s*<(figure|svg|div|table|pre|details)\b/i.test(line)) html++;
    if (/^\s*<\/(figure|svg|div|table|pre|details)>/i.test(line)) { html = Math.max(0, html - 1); continue; }
    if (html) continue;
    if (!line.trim() || /^\s*([#>|]|[-*+] |\d+\. |---|<)/.test(line)) { flush(); if (len > limit) break; continue; }
    buf.push(line.trim());
  }
  flush();
  return paras.filter((p) => p.length > 1);
}

function readingTime(md) {
  const words = md.replace(/```[\s\S]*?```/g, ' ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const min = Math.round(words / 230);
  return min < 90 ? `about ${Math.max(5, Math.round(min / 5) * 5)} minutes` : `about ${Math.round(min / 60)} hours`;
}

const NAV = `<nav class="site-nav" aria-label="Site navigation">
  <a class="site-nav-brand" href="../">◈ LETTERVERSE</a>
  <button class="nav-search" type="button" data-search-open aria-label="Search every letter (press /)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg><span>Search</span><kbd>/</kbd></button>
  <a class="site-nav-link" href="../#library">Library</a>
  <a class="site-nav-link" href="../community.html">Community</a>
</nav>`;

function page(b) {
  const md = readFileSync(join(DOCS, b.file), 'utf8');
  const chs = chapters(md);
  const first = chs.find((c) => /^Letter 1\b/.test(c.title)) || chs.find((c) => !/^Preface/.test(c.title)) || chs[0];
  const begin = `../read.html?book=${b.id}${chs[0] ? `#${chs[0].id}` : ''}`;
  const parts = []; for (const c of chs) { const k = c.part || ''; if (!parts.length || parts.at(-1).name !== k) parts.push({ name: k, chs: [] }); parts.at(-1).chs.push(c); }
  const next = (b.next || []).map((id) => byId[id]).filter(Boolean);
  const letterCount = chs.filter((c) => /^Letter \d+/.test(c.title)).length || b.letters;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(headline(b))} — The Letterverse</title>
<!-- seo -->
<!-- /seo -->
<meta name="theme-color" content="#0a0a14">
<link rel="icon" href="../icon.svg" type="image/svg+xml">
<link rel="manifest" href="../manifest.webmanifest">
<link rel="stylesheet" href="../css/fonts.css">
<link rel="stylesheet" href="../css/base.css">
<link rel="stylesheet" href="../css/front.css">
<link rel="stylesheet" href="../css/book.css">
<link rel="stylesheet" href="../css/bookpage.css">
<link rel="stylesheet" href="../css/search.css">
</head>
<body style="--a:${esc(b.accent || '#c9a96e')}">
<!-- Written by tools/books.mjs from manifest.json and ${esc(b.file.replace('books/', ''))}. Edit those, not this. -->
${NAV}

<main class="bp">
  <section class="bp-hero">
    <div class="bp-cover">${coverHTML(b)}</div>
    <div class="bp-text">
      <p class="lv-eyebrow">The ${esc(b.category)} wing &middot; The Letterverse</p>
      <h1>${esc(headline(b))}</h1>
      <p class="bp-name">${esc(b.title)}</p>
      <p class="bp-sub">${esc(b.subtitle)}</p>
      <p class="bp-desc">${esc(b.description)}</p>
      <p class="bp-facts"><b>${letterCount}</b> letters <span>&middot;</span> <b>${b.parts}</b> parts <span>&middot;</span> ${readingTime(md)} of reading <span>&middot;</span> free, and reads offline</p>
      <div class="lv-ctas"><a class="lv-btn" href="${esc(begin)}">Begin reading</a><a class="lv-btn-quiet" href="#contents">See the contents &darr;</a></div>
      <p class="bp-manner">${esc(b.manner)}</p>
    </div>
  </section>
${first ? `
  <section class="bp-open" aria-labelledby="bp-open-h">
    <p class="lv-eyebrow">How it begins</p>
    <h2 id="bp-open-h">${esc(first.title)}</h2>
    <div class="bp-paper">
      ${opening(first).map((p) => `<p>${p}</p>`).join('\n      ')}
      <a class="bp-go" href="../read.html?book=${b.id}#${first.id}">Read on &rarr;</a>
    </div>
  </section>` : ''}

  <section class="bp-toc" id="contents" aria-labelledby="bp-toc-h">
    <p class="lv-eyebrow">The contents</p>
    <h2 id="bp-toc-h">Every letter in this book</h2>
    ${parts.map((p) => `<div class="bp-part">
      ${p.name ? `<h3>${esc(p.name)}</h3>` : ''}
      <ol>${p.chs.map((c) => `<li><a href="../read.html?book=${b.id}#${c.id}">${esc(c.title)}</a></li>`).join('')}</ol>
    </div>`).join('\n    ')}
  </section>
${next.length ? `
  <section class="bp-next" aria-labelledby="bp-next-h">
    <p class="lv-eyebrow">Where it leads</p>
    <h2 id="bp-next-h">Read next</h2>
    <div class="bp-next-grid">${next.map((n) => `<a class="bp-next-card" href="${n.id}.html" style="--a:${esc(n.accent)}"><b>${esc(plainTopic(n))}</b><span>${esc(n.title)}</span><small>${n.letters} letters</small></a>`).join('')}</div>
  </section>` : ''}
</main>

<footer class="footer">The Letterverse &middot; <a href="../">the whole library</a> &middot; <a href="https://obiverse.github.io/">made by OBIVERSE</a></footer>

<script type="module" src="../js/theme-global.js"></script>
<script type="module" src="../js/search.js"></script>
<script type="module">
import { tiltCover } from '../js/book.js';
tiltCover(document.querySelector('.bp-hero'));
</script>
</body>
</html>
`;
}

// 1. a page per book
for (const b of manifest.books) writeFileSync(join(DOCS, `books/${b.id}.html`), page(b));
console.log(`wrote docs/books/*.html (${manifest.books.length})`);

// 2. the home page lists every book in plain HTML, for readers and crawlers without JavaScript
const wings = WINGS.map((w) => [w, manifest.books.filter((b) => b.category === w)]).filter(([, bs]) => bs.length);
const list = `<!-- books: written by tools/books.mjs -->
<section class="lv-index" aria-labelledby="lv-index-h">
  <h2 class="lv-h2" id="lv-index-h">Every book, by wing</h2>
  <div class="lv-index-grid">
${wings.map(([w, bs]) => `    <div><h3>${esc(w)}</h3><ul>${bs.map((b) => `<li><a href="books/${b.id}.html">${esc(plainTopic(b))}</a></li>`).join('')}</ul></div>`).join('\n')}
  </div>
</section>
<!-- /books -->`;
const homeFile = join(DOCS, 'index.html');
let home = readFileSync(homeFile, 'utf8');
home = /<!-- books: [\s\S]*?<!-- \/books -->/.test(home)
  ? home.replace(/<!-- books: [\s\S]*?<!-- \/books -->/, () => list)
  : home.replace('<footer class="footer">', () => `${list}\n\n<footer class="footer">`);
writeFileSync(homeFile, home);
console.log('wrote docs/index.html (the list of books)');

// 3. heads, sitemap, llms.txt, lastmod
execFileSync('node', [join(ROOT, 'tools/seo.mjs'), join(DOCS, 'seo.config.mjs')], { stdio: 'inherit' });
execFileSync('node', [join(ROOT, 'tools/search.mjs')], { stdio: 'inherit' });
