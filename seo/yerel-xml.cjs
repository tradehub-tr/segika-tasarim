// Yerel kapsam için denetlenebilir XML site haritası ve robots.txt TASLAĞI üretir. Çıktı site/ altına yazılmaz,
// bu yüzden GitHub Pages yayınına girmez ve canlı karar yerine geçmez. Ayrıntı: seo/uretim-gecisi.md
//   node seo/yerel-xml.cjs [çıktı-klasörü]
const fs = require('node:fs/promises');
const path = require('node:path');
const seo = require('./routes.json');

const source = path.resolve(__dirname, '..');
const output = process.argv[2] || process.env.SEGIKA_QA_OUTPUT || path.join(source, 'artifacts/segika-ahmet-sayfalari/seo-yerel');
const noindex = (robots) => Boolean(robots?.split(',').some((value) => value.trim().toLowerCase() === 'noindex'));
const xmlEscape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

(async () => {
  const mapped = seo.pages.filter(({ file }) => file);
  const rows = [];
  for (const entry of mapped) {
    const canonical = entry.newCanonical ?? entry.canonical;
    const robots = entry.newRobots ?? entry.robots;
    const html = await fs.readFile(path.join(source, 'site', entry.file), 'utf8');
    const pageRobots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? null;
    const stat = await fs.stat(path.join(source, 'site', entry.file));
    // Canlı politika: XML yalnız kaynakta XML'de olan ve noindex taşımayan adresleri içerir; arşiv ve sayfalama dışarıda kalır.
    const include = entry.sourceInXml && !noindex(robots) && !noindex(pageRobots);
    rows.push({ path: entry.path, canonical, robots, pageRobots, sourceInXml: entry.sourceInXml, include, lastmod: stat.mtime.toISOString().slice(0, 10) });
  }
  const included = rows.filter((row) => row.include);
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<!-- YEREL DENETİM ÇIKTISI: yalnız yerelde hazır rotalar. Canlıda yayımlanmadı; üretim geçişinde 86 adresin tamamı hazır olduğunda yeniden üretilmeli. -->',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...included.map((row) => `  <url><loc>${xmlEscape(row.canonical)}</loc><lastmod>${row.lastmod}</lastmod></url>`),
    '</urlset>', ''].join('\n');
  const robotsTxt = [
    '# TASLAK, canlıda değil. Canlı robots.txt (1 Aralık 2026) WordPress tarafından üretiliyor: /wp-admin/ engeli,',
    '# Sitemap: /sitemap_index.xml, /sitemap.xml ve /sitemap.html. Statik sitede /wp-admin/ kalmayacağı için engel taşınmaz.',
    '# Üretim geçişinde Sitemap satırı yeni XML haritasının gerçek adresine göre doğrulanmalı; sitemap_index.xml için 301 gerekir.',
    'User-agent: *',
    'Disallow:',
    '',
    `Sitemap: ${seo.origin}/sitemap.xml`,
    '',
  ].join('\n');
  await fs.mkdir(output, { recursive: true });
  await fs.writeFile(path.join(output, 'sitemap-yerel.xml'), xml);
  await fs.writeFile(path.join(output, 'robots-taslak.txt'), robotsTxt);
  const report = {
    note: 'Yerel kapsam denetimi. Canlı yayın kararı değildir.',
    inventoryPages: seo.pages.length, mappedPages: mapped.length, notMapped: seo.pages.length - mapped.length,
    xmlIncluded: included.length, xmlExcluded: rows.filter((row) => !row.include).map(({ path: p, sourceInXml, robots }) => ({ path: p, sourceInXml, robots })),
    redirects: seo.redirects, rows,
  };
  await fs.writeFile(path.join(output, 'seo-yerel-rapor.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(`${included.length}/${mapped.length} eşlenmiş rota yerel XML taslağında; ${seo.pages.length - mapped.length} envanter adresi henüz eşlenmedi. ${output}`);
})().catch((error) => { console.error(error); process.exitCode = 1; });
