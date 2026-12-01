const path = require('node:path');
const { chromium } = require(path.resolve(__dirname, '../../node_modules/playwright'));
const { randomUUID } = require('node:crypto');
const mode = process.argv[2] || 'once';
const url = 'http://127.0.0.1:8765';

(async () => {
  const browser = await chromium.launch();
  try {
    for (const width of [1061, 1280, 1440, 1920]) {
      for (const theme of ['light', 'dark']) {
        const page = await browser.newPage({ viewport: { width, height: 950 }, reducedMotion: 'reduce' });
        await page.route((requestUrl) => /^https?:$/.test(requestUrl.protocol) && requestUrl.origin !== url, (route) => route.abort());
        if (theme === 'light') await page.addInitScript(() => localStorage.setItem('segika-tema', 'acik'));
        const now = Date.now();
        await page.context().addCookies([{ url, name: 'cc_cookie', value: encodeURIComponent(JSON.stringify({
          categories: ['necessary'], revision: 0, data: null, consentTimestamp: new Date(now).toISOString(),
          consentId: randomUUID(), services: { necessary: [], functionality: [], analytics: [], marketing: [] },
          languageCode: 'tr', lastConsentTimestamp: new Date(now).toISOString(), expirationTime: now + 86400000,
        })) }]);
        await page.goto(url, { waitUntil: 'domcontentloaded' });
        for (const id of ['mm-danismanlik', 'mm-rehber', 'mm-program']) {
          const trigger = page.locator(`button[aria-controls="${id}"]`);
          await trigger.focus();
          await trigger.press('ArrowDown');
          const panel = page.locator('#' + id);
          await panel.waitFor({ state: 'visible' });
          const metrics = await panel.evaluate((box) => {
            const r = box.getBoundingClientRect();
            const list = box.querySelector('.mm-solo,.mm-strip');
            const listRect = list?.getBoundingClientRect();
            const rows = list ? [...list.children].map((item) => item.querySelector('.mm-row')) : [];
            const rects = rows.map(el => el.getBoundingClientRect());
            const icons = rows.map(el => el.querySelector('.mm-ic').getBoundingClientRect());
            const styles = list ? getComputedStyle(list) : null;
            const round = (v) => Math.round(v * 10) / 10;
            return {
              panel: [r.left, r.right, r.width].map(round), screen: innerWidth,
              list: styles ? [styles.paddingTop, styles.paddingRight, styles.paddingBottom, styles.paddingLeft] : null,
              rowHeight: rects.map(x => round(x.height)), overlap: rects.some(x => x.right > r.right + 1),
              firstInset: icons.length ? [icons[0].left - r.left, icons[0].top - listRect.top].map(round) : [],
              lastInset: icons.length ? [r.right - icons.at(-1).right, listRect.bottom - icons.at(-1).bottom].map(round) : [],
              rowCount: rows.length, cellWidths: rects.map(x => round(x.width)),
              documentOverflow: document.documentElement.scrollWidth > innerWidth,
            };
          });
          console.log(JSON.stringify({ width, theme, id, ...metrics }));
          if (width === 1440 && theme === 'light') await panel.screenshot({ path: path.join(__dirname, `${mode}-${id}.png`) });
          await page.keyboard.press('Escape');
          await panel.waitFor({ state: 'hidden' });
        }
        await page.close();
      }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
