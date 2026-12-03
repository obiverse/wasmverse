/* ═══════════════════════════════════════════════
   DEPTH — the Obiverse live layer, in the Letterverse
   Every page: pictures on their way shimmer in place, then fade in; a bar of light runs along the top
   between pages. Each book's page: a 3D grid floor and floating shapes in the book's own colour behind
   the hero, from the same scene as obiverse.github.io (/js/scene.js, same origin).
   Loaded by theme-global.js after the page has finished. The 3D never loads with reduced motion,
   Save-Data, 2G/3G or a low-memory phone; offline, it simply stays away.
   ═══════════════════════════════════════════════ */

const CSS = `
@keyframes lv-shim{from{background-position:150% 0}to{background-position:-50% 0}}
img.lv-ld{background:linear-gradient(100deg,rgba(150,150,190,.08) 30%,rgba(150,150,190,.22) 50%,rgba(150,150,190,.08) 70%) 0 0/250% 100%;animation:lv-shim 1.3s ease-in-out infinite;border-radius:10px}
img.lv-in{animation:lv-in .6s cubic-bezier(.2,.8,.2,1)}
@keyframes lv-in{from{opacity:0;filter:blur(6px)}}
.lv-prog{position:fixed;left:0;top:0;height:3px;width:100%;z-index:9999;pointer-events:none;transform:scaleX(0);transform-origin:left;opacity:0;
  background:linear-gradient(90deg,#e3c07a,#ff6b81 40%,#9b6dff 70%,#38d0ff);box-shadow:0 0 12px rgba(227,192,122,.7),0 0 4px rgba(56,208,255,.6)}
.lv-prog.go{opacity:1;animation:lv-prog 8s cubic-bezier(.08,.8,.2,1) forwards}
@keyframes lv-prog{0%{transform:scaleX(0)}10%{transform:scaleX(.35)}100%{transform:scaleX(.92)}}
body{overflow-x:clip}
.bp-hero{position:relative;isolation:isolate}
.lv-amb{position:absolute;top:-12vh;bottom:-6vh;left:50%;width:100vw;transform:translateX(-50%);z-index:-1;pointer-events:none}
.lv-amb>canvas{display:block;width:100%;height:100%;opacity:0;transition:opacity 1.2s ease}
.lv-amb.amb-on>canvas{opacity:1}
@media(prefers-reduced-motion:reduce){img.lv-ld,.lv-prog.go{animation:none}}
`;
const style = document.createElement('style');
style.textContent = CSS;
document.head.appendChild(style);

/* pictures on their way */
for (const i of document.querySelectorAll('main img, img.sky, .front img')) {
  if ((i.complete && i.naturalWidth) || (+i.getAttribute('width') || 200) < 96 || i.getAttribute('fetchpriority') === 'high') continue;
  i.classList.add('lv-ld');
  i.addEventListener('load', () => { i.classList.remove('lv-ld'); i.classList.add('lv-in'); }, { once: true });
  i.addEventListener('error', () => i.classList.remove('lv-ld'), { once: true });
}

/* page to page */
const bar = document.createElement('div');
bar.className = 'lv-prog'; bar.setAttribute('aria-hidden', 'true');
document.body.appendChild(bar);
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
  bar.classList.remove('go'); void bar.offsetWidth; bar.classList.add('go');
});
addEventListener('pageshow', () => bar.classList.remove('go'));

/* the 3D behind a book's hero */
const hero = document.querySelector('.bp-hero');
const c = navigator.connection || {};
if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches && !c.saveData && !/2g|3g/.test(c.effectiveType || '') &&
    !(navigator.deviceMemory && navigator.deviceMemory < 4)) {
  const tinted = hero.querySelector('[style*="--a"]');
  const accent = (tinted && getComputedStyle(tinted).getPropertyValue('--a').trim()) || '#c9a96e';
  const host = document.createElement('div');
  host.className = 'lv-amb'; host.setAttribute('aria-hidden', 'true');
  hero.prepend(host);
  const go = () => import('/js/scene.js')
    .then((m) => m.ambient(host, { side: 'left', colors: [accent, '#e3a548', '#9b6dff', '#38d0ff', accent, '#ff8cc2', '#22d3aa', '#ffd84d'] }))
    .catch(() => host.remove());
  (window.requestIdleCallback || ((f) => setTimeout(f, 600)))(go, { timeout: 2500 });
}
