// DESIGN.md'deki 29 görünümlük Hallmark matrisi: eşlenmiş her rota, iki tema. Yerel önizleme gerekir.
//   SEGIKA_QA_URL=http://127.0.0.1:8765 SEGIKA_QA_OUTPUT=/tmp/segika-qa npm run audit:responsive
// İsteğe bağlı argüman olarak rota verilebilir: npm run audit:responsive -- /blog/ /iletisim/
const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { chromium } = require(process.env.SEGIKA_PLAYWRIGHT || 'playwright');
const { mapped } = require('./route-checks.cjs');

const source = process.env.SEGIKA_SOURCE || path.resolve(__dirname, '..');
const root = process.env.SEGIKA_QA_URL || 'http://127.0.0.1:8765';
const output = process.env.SEGIKA_QA_OUTPUT || path.join(source, 'artifacts/segika-ahmet-sayfalari');

async function matrix() {
  const design = await fs.readFile(path.join(source, 'DESIGN.md'), 'utf8');
  const table = design.split('## Ekran ve hareket doğrulaması')[1].split('Tam matriste')[0];
  const sizes = [...table.matchAll(/(\d+)×(\d+)/g)].map((m) => ({ width: Number(m[1]), height: Number(m[2]) }));
  if (sizes.length !== 29) throw new Error(`DESIGN.md matrisinde 29 yerine ${sizes.length} görünüm var`);
  return sizes;
}

function measure() {
  const select = 'main :is(h1,h2,h3,p,li,table,select,input,button,textarea,img,figure), main .btn';
  const issues = [];
  for (const el of document.querySelectorAll(select)) {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    if (!rect.width || !rect.height || style.visibility === 'hidden' || el.closest('[hidden],[aria-hidden="true"],[inert],.sr-only')) continue;
    if (rect.left < -1 || rect.right > innerWidth + 1) {
      let wrapper = el.parentElement;
      while (wrapper && !['auto', 'scroll', 'hidden', 'clip'].includes(getComputedStyle(wrapper).overflowX)) wrapper = wrapper.parentElement;
      if (!wrapper || wrapper === document.body || wrapper === document.documentElement) issues.push([el.tagName, el.className && String(el.className).slice(0, 40), el.textContent.trim().slice(0, 50), Math.round(rect.left), Math.round(rect.right)]);
    }
  }
  const header = document.getElementById('hdr');
  const footer = document.querySelector('footer.ftr');
  return {
    root: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    width: innerWidth,
    issues,
    mainH1: document.querySelectorAll('main h1').length,
    h1: document.querySelectorAll('h1').length,
    header: Boolean(header && header.getBoundingClientRect().height),
    footer: Boolean(footer),
    headerHeight: header ? Math.round(header.getBoundingClientRect().height) : 0,
    mode: document.documentElement.classList.contains('theme-light') ? 'light' : 'dark',
  };
}

(async () => {
  const sizes = await matrix();
  const args = process.argv.slice(2).filter((arg) => arg.startsWith('/'));
  const routes = mapped().map(({ path: p }) => p).filter((p) => !args.length || args.includes(p));
  const browser = await chromium.launch({ executablePath: process.env.SEGIKA_CHROME || undefined });
  const rows = [];
  try {
    for (const route of routes) {
      for (const theme of ['dark', 'light']) {
        const context = await browser.newContext({ reducedMotion: 'reduce' });
        const now = Date.now();
        await context.addCookies([{ url: root, name: 'cc_cookie', value: encodeURIComponent(JSON.stringify({
          categories: ['necessary'], revision: 0, data: null, consentTimestamp: new Date(now).toISOString(), consentId: randomUUID(),
          services: { necessary: [], functionality: [], analytics: [], marketing: [] }, languageCode: 'tr',
          lastConsentTimestamp: new Date(now).toISOString(), expirationTime: now + 86400000,
        })) }]);
        const page = await context.newPage();
        await page.route((url) => url.origin !== new URL(root).origin, (handle) => handle.abort());
        await page.addInitScript((light) => { try { if (light) localStorage.setItem('segika-tema', 'acik'); } catch {} }, theme === 'light');
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        page.on('response', (response) => { if (response.url().startsWith(root) && response.status() >= 400) errors.push(`${response.status()} ${response.url().replace(root, '')}`); });
        const response = await page.goto(root + route, { waitUntil: 'load' });
        if (!response || response.status() !== 200 || response.request().redirectedFrom()) {
          rows.push({ route, theme, status: response?.status(), redirected: Boolean(response?.request().redirectedFrom()) });
          await context.close();
          continue;
        }
        const header = await page.waitForSelector('#hdr', { state: 'attached', timeout: 5000 }).catch(() => null);
        if (!header) {
          rows.push({ route, theme, errors: ['Ortak üst menü yüklenmedi', ...errors] });
          await context.close();
          continue;
        }
        for (const viewport of sizes) {
          await page.setViewportSize(viewport);
          await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
          rows.push({ route, theme, viewport: `${viewport.width}×${viewport.height}`, ...(await page.evaluate(measure)) });
        }
        if (errors.length) rows.push({ route, theme, errors });
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
  const failed = rows.filter((row) => row.status || row.errors?.length || (row.viewport && (row.root > row.width || row.body > row.width || row.issues.length || row.mainH1 !== 1 || row.h1 !== 1 || !row.header || !row.footer || row.mode !== row.theme)));
  const measured = rows.filter((row) => row.viewport).length;
  const out = path.join(output, 'responsive-matrix.json');
  await fs.mkdir(output, { recursive: true });
  await fs.writeFile(out, JSON.stringify({ root, viewports: sizes.length, routes: routes.length, measured, passed: measured - failed.filter((row) => row.viewport).length, failed, rows }, null, 2) + '\n');
  console.log(`${measured - failed.filter((row) => row.viewport).length}/${measured} yerleşim ölçümü geçti (${routes.length} rota × 2 tema × ${sizes.length} görünüm). ${out}`);
  for (const row of failed.slice(0, 20)) console.log(JSON.stringify(row));
  process.exitCode = failed.length ? 1 : 0;
})().catch((error) => { console.error(error); process.exitCode = 1; });
