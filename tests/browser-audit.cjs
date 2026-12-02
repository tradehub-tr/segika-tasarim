const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { randomUUID } = require('node:crypto');
const path = require('node:path');
const { chromium } = require(process.env.SEGIKA_PLAYWRIGHT || 'playwright');
const axe = require(process.env.SEGIKA_AXE_CORE || 'axe-core');
const seo = require('../seo/routes.json');

const source = process.env.SEGIKA_SOURCE || path.resolve(__dirname, '..');
const output = process.env.SEGIKA_QA_OUTPUT || path.join(source, 'artifacts/segika-anasayfa');
const root = process.env.SEGIKA_QA_URL || 'http://127.0.0.1:8765';
const pricing = '/program-ozellikleri/fiyatlandirma/';
const params = new Map(process.argv.slice(2).map((argument) => {
  const [key, ...rhs] = argument.split('=');
  return [key, rhs.join('=')];
}));
const section = '/';
// Kök sayfalar adıyla, dizin rotaları "/" ile başlayan tam yolla verilir.
const boraRoutes = [
  '/kimlik-bildirimi-programi/', '/iskur-bildirimi-programi/', '/sgk-araclari-ve-raporlar/',
  '/program-ozellikleri/otomatik-kimlik-bildirimi/', '/program-ozellikleri/iskur-isgucu-cizelgesi/',
  '/program-ozellikleri/iskur-isgucu-cizelgesi-otomatik-bildirimi/',
  '/program-ozellikleri/sgk-ise-giris-cikis-listesi/', '/program-ozellikleri/sgk-hizmet-listesi/',
  '/program-ozellikleri/sgk-tahakkuk-raporu/', '/program-ozellikleri/sgk-yardimci-araclar-ve-raporlar/',
  '/program-ozellikleri/insan-kaynaklari-raporlari/', '/program-ozellikleri/deneme-ve-is-guvencesi-takibi/',
  '/program-ozellikleri/calisan-tazminat-hesaplama/', '/program-ozellikleri/calisan-maas-hesaplama/',
  '/program-ozellikleri/myk-analizi-ve-takibi/', '/program-ozellikleri/tanitim-videolari-ve-brosur/',
  '/konu/insan-kaynaklari-araclari/', '/konu/iskur-araclari/', '/konu/myk-belge-sorgulama/',
  '/konu/raporlar/', '/konu/sgk-otomasyon/', '/konu/sgk-yardimci-araclar/',
].join(',');
const routes = (params.get('--routes') || 'index,fiyatlandirma,hizmetler,hakkimizda,landing,tesvik,ucretsiz-deneme,duyuru,tesekkurler,gizlilik,kullanim-kosullari,cerez-politikasi,404,' + boraRoutes).split(',');
const routePath = (route) => (route.startsWith('/') ? route : section + (route === 'index' ? '' : route + '.html'));
const routeSlug = (route) => route.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'index';
const widths = (params.get('--widths') || '320,390,1440').split(',').map(Number);
const themes = (params.get('--themes') || 'dark,light').split(',');
const label = params.get('--label') || 'current';
const screenshots = params.has('--screenshots');

const compactAxe = (results) => results.violations.map(({ id, impact, nodes }) => ({
  id, impact, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
}));

async function launchPage(browser, spec) {
  /* consent: false — çerez onayını önceden verme, şerit görünsün (cookieBar). */
  const { route, theme, width, consent = true } = spec;
  const page = await browser.newPage({
    viewport: { width, height: width <= 320 ? 680 : width < 1000 ? 844 : 950 },
    hasTouch: width < 700,
    reducedMotion: 'reduce',
  });
  if (route !== '404' && consent) {
    const now = Date.now();
    await page.context().addCookies([{
      url: root, name: 'cc_cookie',
      value: encodeURIComponent(JSON.stringify({
        categories: ['necessary'], revision: 0, data: null,
        consentTimestamp: new Date(now).toISOString(), consentId: randomUUID(),
        services: { necessary: [], functionality: [], analytics: [], marketing: [] },
        languageCode: 'tr', lastConsentTimestamp: new Date(now).toISOString(),
        expirationTime: now + 86400000,
      })),
    }]);
  }
  await page.addInitScript((light) => {
    try { if (light) localStorage.setItem('segika-tema', 'acik'); } catch {}
  }, theme === 'light');
  await page.route((url) => /^https?:$/.test(url.protocol) && url.origin !== root, (handle) => handle.abort());
  return page;
}

