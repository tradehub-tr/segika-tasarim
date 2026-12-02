// Kanonik rotaların ortak SEO, bağlantı ve Pages kontrolleri. Ahmet sayfaları ayrıca OG görsel sözleşmesinden geçer.
// browser-audit.cjs akışlarına bağlanır; tek başına çalışmaz.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const seo = require('../seo/routes.json');
const factScopeSource = require('../site/assets/data/ali-live-facts.json').scopeSource;

// Sayfaya özel OG görseli ve Twitter kartı teslim edilen Ahmet rotaları.
const AHMET_ROUTES = [
  '/', '/blog/', '/duyurular/', '/hakkimizda/', '/iletisim/', '/danismanlik-hizmetleri/',
  '/danismanlik/insan-kaynaklari-yonetimi/', '/danismanlik/is-ve-sosyal-guvenlik-hukuku-danismanligi/',
  '/danismanlik/personel-bulma-ve-ise-alim/', '/program-ozellikleri/fiyatlandirma/', '/author/admin/',
  '/duyurular/page/2/', '/duyurular/page/3/', '/duyurular/page/4/', '/duyurular/page/5/',
  '/kategori/danismanlik/', '/kategori/duyurular/', '/kategori/program-ozellikleri/', '/kategori/uncategorized/',
  '/sitemap.html',
];
// GitHub Pages proje sitesi alt dizini (pages.yml: https://tradehub-tr.github.io/segika-tasarim/). Test, ağ isteği
// göndermeden bu ön eki yerel önizlemeye eşler.
const PAGES_ORIGIN = 'https://qa-segika.github.io';
const PAGES_BASE = '/segika-tasarim/';

// layout.js ile eklenen ortak hedefler (statik HTML'de yoktur; sharedLayout akışı varlığını doğrular).
const JS_IDS = ['top', 'cerez-ayarlari', 'teklif'];
const mapped = () => seo.pages.filter(({ file }) => file);
const known = () => new Set(seo.pages.map(({ path: p }) => p));
const expectedCanonical = (entry) => entry.newCanonical ?? entry.canonical;
const expectedRobots = (entry) => entry.newRobots ?? entry.robots;
const robotsDirectives = (robots) => robots.toLowerCase().split(',').map((value) => value.trim()).sort();
const sitePathOf = (url) => {
  // Üretim alan adındaki veya yerel önizlemedeki bir adresin site köküne göre yolunu verir.
  const { pathname } = new URL(url);
  return pathname;
};

