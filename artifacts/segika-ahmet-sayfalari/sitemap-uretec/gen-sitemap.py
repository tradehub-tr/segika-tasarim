#!/usr/bin/env python3
"""site/sitemap.html üreteci. Kaynaklar: canlı segika.com XML haritaları (1 Aralık 2026),
seo/routes.json envanteri ve canlı sayfa başlıkları (titles.json). Yerelde
site/<yol>/index.html varsa bağlantı yerel, yoksa canlı segika.com adresi."""
import json, os, re, html, sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = "/Users/ahmet/Desktop/segika-tasarim"
SITE = os.path.join(REPO, "site")
ORIGIN = "https://www.segika.com"

titles = json.load(open(os.path.join(HERE, "titles.json"), encoding="utf-8"))

lastmod = {}
for f in ("sitemap-misc", "page-sitemap", "post-sitemap"):
    t = open(os.path.join(HERE, "live", f + ".html"), encoding="utf-8").read()
    for loc, lm in re.findall(r"<loc>(.*?)</loc>\s*<lastmod>(.*?)</lastmod>", t, re.S):
        lastmod[loc.replace(ORIGIN, "")] = lm[:10]

AY = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"]
def tr_date(d):
    y, m, g = d.split("-")
    return f"{int(g)} {AY[int(m)-1]} {y}"

def name(p):
    if p == "/": return "Ana Sayfa"
    m = re.match(r"/duyurular/page/(\d+)/", p)
    if m: return f"Duyurular · Sayfa {m.group(1)}"
    if p in NAMES: return NAMES[p]
    t = titles[p]["title"]
    t = re.sub(r"\s*[–-]?\s*SGK Otomasyon Yazılımı$", "", t).strip()
    return t

NAMES = {"/author/admin/": "Yazar: admin", "/kategori/uncategorized/": "Kategorisiz (Uncategorized)"}

def local(p):
    f = os.path.join(SITE, p.strip("/"), "index.html") if p != "/" else os.path.join(SITE, "index.html")
    return os.path.isfile(f)

def href(p):
    if local(p):
        return "./" if p == "/" else p.lstrip("/")
    return ORIGIN + p

