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
      family: document.body.dataset.aliFamily,
      socialImage: document.querySelector('meta[property="og:image"]')?.content,
      twitter: document.querySelector('meta[name="twitter:card"]')?.content,
      externalFontSheet: Boolean(document.querySelector('link[href*="fonts.googleapis.com"]')),
      headingOrder: [...document.querySelectorAll('main :is(h1,h2,h3,h4,h5,h6)')].map(e => Number(e.tagName[1])).every((n,i,a) => i === 0 || n <= a[i-1]+1),
      nativeSelects: document.querySelectorAll('select:not(.dd-native)').length,
      dropdowns: [...document.querySelectorAll('select[data-ali-select]')].every(s => s.tabIndex === -1 && s.getAttribute('aria-hidden') === 'true' && s.closest('.dd')?.querySelector('[role=combobox]')),
      offers: [...document.querySelectorAll('a')].filter(e => e.textContent.trim() === 'Teklif alın').map(e => e.href),
    }));
    if (httpStatus !== 200 || ![200, 304].includes(response.status()) || semantic.h1 !== 1 || semantic.main !== 1 || semantic.canonical !== 'https://www.segika.com' + path || semantic.og !== semantic.canonical || semantic.nativeSelects !== 0 || !semantic.dropdowns || !semantic.offers.every(u => u === root + '/#teklif')) errors.push({ semantic, httpStatus, navigationStatus: response.status() });
    if (semantic.family) {
      if (!semantic.socialImage || semantic.twitter !== 'summary_large_image' || !semantic.headingOrder || semantic.externalFontSheet) errors.push({ reviewMetadata: semantic });
      else {
        const preview = await page.request.get(root + new URL(semantic.socialImage).pathname);
        const png = await preview.body();
        if (preview.status() !== 200 || png.length < 24 || png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630) errors.push({ socialImageStatus: preview.status(), path: semantic.socialImage });
      }
    }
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
      // A first visit must stay at the top when the asynchronous consent UI loads.
      // Throttling catches its CSS/script race, which a consented layout audit misses.
      let cdp;
      if (name === 'chromium') {
        cdp = await page.context().newCDPSession(page);
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
        await cdp.send('Network.enable');
        await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto((process.env.SEGIKA_QA_URL || 'http://127.0.0.1:8765') + '/sgk-tesvik-programi/');
      await page.getByRole('button', { name: 'Yalnızca zorunlu', exact: true }).waitFor();
      await page.evaluate(() => document.fonts.ready);
      const coldLoad = await page.evaluate(() => ({ scrollY, headerBottom: document.querySelector('.hdr').getBoundingClientRect().bottom, breadcrumbTop: document.querySelector('.at-breadcrumb').getBoundingClientRect().top }));
      coldLoad.throttled = Boolean(cdp);
      coldLoad.passed = coldLoad.scrollY < 2 && coldLoad.breadcrumbTop >= coldLoad.headerBottom;
      if (cdp) { await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 }); await cdp.detach(); }
      // The incoming nonmodal consent bar must retain distinct, reachable 44px choices at 320px.
      const fresh = await browser.newContext({ viewport: { width: 320, height: 900 }, reducedMotion: 'reduce' });
      const consentPage = await fresh.newPage();
      await consentPage.goto((process.env.SEGIKA_QA_URL || 'http://127.0.0.1:8765') + '/program-ozellikleri/sgk-tesvik-raporlari/');
      await consentPage.getByRole('button', { name: 'Yalnızca zorunlu', exact: true }).waitFor();
      await consentPage.evaluate(() => document.fonts.ready);
      const consentControls = await consentPage.evaluate(() => {
        const boxes = [...document.querySelectorAll('#cc-main .cm :is(button,a)')].filter(e=>e.getBoundingClientRect().width>0 && getComputedStyle(e).visibility!=='hidden').map(e => { const r=e.getBoundingClientRect(); return { text:e.textContent.trim(), x:r.x, y:r.y, width:r.width, height:r.height }; });
        const overlap = boxes.some((a,i) => boxes.slice(i+1).some(b => Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x)>1 && Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y)>1));
        return { boxes, overlap, region:document.querySelector('#cc-main .cm').getAttribute('role'), modal:document.querySelector('#cc-main .cm').getAttribute('aria-modal'), height:document.querySelector('#cc-main .cm').getBoundingClientRect().height };
      });
      await consentPage.getByRole('button', { name: 'Tercihleri yönet', exact: true }).press('Enter');
      await consentPage.getByRole('dialog', { name: 'Çerez tercihleri', exact: true }).waitFor();
      consentControls.preferencesOpened = true;
      await consentPage.getByRole('button', { name: 'Kapat', exact: true }).click();
      await consentPage.getByRole('button', { name: 'Yalnızca zorunlu', exact: true }).click();
      consentControls.passed = !consentControls.overlap && consentControls.boxes.length === 4 && consentControls.region === 'region' && consentControls.modal !== 'true' && consentControls.boxes.every(b => b.height >= 44 && b.width >= 44 && b.x >= 0 && b.x+b.width <= 320);
      await fresh.close();
      const plan = require('../seo/ali-pages.json');
      const result = await module.exports(page, plan.pages.map(p => p.path), process.env.SEGIKA_QA_URL || 'http://127.0.0.1:8765');
      const interactions = await require('./ali-interactions-audit.cjs')(page, process.env.SEGIKA_QA_URL || 'http://127.0.0.1:8765');
      result.experience = await require('./ali-experience-audit.cjs')(page, plan.pages.map(p => p.path), process.env.SEGIKA_QA_URL || 'http://127.0.0.1:8765');
      result.interactions = interactions;
      result.coldLoad = coldLoad;
      result.consentControls = consentControls;
      result.passed = result.passed && interactions.passed && coldLoad.passed && consentControls.passed && result.experience.passed;
      const output = process.env.SEGIKA_QA_OUTPUT || '/tmp/segika-ali-complete-qa';
      await fs.mkdir(output, { recursive: true });
      await fs.writeFile(path.join(output, `${name}.json`), JSON.stringify(result, null, 2) + '\n');
      console.log(JSON.stringify({ browser: name, routes: result.routeCount, cases: result.responsiveCases, passed: result.passed, output }));
      if (!result.passed) process.exitCode = 1;
    } finally { await browser.close(); }
  })().catch(error => { console.error(error); process.exitCode = 1; });
}
