// Photograph the live sky for everyone who doesn't get it live (phones, slow networks, reduced motion):
//   docs/art/sky-1920.webp  wide: the sky to the right, where the words leave room
//   docs/art/sky-960.webp   portrait: the constellations centred, for phones
// Same scene, same code: index.html?still=1 renders one still frame with no words.
//   node tools/sky/still.mjs        (needs Google Chrome and cwebp)
import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const server = spawn('python3', ['-m', 'http.server', '8941'], { cwd: ROOT, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));
const tmp = mkdtempSync(join(tmpdir(), 'sky-'));
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
try {
  for (const [name, width, height, q, resize] of [['wide', 1920, 1080, 74, null], ['tall', 880, 1100, 72, [704, 880]]]) {
    const page = await browser.newPage();
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.goto('http://localhost:8941/docs/index.html?still=1', { waitUntil: 'networkidle0' });
    await page.waitForSelector('#sky.live', { timeout: 20000 });
    await new Promise((r) => setTimeout(r, 2400));                 // the canvas fades in
    const png = join(tmp, `${name}.png`);
    await page.screenshot({ path: png, clip: { x: 0, y: 0, width, height } });
    const out = join(ROOT, `docs/art/sky-${name === 'wide' ? 1920 : 960}.webp`);
    execFileSync('cwebp', ['-quiet', '-q', String(q), ...(resize ? ['-resize', ...resize.map(String)] : []), png, '-o', out]);
    console.log('→', out.replace(ROOT + '/', ''));
    await page.close();
  }
} finally { await browser.close(); server.kill(); }