GROUPS = [
    ("anasayfalar", "Ana sayfalar", "Kurumsal giriş noktaları: tanıtım, iletişim, blog ve duyurular.", [
        (None, ["/", "/hakkimizda/", "/iletisim/", "/blog/", "/duyurular/"]),
    ]),
    ("programlar", "Programlar ve özellikler", "Beş program giriş sayfası ve altındaki 23 program özelliği, menüdeki modül sırasıyla.", [
        ("SGK Teşvik", ["/sgk-tesvik-programi/", "/program-ozellikleri/sgk-tesvik-hesaplama/", "/program-ozellikleri/sgk-tesvik-raporlari/", "/program-ozellikleri/sgk-tesvik-simulasyonu/", "/program-ozellikleri/sgk-potansiyel-tesvik-sorgulama/"]),
        ("SGK Vizite", ["/sgk-vizite-programi/", "/program-ozellikleri/sgk-saglik-raporu-takibi/", "/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/", "/program-ozellikleri/sgk-is-kazasi-takibi/"]),
        ("Kimlik bildirimi", ["/kimlik-bildirimi-programi/", "/program-ozellikleri/otomatik-kimlik-bildirimi/"]),
        ("İşkur bildirimi", ["/iskur-bildirimi-programi/", "/program-ozellikleri/iskur-isgucu-cizelgesi/", "/program-ozellikleri/iskur-isgucu-cizelgesi-otomatik-bildirimi/"]),
        ("SGK araçları ve raporlar", ["/sgk-araclari-ve-raporlar/", "/program-ozellikleri/sgk-ise-giris-cikis-listesi/", "/program-ozellikleri/sgk-hizmet-listesi/", "/program-ozellikleri/sgk-tahakkuk-raporu/", "/program-ozellikleri/sgk-yardimci-araclar-ve-raporlar/"]),
        ("İnsan kaynakları araçları", ["/program-ozellikleri/deneme-ve-is-guvencesi-takibi/", "/program-ozellikleri/calisan-tazminat-hesaplama/", "/program-ozellikleri/calisan-maas-hesaplama/", "/program-ozellikleri/insan-kaynaklari-raporlari/", "/program-ozellikleri/myk-analizi-ve-takibi/"]),
        ("Genel", ["/program-ozellikleri/fiyatlandirma/", "/program-ozellikleri/sgk-entegrasyonu/", "/program-ozellikleri/sektorler/", "/program-ozellikleri/tanitim-videolari-ve-brosur/"]),
    ]),
    ("danismanlik", "Danışmanlık", "Segika’nın danışmanlık hizmetleri ve üç hizmet alanı.", [
        (None, ["/danismanlik-hizmetleri/", "/danismanlik/insan-kaynaklari-yonetimi/", "/danismanlik/is-ve-sosyal-guvenlik-hukuku-danismanligi/", "/danismanlik/personel-bulma-ve-ise-alim/"]),
    ]),
    ("rehber", "SGK İşveren Rehberi", "İşverenin SGK yükümlülükleri, iş yeri denetimi ve idari para cezaları üzerine 15 rehber yazısı.", [
        ("Yükümlülükler", ["/sgk-isveren-rehberi/sgk-rehberi/", "/sgk-isveren-rehberi/is-yerini-bildirme-yukumlulugu/", "/sgk-isveren-rehberi/sigortaliyi-bildirme-yukumlulugu/", "/sgk-isveren-rehberi/sigorta-primleri-odeme-yukumlulugu/", "/sgk-isveren-rehberi/sgk-kontrol-listesi/"]),
        ("Çalışma ilişkisi", ["/sgk-isveren-rehberi/is-kazasi-ve-meslek-hastaligi/", "/sgk-isveren-rehberi/hastalik-ve-gecici-is-goremezlik/", "/sgk-isveren-rehberi/sigortalinin-isten-ayrilmasi/", "/sgk-isveren-rehberi/alt-isverenle-calismak/", "/sgk-isveren-rehberi/gecici-is-devri/"]),
        ("Denetim ve cezalar", ["/sgk-isveren-rehberi/is-yeri-denetimi/", "/sgk-isveren-rehberi/is-yeri-denetim-nedenleri/", "/sgk-isveren-rehberi/is-yeri-denetim-sekilleri/", "/sgk-isveren-rehberi/is-yeri-denetim-sonuclarina-itiraz/", "/sgk-isveren-rehberi/sgk-idari-para-cezalari/"]),
    ]),
    ("tesvikler", "SGK Teşvikleri", "Kanun numarasına göre yedi SGK teşviki.", [
        (None, ["/sgk-tesvikleri/2828-sgk-tesvik/", "/sgk-tesvikleri/3294-sgk-tesvik/", "/sgk-tesvikleri/5510-sgk-tesvik/", "/sgk-tesvikleri/5746-sgk-tesvik/", "/sgk-tesvikleri/6111-sgk-tesvik/", "/sgk-tesvikleri/6322-sgk-tesvik/", "/sgk-tesvikleri/14857-sgk-tesvik/"]),
    ]),
    ("arsivler", "Arşivler", "Kategori, konu, sayfalama ve yazar arşivleri. Bu adresler XML haritasında yer almaz, sitede gezinerek ulaşılır.", [
        ("Kategoriler", ["/kategori/program-ozellikleri/", "/kategori/danismanlik/", "/kategori/duyurular/", "/kategori/sgk-isveren-rehberi/", "/kategori/sgk-tesvikleri/", "/kategori/kurallar/", "/kategori/uncategorized/"]),
        ("Konular", ["/konu/sgk-tesvik-hesaplama/", "/konu/sgk-vizite-sistemi/", "/konu/sgk-otomasyon/", "/konu/iskur-araclari/", "/konu/raporlar/", "/konu/sgk-yardimci-araclar/", "/konu/insan-kaynaklari-araclari/", "/konu/myk-belge-sorgulama/"]),
        ("Duyuru sayfaları", ["/duyurular/page/2/", "/duyurular/page/3/", "/duyurular/page/4/", "/duyurular/page/5/"]),
        ("Yazarlar", ["/author/admin/"]),
    ]),
    ("hukuki", "Hukuki metinler", "Gizlilik, çerez ve kullanım koşulları.", [
        (None, ["/gizlilik/", "/kurallar/gizlilik-politikasi/", "/cerez-politikasi-ab/", "/kurallar/cerez-ayarlari/", "/kurallar/kullanim-kosullari/"]),
    ]),
]

FOLD = str.maketrans({"ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u"})
def fold(s):
    return s.replace("İ", "i").replace("I", "ı").lower().translate(FOLD)

