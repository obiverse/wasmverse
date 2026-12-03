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

/* ── your turn: exercises that run in the letter ──
   In the markdown:
     ```rust-exercise
     //! task: what to do (may repeat; lines join)
     //! expect: one line of the output it should print (repeat for more lines)
     //! hint: a nudge, shown on request
     fn main() { ... the starting code ... }
     ```
     ```rust-solution          (optional, right after: one way to solve it)
     ```
   Run sends the code to a real compiler: the Rust Playground for ```rust-exercise (the same as "run ↗"),
   codapi's Go sandbox for ```go-exercise (go.dev's playground refuses browsers). Solved when it compiles,
   runs, and prints exactly the expected lines (or, with no expect, simply compiles and runs).
   Your code and what you solved stay on this device (localStorage lv-ex:<book>). */
const COMPILERS = {
  rust: {
    name: 'the Rust Playground',
    request: (code) => ['https://play.rust-lang.org/execute', { channel: 'stable', mode: 'debug', edition: '2021', crateType: 'bin', tests: false, backtrace: false, code }],
    result: (res) => ({ ok: !!res.success, stdout: res.stdout || '',
      errs: (res.stderr || '').split('\n').filter((l) => !/^\s*(Compiling|Finished|Running) /.test(l)).join('\n').trim() || res.exitDetail || '' }),
  },
  go: {
    name: "codapi's Go sandbox",
    request: (code) => ['https://api.codapi.org/v1/exec', { sandbox: 'go', command: 'run', files: { '': code } }],
    result: (res) => ({ ok: !!res.ok, stdout: res.stdout || '',
      errs: (res.stderr || '').split('\n').filter((l) => !/^# sandbox$|run\.sh: .*not found/.test(l)).join('\n').replace(/\s*\(exit status \d+\)\s*$/, '').trim() }),
  },
};
const EXKEY = (book) => `lv-ex:${book}`;
const exLoad = (book) => { try { return JSON.parse(localStorage.getItem(EXKEY(book)) || '{}'); } catch { return {}; } };
const exSave = (book, s) => { try { localStorage.setItem(EXKEY(book), JSON.stringify(s)); } catch {} };
const norm = (s) => s.replace(/\r/g, '').split('\n').map((l) => l.trimEnd()).join('\n').trim();

/* ── your turn, away from the page: a task to do with Claude (or anywhere), and a checklist of what done looks like ──
     ```claude-exercise
     //! task: what to go and do
     //! check: one thing that must be true when it is done (repeat)
     //! hint: a nudge, shown on request
     ```
   No compiler can see the reader's conversation, so the checklist is the compiler, and honesty is the reader's.
   Solved when every line is ticked. Ticks stay on this device, in the same store as the code exercises. */
export function tasks(content, book) {
  const store = exLoad(book);
  const counts = {};
  content.querySelectorAll('pre > code.language-claude-exercise').forEach((code) => {
    const pre = code.parentElement, art = pre.closest('.chapter');
    const ch = art?.id || 'x'; counts[ch] = (counts[ch] || 0) + 1;
    const id = `${ch}:t${counts[ch]}`;
    const task = [], check = [], hint = [];
    code.textContent.replace(/\n$/, '').split('\n').forEach((l) => {
      const m = l.match(/^\/\/!\s*(task|check|hint):\s?(.*)$/);
      if (m) ({ task, check, hint })[m[1]].push(m[2]);
    });
    const rich = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
    const ticks = store[id]?.checks || [];
    const el = document.createElement('section');
    el.className = 'ex ex-task-only'; el.dataset.ex = id;
    el.setAttribute('aria-label', 'Exercise');
    el.innerHTML = `<p class="ex-kicker"><span class="ex-dot" aria-hidden="true"></span>Your turn</p>
      <p class="ex-task">${rich(task.join(' '))}</p>
      <ul class="ex-checks">${check.map((c, i) => `<li><label><input type="checkbox" ${ticks[i] ? 'checked' : ''}><span>${rich(c)}</span></label></li>`).join('')}</ul>
      <div class="ex-actions">
        ${hint.length ? '<button class="ex-btn ex-hint" type="button">A hint</button>' : ''}
        <button class="ex-btn ex-reset" type="button">Start over</button>
      </div>
      <p class="ex-hint-text" hidden>${rich(hint.join(' '))}</p>
      <p class="ex-small">Done when every line is true. Nobody checks this but you, which is the point.</p>`;
    pre.replaceWith(el);
    const boxes = [...el.querySelectorAll('input[type=checkbox]')];
    const settle = () => {
      const checks = boxes.map((b) => b.checked), all = checks.length > 0 && checks.every(Boolean);
      const was = store[id]?.solved;
      store[id] = { ...(store[id] || {}), checks, solved: all ? (was || Date.now()) : 0 };
      exSave(book, store); el.classList.toggle('solved', all);
    };
    if (ticks.length && ticks.every(Boolean) && ticks.length === boxes.length) el.classList.add('solved');
    boxes.forEach((b) => b.addEventListener('change', settle));
    el.querySelector('.ex-hint')?.addEventListener('click', (e) => { const h = el.querySelector('.ex-hint-text'); h.hidden = !h.hidden; e.target.textContent = h.hidden ? 'A hint' : 'Hide the hint'; });
    el.querySelector('.ex-reset').addEventListener('click', () => { boxes.forEach((b) => { b.checked = false; }); settle(); });
  });
}

export function exercises(content, book) {
  tasks(content, book);
  const store = exLoad(book);
  const counts = {};
  content.querySelectorAll('pre > code.language-rust-exercise, pre > code.language-go-exercise').forEach((code) => {
    const lang = code.className.match(/language-(\w+)-exercise/)[1], compiler = COMPILERS[lang];
    const pre = code.parentElement, art = pre.closest('.chapter');
    const ch = art?.id || 'x'; counts[ch] = (counts[ch] || 0) + 1;
    const id = `${ch}:${counts[ch]}`;
    const task = [], expect = [], hint = [], body = [];
    code.textContent.replace(/\n$/, '').split('\n').forEach((l) => {
      const m = l.match(/^\/\/!\s*(task|expect|hint):\s?(.*)$/);
      if (m) ({ task, expect, hint })[m[1]].push(m[2]); else body.push(l);
    });
    while (body.length && !body[0].trim()) body.shift();
    const starter = body.join('\n');
    const solPre = pre.nextElementSibling?.matches('pre') && pre.nextElementSibling.querySelector(`code.language-${lang}-solution`) ? pre.nextElementSibling : null;
    const solution = solPre ? solPre.textContent.replace(/\n$/, '') : '';
    solPre?.remove();
    const want = expect.length ? expect.join('\n') : null;

    const el = document.createElement('section');
    el.className = 'ex'; el.dataset.ex = id;
    el.setAttribute('aria-label', 'Exercise');
    el.innerHTML = `<p class="ex-kicker"><span class="ex-dot" aria-hidden="true"></span>Your turn</p>
      <p class="ex-task">${esc(task.join(' ')).replace(/`([^`]+)`/g, '<code>$1</code>')}</p>
      ${want ? `<details class="ex-want"><summary>It should print</summary><pre>${esc(want)}</pre></details>` : ''}
      <textarea class="ex-code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Your code"></textarea>
      <div class="ex-actions">
        <button class="ex-run" type="button">Run <kbd>${/Mac|iP/.test(navigator.platform) ? '⌘' : 'Ctrl'}↵</kbd></button>
        ${hint.length ? '<button class="ex-btn ex-hint" type="button">A hint</button>' : ''}
        ${solution ? '<button class="ex-btn ex-sol" type="button">One solution</button>' : ''}
        <button class="ex-btn ex-reset" type="button">Start over</button>
      </div>
      <p class="ex-hint-text" hidden>${esc(hint.join(' ')).replace(/`([^`]+)`/g, '<code>$1</code>')}</p>
      <div class="ex-out" aria-live="polite" hidden></div>
      <p class="ex-small">Runs on ${compiler.name}. Your code stays on this device.</p>`;
    pre.replaceWith(el);

    const ta = el.querySelector('.ex-code'), out = el.querySelector('.ex-out'), run = el.querySelector('.ex-run');
    const fit = () => { ta.rows = Math.max(4, ta.value.split('\n').length + 1); };
    const keep = (patch) => { store[id] = { ...(store[id] || {}), ...patch }; exSave(book, store); };
    ta.value = store[id]?.code ?? starter; fit();
    if (store[id]?.solved) el.classList.add('solved');
    let t; ta.addEventListener('input', () => { fit(); clearTimeout(t); t = setTimeout(() => keep({ code: ta.value }), 400); });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); go(); return; }
      if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); document.execCommand('insertText', false, '    '); }
    });
    const show = (cls, html) => { out.hidden = false; out.className = `ex-out ${cls}`; out.innerHTML = html; };

    async function go() {
      keep({ code: ta.value });
      run.disabled = true; el.classList.add('running');
      show('wait', '<p>Compiling…</p>');
      try {
        const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 30000);
        const [url, payload] = compiler.request(ta.value);
        const r = await fetch(url, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        clearTimeout(timer);
        if (!r.ok) throw new Error(r.status);
        const res = compiler.result(await r.json());
        const { errs, stdout } = res;
        if (!res.ok && !stdout) {
          show('err', `<p><b>The compiler has a note for you.</b> Read it slowly: it usually says exactly what is wrong, and where.</p><pre>${esc(errs || 'It did not run.')}</pre>`);
        } else if (!res.ok) {
          show('err', `<p><b>It compiled, then stopped.</b></p><pre>${esc(stdout)}\n${esc(errs)}</pre>`);
        } else if (want !== null && norm(stdout) !== norm(want)) {
          show('off', `<p><b>It runs. Not quite the output yet.</b></p><div class="ex-cmp"><div><small>It printed</small><pre>${esc(stdout) || '(nothing)'}</pre></div><div><small>It should print</small><pre>${esc(want)}</pre></div></div>`);
        } else {
          const first = !store[id]?.solved;
          keep({ solved: Date.now() }); el.classList.add('solved');
          show('ok', `<p><b>Solved.</b> ${first ? 'The compiler agrees with you, and it does not flatter.' : 'Still true.'}</p>${stdout ? `<pre>${esc(stdout)}</pre>` : ''}`);
        }
      } catch (e) {
        show('err', `<p>${navigator.onLine === false || e.name === 'TypeError' ? `The compiler lives on ${compiler.name}, and this needs a connection. Your code is kept here; run it when you are back online.` : 'The compiler did not answer in time. Try again in a moment.'}</p>`);
      } finally { run.disabled = false; el.classList.remove('running'); }
    }
    run.addEventListener('click', go);
    el.querySelector('.ex-hint')?.addEventListener('click', (e) => { const h = el.querySelector('.ex-hint-text'); h.hidden = !h.hidden; e.target.textContent = h.hidden ? 'A hint' : 'Hide the hint'; });
    el.querySelector('.ex-sol')?.addEventListener('click', () => {
      if (ta.value !== solution && ta.value !== starter && !confirm('Replace your code with one solution? (Trying first is where the learning is.)')) return;
      ta.value = solution; fit(); keep({ code: ta.value }); ta.focus();
    });
    el.querySelector('.ex-reset').addEventListener('click', () => {
      if (ta.value !== starter && !confirm('Start over from the original code?')) return;
      ta.value = starter; fit(); keep({ code: starter }); out.hidden = true;
    });
  });
}