async function readPageMetrics(page) {
  return page.evaluate(() => {
    const bounds = (element) => {
      const rect = element.getBoundingClientRect();
      return [Math.round(rect.left), Math.round(rect.top), Math.round(rect.right), Math.round(rect.bottom)];
    };
    const value = (selector, properties) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const style = getComputedStyle(el);
      return Object.fromEntries(properties.map((property) => [property, style[property]]));
    };
    const elementOverflows = [...document.querySelectorAll('main :is(h1,h2,h3,p,a,button,input,select,article,.fcard)')].flatMap((el) => {
      const [left, top, right, bottom] = bounds(el);
      if (right <= left || bottom <= top || (left >= -1 && right <= innerWidth + 1)) return [];
      if (getComputedStyle(el).visibility === 'hidden' || el.closest('[hidden],[aria-hidden="true"],[inert],.sr-only')) return [];
      let ancestor = el.parentElement;
      while (ancestor && ancestor !== document.body && ancestor !== document.documentElement) {
        if (/^(scroll|auto|clip|hidden)$/.test(getComputedStyle(ancestor).overflowX)) return [];
        ancestor = ancestor.parentElement;
      }
      return [{ tag: el.tagName.toLowerCase(), id: el.id, cls: el.className, text: el.textContent.trim().slice(0, 55), left, right }];
    });
    const anchor = [...document.querySelectorAll('a[href]')];
    const brokenAnchors = anchor.flatMap((a) => {
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return [];
      if (a.closest('.skip') || a.matches('[data-cc],[data-modal],[aria-controls]')) return [];
      const id = decodeURIComponent(url.hash.slice(1));
      return document.getElementById(id) || id === 'top' ? [] : [{ id, text: a.textContent.trim().slice(0, 55) }];
    });
    return {
      brand: document.documentElement.dataset.brand ?? null,
      mode: document.documentElement.classList.contains('theme-light') ? 'light' : 'dark',
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      viewportWidth: innerWidth,
      h1: [...document.querySelectorAll('h1')].map((h) => [h.textContent.trim(), bounds(h)]),
      main: document.querySelectorAll('main').length,
      brokenAnchors,
      elementOverflows,
      palette: {
        body: value('body', ['backgroundColor', 'color']),
        hero: value('main > section, .card', ['backgroundColor', 'backgroundImage', 'color']),
        header: value('header', ['backgroundColor', 'color']),
        cta: value('main .btn-o, .btn-p', ['backgroundColor', 'backgroundImage', 'color']),
        card: value('.fcard, .sv-pc', ['backgroundColor', 'backgroundImage', 'color']),
        cookie: value('.cm', ['backgroundColor', 'color']),
      },
      quoteLinks: anchor.filter((a) => /teklif/i.test(a.textContent) && !a.matches('[data-cc],[data-modal]')).map((a) => {
        return { text: a.textContent.trim().replace(/\s+/g, ' '), href: a.getAttribute('href') };
      }),
    };
  });
}

async function audit(browser, spec) {
  const { route, theme, width } = spec;
  const page = await launchPage(browser, spec);
  const errors = [];
  page.on('pageerror', (error) => errors.push({ type: 'javascript', message: error.message }));
  page.on('response', (response) => {
    if (response.url().startsWith(root) && response.status() >= 400) {
      errors.push({ type: 'http', status: response.status(), url: response.url().replace(root, '') });
    }
  });
  try {
    const url = root + (route === 'fiyatlandirma' ? pricing : routePath(route));
    const response = await page.goto(url, { waitUntil: 'load' });
    assert.equal(response.status(), 200);
    await page.waitForSelector('main h1', { timeout: 5000 });
    if (route !== '404') await dismiss(page);
    await page.evaluate(async () => {
      const images = [...document.images];
      await Promise.all(images.map(async (image) => {
        image.loading = 'eager';
        await image.decode().catch(() => {});
      }));
    });
    await page.addScriptTag({ content: axe.source });
    const results = await page.evaluate(async () => axe.run());
    const metrics = await readPageMetrics(page);
    if (screenshots && (width === 390 || width === 1440)) {
      const dir = path.join(output, 'sitewide-screenshots');
      await fs.mkdir(dir, { recursive: true });
      await page.screenshot({
        path: path.join(dir, `${routeSlug(route)}-${theme}-${width}.jpg`),
        type: 'jpeg', quality: 62, fullPage: true, animations: 'disabled', timeout: 10000,
      });
    }
    return { ...spec, url, ...metrics, errors, violations: compactAxe(results), incomplete: results.incomplete.map(({ id, nodes }) => ({ id, count: nodes.length })) };
  } catch (error) {
    return { ...spec, errors, failure: error.stack };
  } finally {
    await page.close();
  }
}