e = html.escape
all_paths = [p for _, _, _, subs in GROUPS for _, ps in subs for p in ps]
assert len(all_paths) == len(set(all_paths)), "tekrar eden adres"
inv = json.load(open(os.path.join(REPO, "seo", "routes.json"), encoding="utf-8"))
inv_paths = {p["path"] for p in inv["pages"]}
missing = inv_paths - set(all_paths)
# Sayfanın kendisi listede yer almaz; sayfa yolu (breadcrumb) onu gösterir.
assert missing == {"/sitemap.html"}, missing
TOTAL = len(all_paths)
LOCAL = sum(local(p) for p in all_paths)
INXML = sum(p in lastmod for p in all_paths)

def row(p):
    n = name(p)
    h = href(p)
    loc = local(p)
    lm = lastmod.get(p)
    q = fold(n + " " + p)
    live = "" if loc else " data-live"
    sr = "" if loc else '<span class="sr-only"> (segika.com, yeni sekmede değil)</span>'
    meta = (f'<time class="smp-date" datetime="{lm}">{tr_date(lm)}</time>' if lm
            else '<span class="smp-date smp-date--off">XML dışı</span>')
    where = ('<span class="smp-where smp-where--here">Bu sitede</span>' if loc
             else '<span class="smp-where">segika.com</span>')
    return (f'<li class="smp-row" data-q="{e(q)}"><a class="smp-link" href="{e(h)}"{live}>'
            f'<span class="smp-t">{e(n)}</span><span class="smp-path">{e(p)}</span>{sr}</a>'
            f'{meta}{where}</li>')

sections = []
rail = []
for gi, (gid, gname, gdesc, subs) in enumerate(GROUPS, 1):
    cnt = sum(len(ps) for _, ps in subs)
    parts = []
    for sname, ps in subs:
        rows = "\n".join("          " + row(p) for p in ps)
        if sname:
            parts.append(f'      <div class="smp-sub" data-sub><h3 class="smp-sub-h">{e(sname)} <span class="smp-sub-c">{len(ps)}</span></h3>\n'
                         f'        <ul class="smp-list">\n{rows}\n        </ul>\n      </div>')
        else:
            parts.append(f'      <div class="smp-sub" data-sub>\n        <ul class="smp-list">\n{rows}\n        </ul>\n      </div>')
    sections.append(
        f'    <section class="smp-group" id="{gid}" aria-labelledby="{gid}-h" data-group>\n'
        f'      <header class="smp-group-head"><span class="smp-group-n" aria-hidden="true">{gi:02d}</span>'
        f'<h2 id="{gid}-h">{e(gname)}</h2><span class="smp-group-c" data-count="{cnt}">{cnt} adres</span>'
        f'<p>{e(gdesc)}</p></header>\n' + "\n".join(parts) + "\n    </section>")
    rail.append(f'<li><a href="#{gid}" data-rail="{gid}"><span>{e(gname)}</span><span class="smp-rail-c" data-rail-c="{gid}">{cnt}</span></a></li>')

DESC = (f"Segika’daki {TOTAL} adresi tek dizinde bulun: programlar ve 23 program özelliği, "
        "danışmanlık, SGK işveren rehberi, SGK teşvikleri, arşivler ve hukuki metinler.")
TITLE = "Site Haritası | Segika SGK Otomasyon Yazılımı"
URL = ORIGIN + "/sitemap.html"
OG = ORIGIN + "/assets/media/og/sitemap.jpg"
OGALT = f"Segika site haritası: {TOTAL} adres, 7 başlık"

ld = {"@context": "https://schema.org", "@graph": [
    {"@type": "CollectionPage", "@id": URL + "#webpage", "url": URL, "name": "Site haritası",
     "description": DESC, "inLanguage": "tr",
     "isPartOf": {"@type": "WebSite", "@id": ORIGIN + "/#website", "url": ORIGIN + "/", "name": "Segika"},
     "breadcrumb": {"@id": URL + "#breadcrumb"},
     "primaryImageOfPage": {"@type": "ImageObject", "url": OG, "width": 1200, "height": 630},
     "hasPart": [{"@type": "WebPageElement", "name": g[1], "url": URL + "#" + g[0]} for g in GROUPS]},
    {"@type": "BreadcrumbList", "@id": URL + "#breadcrumb", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": ORIGIN + "/"},
        {"@type": "ListItem", "position": 2, "name": "Site haritası", "item": URL}]},
]}

