/* ═══════════════════════════════════════════════
   LEARN — the letters, made to be remembered.

   What the science of learning says works, and what makes learning feel good:
   1. Retrieval beats rereading: pull the idea out of your own head before you look.
   2. Explain it in your own words. Every letter pairs a concept with an analogy
      ("On Ownership and the Deed to a House"), so the question writes itself.
   3. Spacing: see it again after 1, 3, 7, 21 and 60 days, and it stays.
   4. Momentum: the end of a letter says what you finished and what is next, and how long it takes.
   5. Code you can run: the compiler is a patient teacher.

   Everything stays on this device (localStorage, key lv-learn:<book>).
   ═══════════════════════════════════════════════ */
const WPM = 220;
const STEPS = [1, 3, 7, 21, 60];                 // days until the next review, per box
const DAY = 86400000;
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ── reading time ─────────────────────────────── */
export function minutes(lines) {
  const text = lines.join(' ').replace(/```[\s\S]*?```/g, ' ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
  return Math.max(2, Math.round(text.split(/\s+/).filter(Boolean).length / WPM));
}

/* ── the question, from the letter's own title ──
   "Letter 1: On Ownership and the Deed to a House" → concept "ownership", analogy "the deed to a house" */
export function question(title) {
  const t = title.replace(/^Letter\s+\d+:\s*/i, '').replace(/^On\s+/i, '').trim();
  const lower = (s) => s.replace(/^(The|A|An)\b/, (w) => w.toLowerCase());
  const [head] = t.split(/\s+[—–-]\s+/);
  const m = head.match(/^(.+?)\s+and\s+(the\s+.+)$/i);
  if (m && !/ and the /i.test(m[1]) && !t.includes(' — ')) {
    // the second half is sometimes an analogy (the Deed to a House), sometimes a partner idea (the Electron):
    // one question serves both
    const x = lower(m[1].replace(/,\s*$/, '').replace(/,\s*([^,]+)$/, ' and $1')), y = lower(m[2]);
    return { ask: `Explain <b>${esc(x)}</b> in your own words. Where does <b>${esc(y)}</b> come in?`, plain: `Explain ${x} in your own words. Where does ${y} come in?` };
  }
  return { ask: `In two or three sentences of your own, what is <b>${esc(lower(head))}</b>, and why does it matter?`, plain: `What is ${lower(head)}, and why does it matter?` };
}

/* ── the letter's own closing words, to compare with yours ── */
function closing(article) {
  const ps = [...article.querySelectorAll(':scope > p')].filter((p) => p.textContent.trim().length > 80);
  const last = ps.slice(-1), use = last[0] && last[0].textContent.length < 160 ? ps.slice(-2) : last;   // the summing-up, not a page of it
  return use.map((p) => `<p>${p.innerHTML}</p>`).join('');
}

/* ── memory ───────────────────────────────────── */
const KEY = (book) => `lv-learn:${book}`;
const load = (book) => { try { return JSON.parse(localStorage.getItem(KEY(book)) || '{}'); } catch { return {}; } };
const save = (book, s) => { try { localStorage.setItem(KEY(book), JSON.stringify(s)); } catch {} };
function streak() {
  let days; try { days = JSON.parse(localStorage.getItem('lv-learn-days') || '[]'); } catch { days = []; }
  const set = new Set(days); let n = 0;
  for (let d = new Date(); set.has(d.toISOString().slice(0, 10)); d = new Date(d - DAY)) n++;
  return n;
}
function markDay() {
  let days; try { days = JSON.parse(localStorage.getItem('lv-learn-days') || '[]'); } catch { days = []; }
  const today = new Date().toISOString().slice(0, 10);
  if (!days.includes(today)) { days.push(today); localStorage.setItem('lv-learn-days', JSON.stringify(days.slice(-400))); }
}
export function dueCount(book) {
  const s = load(book), now = Date.now();
  return Object.values(s).filter((x) => x.text && x.due && x.due <= now).length;
}

/* ── the end of a letter ──────────────────────── */
export function endCard(ch, next, i) {
  const q = question(ch.title);
  return `<section class="letter-end" data-ch="${ch.id}" data-i="${i}" aria-label="End of ${esc(ch.title)}">
    <p class="le-done"><span class="le-star" aria-hidden="true"></span>${esc(ch.title.split(':')[0])} &middot; finished</p>
    <div class="le-recall">
      <p class="le-kicker">Before you turn the page</p>
      <p class="le-q">${q.ask}</p>
      <textarea class="le-text" rows="3" placeholder="In your own words. Nobody sees this but you." aria-label="${esc(q.plain)}"></textarea>
      <div class="le-actions">
        <button class="le-keep" type="button">Keep it</button>
        <button class="le-peek" type="button">How the letter put it</button>
        <span class="le-note" aria-live="polite"></span>
      </div>
      <div class="le-key" hidden></div>
    </div>
    ${next ? `<a class="le-next" href="#${next.id}" data-target="${next.id}">
      <small>Next &middot; ${next.minutes} min</small><b>${esc(next.title)}</b><span aria-hidden="true">&rarr;</span></a>` : ''}
  </section>`;
}

/* ── wiring: keep, peek, finish, next, review ─── */
export function wire(content, chapters, book, { go }) {
  const state = load(book);
  content.querySelectorAll('.letter-end').forEach((card) => {
    const id = card.dataset.ch, box = card.querySelector('.le-text'), note = card.querySelector('.le-note');
    if (state[id]?.text) { box.value = state[id].text; card.classList.add('kept'); }
    card.querySelector('.le-keep').addEventListener('click', () => {
      const text = box.value.trim();
      if (!text) { box.focus(); note.textContent = 'A sentence is enough.'; return; }
      const was = state[id] || {};
      state[id] = { ...was, text, at: Date.now(), box: was.box || 0, due: Date.now() + STEPS[0] * DAY, title: chapters[+card.dataset.i]?.title };
      save(book, state); markDay();
      card.classList.add('kept');
      note.textContent = 'Kept. It will come back tomorrow, to stay.';
    });
    card.querySelector('.le-peek').addEventListener('click', () => {
      const key = card.querySelector('.le-key');
      if (key.hidden) key.innerHTML = closing(document.getElementById(id)) || '<p>(This letter closes without a summary.)</p>';
      key.hidden = !key.hidden;
    });
    const next = card.querySelector('.le-next');
    if (next) next.addEventListener('click', (e) => { e.preventDefault(); go(next.dataset.target); });
  });

  // reaching the end of a letter finishes it
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const card = e.target, id = card.dataset.ch;
    card.classList.add('reached');
    if (!state[id]?.finished) { state[id] = { ...(state[id] || {}), finished: Date.now() }; save(book, state); markDay(); }
    const s = streak();
    const done = card.querySelector('.le-done');
    if (s > 1 && !done.dataset.streak) { done.dataset.streak = 1; done.insertAdjacentHTML('beforeend', ` <span class="le-streak">&middot; ${s} days in a row</span>`); }
    io.unobserve(card);
  }), { threshold: 0.35 });
  content.querySelectorAll('.letter-end').forEach((c) => io.observe(c));

  // the letters waiting to be remembered
  const due = dueCount(book);
  if (due) {
    const bar = document.createElement('button');
    bar.className = 'le-review-bar'; bar.type = 'button';
    bar.innerHTML = `<span class="le-star" aria-hidden="true"></span><b>${due} ${due === 1 ? 'letter' : 'letters'} to remember</b><span>about ${Math.max(1, due)} min &middot; Begin</span>`;
    bar.addEventListener('click', () => review(book, chapters));
    content.prepend(bar);
  }
}

