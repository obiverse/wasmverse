// Check a book's exercises against the real compiler.
//   node tools/exercises.mjs rust            → every ```rust-exercise in docs/books/rust.md
//   node tools/exercises.mjs rust 7 12       → only Letters 7 and 12
// Each exercise must have a ```rust-solution right after it. The solution must pass (compiles, runs,
// prints exactly the //! expect lines); the starting code must NOT pass, or there is nothing to learn.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const [book = 'rust', ...only] = process.argv.slice(2);
const md = readFileSync(book.endsWith(".md") ? book : new URL(`../docs/books/${book}.md`, import.meta.url), "utf8");   // a book id, or any .md file
const norm = (s) => s.replace(/\r/g, '').split('\n').map((l) => l.trimEnd()).join('\n').trim();

const found = [];
let letter = '';
const re = /^### (Letter \d+)[^\n]*$|```rust-exercise\n([\s\S]*?)```\s*(?:```rust-solution\n([\s\S]*?)```)?/gm;
for (let m; (m = re.exec(md));) {
  if (m[1]) { letter = m[1]; continue; }
  const expect = [], body = [];
  m[2].replace(/\n$/, '').split('\n').forEach((l) => {
    const d = l.match(/^\/\/!\s*(task|expect|hint):\s?(.*)$/);
    if (d) { if (d[1] === 'expect') expect.push(d[2]); } else body.push(l);
  });
  found.push({ letter, starter: body.join('\n').trim(), solution: m[3]?.trim(), want: expect.length ? expect.join('\n') : null });
}

async function run(code) {   // curl, not fetch: Node's fetch stalls on some networks where curl does not
  const body = JSON.stringify({ channel: 'stable', mode: 'debug', edition: '2021', crateType: 'bin', tests: false, backtrace: false, code });
  return JSON.parse(execFileSync('curl', ['-s', '--max-time', '60', '-X', 'POST', 'https://play.rust-lang.org/execute', '-H', 'Content-Type: application/json', '--data-binary', '@-'], { input: body }).toString());
}
const passes = (res, want) => res.success && (want === null || norm(res.stdout || '') === norm(want));

let bad = 0;
for (const ex of found) {
  if (only.length && !only.includes(ex.letter.split(' ')[1])) continue;
  const problems = [];
  if (!ex.solution) problems.push('no rust-solution block');
  else {
    const s = await run(ex.solution);
    if (!passes(s, ex.want)) problems.push(`solution fails:\n${s.stdout || ''}${(s.stderr || '').split('\n').filter((l) => !/^\s*(Compiling|Finished|Running) /.test(l)).join('\n')}`);
  }
  const t = await run(ex.starter);
  if (passes(t, ex.want)) problems.push('starter already passes');
  if (problems.length) bad++;
  console.log(`${problems.length ? '✗' : '✓'} ${ex.letter}${problems.length ? '\n  ' + problems.join('\n  ') : ''}`);
}
console.log(`${found.length} exercises, ${bad} with problems`);
process.exit(bad ? 1 : 0);