xml_rows = [
    ("sitemap.xml", "Harita dizini, bu sayfanın XML karşılığı", "3 alt harita", "2026-11-06", "https://www.segika.com/sitemap.xml"),
    ("sitemap-misc.xml", "Ana sayfa ve bu dizin", "2 adres", "2026-11-06", "https://www.segika.com/sitemap-misc.xml"),
    ("page-sitemap.xml", "Kurumsal ve program sayfaları", "12 adres", "2026-11-06", "https://www.segika.com/page-sitemap.xml"),
    ("post-sitemap.xml", "Özellik, danışmanlık, rehber ve teşvik yazıları", "51 adres", "2026-02-13", "https://www.segika.com/post-sitemap.xml"),
]
xml_html = "\n".join(
    f'        <li class="smp-xml-row"><a href="{u}" data-live><span class="smp-xml-f">{e(f)}</span>'
    f'<span class="smp-xml-d">{e(d)}</span><span class="sr-only"> (segika.com)</span></a>'
    f'<span class="smp-xml-n">{e(n)}</span>'
    + (f'<time class="smp-date" datetime="{lm}">{tr_date(lm)}</time>' if lm else '<span class="smp-date smp-date--off">Dinamik</span>')
    + "</li>" for f, d, n, lm, u in xml_rows)