async function dismiss(page) {
  await page.waitForFunction(() => window.CookieConsent?.validConsent?.(), null, { timeout: 8000, polling: 100 });
  assert(!(await page.locator('html').getAttribute('class') || '').includes('show--consent'));
}

async function prices(browser) {
  const page = await launchPage(browser, { route: 'fiyatlandirma', width: 390, theme: 'dark' });
  try {
    await page.goto(root + '/', { waitUntil: 'load' });
    await dismiss(page);
    await page.locator('.burger').click();
    const priceLink = page.locator('#mnav').getByRole('link', { name: 'Fiyatlandırma', exact: true });
    assert.equal(await priceLink.getAttribute('href'), root + pricing);
    const [response] = await Promise.all([
      page.waitForResponse((result) => result.url() === root + pricing && result.request().isNavigationRequest()),
      priceLink.click(),
    ]);
    assert.equal(response.status(), 200);
    assert.equal(response.request().redirectedFrom(), null);
    await dismiss(page);
    await page.locator('[data-emp]').waitFor();
    const read = () => page.locator('.sv-price-grid [data-tier]').evaluateAll((elements) => elements.map((el) => Number(el.getAttribute('data-price'))));
    assert.deepEqual(await read(), [1600, 1850, 2600]);
    await page.locator('[data-emp-step="1"]').click();
    assert.deepEqual(await read(), [2550, 3000, 4250]);
    const radio = page.getByRole('radio', { name: '50 çalışana kadar' });
    await radio.focus();
    await page.keyboard.press('End');
    assert.deepEqual(await read(), [10150, 11850, 16900]);
    assert.equal(await page.getByRole('radio', { name: '500 çalışana kadar' }).getAttribute('aria-checked'), 'true');
    assert.equal(await page.locator('[data-emp-step="1"]').isDisabled(), true);
    await page.keyboard.press('Home');
    assert.deepEqual(await read(), [1600, 1850, 2600]);
    assert.equal(await page.locator('[data-emp-step="-1"]').isDisabled(), true);
    const tab = page.locator('.pr-seg button[data-i="0"]');
    await tab.click();
    assert.equal(await tab.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.sv-price-grid').getAttribute('data-sel'), '0');
    const legal = page.locator('.ftr .ftr-legal [data-modal="gizlilik"]');
    await legal.click();
    await page.locator('dialog.pmodal[open] .pm-body h3').first().waitFor();
    await page.keyboard.press('Escape');
    const quote = page.locator('#fiyatlandirma .sv-pc').first().getByRole('link', { name: 'Teklif alın' });
    await Promise.all([page.waitForURL(root + '/#teklif'), quote.click()]);
    await page.locator('#teklif .nl-form').waitFor();
    return { check: 'prices, nested legal links and quote CTA', route: pricing, values: { initial: [1600, 1850, 2600], step50: [2550, 3000, 4250], last500: [10150, 11850, 16900] }, keyboard: ['End', 'Home'] };
  } finally {
    await page.close();
  }
}

async function legacyLead(browser, route) {
  const page = await launchPage(browser, { route, width: 390, theme: 'dark' });
  try {
    await page.addInitScript(() => {
      window.segikaQAMail = [];
      document.addEventListener('segika:maildraft', (event) => {
        event.preventDefault();
        window.segikaQAMail.push(event.detail);
      }, true);
    });
    await page.goto(root + '/' + route + '.html', { waitUntil: 'load' });
    await dismiss(page);
    const form = page.locator('form[data-lead]').first();
    const expectedInvalid = await form.locator('[required]').evaluateAll((fields) => fields.filter((field) => !field.validity.valid).length);
    await form.locator('button[type=submit]').click();
    assert.equal(await form.locator('[required][aria-invalid=true]').count(), expectedInvalid);
    assert.equal(await page.evaluate(() => document.activeElement.id), await form.locator('input[required]').first().getAttribute('id'));
    await form.locator('input[required]').first().fill('Deneme İpek');
    await form.locator('input[type=email]').fill('test@example.invalid');
    await form.locator('input[type=tel]').fill('05551234567');
    const select = form.locator('[role=combobox]').first();
    let selected = null;
    if (await select.count()) {
      await select.click();
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      assert.equal(await select.getAttribute('aria-expanded'), 'false');
      selected = (await select.textContent()).trim();
      const element = form.locator('select').first();
      assert.equal(await element.inputValue(), selected);
    }
    await form.locator('input[type=checkbox][required]').check();
    await form.locator('button[type=submit]').click();
    await page.waitForFunction(() => window.segikaQAMail.length === 1);
    const draft = await page.evaluate(() => window.segikaQAMail[0]);
    assert(draft.startsWith('mailto:'));
    assert.match(decodeURIComponent(draft), /test@example.invalid/);
    const message = page.locator('.fcard.done .okbox').first();
    await message.waitFor({ state: 'visible' });
    return { check: 'lead', route, selected, draftEventIntercepted: true, target: draft.split('?')[0] };
  } finally {
    await page.close();
  }
}

async function fallback404(browser) {
  const page = await launchPage(browser, { route: '404', width: 390, theme: 'dark' });
  try {
    const html = await fs.readFile(path.join(source, 'site', '404.html'), 'utf8');
    const urls = [
      root + '/qa-olmayan/bir/alt/sayfa.html',
      root + '/v2/qa-olmayan/bir/alt/sayfa.html',
      'https://qa-segika.github.io/segika-onizleme/olmayan/bir/sayfa.html',
      'https://qa-segika.github.io/segika-onizleme/eski/olmayan/bir/sayfa.html',
    ];
    const hrefs = [];
    await page.route('**/*', async (handler) => {
      const url = handler.request().url();
      if (urls.includes(url)) return handler.fulfill({ status: 404, contentType: 'text/html; charset=utf-8', body: html });
      if (url.startsWith('https://qa-segika.github.io/segika-onizleme/')) {
        const localResponse = await fetch(url.replace('https://qa-segika.github.io/segika-onizleme/', root + '/'));
        return handler.fulfill({ status: localResponse.status, contentType: localResponse.headers.get('content-type'), body: Buffer.from(await localResponse.arrayBuffer()) });
      }
      if (!url.startsWith(root)) return handler.abort();
      return handler.continue();
    });
    for (const [i,url] of urls.entries()) {
      const response = await page.goto(url, { waitUntil: 'load' });
      assert.equal(response.status(), 404);
      const href = await page.getByRole('link', { name: /ana sayfaya dön/i }).getAttribute('href');
      const expected = i >= 2 ? '/segika-onizleme/' : '/';
      assert.equal(href, expected);
      assert.equal(await page.getByRole('link', { name: 'Fiyatlar' }).getAttribute('href'), (i >= 2 ? '/segika-onizleme' : '') + pricing);
      hrefs.push({ url, href });
    }
    return { check: '404 deep path (simulated HTTP 404)', hrefs };
  } finally {
    await page.close();
  }
}

async function quoteNavigation(browser) {
  const page = await launchPage(browser, { route: 'hakkimizda', width: 390, theme: 'dark' });
  try {
    await page.goto(root + '/hakkimizda.html', { waitUntil: 'load' });
    await dismiss(page);
    const burger = page.locator('.burger');
    await burger.click();
    assert.equal(await burger.getAttribute('aria-expanded'), 'true');
    await page.keyboard.press('Escape');
    assert.equal(await burger.getAttribute('aria-expanded'), 'false');
    assert.equal(await burger.evaluate((el) => document.activeElement === el), true);
    const link = page.locator('main').getByRole('link', { name: 'Teklif alın', exact: true }).first();
    assert.equal(await link.evaluate((el) => el.href), root + '/#teklif');
    await Promise.all([page.waitForURL(root + '/#teklif'), link.click()]);
    await page.locator('#teklif .nl-form').waitFor({ state: 'visible' });
    const offer = page.locator('#teklif');
    const visible = await offer.evaluate((el) => ({ top: el.getBoundingClientRect().top, height: document.querySelector('#hdr').offsetHeight }));
    assert(visible.top >= visible.height);
    return { check: 'cross-page quote CTA and mobile navigation', from: 'hakkimizda', to: '/#teklif', ...visible };
  } finally { await page.close(); }
}

async function landingFormOverlays(browser) {
  const page = await launchPage(browser, { route: 'landing', width: 390, theme: 'dark' });
  try {
    await page.goto(root + '/landing.html', { waitUntil: 'load' });
    await dismiss(page);
    const formCard = page.locator('#kayit');
    const sticky = page.locator('.sticky');
    const whatsApp = page.locator('.waw .wa-fab');
    await formCard.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await sticky.waitFor({ state: 'hidden' });
    await whatsApp.waitFor({ state: 'hidden' });
    assert.equal(await sticky.evaluate((el) => getComputedStyle(el).visibility), 'hidden');
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await sticky.waitFor({ state: 'visible' });
    await whatsApp.waitFor({ state: 'visible' });
    return { check: 'landing mobile form overlays', hiddenWhileFormIntersects: true, visibleOutsideForm: true };
  } finally { await page.close(); }
}

/* Çerez şeridi: klavye tuzağı olmamalı, şerit içeriği örtmemeli.
   vanilla-cookieconsent bandı bir dialog gibi sayıp odağı içine hapsediyordu:
   Tab'a kaç basılırsa basılsın odak beş denetim arasında dönüyor, sayfaya
   çıkamıyordu (WCAG 2.1.2, A seviyesi; axe bunu yakalamaz). Yama
   vendor/cookieconsent/KAYNAK.txt'de; sürüm yükseltmede kaybolursa bu test
   başarısız olur. Tercih penceresi gerçek bir dialog, onun tuzağı korunmalı. */
async function cookieBar(browser) {
  const page = await launchPage(browser, { route: 'home', width: 1440, theme: 'dark', consent: false });
  try {
    await page.goto(root + '/', { waitUntil: 'load' });
    await page.locator('#cc-main .cm__btn').first().waitFor({ state: 'visible' });
    // Şerit yerine taşınıp ölçülene kadar bekle (uyku yerine koşul)
    await page.waitForFunction(() => {
      const el = document.getElementById('cc-main');
      const skip = document.querySelector('body > a.skip');
      return el && skip && skip.nextElementSibling === el
        && document.documentElement.classList.contains('cc-bar-on');
    }, null, { timeout: 8000, polling: 100 });

    /* Şerit odağı çalmamalı: ilk Tab durağı atlama bağlantısı olmalı.
       Odak bir kez banda düşerse Chrome'un sıralı gezinme başlangıcı orada
       kalır ve odak geri bırakılsa bile ilk Tab atlama bağlantısını atlar. */
    assert(
      await page.evaluate(() => !document.activeElement.closest('#cc-main')),
      'şerit açılışta odağı çalıyor',
    );
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => (document.activeElement.textContent || '').trim());
    assert.equal(first, 'İçeriğe geç', 'ilk Tab durağı atlama bağlantısı olmalı');

    // Şeridi geçip sayfaya çıkabilmeli — tuzak olmamalı
    const stops = [];
    for (let i = 0; i < 10; i += 1) {
      await page.keyboard.press('Tab');
      stops.push(await page.evaluate(() => !!document.activeElement.closest('#cc-main')));
    }
    assert(stops.includes(false), 'Tab şeridin dışına çıkamıyor: klavye tuzağı geri gelmiş');

    // Şerit içeriği örtmemeli: gövdeye şerit yüksekliği kadar boşluk eklenir
    const fit = await page.evaluate(() => ({
      bar: Math.round(document.querySelector('#cc-main .cm').getBoundingClientRect().height),
      pad: parseInt(getComputedStyle(document.body).paddingBottom) || 0,
      onBar: document.documentElement.classList.contains('cc-bar-on'),
    }));
    assert(fit.onBar, 'cc-bar-on sınıfı yok: gövde boşluğu uygulanmıyor');
    assert(fit.pad >= fit.bar, `gövde boşluğu (${fit.pad}px) şerit yüksekliğinden (${fit.bar}px) küçük`);

    // Tercih penceresinin tuzağı korunmalı (o gerçek bir dialog)
    await page.locator('#cc-main .cm__btn[data-role="show"]').click();
    await page.locator('#cc-main .pm').waitFor({ state: 'visible' });
    const inModal = [];
    for (let i = 0; i < 12; i += 1) {
      await page.keyboard.press('Tab');
      inModal.push(await page.evaluate(() => !!document.activeElement.closest('.pm')));
    }
    assert(inModal.every(Boolean), 'tercih penceresinin odak tuzağı kaybolmuş');

    return { check: 'cookie bar keyboard and coverage', firstStop: first, barHeight: fit.bar, bodyPad: fit.pad, escapesBar: true, modalTrapKept: true };
  } finally { await page.close(); }
}

