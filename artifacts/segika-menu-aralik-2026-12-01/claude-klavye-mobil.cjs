const { chromium } = require('/Users/ahmet/Desktop/segika-tasarim/node_modules/playwright');
const A = process.argv[2];
(async () => { const b = await chromium.launch(); const res = {};
for (const theme of ['light', 'dark']) for (const w of [1440, 1061]) {
  const p = await b.newPage({ viewport: { width: w, height: 950 }, reducedMotion: 'reduce', colorScheme: theme });
  await p.goto('http://127.0.0.1:8765/'); await p.waitForTimeout(300);
  for (const id of ['mm-rehber', 'mm-danismanlik', 'mm-program']) {
    await p.focus(`[aria-controls="${id}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    let found = null;
    for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab'); const inList = await p.evaluate((id) => { const a = document.activeElement; return a.closest(`#${id} .mm-strip, #${id} .mm-solo`) ? a.textContent.trim() : (a.closest(`#${id}`) ? '' : null); }, id); if (inList) { found = inList; break; } if (inList === null) break; }
    const st = await p.evaluate((id) => { const a = document.activeElement, cs = getComputedStyle(a), P = document.getElementById(id); return { open: P.classList.contains('is-open'), outline: cs.outlineStyle + ' ' + cs.outlineWidth, inPanel: P.contains(a) }; }, id);
    res[`${theme}/${w}/${id}`] = { firstListFocus: found, ...st };
    const box = await p.locator('#' + id).boundingBox();
    await p.screenshot({ path: `${A}/claude-${theme}-${w}-${id}.png`, clip: { x: Math.max(0, box.x - 8), y: Math.max(0, box.y - 8), width: Math.min(w - Math.max(0, box.x - 8), box.width + 16), height: box.height + 16 } });
    await p.keyboard.press('Escape'); await p.waitForTimeout(250);
    res[`${theme}/${w}/${id}`].closedAfterEsc = !(await p.evaluate((id) => document.getElementById(id).classList.contains('is-open'), id));
  }
  await p.close();
}
for (const w of [320, 390]) { const p = await b.newPage({ viewport: { width: w, height: 844 }, hasTouch: true }); await p.goto('http://127.0.0.1:8765/'); await p.waitForTimeout(300);
  res[`mobile/${w}`] = await p.evaluate(() => ({ navDisplay: getComputedStyle(document.querySelector('.mm-nav')).display, overflow: document.documentElement.scrollWidth - innerWidth, panelsVisible: [...document.querySelectorAll('.mm-panel')].filter(e => e.getBoundingClientRect().width && getComputedStyle(e).visibility === 'visible').length }));
  await p.click('.burger'); await p.waitForTimeout(400); res[`mobile/${w}`].burgerOpen = await p.evaluate(() => document.querySelector('.burger').getAttribute('aria-expanded'));
  await p.screenshot({ path: `${A}/claude-mobile-${w}-menu.png` }); await p.close(); }
console.log(JSON.stringify(res, null, 1)); await b.close(); })();