/* ── review: explain again from memory, then compare ── */
export function review(book, chapters) {
  const state = load(book), now = Date.now();
  const queue = Object.entries(state).filter(([, x]) => x.text && x.due <= now).sort((a, b) => a[1].due - b[1].due);
  if (!queue.length) return;
  const ov = document.createElement('div');
  ov.className = 'le-review'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Letters to remember');
  document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  let k = 0;
  const close = () => { ov.remove(); document.body.style.overflow = ''; document.querySelector('.le-review-bar')?.remove(); };
  const show = () => {
    if (k >= queue.length) {
      ov.innerHTML = `<div class="le-review-card done"><p class="le-kicker">All remembered</p><p class="le-q">That is the work that makes it stay. They will come back, further apart each time.</p><button class="le-keep" type="button">Back to reading</button></div>`;
      ov.querySelector('button').onclick = close; return;
    }
    const [id, item] = queue[k];
    const title = item.title || chapters.find((c) => c.id === id)?.title || id;
    const q = question(title);
    ov.innerHTML = `<div class="le-review-card">
      <button class="le-close" type="button" aria-label="Close">&times;</button>
      <p class="le-kicker">${k + 1} of ${queue.length} &middot; ${esc(title)}</p>
      <p class="le-q">${q.ask}</p>
      <textarea class="le-text" rows="4" placeholder="From memory first. Then compare."></textarea>
      <div class="le-actions"><button class="le-keep le-reveal" type="button">Compare with what I wrote</button></div>
      <div class="le-then" hidden>
        <p class="le-kicker">What you wrote ${new Date(item.at).toLocaleDateString('en', { month: 'short', day: 'numeric' })}</p>
        <blockquote>${esc(item.text)}</blockquote>
        <div class="le-actions"><button class="le-keep le-clear" type="button">Clear to me</button><button class="le-peek le-fuzzy" type="button">Still fuzzy</button><a class="le-peek" href="#${id}">Reread the letter</a></div>
      </div></div>`;
    ov.querySelector('.le-close').onclick = close;
    ov.querySelector('.le-reveal').onclick = () => { ov.querySelector('.le-then').hidden = false; ov.querySelector('.le-reveal').hidden = true; };
    const grade = (clear) => {
      const s = load(book), x = s[id];
      const again = ov.querySelector('.le-text').value.trim();
      x.box = clear ? Math.min((x.box || 0) + 1, STEPS.length - 1) : 0;
      x.due = Date.now() + STEPS[x.box] * DAY;
      if (again && clear) { x.text = again; x.at = Date.now(); }   // your newer, clearer words replace the old
      s[id] = x; save(book, s); markDay(); k++; show();
    };
    ov.querySelector('.le-clear').onclick = () => grade(true);
    ov.querySelector('.le-fuzzy').onclick = () => grade(false);
    ov.querySelector('a[href^="#"]').onclick = (e) => { e.preventDefault(); close(); location.hash = id; };
    ov.querySelector('.le-text').focus();
  };
  ov.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  show();
}

/* ── code you can run ─────────────────────────── */
export function runnable(content) {
  content.querySelectorAll('pre > code.language-rust').forEach((code) => {
    const src = code.textContent;
    const prog = /\bfn\s+main\s*\(/.test(src) ? src : `fn main() {\n${src.replace(/^/gm, '    ')}\n}`;
    const a = document.createElement('a');
    a.className = 'code-run';
    a.textContent = 'run ↗';
    a.target = '_blank'; a.rel = 'noopener';
    a.title = 'Open in the Rust Playground and run it';
    a.href = `https://play.rust-lang.org/?version=stable&mode=debug&edition=2021&code=${encodeURIComponent(prog)}`;
    code.parentElement.appendChild(a);
  });
}