async function legalPages(browser) {
  const page = await launchPage(browser, { route: 'index', width: 390, theme: 'dark' });
  try {
    const documents = [
      ['gizlilik', 'gizlilik.html'],
      ['kosullar', 'kullanim-kosullari.html'],
      ['cerez', 'cerez-politikasi.html'],
    ];
    for (const [, file] of documents) {
      await page.goto(root + '/' + file);
      assert((await page.locator('main [data-legal-copy]').innerText()).length > 300);
    }
    await page.goto(root + '/');
    await dismiss(page);
    for (const [id, file] of documents) {
      const source = await (await page.request.get(root + '/' + file)).text();
      const expected = await page.evaluate(html => new DOMParser().parseFromString(html,'text/html').querySelector('[data-legal-copy]').textContent.trim(), source);
      const link = page.locator(`.ftr :is(.ftr-legal, .ftr-cols) [data-modal="${id}"]`);
      assert.equal(await link.getAttribute('href'), root + '/' + file);
      await link.click();
      await page.waitForFunction(text => document.querySelector('dialog.pmodal[open] .pm-body')?.textContent.trim() === text, expected);
      await page.keyboard.press('Escape');
      await page.locator('dialog.pmodal').waitFor({state:'hidden'});
    }
    return {check:'legal pages and shared modal content',documents:documents.length};
  } finally {
    await page.close();
  }
}