page = f'''<!doctype html>
<html lang="tr" data-brand="segika-green">
<head>
<script>try{{if(localStorage.getItem("segika-tema")==="acik")document.documentElement.classList.add("theme-light")}}catch(e){{}}</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(TITLE)}</title>
<meta name="description" content="{e(DESC)}">
<link rel="canonical" href="{URL}">
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Segika">
<meta property="og:locale" content="tr_TR">
<meta property="og:title" content="{e(TITLE)}">
<meta property="og:description" content="{e(DESC)}">
<meta property="og:url" content="{URL}">
<meta property="og:image" content="{OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:alt" content="{e(OGALT)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(TITLE)}">
<meta name="twitter:description" content="{e(DESC)}">
<meta name="twitter:image" content="{OG}">
<meta name="twitter:image:alt" content="{e(OGALT)}">
<link rel="icon" href="assets/media/brand/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/media/brand/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<meta name="theme-color" content="#101713">
<meta name="application-name" content="Segika">
<meta name="apple-mobile-web-app-title" content="Segika">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Red+Hat+Display:wght@400;500;600;700&family=Poppins:wght@700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/base.css?v=green1">
<link rel="stylesheet" href="assets/css/mobile-layout.css?v=3">
<link rel="stylesheet" href="assets/css/mobile-modules.css?v=green1">
<link rel="stylesheet" href="assets/css/mobile-overlays.css?v=green1">
<link rel="stylesheet" href="assets/css/light-mode.css?v=green1">
<link rel="stylesheet" href="assets/css/palette.css?v=3">
<link rel="stylesheet" href="assets/css/theme.css?v=25">
<link rel="stylesheet" href="assets/css/sitemap.css?v=1">
</head>
<body data-page="sitemap" data-layout="full">
<div id="header-slot"></div>
<main id="main" class="smp">
  <section class="smp-hero" aria-labelledby="smp-h1">
    <div class="container smp-hero-grid">
      <div class="smp-intro">
        <nav class="smp-crumb" aria-label="Sayfa yolu"><ol><li><a href="./">Ana Sayfa</a></li><li><span aria-current="page">Site haritası</span></li></ol></nav>
        <p class="smp-kicker">segika.com / sitemap.html</p>
        <h1 id="smp-h1">Site haritası</h1>
        <p class="smp-lead">Segika’daki bütün sayfalar tek dizinde. Programlardan teşvik rehberine kadar aradığınız sayfayı başlığa göre bulun ya da adını yazarak süzün.</p>
      </div>
      <dl class="smp-ledger" aria-label="Dizin özeti">
        <div class="smp-ledger-main"><dt>Adres</dt><dd>{TOTAL}</dd></div>
        <div><dt>Başlık</dt><dd>{len(GROUPS)}</dd></div>
        <div><dt>XML haritasında</dt><dd>{INXML}</dd></div>
        <div><dt>Bu sitede açılan</dt><dd>{LOCAL}</dd></div>
      </dl>
    </div>
  </section>

  <div class="smp-body">
    <div class="container smp-layout">
      <aside class="smp-rail" aria-label="Dizin araçları">
        <div class="smp-search" role="search">
          <label for="smp-q">Sayfa ara</label>
          <input id="smp-q" type="search" placeholder="Örneğin: teşvik, vizite, 6111" autocomplete="off" spellcheck="false" aria-describedby="smp-status">
        </div>
        <p class="smp-status" id="smp-status" aria-live="polite"><strong data-total>{TOTAL}</strong> / {TOTAL} adres</p>
        <nav class="smp-rail-nav" aria-label="Başlıklar"><ol>
          {chr(10).join("          " + r for r in rail).strip()}
        </ol></nav>
        <ul class="smp-legend" aria-label="İşaretler">
          <li><span class="smp-where smp-where--here">Bu sitede</span> yeni tasarımda açılır</li>
          <li><span class="smp-where">segika.com</span> canlı sitedeki sayfayı açar</li>
        </ul>
      </aside>

      <div class="smp-index" id="dizin">
{chr(10).join(sections)}
        <div class="smp-empty" id="smp-empty" hidden>
          <p>“<span id="smp-empty-q"></span>” için sayfa bulunamadı.</p>
          <button type="button" class="smp-reset" id="smp-reset">Aramayı temizle</button>
        </div>
      </div>
    </div>
  </div>

  <section class="smp-xml" aria-labelledby="smp-xml-h">
    <div class="container smp-xml-grid">
      <div class="smp-xml-intro">
        <h2 id="smp-xml-h">Arama motorları için</h2>
        <p>Aynı adresler segika.com’da XML biçiminde de yayımlanıyor. Harita dizini alt haritaları listeler, robots.txt bu dosyaları arama motorlarına bildirir. Arşiv sayfaları XML haritasında yer almaz.</p>
        <p><a class="smp-xml-robots" href="https://www.segika.com/robots.txt" data-live>robots.txt<span class="sr-only"> (segika.com)</span></a></p>
      </div>
      <ul class="smp-xml-list">
{xml_html}
      </ul>
    </div>
  </section>
</main>
<div id="footer-slot"></div>
<script src="assets/js/layout.js?v=20261201birlesik1"></script>
<script src="assets/js/support.js?v=20261112b" defer></script>
<script>
/* Site haritası süzgeci ve başlık rayı. Türkçe harfler katlanır: "tesvik" "Teşvik"i bulur. */
(function () {{
  var q = document.getElementById("smp-q");
  if (!q) return;
  var rows = [].slice.call(document.querySelectorAll(".smp-row"));
  var groups = [].slice.call(document.querySelectorAll("[data-group]"));
  var subs = [].slice.call(document.querySelectorAll("[data-sub]"));
  var empty = document.getElementById("smp-empty");
  var emptyQ = document.getElementById("smp-empty-q");
  var total = document.querySelector("[data-total]");
  var map = {{ "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" }};
  function fold(s) {{ return s.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase().replace(/[çğıöşüâîû]/g, function (c) {{ return map[c]; }}); }}
  function apply() {{
    var terms = fold(q.value.trim()).split(/\\s+/).filter(Boolean);
    var shown = 0;
    rows.forEach(function (r) {{
      var hit = terms.every(function (t) {{ return r.dataset.q.indexOf(t) > -1; }});
      r.hidden = !hit;
      if (hit) shown++;
    }});
    subs.forEach(function (s) {{ s.hidden = !s.querySelector(".smp-row:not([hidden])"); }});
    groups.forEach(function (g) {{
      var n = g.querySelectorAll(".smp-row:not([hidden])").length;
      g.hidden = n === 0;
      var c = document.querySelector('[data-rail-c="' + g.id + '"]');
      if (c) c.textContent = n;
      var link = document.querySelector('[data-rail="' + g.id + '"]');
      if (link) link.classList.toggle("is-empty", n === 0);
    }});
    total.textContent = shown;
    empty.hidden = shown > 0;
    emptyQ.textContent = q.value.trim();
  }}
  q.addEventListener("input", apply);
  document.getElementById("smp-reset").addEventListener("click", function () {{ q.value = ""; apply(); q.focus(); }});
  var links = [].slice.call(document.querySelectorAll("[data-rail]"));
  if ("IntersectionObserver" in window) {{
    var io = new IntersectionObserver(function (es) {{
      es.forEach(function (en) {{
        if (!en.isIntersecting) return;
        links.forEach(function (l) {{
          var on = l.dataset.rail === en.target.id;
          l.classList.toggle("is-on", on);
          if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
        }});
      }});
    }}, {{ rootMargin: "-30% 0px -60% 0px" }});
    groups.forEach(function (g) {{ io.observe(g); }});
  }}
}})();
</script>
</body>
</html>
'''
open(os.environ.get("SMP_OUT") or os.path.join(SITE, "sitemap.html"), "w", encoding="utf-8").write(page)
print("TOTAL", TOTAL, "LOCAL", LOCAL, "INXML", INXML)
print("local:", [p for p in all_paths if local(p)])
