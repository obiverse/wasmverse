// Check a book's exercises against the real compiler.
//   node tools/exercises.mjs rust            → every ```rust-exercise in docs/books/rust.md
//   node tools/exercises.mjs rust 7 12       → only Letters 7 and 12
//   node tools/exercises.mjs go              → ```go-exercise blocks run on codapi's Go sandbox
// Each exercise must have a ```<lang>-solution right after it. The solution must pass (compiles, runs,
// prints exactly the //! expect lines); the starting code must NOT pass, or there is nothing to learn.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const [book = 'rust', ...only] = process.argv.slice(2);
const md = readFileSync(book.endsWith(".md") ? book : new URL(`../docs/books/${book}.md`, import.meta.url), "utf8");   // a book id, or any .md file
const norm = (s) => s.replace(/\r/g, '').split('\n').map((l) => l.trimEnd()).join('\n').trim();

const found = [];
let letter = '';
const re = /^### (Letter \d+)[^\n]*$|```(rust|go|claude)-exercise\n([\s\S]*?)```\s*(?:```(?:rust|go)-solution\n([\s\S]*?)```)?/gm;
for (let m; (m = re.exec(md));) {
  if (m[1]) { letter = m[1]; continue; }
  if (m[2] === 'claude') {   // a task with a checklist: no compiler, so check the shape (a task, 2+ checks, nothing else)
    const lines = m[3].trim().split('\n'), kinds = lines.map((l) => (l.match(/^\/\/!\s*(task|check|hint):\s?\S/) || [])[1]);
    const problems = [];
    if (!kinds.includes('task')) problems.push('no task');
    if (kinds.filter((k) => k === 'check').length < 2) problems.push('fewer than 2 checks');
    if (kinds.some((k) => !k)) problems.push('a line that is not task/check/hint');
    found.push({ letter, lang: 'claude', problems });
    continue;
  }
  const expect = [], body = [];
  m[3].replace(/\n$/, '').split('\n').forEach((l) => {
    const d = l.match(/^\/\/!\s*(task|expect|hint):\s?(.*)$/);
    if (d) { if (d[1] === 'expect') expect.push(d[2]); } else body.push(l);
  });
  found.push({ letter, lang: m[2], starter: body.join('\n').trim(), solution: m[4]?.trim(), want: expect.length ? expect.join('\n') : null });
}

// The same two compilers the reader uses (docs/js/learn.js), normalised to {ok, stdout, errs}.
const COMPILERS = {
  rust: {
    request: (code) => ['https://play.rust-lang.org/execute', { channel: 'stable', mode: 'debug', edition: '2021', crateType: 'bin', tests: false, backtrace: false, code }],
    result: (res) => ({ ok: !!res.success, stdout: res.stdout || '', errs: (res.stderr || '').split('\n').filter((l) => !/^\s*(Compiling|Finished|Running) /.test(l)).join('\n').trim() }),
  },
  go: {
    request: (code) => ['https://api.codapi.org/v1/exec', { sandbox: 'go', command: 'run', files: { '': code } }],
    result: (res) => ({ ok: !!res.ok, stdout: res.stdout || '', errs: (res.stderr || '').trim() }),
  },
};
async function run(lang, code) {   // curl, not fetch: Node's fetch stalls on some networks where curl does not
  const [url, payload] = COMPILERS[lang].request(code);
  for (let attempt = 1; ; attempt++) {
    const out = execFileSync('curl', ['-s', '--max-time', '60', '-X', 'POST', url, '-H', 'Content-Type: application/json', '--data-binary', '@-'], { input: JSON.stringify(payload) }).toString();
    try { return COMPILERS[lang].result(JSON.parse(out)); }
    catch (e) {   // an HTML error page: the sandbox is busy or rate-limiting; wait and try again
      if (attempt >= 4) throw new Error(`${url} did not answer with JSON after ${attempt} tries:\n${out.slice(0, 300)}`);
      execFileSync('sleep', [String(15 * attempt)]);
    }
  }
}
const passes = (res, want) => res.ok && (want === null || norm(res.stdout) === norm(want));

let bad = 0;
for (const ex of found) {
  if (only.length && !only.includes(ex.letter.split(' ')[1])) continue;
  const problems = ex.problems || [];
  if (ex.lang === 'claude') { /* shape already checked */ }
  else if (!ex.solution) problems.push(`no ${ex.lang}-solution block`);
  else {
    const s = await run(ex.lang, ex.solution);
    if (!passes(s, ex.want)) problems.push(`solution fails:\n${s.stdout}\n${s.errs}`);
  }
  if (ex.lang !== 'claude') {
    const t = await run(ex.lang, ex.starter);
    if (passes(t, ex.want)) problems.push('starter already passes');
  }
  if (problems.length) bad++;
  console.log(`${problems.length ? '✗' : '✓'} ${ex.letter}${problems.length ? '\n  ' + problems.join('\n  ') : ''}`);
}
console.log(`${found.length} exercises, ${bad} with problems`);
process.exit(bad ? 1 : 0);