async function seoRoutes(browser) {
  const known = new Set(seo.pages.map(({ path }) => path));
  assert.equal(known.size, seo.pages.length, 'Tekrarlanan canlı sayfa adresi');
  const sources = new Set(seo.redirects.map(({ from }) => from));
  assert.equal(sources.size, seo.redirects.length, 'Tekrarlanan yönlendirme kaynağı');
  for (const { from, to, status } of seo.redirects) {
    assert(!known.has(from) && known.has(to), `Geçersiz yönlendirme: ${from} → ${to}`);
    assert([301, 308].includes(status));
  }

  const implemented = seo.pages.filter(({ file }) => file);
  assert(implemented.some(({ path }) => path === pricing), 'Fiyatlandırma çıktı eşlemesi eksik');
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.route((url) => url.origin !== new URL(root).origin, (handle) => handle.abort());
  try {
    for (const entry of implemented) {
      const expectedFile = entry.path.slice(1) + (entry.path.endsWith('/') ? 'index.html' : '');
      assert.equal(entry.file, expectedFile, entry.path);
      await fs.access(path.join(source, 'site', entry.file));
      const response = await page.goto(root + entry.path, { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200, entry.path);
      assert.equal(response.request().redirectedFrom(), null, entry.path);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), entry.canonical, entry.path);
      assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'), entry.canonical, entry.path);
      const robots = await page.evaluate(() => document.querySelector('meta[name="robots"]')?.content);
      assert(!robots?.split(',').some((value) => value.trim().toLowerCase() === 'noindex'), entry.path);
      assert.equal(await page.locator('main h1').count(), 1, entry.path);
    }
  } finally {
    await page.close();
  }
  return { check: 'SEO route inventory and implemented canonicals', pages: known.size, redirects: sources.size, implemented: implemented.map(({ path }) => path) };
}

