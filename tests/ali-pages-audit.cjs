/* Buildless browser audit for Ali's 21 pages. Uses the repo's Playwright dependency.
   node tests/ali-pages-audit.cjs --browser=chromium
   Optional: SEGIKA_PLAYWRIGHT, SEGIKA_BROWSER_EXECUTABLE, SEGIKA_QA_URL,
   SEGIKA_QA_OUTPUT. Output defaults to /tmp so tracked evidence is not overwritten. */
module.exports = async function audit(page, paths, root = 'http://127.0.0.1:8765') {
  const widths = [320,390,479,480,639,640,767,768,1023,1024,1060,1061,1279,1280,1440,1536,1920];
  const routes = [];
  const exceptions = [];
  page.on('pageerror', e => exceptions.push(e.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  // Deterministic cookie state avoids testing the same shared consent flow 21 times.
  await page.goto(root);
  await page.evaluate(() => window.CookieConsent?.acceptCategory('necessary'));
  for (const path of paths) {
    const httpStatus = (await page.request.get(root + path)).status();
    const response = await page.goto(root + path);
    await page.evaluate(() => document.fonts.ready);
    const errors = [];
    for (const light of [false, true]) {
      await page.evaluate(light => { document.documentElement.classList.toggle('theme-light', light); window.scrollTo(0, 0); }, light);
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        const metrics = await page.evaluate(() => {
          const visible = e => e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().height > 0 && getComputedStyle(e).visibility !== 'hidden';
          const shortText = [...document.querySelectorAll('body *')].filter(e => visible(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 14).map(e => ({ text: e.textContent.trim().slice(0, 60), size: getComputedStyle(e).fontSize }));
          const offscreen = [...document.querySelectorAll('main :is(h1,h2,h3,p,button,summary,input)')].filter(e => {
            const r = e.getBoundingClientRect(); return visible(e) && (r.left < -1 || r.right > innerWidth + 1);
          }).map(e => e.className || e.tagName);
          return { overflow: document.documentElement.scrollWidth > innerWidth, shortText, offscreen };
        });
        if (metrics.overflow || metrics.shortText.length || metrics.offscreen.length) errors.push({ width, light, ...metrics });
      }
    }
    const semantic = await page.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      main: document.querySelectorAll('main').length,
      canonical: document.querySelector('link[rel="canonical"]').href,
      og: document.querySelector('meta[property="og:url"]').content,
      selects: document.querySelectorAll('select').length,
      offers: [...document.querySelectorAll('a')].filter(e => e.textContent.trim() === 'Teklif alın').map(e => e.href),
    }));
    if (httpStatus !== 200 || ![200, 304].includes(response.status()) || semantic.h1 !== 1 || semantic.main !== 1 || semantic.canonical !== 'https://www.segika.com' + path || semantic.og !== semantic.canonical || semantic.selects !== 0 || !semantic.offers.every(u => u === root + '/#teklif')) errors.push({ semantic, httpStatus, navigationStatus: response.status() });
    routes.push({ path, cases: 34, passed: errors.length === 0, errors });
  }
  return { browser: page.context().browser().browserType().name(), version: page.context().browser().version(), routeCount: routes.length, responsiveCases: routes.length * 34, routes, exceptions, passed: routes.every(r => r.passed) && exceptions.length === 0 };
};

if (require.main === module) {
  (async () => {
    const fs = require('node:fs/promises');
    const path = require('node:path');
    const playwright = require(process.env.SEGIKA_PLAYWRIGHT || 'playwright');
    const name = (process.argv.find(a => a.startsWith('--browser=')) || '--browser=chromium').split('=')[1];
    if (!['chromium', 'firefox', 'webkit'].includes(name)) throw new Error('Unsupported browser');
    const options = { headless: true };
    if (process.env.SEGIKA_BROWSER_EXECUTABLE) options.executablePath = process.env.SEGIKA_BROWSER_EXECUTABLE;
    const browser = await playwright[name].launch(options);
    try {
      const page = await browser.newPage();
      const plan = require('../seo/ali-pages.json');
      const result = await module.exports(page, plan.pages.map(p => p.path), process.env.SEGIKA_QA_URL || 'http://127.0.0.1:8765');
      const interactions = await require('./ali-interactions-audit.cjs')(page, process.env.SEGIKA_QA_URL || 'http://127.0.0.1:8765');
      result.interactions = interactions;
      result.passed = result.passed && interactions.passed;
      const output = process.env.SEGIKA_QA_OUTPUT || '/tmp/segika-ali-complete-qa';
      await fs.mkdir(output, { recursive: true });
      await fs.writeFile(path.join(output, `${name}.json`), JSON.stringify(result, null, 2) + '\n');
      console.log(JSON.stringify({ browser: name, routes: result.routeCount, cases: result.responsiveCases, passed: result.passed, output }));
      if (!result.passed) process.exitCode = 1;
    } finally { await browser.close(); }
  })().catch(error => { console.error(error); process.exitCode = 1; });
}