async function imageSize(file) {
  const data = await fs.readFile(file);
  if (data.subarray(1, 4).toString() === 'PNG') return { type: 'png', width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
  if (data[0] === 0xff && data[1] === 0xd8) {
    let i = 2;
    while (i < data.length) {
      const marker = data[i + 1];
      const length = data.readUInt16BE(i + 2);
      if ([0xc0, 0xc1, 0xc2, 0xc3].includes(marker)) return { type: 'jpeg', height: data.readUInt16BE(i + 5), width: data.readUInt16BE(i + 7) };
      i += 2 + length;
    }
  }
  if (data.subarray(0, 4).toString() === 'RIFF' && data.subarray(8, 12).toString() === 'WEBP') {
    const chunk = data.subarray(12, 16).toString();
    if (chunk === 'VP8X') return { type: 'webp', width: 1 + data.readUIntLE(24, 3), height: 1 + data.readUIntLE(27, 3) };
    if (chunk === 'VP8 ') return { type: 'webp', width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff };
    if (chunk === 'VP8L') {
      const bits = data.readUInt32LE(21);
      return { type: 'webp', width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  }
  throw new Error('Görsel boyutu okunamadı: ' + file);
}

function readHead() {
  const meta = (selector) => document.querySelector(selector)?.getAttribute('content') ?? null;
  const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((script) => {
    try { JSON.parse(script.textContent); return true; } catch { return false; }
  });
  return {
    title: document.title.trim(),
    description: meta('meta[name="description"]'),
    canonical: [...document.querySelectorAll('link[rel="canonical"]')].map((link) => link.getAttribute('href')),
    robots: [...document.querySelectorAll('meta[name="robots"]')].map((el) => el.content),
    og: {
      title: meta('meta[property="og:title"]'), description: meta('meta[property="og:description"]'),
      url: meta('meta[property="og:url"]'), image: meta('meta[property="og:image"]'),
      width: meta('meta[property="og:image:width"]'), height: meta('meta[property="og:image:height"]'),
      alt: meta('meta[property="og:image:alt"]'), type: meta('meta[property="og:type"]'),
    },
    twitter: {
      card: meta('meta[name="twitter:card"]'), title: meta('meta[name="twitter:title"]'),
      description: meta('meta[name="twitter:description"]'), image: meta('meta[name="twitter:image"]'),
      alt: meta('meta[name="twitter:image:alt"]'),
    },
    prev: document.querySelector('link[rel="prev"]')?.getAttribute('href') ?? null,
    next: document.querySelector('link[rel="next"]')?.getAttribute('href') ?? null,
    visiblePrev: document.querySelector('main a[rel~="prev"]')?.href ?? null,
    visibleNext: document.querySelector('main a[rel~="next"]')?.href ?? null,
    h1: document.querySelectorAll('h1').length,
    mainH1: document.querySelectorAll('main h1').length,
    jsonLd: ld,
    anchors: [...document.querySelectorAll('a[href]')].map((a) => ({ href: a.getAttribute('href'), url: a.href, sourceCitation: Boolean(a.closest('.ap-source,.at-source-note,[data-source-citation]')), text: a.textContent.trim().replace(/\s+/g, ' ').slice(0, 60) })),
    ids: [...document.querySelectorAll('[id]')].map((el) => el.id),
  };
}

// Statik HTML (JavaScript kapalı): rota envanteri, meta/OG/Twitter, robots, H1, sayfalama ve sayfa içi bağlantılar.
async function seoInventory({ browser, root, source }) {
  const inventory = known();
  assert.equal(inventory.size, seo.pages.length, 'Tekrarlanan canlı sayfa adresi');
  const sources = new Set(seo.redirects.map(({ from }) => from));
  assert.equal(sources.size, seo.redirects.length, 'Tekrarlanan yönlendirme kaynağı');
  for (const { from, to, status } of seo.redirects) {
    assert(!inventory.has(from) && inventory.has(to), `Geçersiz yönlendirme: ${from} → ${to}`);
    assert([301, 308].includes(status));
  }
  const implemented = mapped();
  const implementedPaths = new Set(implemented.map(({ path: p }) => p));
  for (const route of AHMET_ROUTES) assert(implementedPaths.has(route), 'Eşlenmemiş Ahmet rotası: ' + route);

  // Eski adresler ayrı kanonik sayfa olarak yayımlanmaz. Statik yönlendirme dosyası varsa hedefi ve noindex doğrulanır.
  const redirectSources = [];
  for (const { from, to, staticFallback } of seo.redirects) {
    // Sonda eğik çizgisi olmayan kaynak (/iletisim) statik sunucuda dizin yönlendirmesiyle hedefe gider; yalnız aynı adlı dosya yasaktır.
    const candidates = from.endsWith('/') ? [from.slice(1) + 'index.html', from.slice(1, -1) + '.html'] : [from.slice(1), from.slice(1) + '.html'];
    for (const candidate of candidates) {
      const exists = await fs.access(path.join(source, 'site', candidate)).then(() => true, () => false);
      const stat = exists ? await fs.stat(path.join(source, 'site', candidate)) : null;
      assert.equal(Boolean(stat?.isFile()), candidate === staticFallback, `Yönlendirme kaynağı: site/${candidate}`);
      if (candidate === staticFallback) {
        const html = await fs.readFile(path.join(source, 'site', candidate), 'utf8');
        const refresh = html.match(/<meta http-equiv="refresh" content="0;url=([^"]+)">/)?.[1];
        const canonical = html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
        assert(refresh, `${from}: statik yönlendirme hedefi`);
        assert.equal(new URL(refresh, seo.origin + from).href, seo.origin + to);
        assert.equal(canonical, seo.origin + to);
        assert(html.includes('<meta name="robots" content="noindex, follow">'));
      }
    }
    redirectSources.push(seo.origin + from);
  }

  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.route((url) => url.origin !== new URL(root).origin, (handle) => handle.abort());
  const rows = [];
  const titles = new Map();
  const descriptions = new Map();
  const linkTargets = new Map();
  try {
    for (const entry of implemented) {
      const expectedFile = entry.path.slice(1) + (entry.path.endsWith('/') ? 'index.html' : '');
      assert.equal(entry.file, expectedFile, entry.path);
      await fs.access(path.join(source, 'site', entry.file));
      const response = await page.goto(root + entry.path, { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200, entry.path);
      assert.equal(response.request().redirectedFrom(), null, entry.path);
      const head = await page.evaluate(readHead);
      const canonical = expectedCanonical(entry);
      const label = entry.path;
      assert(canonical, `${label}: beklenen canonical yok`);
      assert.deepEqual(head.canonical, [canonical], `${label}: canonical`);
      assert.equal(sitePathOf(canonical), entry.path, `${label}: canonical kendine işaret etmeli`);
      assert(!redirectSources.includes(canonical), `${label}: canonical yönlendirme kaynağı`);
      assert.equal(head.og.url, canonical, `${label}: og:url`);

      // Robots: kaynak politikası korunur. Kaynakta noindex varsa yerelde de noindex olmalı; teknik sayfada açık karar (newRobots) gerekir.
      const robots = expectedRobots(entry);
      assert(robots, `${label}: robots politikası kayıtlı değil (teknik sayfa için newRobots)`);
      const ahmetRoute = AHMET_ROUTES.includes(label);
      assert.equal(head.robots.length, 1, `${label}: tek meta robots`);
      assert.deepEqual(robotsDirectives(head.robots[0]), robotsDirectives(robots), `${label}: robots politikası`);

      assert(head.title, `${label}: title`);
      assert(head.description && (!ahmetRoute || head.description.length >= 50), `${label}: description`);
      assert(!titles.has(head.title), `${label}: title ${titles.get(head.title)} ile aynı`);
      assert(!descriptions.has(head.description), `${label}: description ${descriptions.get(head.description)} ile aynı`);
      titles.set(head.title, label);
      descriptions.set(head.description, label);

      let ogImage = head.og.image;
      if (ahmetRoute) {
        for (const key of ['title', 'description', 'image', 'alt']) assert(head.og[key], `${label}: og:${key}`);
        assert.equal(head.twitter.card, 'summary_large_image', `${label}: twitter:card`);
        for (const key of ['title', 'description', 'alt']) assert(head.twitter[key], `${label}: twitter:${key}`);
        assert.equal(head.twitter.image, head.og.image, `${label}: twitter:image`);
        assert.equal(head.og.width, '1200', `${label}: og:image:width`);
        assert.equal(head.og.height, '630', `${label}: og:image:height`);
        const ogUrl = new URL(head.og.image);
        ogImage = ogUrl.pathname;
        assert.equal(ogUrl.origin, seo.origin, `${label}: og:image üretim alan adında olmalı`);
        const ogFile = path.join(source, 'site', decodeURIComponent(ogUrl.pathname).slice(1));
        const size = await imageSize(ogFile);
        assert.deepEqual([size.width, size.height], [1200, 630], `${label}: OG dosyası ${ogUrl.pathname} ${size.width}×${size.height}`);
        const ogResponse = await page.request.get(root + ogUrl.pathname);
        assert.equal(ogResponse.status(), 200, `${label}: OG dosyası yerelde sunulmuyor`);
      }

      assert.equal(head.h1, 1, `${label}: tek H1`);
      assert.equal(head.mainH1, 1, `${label}: H1 main içinde`);
      assert(head.jsonLd.every(Boolean), `${label}: JSON-LD ayrıştırılamadı`);

      // Sayfalama: rel prev/next üretim alan adında, envanterde ve çift yönlü; görünür sayfalama aynı rotaya yerelde gider.
      for (const [rel, value, visible] of [['prev', head.prev, head.visiblePrev], ['next', head.next, head.visibleNext]]) {
        if (!value) continue;
        const target = new URL(value);
        assert.equal(target.origin, seo.origin, `${label}: rel=${rel} üretim alan adında olmalı`);
        assert(inventory.has(target.pathname), `${label}: rel=${rel} envanter dışı ${target.pathname}`);
        if (implementedPaths.has(target.pathname)) {
          assert(visible, `${label}: görünür ${rel} bağlantısı yok`);
          assert.equal(new URL(visible).origin, new URL(root).origin, `${label}: görünür ${rel} yerel olmalı`);
          assert.equal(new URL(visible).pathname, target.pathname, `${label}: görünür ${rel} hedefi`);
        }
      }

      // Kaynak atfı canlı sayfayı işaret eder. Gezinme ve içerik bağlantıları yerel hedefe gider.
      const liveToReady = head.anchors.filter(({ url, sourceCitation }) => {
        if (sourceCitation && (url === canonical || url === factScopeSource)) return false;
        const target = new URL(url);
        return target.origin === seo.origin && (implementedPaths.has(target.pathname) || sources.has(target.pathname));
      });
      assert.deepEqual(liveToReady, [], `${label}: hazır rotaya canlı bağlantı`);
      for (const { url, href } of head.anchors) {
        const target = new URL(url);
        if (target.origin !== new URL(root).origin) continue;
        if (target.pathname === new URL(page.url()).pathname && target.search === '') {
          if (target.hash.length > 1) {
            const id = decodeURIComponent(target.hash.slice(1));
            if (!JS_IDS.includes(id)) assert(head.ids.includes(id), `${label}: sayfa içi hedef yok ${href}`);
          }
          continue;
        }
        const key = target.origin + target.pathname;
        if (!linkTargets.has(key)) linkTargets.set(key, { from: label, hashes: new Set() });
        if (target.hash.length > 1) linkTargets.get(key).hashes.add(decodeURIComponent(target.hash.slice(1)));
      }
      rows.push({ path: entry.path, title: head.title, robots: head.robots[0], og: ogImage, prev: head.prev, next: head.next, anchors: head.anchors.length });
    }

    // Yerel bağlantı sağlığı: yönlendirmesiz 200 ve hedef sayfada çapa.
    const broken = [];
    for (const [url, { from, hashes }] of linkTargets) {
      try {
        const response = await page.request.get(url, { maxRedirects: 0, maxRetries: 2 });
        if (response.status() !== 200) {
          broken.push({ url: url.replace(root, ''), from, status: response.status() });
          continue;
        }
        if (hashes.size) {
          const markup = await response.text();
          const ids = await page.evaluate((html) =>
            [...new DOMParser().parseFromString(html, 'text/html').querySelectorAll('[id]')].map((el) => el.id),
          markup);
          for (const id of hashes) if (!ids.includes(id) && !JS_IDS.includes(id)) broken.push({ url: url.replace(root, '') + '#' + id, from, status: 'çapa yok' });
        }
      } catch (error) {
        broken.push({ url: url.replace(root, ''), from, status: String(error).slice(0, 80) });
      }
    }
    assert.deepEqual(broken, [], 'Kırık yerel bağlantı');
    return {
      check: 'SEO inventory, metadata, OG files, robots, pagination and static link health',
      pages: inventory.size, redirects: sources.size, implemented: implemented.length,
      ahmetRoutes: AHMET_ROUTES.length, localLinkTargets: linkTargets.size, rows,
    };
  } finally {
    await page.close();
  }
}

// JavaScript açık: ortak header, mega menü, mobil menü, footer ve teklif bağlantıları her hazır rotada aynı kurala uyar.
async function sharedLayout({ launchPage, dismiss, root }) {
  const implementedPaths = new Set(mapped().map(({ path: p }) => p));
  const results = [];
  for (const route of AHMET_ROUTES) {
    const page = await launchPage({ route, width: 1440, theme: 'dark' });
    try {
      await page.goto(root + route, { waitUntil: 'load' });
      await dismiss(page);
      const data = await page.evaluate(() => {
        const collect = (selector) => [...document.querySelectorAll(selector)].map((a) => ({ text: a.textContent.trim().replace(/\s+/g, ' ').slice(0, 60), url: a.href, raw: a.getAttribute('href') }));
        return {
          header: collect('#hdr .mm-nav a[href]'),
          mobile: collect('#mnav a[href]'),
          footer: collect('footer.ftr a[href]'),
          offer: collect('a.ftr-close-btn, main a[href$="#teklif"]'),
          teklif: Boolean(document.getElementById('teklif')),
          currentTop: [...document.querySelectorAll('#hdr .mm-nav [data-current], #hdr .mm-nav [aria-current="page"]')].map((a) => a.textContent.trim()),
        };
      });
      const offenders = [];
      for (const [area, links] of Object.entries({ header: data.header, mobile: data.mobile, footer: data.footer })) {
        for (const link of links) {
          const url = new URL(link.url);
          if (url.origin === seo.origin && implementedPaths.has(url.pathname)) offenders.push({ area, ...link, reason: 'hazır rota canlıya gidiyor' });
          if (url.origin === new URL(root).origin && !link.raw.startsWith('#') && !implementedPaths.has(url.pathname) && !/\.html$/.test(url.pathname)) offenders.push({ area, ...link, reason: 'yerel hedef envanterde değil' });
        }
      }
      assert.deepEqual(offenders, [], route + ': ortak bağlantılar');
      assert(data.teklif, route + ': #teklif formu yok');
      for (const link of data.offer) assert.equal(link.url, root + '/#teklif', route + ': teklif bağlantısı ' + link.raw);
      assert.equal(data.mobile.length > 0, true, route + ': mobil menü bağlantısı yok');
      results.push({ route, header: data.header.length, mobile: data.mobile.length, footer: data.footer.length, offer: data.offer.length, current: data.currentTop });
    } finally { await page.close(); }
  }
  // Ortak bağlantıların hedefleri (her sayfada aynı olduğundan bir kez) yönlendirmesiz 200 döner.
  const page = await launchPage({ route: '/', width: 1440, theme: 'dark' });
  try {
    await page.goto(root + '/', { waitUntil: 'load' });
    const targets = await page.evaluate(() => [...new Set([...document.querySelectorAll('#hdr a[href], #mnav a[href], footer.ftr a[href]')].map((a) => a.href.split('#')[0]))]);
    const local = targets.filter((url) => url.startsWith(root));
    const bad = [];
    for (const url of local) {
      const response = await page.request.get(url, { maxRedirects: 0 });
      if (response.status() !== 200) bad.push({ url: url.replace(root, ''), status: response.status() });
    }
    assert.deepEqual(bad, [], 'Ortak menü/footer yerel hedefleri');
    return { check: 'shared header, mobile menu, footer and quote links on Ahmet routes', routes: results.length, localSharedTargets: local.length, results };
  } finally { await page.close(); }
}

// GitHub Pages proje alt dizini: her rota /segika-tasarim/ altında açılır, varlık ve bağlantılar alt dizinden çıkmaz.
async function pagesSubpath({ browser, root }) {
  const implemented = mapped();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const escapes = [];
  const failures = [];
  await page.route('**/*', async (handle) => {
    const url = new URL(handle.request().url());
    if (url.origin === PAGES_ORIGIN) {
      if (!url.pathname.startsWith(PAGES_BASE)) {
        escapes.push(url.pathname);
        return handle.fulfill({ status: 404, body: 'alt dizin dışı' });
      }
      // Python önizleme sunucusunun kısa bağlantı kuyruğu için birkaç deneme.
      for (let attempt = 0; ; attempt++) {
        try {
          const local = await fetch(root + '/' + url.pathname.slice(PAGES_BASE.length) + url.search);
          return await handle.fulfill({ status: local.status, contentType: local.headers.get('content-type') || undefined, body: Buffer.from(await local.arrayBuffer()) });
        } catch (error) {
          if (attempt >= 4) { failures.push({ url: url.href, status: String(error.cause?.code || error.message) }); return handle.abort().catch(() => {}); }
          await new Promise((resolve) => setTimeout(resolve, 150 * (attempt + 1)));
        }
      }
    }
    return handle.abort();
  });
  page.on('response', (response) => {
    if (response.url().startsWith(PAGES_ORIGIN) && response.status() >= 400) failures.push({ url: response.url(), status: response.status() });
  });
  const rows = [];
  try {
    for (const entry of implemented) {
      const url = PAGES_ORIGIN + PAGES_BASE + entry.path.slice(1);
      const response = await page.goto(url, { waitUntil: 'load' });
      assert.equal(response.status(), 200, 'Pages ' + entry.path);
      await page.waitForSelector('#hdr', { timeout: 5000 });
      const anchors = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.href));
      const outside = anchors.filter((href) => href.startsWith(PAGES_ORIGIN) && !href.startsWith(PAGES_ORIGIN + PAGES_BASE));
      assert.deepEqual(outside, [], 'Pages alt dizin dışı bağlantı ' + entry.path);
      const home = await page.locator('#hdr a.logo').evaluate((a) => a.href);
      assert.equal(home, PAGES_ORIGIN + PAGES_BASE, 'Pages logo ' + entry.path);
      rows.push({ path: entry.path, anchors: anchors.length });
    }
    assert.deepEqual(escapes, [], 'Alt dizin dışına istek');
    assert.deepEqual(failures, [], 'Pages alt dizinde hata yanıtı');
    return { check: 'GitHub Pages subpath for mapped routes', base: PAGES_BASE, routes: rows.length };
  } finally { await page.close(); }
}

// Mobil durum: ilk açılışta çerez paneli erişilebilir; kabulden sonra skip link, menü odağı, yatay dar ekranda menü kaydırma ve ana CTA.
async function mobileState({ browser, root }) {
  const viewports = [{ width: 320, height: 568 }, { width: 568, height: 320 }];
  const routes = ['/', '/hakkimizda/', '/duyurular/page/3/', '/sitemap.html'];
  const results = [];
  for (const viewport of viewports) {
    for (const route of routes) {
      const context = await browser.newContext({ viewport, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await page.route((url) => url.origin !== new URL(root).origin, (handle) => handle.abort());
      const label = `${route} ${viewport.width}×${viewport.height}`;
      try {
        await page.goto(root + route, { waitUntil: 'load' });
        const dialog = page.locator('#cc-main .cm');
        await dialog.waitFor({ state: 'visible', timeout: 8000 });
        const box = await dialog.boundingBox();
        assert(box && box.x >= 0 && box.x + box.width <= viewport.width + 1, label + ': çerez paneli yatayda taşıyor');
        const accept = dialog.getByRole('button').first();
        await accept.focus();
        assert(await accept.evaluate((el) => el === document.activeElement), label + ': çerez düğmesi odak almıyor');
        const acceptBox = await accept.boundingBox();
        assert(acceptBox && acceptBox.y + acceptBox.height <= viewport.height + 1 || await dialog.evaluate((el) => el.scrollHeight > el.clientHeight), label + ': çerez düğmesine ulaşılamıyor');
        // Pencere kapanış geçişi bitince (kütüphanenin cc:onModalHide olayı) odak durumunu ölç.
        const hidden = page.evaluate(() => new Promise((resolve) => addEventListener('cc:onModalHide', () => setTimeout(resolve, 50), { once: true })));
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => window.CookieConsent?.validConsent?.(), null, { timeout: 8000 });
        await dialog.waitFor({ state: 'hidden' });
        await hidden;

        // Kabulden sonra odak sıfırlanır; başka yere tıklamadan ilk Tab sayfanın başından başlar.
        assert(await page.evaluate(() => document.activeElement === document.body), label + ': odak gizli çerez penceresinde kaldı');
        await page.keyboard.press('Tab');
        const first = await page.evaluate(() => ({ href: document.activeElement.getAttribute('href'), html: document.activeElement.outerHTML.slice(0, 90) }));
        assert.equal(first.href, '#main', label + ': ilk Tab skip link olmalı ' + JSON.stringify(first));
        await page.keyboard.press('Enter');
        assert(await page.evaluate(() => location.hash === '#main'), label + ': skip link');

        await page.evaluate(() => window.scrollTo(0, 0));
        const burger = page.locator('.burger');
        await burger.click();
        assert.equal(await burger.getAttribute('aria-expanded'), 'true', label + ': menü açılmadı');
        const nav = page.locator('#mnav');
        await nav.waitFor({ state: 'visible' });
        const lastLink = nav.locator('.row a').last();
        await lastLink.scrollIntoViewIfNeeded();
        const lastBox = await lastLink.boundingBox();
        assert(lastBox && lastBox.y >= 0 && lastBox.y + lastBox.height <= viewport.height + 1, label + ': menünün son bağlantısına kaydırılamıyor');
        const widths = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, nav: document.getElementById('mnav').scrollWidth, vw: innerWidth }));
        assert(widths.doc <= widths.vw && widths.nav <= widths.vw, label + ': menü yatay taşıyor ' + JSON.stringify(widths));
        await page.keyboard.press('Escape');
        assert.equal(await burger.getAttribute('aria-expanded'), 'false', label + ': Escape menüyü kapatmadı');
        assert(await burger.evaluate((el) => el === document.activeElement), label + ': odak menü düğmesine dönmedi');

        // Ana CTA: sayfadaki ilk teklif/ücretsiz deneme eylemi görünür ve dokunma hedefi en az 24 px.
        const cta = page.locator('main a.btn, main .btn').filter({ visible: true }).first();
        const ctaCount = await cta.count();
        let ctaBox = null;
        if (ctaCount) {
          await cta.scrollIntoViewIfNeeded();
          ctaBox = await cta.boundingBox();
          assert(ctaBox.height >= 24 && ctaBox.x >= 0 && ctaBox.x + ctaBox.width <= viewport.width + 1, label + ': ana CTA');
        }
        const offer = page.locator('footer a.ftr-close-btn, #teklif .nl-form button').first();
        await offer.scrollIntoViewIfNeeded();
        const offerBox = await offer.boundingBox();
        assert(offerBox && offerBox.height >= 24, label + ': teklif eylemi');
        results.push({ route, viewport: `${viewport.width}×${viewport.height}`, cookie: [Math.round(box.width), Math.round(box.height)], cta: ctaBox && Math.round(ctaBox.height), offer: Math.round(offerBox.height) });
      } finally { await context.close(); }
    }
  }
  return { check: 'mobile cookie panel, skip link, menu focus/scroll and CTA', cases: results.length, results };
}

module.exports = { AHMET_ROUTES, seoInventory, sharedLayout, pagesSubpath, mobileState, imageSize, mapped };