async function integrationLoop(browser) {
  const page = await launchPage(browser, { route: 'index', width: 390, theme: 'dark' });
  try {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(root + '/', { waitUntil: 'load' });
    await dismiss(page);
    assert.equal(await page.locator('.home-hero h1').innerText(), 'SGK işleri kendi kendine yürüsün.');
    const sheet = page.getByRole('figure', { name: /SGK işlem dökümü/ });
    await sheet.getByText('Temsili').waitFor();
    assert.equal(await sheet.locator('.home-print-rows > li').count(), 7);
    const printToggle = sheet.getByRole('button', { name: 'Dökümü duraklat' });
    await printToggle.press('Enter');
    await sheet.getByRole('button', { name: 'Dökümü sürdür' }).waitFor();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await printToggle.waitFor({ state: 'hidden' });
    await page.waitForFunction(() => [...document.querySelectorAll('.home-print-rows > li')].every((li) => li.checkVisibility()));
    assert.equal(await sheet.locator('[data-print-workers]').innerText(), '191');
    assert.equal(await sheet.locator('[data-print-total]').innerText(), '605.943,32');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const strip = page.locator('.home-hero .home-integrations');
    const track = strip.locator('.home-integrations-track');
    const proof = strip.locator('.home-integrations-proof');
    assert.match(await proof.innerText(), /1,7 Mn\+ çalışan \/ ay/);
    assert.match(await proof.innerText(), /20\.000\+ firmanın tercihi/);
    const pause = strip.getByRole('button', { name: 'Akışı duraklat' });
    assert.equal(await strip.getByRole('listitem').count(), 9);
    assert.equal(await page.locator('.home-hero [data-badge]').count(), 0);
    assert.equal(await track.evaluate((el) => getComputedStyle(el).animationPlayState), 'running');
    await pause.press('Enter');
    assert.equal(await track.evaluate((el) => getComputedStyle(el).animationPlayState), 'paused');
    const widths = [320, 1440, 2560];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const seam = await track.evaluate(async (el) => {
        const [first, copy] = el.children;
        const [animation] = el.getAnimations();
        await animation.ready;
        const proof = el.closest('.home-integrations-content').querySelector('.home-integrations-proof');
        animation.currentTime = 0;
        const start = first.getBoundingClientRect();
        const proofStart = proof.getBoundingClientRect();
        animation.currentTime = animation.effect.getTiming().duration - 1;
        const end = copy.getBoundingClientRect();
        const proofEnd = proof.getBoundingClientRect();
        const window = el.parentElement.getBoundingClientRect();
        return {
          offset: Math.abs(start.left - end.left),
          matchedWidths: start.width === end.width,
          fillsWindow: start.width >= el.parentElement.clientWidth,
          fixedProof: proofStart.left === proofEnd.left && proofStart.top === proofEnd.top,
          centeredProof: Math.abs(proofEnd.left + proofEnd.width / 2 - window.left - window.width / 2) < 1,
          sharedRow: Math.abs(proofEnd.top + proofEnd.height / 2 - window.top - window.height / 2) < 1,
          stacked: proofEnd.bottom <= window.top,
        };
      });
      assert(seam.offset < 1 && seam.matchedWidths && seam.fillsWindow, JSON.stringify({ width, ...seam }));
      assert(seam.fixedProof && seam.centeredProof && (width >= 1024 ? seam.sharedRow : seam.stacked),
        JSON.stringify({ width, ...seam }));
    }
    await strip.getByRole('button', { name: 'Akışı sürdür' }).press('Space');
    assert.equal(await track.evaluate((el) => getComputedStyle(el).animationPlayState), 'running');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await pause.waitFor({ state: 'hidden' });
    assert.equal(await track.evaluate((el) => el.getAnimations().length), 0);
    assert.equal(await strip.getByRole('listitem').count(), 9);
    const sectorLink = proof.getByRole('link', { name: 'Segika’yı kullanan sektörleri inceleyin' });
    await Promise.all([page.waitForURL(root + '/hizmetler.html#sektorler'), sectorLink.click()]);
    await page.locator('#sektorler').waitFor();
    return { check: 'hero integration loop, fixed proof and sector link', seamlessWidths: widths };
  } finally {
    await page.close();
  }
}

async function navParity(browser) {
  // Masaüstü menü, canlı segika.com menüsünün kaydıyla isim, sıra ve adres olarak birebir aynı olmalı.
  const live = require('./fixtures/live-nav.json').menu;
  const page = await launchPage(browser, { route: 'index', width: 1440, theme: 'dark' });
  try {
    await page.goto(root + '/', { waitUntil: 'load' });
    const ours = await page.evaluate(() => {
      const pathOf = (el) => (el && el.tagName === 'A' ? new URL(el.href).pathname : null);
      const text = (el) => el.textContent.replace(/\s+/g, ' ').trim();
      return [...document.querySelectorAll('.mm-nav .menu > li')].map((li) => {
        const top = li.querySelector(':scope > a, :scope > .mm-top > a');
        const node = { name: text(top), path: pathOf(top) };
        const panel = li.querySelector('.mm-panel');
        if (panel) node.items = [...panel.querySelectorAll('[data-mm-item]')].map((g) => {
          const head = g.querySelector('.mm-head, a');
          const item = { name: text(head), path: pathOf(head) };
          const sub = g.querySelector('.mm-sub');
          if (sub) item.items = [...sub.querySelectorAll('a')].map((a) => ({ name: text(a.querySelector('.mm-name')), path: pathOf(a) }));
          else item.name = text(g.querySelector('.mm-name') || head);
          return item;
        });
        return node;
      });
    });
    assert.deepEqual(ours, live);
    return { check: 'header menu matches live segika.com menu', topItems: ours.length };
  } finally { await page.close(); }
}

async function flows(browser) {
  if (params.has('--skip-flows')) return [];
  const tasks = [
    ['seo routes', () => seoRoutes(browser)],
    ['nav parity', () => navParity(browser)],
    ['hero integration loop', () => integrationLoop(browser)],
    ['prices', () => prices(browser)],
    ['404', () => fallback404(browser)],
    ['quote navigation', () => quoteNavigation(browser)],
    ['cookie bar', () => cookieBar(browser)],
    ['legal pages', () => legalPages(browser)],
    ['landing form overlays', () => landingFormOverlays(browser)],
    ...['hizmetler','hakkimizda','landing','ucretsiz-deneme'].map((route) => ['lead-' + route, () => legacyLead(browser, route)]),
  ];
  const results = [];
  for (const [check, task] of tasks) {
    try { results.push(await task()); }
    catch (error) { results.push({ check, error: error.stack }); }
  }
  return results;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.SEGIKA_CHROME || undefined, headless: true });
  const specs = params.has('--flows-only') ? [] : routes.flatMap((route) => widths.flatMap((width) => themes.map((theme) => ({ route, width, theme }))));
  const rows = [];
  const parallel = Number(params.get('--parallel') || 1);
  for (let i = 0; i < specs.length; i += parallel) {
    const batch = await Promise.all(specs.slice(i, i + parallel).map((spec) => audit(browser, spec)));
    rows.push(...batch);
    for (const row of batch) {
      console.error(`${row.route} ${row.theme} ${row.width}: ${row.failure?.split('\n')[0] ?? 'ok'} x=${row.documentWidth ?? '-'} overflow=${row.elementOverflows?.length ?? '-'} localErrors=${row.errors.length} axe=${row.violations?.map((v) => v.id + '(' + v.nodes.length + ')').join(',') ?? '-'}`);
    }
  }
  const version = browser.version();
  const out = path.join(output, `sitewide-qa-${label}.json`);
  const save = (interactions) => {
    const summary = {
      browserCases: rows.length,
      layoutFailures: rows.filter((row) => row.failure || row.documentWidth !== row.viewportWidth || row.elementOverflows.length || row.h1.length !== 1 || row.main !== 1).length,
      unexpectedModes: rows.filter((row) => !row.failure && row.mode !== row.theme).length,
      missingGreenBrand: rows.filter((row) => !row.failure && row.brand !== 'segika-green').length,
      casesWithPageErrors: rows.filter((row) => row.errors.length).length,
      casesWithMissingHashTargets: rows.filter((row) => row.brokenAnchors?.length).length,
      casesWithAxeViolations: rows.filter((row) => row.violations?.length).length,
      interactionsPassed: interactions.filter((entry) => !entry.error).length,
      interactionsFailed: interactions.filter((entry) => entry.error).length,
    };
    return fs.writeFile(out, JSON.stringify({ version, label, root, scope: 'Local assets and reduced motion. No outbound link navigation or actual mail is sent.', summary, audit: rows, interactions }, null, 2) + '\n');
  };
  await fs.mkdir(output, { recursive: true });
  await save([]);
  const interactions = await flows(browser);
  await browser.close();
  await save(interactions);
  console.error(out);
  if (rows.some(row=>row.failure || row.documentWidth !== row.viewportWidth || row.elementOverflows?.length || row.errors.length || row.violations?.length || row.brokenAnchors?.length || row.h1?.length !== 1 || row.mode !== row.theme || row.brand !== 'segika-green') ||
      interactions.some(entry => entry.error)) process.exitCode = 1;
  for (const entry of interactions) console.error(entry.check, entry.route || '', entry.error ? entry.error.split('\n')[0] : 'ok');
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
