/* SEGİKA masterpage + kaydırma davranışları.
   <body data-page="home|services|trial|tesvik|thanks|about|duyuru" data-layout="full|lp"> */
(function () {
  const siteRoot = new URL("../../", document.currentScript.src);
  const sitePath = (path) => new URL(path, siteRoot).href;
  const pricingPath = "program-ozellikleri/fiyatlandirma/";
  const APP = "https://app.segika.com";
  const WA = "https://wa.me/905551427171";
  const PHONE = "+90 555 142 71 71";

  const P = {
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h8"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    id: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2M15 12h2M7 16h10"/>',
    brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    scale: '<path d="M12 3v18M7 21h10M3 7h18M6 7l-3 8a3 3 0 0 0 6 0ZM18 7l-3 8a3 3 0 0 0 6 0Z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    alert: '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z"/><path d="M12 9v4M12 17h.01"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
    plug: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a6 6 0 0 1-12 0V8Z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    sim: '<path d="M3 12h4l3-9 4 18 3-9h4"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M3 21v-5h5"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    tup: '<path d="M7 10v11M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 18.4 21H7V10l4-8a3 3 0 0 1 4 3.9Z"/>',
    tdown: '<path d="M17 14V3M9 18.1 10 14H4.2a2 2 0 0 1-2-2.3l1.4-7A2 2 0 0 1 5.6 3H17v11l-4 8a3 3 0 0 1-4-3.9Z"/>',
    flow: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="3" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M6 16v-4h12v2"/><path d="m18 15 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4Z"/>',
    up: '<path d="M7 17 17 7M7 7h10v10"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  };
  const icon = (n, s = 20, cls = "") => `<svg class="${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;
  // Rozet (kalkan): üst şerit + Segika karesi + büyük rakam + renkli V şeridi
  let bdgN = 0;
  const badgeSvg = (big, small, band, id = "bc" + (++bdgN)) => `<svg viewBox="0 0 200 236" role="img" aria-label="Her ay ${big} ${small}" class="bdg-svg">
    <defs><clipPath id="${id}"><path d="M12 8H188V176L100 226L12 176Z"/></clipPath></defs>
    <path d="M12 8H188V176L100 226L12 176Z" fill="#fff"/>
    <g clip-path="url(#${id})"><path d="M0 158L100 208L200 158V178L100 228L0 178Z" fill="${band}"/></g>
    <path d="M12 8H188V176L100 226L12 176Z" fill="none" stroke="#141216" stroke-width="7" stroke-linejoin="miter"/>
    <path d="M12 62H188M140 8V62" stroke="#141216" stroke-width="7"/>
    <rect x="143.5" y="11.5" width="41" height="47" fill="${band}"/>
    <text x="164" y="44" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="26" fill="#07150c">S</text><circle cx="176" cy="42" r="3.6" fill="#fff"/>
    <text x="76" y="31" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="600" font-size="15" letter-spacing="2.4" fill="#141216">SEGİKA</text>
    <text x="76" y="52" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="600" font-size="15" letter-spacing="2.4" fill="#141216">HER AY</text>
    <text x="100" y="118" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="31" letter-spacing="-1" fill="#141216" ${big.length > 7 ? 'textLength="150" lengthAdjust="spacingAndGlyphs"' : ""}>${big}</text>
    <text x="100" y="150" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="27" fill="#141216">${small}</text>
  </svg>`;
  const logo = (light) => `<a class="logo${light ? " light" : ""}" href="${sitePath("")}" aria-label="Segika ana sayfa">Segika<i></i></a>`;

  const products = [
    ["calc", "SGK Teşvik Programı", "Dakikalar içinde eksiksiz ve hatasız teşvik", "hizmetler.html#tesvik"],
    ["heart", "SGK Vizite", "Sağlık raporları SMS onayı beklemeden onaylanır", "hizmetler.html#vizite"],
    ["id", "Kimlik Bildirimi", "Emniyet ve Jandarma bildirimi otomatik", "hizmetler.html#kimlik"],
    ["brief", "İŞKUR Bildirimi", "İşgücü çizelgesi SGK verisinden otomatik", "hizmetler.html#iskur"],
    ["chart", "SGK Araçları ve Raporlar", "Hizmet listesi, tahakkuk, giriş-çıkış", "hizmetler.html#araclar"],
    ["users", "İK Araçları ve MYK", "Tazminat, maaş, deneme süresi, MYK", "hizmetler.html#ik"],
  ];
  const consulting = [["İş ve Sosyal Güvenlik Hukuku", "hizmetler.html#hukuk"], ["İnsan Kaynakları Yönetimi", "hizmetler.html#ik-danismanlik"], ["Personel Bulma ve İşe Alım", "hizmetler.html#ise-alim"]];

  // Canlı segika.com menüsü, isim, sıra ve adresleriyle birebir (1 Aralık 2026 taraması). Ek öğe yok.
  // Öğe: [ad, adres | null, alt öğeler?]. Adresi null olan öğe canlıda "#" bağlantısıdır; burada yalnız alt listeyi açar.
  // Yerelde hazır olan canlı adresler (seo/routes.json içinde `file` eşlemesi olan rotalar) göreli yerel yola,
  // henüz taşınmamış diğer adresler canlı segika.com adresine gider. Yol ve sıra canlı menüyle aynı kalır.
  const READY = new Set([
    "/",
    "/author/admin/",
    "/blog/",
    "/cerez-politikasi-ab/",
    "/danismanlik-hizmetleri/",
    "/danismanlik/insan-kaynaklari-yonetimi/",
    "/danismanlik/is-ve-sosyal-guvenlik-hukuku-danismanligi/",
    "/danismanlik/personel-bulma-ve-ise-alim/",
    "/duyurular/",
    "/duyurular/page/2/",
    "/duyurular/page/3/",
    "/duyurular/page/4/",
    "/duyurular/page/5/",
    "/gizlilik/",
    "/hakkimizda/",
    "/iletisim/",
    "/iskur-bildirimi-programi/",
    "/kategori/danismanlik/",
    "/kategori/duyurular/",
    "/kategori/kurallar/",
    "/kategori/program-ozellikleri/",
    "/kategori/sgk-isveren-rehberi/",
    "/kategori/sgk-tesvikleri/",
    "/kategori/uncategorized/",
    "/kimlik-bildirimi-programi/",
    "/konu/insan-kaynaklari-araclari/",
    "/konu/iskur-araclari/",
    "/konu/myk-belge-sorgulama/",
    "/konu/raporlar/",
    "/konu/sgk-otomasyon/",
    "/konu/sgk-tesvik-hesaplama/",
    "/konu/sgk-vizite-sistemi/",
    "/konu/sgk-yardimci-araclar/",
    "/kurallar/cerez-ayarlari/",
    "/kurallar/gizlilik-politikasi/",
    "/kurallar/kullanim-kosullari/",
    "/program-ozellikleri/calisan-maas-hesaplama/",
    "/program-ozellikleri/calisan-tazminat-hesaplama/",
    "/program-ozellikleri/deneme-ve-is-guvencesi-takibi/",
    "/program-ozellikleri/fiyatlandirma/",
    "/program-ozellikleri/insan-kaynaklari-raporlari/",
    "/program-ozellikleri/iskur-isgucu-cizelgesi-otomatik-bildirimi/",
    "/program-ozellikleri/iskur-isgucu-cizelgesi/",
    "/program-ozellikleri/myk-analizi-ve-takibi/",
    "/program-ozellikleri/otomatik-kimlik-bildirimi/",
    "/program-ozellikleri/sektorler/",
    "/program-ozellikleri/sgk-entegrasyonu/",
    "/program-ozellikleri/sgk-hizmet-listesi/",
    "/program-ozellikleri/sgk-is-kazasi-takibi/",
    "/program-ozellikleri/sgk-ise-giris-cikis-listesi/",
    "/program-ozellikleri/sgk-potansiyel-tesvik-sorgulama/",
    "/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/",
    "/program-ozellikleri/sgk-saglik-raporu-takibi/",
    "/program-ozellikleri/sgk-tahakkuk-raporu/",
    "/program-ozellikleri/sgk-tesvik-hesaplama/",
    "/program-ozellikleri/sgk-tesvik-raporlari/",
    "/program-ozellikleri/sgk-tesvik-simulasyonu/",
    "/program-ozellikleri/sgk-yardimci-araclar-ve-raporlar/",
    "/program-ozellikleri/tanitim-videolari-ve-brosur/",
    "/sgk-araclari-ve-raporlar/",
    "/sgk-isveren-rehberi/alt-isverenle-calismak/",
    "/sgk-isveren-rehberi/gecici-is-devri/",
    "/sgk-isveren-rehberi/hastalik-ve-gecici-is-goremezlik/",
    "/sgk-isveren-rehberi/is-kazasi-ve-meslek-hastaligi/",
    "/sgk-isveren-rehberi/is-yeri-denetim-nedenleri/",
    "/sgk-isveren-rehberi/is-yeri-denetim-sekilleri/",
    "/sgk-isveren-rehberi/is-yeri-denetim-sonuclarina-itiraz/",
    "/sgk-isveren-rehberi/is-yeri-denetimi/",
    "/sgk-isveren-rehberi/is-yerini-bildirme-yukumlulugu/",
    "/sgk-isveren-rehberi/sgk-idari-para-cezalari/",
    "/sgk-isveren-rehberi/sgk-kontrol-listesi/",
    "/sgk-isveren-rehberi/sgk-rehberi/",
    "/sgk-isveren-rehberi/sigorta-primleri-odeme-yukumlulugu/",
    "/sgk-isveren-rehberi/sigortalinin-isten-ayrilmasi/",
    "/sgk-isveren-rehberi/sigortaliyi-bildirme-yukumlulugu/",
    "/sgk-tesvik-programi/",
    "/sgk-tesvikleri/14857-sgk-tesvik/",
    "/sgk-tesvikleri/2828-sgk-tesvik/",
    "/sgk-tesvikleri/3294-sgk-tesvik/",
    "/sgk-tesvikleri/5510-sgk-tesvik/",
    "/sgk-tesvikleri/5746-sgk-tesvik/",
    "/sgk-tesvikleri/6111-sgk-tesvik/",
    "/sgk-tesvikleri/6322-sgk-tesvik/",
    "/sgk-vizite-programi/",
    "/sitemap.html",
  ]);
  const L = (path) => (READY.has(path) ? sitePath(path.slice(1)) : "https://www.segika.com" + path);
  const PO = (slug) => L("/program-ozellikleri/" + slug + "/");
  const RH = (slug) => sitePath("sgk-isveren-rehberi/" + slug + "/");
  const trialPath = "ucretsiz-deneme.html";
  const navGroups = [
    { id: "mm-program", label: "Program Özellikleri", href: L("/kategori/program-ozellikleri/"), page: ["services"], items: [
      ["SGK Teşvik Hesaplama", L("/sgk-tesvik-programi/"), [
        ["SGK Teşvik Programı", L("/sgk-tesvik-programi/")],
        ["SGK Teşvik Hesaplama", PO("sgk-tesvik-hesaplama")],
        ["SGK Teşvik Raporları", PO("sgk-tesvik-raporlari")],
        ["SGK Teşvik Simülasyonu", PO("sgk-tesvik-simulasyonu")],
        ["SGK Potansiyel Teşvik Sorgulama", PO("sgk-potansiyel-tesvik-sorgulama")],
        ["SGK Entegrasyonu", PO("sgk-entegrasyonu")],
        ["Sektörel Faydalar", PO("sektorler")],
      ]],
      ["SGK Vizite Sistemi", L("/sgk-vizite-programi/"), [
        ["SGK Vizite Programı", L("/sgk-vizite-programi/")],
        ["SGK Sağlık Raporu Takibi", PO("sgk-saglik-raporu-takibi")],
        ["SGK Sağlık Raporu Otomatik Onaylama", PO("sgk-saglik-raporu-otomatik-onaylama")],
        ["SGK İş Kazası Takibi", PO("sgk-is-kazasi-takibi")],
      ]],
      ["Otomatik Kimlik Bildirimi", L("/kimlik-bildirimi-programi/"), [
        ["Kimlik Bildirimi Programı", L("/kimlik-bildirimi-programi/")],
        ["Emniyet ve Jandarma Kimlik Bildirimi", PO("otomatik-kimlik-bildirimi")],
      ]],
      ["Otomatik İşkur Bildirimi", L("/iskur-bildirimi-programi/"), [
        ["İşkur Bildirimi Programı", L("/iskur-bildirimi-programi/")],
        ["İşkur İşgücü Çizelgesi", PO("iskur-isgucu-cizelgesi")],
        ["İşkur İşgücü Çizelgesi Otomatik Bildirimi", PO("iskur-isgucu-cizelgesi-otomatik-bildirimi")],
      ]],
      ["SGK Araçları ve Raporlar", L("/sgk-araclari-ve-raporlar/"), [
        ["SGK Araçları ve Raporlar", L("/sgk-araclari-ve-raporlar/")],
        ["SGK İşe Giriş Çıkış Listesi", PO("sgk-ise-giris-cikis-listesi")],
        ["SGK Hizmet Listesi", PO("sgk-hizmet-listesi")],
        ["SGK Tahakkuk Raporu", PO("sgk-tahakkuk-raporu")],
        ["SGK Teşvik Raporları", PO("sgk-tesvik-raporlari")],
        ["SGK Yardımcı Araçlar ve Raporlar", PO("sgk-yardimci-araclar-ve-raporlar")],
        ["İnsan Kaynakları Raporları", PO("insan-kaynaklari-raporlari")],
      ]],
      ["İnsan Kaynakları Araçları", null, [
        ["Deneme ve İş Güvencesi Takibi", PO("deneme-ve-is-guvencesi-takibi")],
        ["Çalışan Tazminat Hesaplama", PO("calisan-tazminat-hesaplama")],
        ["Çalışan Maaş Hesaplama", PO("calisan-maas-hesaplama")],
        ["İnsan Kaynakları Raporları", PO("insan-kaynaklari-raporlari")],
      ]],
      ["MYK Analizi ve Takibi", PO("myk-analizi-ve-takibi")],
      ["Tanıtım Videoları ve Brüşür", PO("tanitim-videolari-ve-brosur")],
    ] },
    { id: "mm-danismanlik", label: "Danışmanlık Hizmetleri", href: L("/danismanlik-hizmetleri/"), page: ["danismanlik-hizmetleri", "danismanlik-insan-kaynaklari-yonetimi", "danismanlik-isg-hukuku", "danismanlik-personel-bulma"], items: [
      ["İş ve Sosyal Güvenlik Hukuku Danışmanlığı", L("/danismanlik/is-ve-sosyal-guvenlik-hukuku-danismanligi/")],
      ["İnsan Kaynakları Yönetimi", L("/danismanlik/insan-kaynaklari-yonetimi/")],
      ["Personel Bulma ve İşe Alım", L("/danismanlik/personel-bulma-ve-ise-alim/")],
    ] },
    { label: "Fiyatlandırma", href: sitePath(pricingPath), page: ["pricing"] },
    { id: "mm-rehber", label: "SGK İşveren Rehberi", href: L("/kategori/sgk-isveren-rehberi/"), items: [
      ["İşveren Yükümlülükleri", null, [
        ["İş Yerini Bildirme Yükümlülüğü", RH("is-yerini-bildirme-yukumlulugu")],
        ["Sigortalıyı Bildirme Yükümlülüğü", RH("sigortaliyi-bildirme-yukumlulugu")],
        ["Sigortalının İşten Ayrılması", RH("sigortalinin-isten-ayrilmasi")],
        ["Sigorta Primleri Ödeme Yükümlülüğü", RH("sigorta-primleri-odeme-yukumlulugu")],
        ["Hastalık ve Geçici İş Göremezlik", RH("hastalik-ve-gecici-is-goremezlik")],
        ["İş Kazası ve Meslek Hastalığı", RH("is-kazasi-ve-meslek-hastaligi")],
        ["Alt İşverenle Çalışmak", RH("alt-isverenle-calismak")],
        ["Geçici İş Devri", RH("gecici-is-devri")],
      ]],
      ["İş Yeri Denetimi", null, [
        ["İş Yeri Denetimi", RH("is-yeri-denetimi")],
        ["İş Yeri Denetim Nedenleri", RH("is-yeri-denetim-nedenleri")],
        ["İş Yeri Denetim Şekilleri", RH("is-yeri-denetim-sekilleri")],
        ["İş Yeri Denetim Sonuçlarına İtiraz", RH("is-yeri-denetim-sonuclarina-itiraz")],
      ]],
      ["SGK İdari Para Cezaları", RH("sgk-idari-para-cezalari")],
      ["SGK Kontrol Listesi", RH("sgk-kontrol-listesi")],
      ["SGK Teşvikleri", L("/kategori/sgk-tesvikleri/")],
    ] },
    { label: "İletişim", href: L("/iletisim/"), page: ["contact"] },
  ];

  const announcementsUrl = sitePath("duyurular/");
  // Panel ikonları (yalnız görsel; isim ve adresler canlı menüden).
  const NAV_ICON = {
    "SGK Teşvik Programı": "calc", "SGK Teşvik Hesaplama": "zap", "SGK Teşvik Raporları": "file", "SGK Teşvik Simülasyonu": "sim",
    "SGK Potansiyel Teşvik Sorgulama": "search", "SGK Entegrasyonu": "plug", "Sektörel Faydalar": "award",
    "SGK Vizite Programı": "heart", "SGK Sağlık Raporu Takibi": "clock", "SGK Sağlık Raporu Otomatik Onaylama": "shield", "SGK İş Kazası Takibi": "alert",
    "Kimlik Bildirimi Programı": "id", "Emniyet ve Jandarma Kimlik Bildirimi": "lock",
    "İşkur Bildirimi Programı": "brief", "İşkur İşgücü Çizelgesi": "copy", "İşkur İşgücü Çizelgesi Otomatik Bildirimi": "refresh",
    "SGK Araçları ve Raporlar": "chart", "SGK İşe Giriş Çıkış Listesi": "flow", "SGK Hizmet Listesi": "file", "SGK Tahakkuk Raporu": "calc",
    "SGK Yardımcı Araçlar ve Raporlar": "zap", "İnsan Kaynakları Raporları": "users",
    "Deneme ve İş Güvencesi Takibi": "shield", "Çalışan Tazminat Hesaplama": "scale", "Çalışan Maaş Hesaplama": "calc",
    "MYK Analizi ve Takibi": "award", "Tanıtım Videoları ve Brüşür": "play",
    "İş ve Sosyal Güvenlik Hukuku Danışmanlığı": "scale", "İnsan Kaynakları Yönetimi": "users", "Personel Bulma ve İşe Alım": "search",
    "İş Yerini Bildirme Yükümlülüğü": "brief", "Sigortalıyı Bildirme Yükümlülüğü": "id", "Sigortalının İşten Ayrılması": "refresh",
    "Sigorta Primleri Ödeme Yükümlülüğü": "calc", "Hastalık ve Geçici İş Göremezlik": "heart", "İş Kazası ve Meslek Hastalığı": "alert",
    "Alt İşverenle Çalışmak": "users", "Geçici İş Devri": "copy", "İş Yeri Denetimi": "search", "İş Yeri Denetim Nedenleri": "file",
    "İş Yeri Denetim Şekilleri": "flow", "İş Yeri Denetim Sonuçlarına İtiraz": "scale", "SGK İdari Para Cezaları": "alert",
    "SGK Kontrol Listesi": "shield", "SGK Teşvikleri": "award",
  };
  // Dub "Resources" düzeni: alt öğeli üst öğeler başlıklı sütunlar, alt öğesizler alt şerit.
  // Sütunlara bölme canlı sırayı korur (cols: her sütundaki grup sayısı).
  const MM_COLS = { "mm-program": [1, 3, 2], "mm-rehber": [1, 1] };
  function megaPanel(g) {
    const row = ([t, h]) => `<li><a class="mm-row" href="${h}"><span class="mm-ic">${icon(NAV_ICON[t] || "file", 16)}</span><span class="mm-name">${t}</span>${icon("arrow", 14, "mm-go")}</a></li>`;
    const groups = g.items.filter(([, , kids]) => kids), leaves = g.items.filter(([, , kids]) => !kids);
    const group = ([t, h, kids]) => `<section class="mm-group" data-mm-item>${h ? `<a class="mm-head" href="${h}">${t}</a>` : `<span class="mm-head">${t}</span>`}<ul class="mm-sub" role="list" aria-label="${t}">${kids.map(row).join("")}</ul></section>`;
    let cols = "";
    if (groups.length) {
      let i = 0;
      cols = `<div class="mm-cols">${(MM_COLS[g.id] || [groups.length]).map((n) => `<div class="mm-col">${groups.slice(i, (i += n)).map(group).join("")}</div>`).join("")}</div>`;
    }
    const strip = leaves.length
      ? `<ul class="${groups.length ? "mm-strip" : "mm-solo"}" role="list">${leaves.map(([t, h]) => `<li data-mm-item>${row([t, h]).slice(4, -5)}</li>`).join("")}</ul>` : "";
    return `<div class="mm-panel" id="${g.id}" data-mm-panel>${cols}${strip}</div>`;
  }

  function header(page, layout, offer) {
    const cur = (p) => (p && p.includes(page) ? ' aria-current="page"' : "");
    const themeButton = `<button class="tema-btn" type="button" aria-pressed="false" aria-label="Açık moda geç" title="Açık / koyu mod"><svg class="tm-ay" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg><svg class="tm-gunes" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>`;
    // Landing / kampanya sayfaları (data-layout="lp"): aynı header tasarımında yalnız logo.
    // Sayfanın tek eylemi açılış alanında durur; header'da tekrarlanmaz. Menü, şerit, mobil menü yok; footer tam kalır.
    if (layout === "lp") {
      return `<a class="skip" href="#main">İçeriğe geç</a>
    <header class="hdr hdr-lp" id="hdr">
      <div class="hdr-main"><div class="container">
        ${logo()}
        ${themeButton}
      </div></div>
    </header>`;
    }
    return `<a class="skip" href="#main">İçeriğe geç</a>
    <header class="hdr" id="hdr">
      <div class="hdr-util"><div class="container">
        <div class="tk" role="region" aria-label="Duyuru şeridi"><ul class="tk-list"><li class="tk-it is-on"><a href="${announcementsUrl}"><span class="tk-tag">${icon("file", 13)}Duyuru</span><span class="tk-txt">Son duyurulara göz atın</span><span class="tk-go" aria-hidden="true">${icon("right", 14)}</span></a></li></ul></div>
        <nav aria-label="Hesap ve destek"><a href="${APP}/login">${icon("lock", 14)}Üye Girişi</a></nav></div></div>
      <div class="hdr-main"><div class="container">
        ${logo()}
        <nav class="mm-nav" aria-label="Ana menü"><ul class="menu">
          ${navGroups.map((g) => !g.items
            ? `<li><a href="${g.href}"${cur(g.page)}>${g.label}</a></li>`
            : `<li class="mm-has"><span class="mm-top"><a href="${g.href}"${g.page && g.page.includes(page) ? ' data-current' : ""}>${g.label}</a><button type="button" class="mm-trigger" aria-expanded="false" aria-controls="${g.id}" aria-label="${g.label} alt menüsü">${icon("chev", 14, "chev")}</button></span>${megaPanel(g)}</li>`).join("")}
        </ul><span class="mm-hl" aria-hidden="true"></span><div class="mm-bg" aria-hidden="true"></div></nav>
        <div class="hdr-cta"><a class="btn hdr-login" href="${APP}/login">Üye Girişi</a><a class="btn btn-o hdr-trial" href="${sitePath(trialPath)}">Ücretsiz Deneyin ${icon("arrow", 16)}</a></div>
        ${themeButton}
        <button class="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menüyü aç"><span class="bl" aria-hidden="true"></span><span class="bl" aria-hidden="true"></span></button>
      </div></div>
      <div class="mnav" id="mnav"><div class="container">
        ${navGroups.map((g) => !g.items
          ? `<a href="${g.href}"${cur(g.page)}>${g.label}</a>`
          : `<details><summary>${g.label} ${icon("chev", 18)}</summary><a href="${g.href}">${g.label}</a>${g.items.map(([t, h, kids]) => kids
            ? `<details class="mnav-sub"><summary>${t} ${icon("chev", 16)}</summary>${kids.map(([kt, kh]) => `<a href="${kh}">${kt}</a>`).join("")}</details>`
            : `<a href="${h}">${t}</a>`).join("")}</details>`).join("")}
        <div class="row"><a class="btn btn-w" href="${APP}/login">Üye Girişi</a><a class="btn btn-o" href="${sitePath(trialPath)}">Ücretsiz Deneyin</a></div>
      </div></div>
    </header>`;
  }

  // Footer: canlı segika.com footer'ının başlık, bağlantı ve sırası (1 Aralık 2026). Yerelde karşılığı olan sayfalar
  // (Hakkımızda, yasal metinler) yerel sayfaya ve ortak yasal pencereye bağlanır. Alt kısım v2 önizlemedeki dev logo.
  const footerCols = [
    [["SGK Otomasyon Yazılımı", [
      ["SGK Teşvik Programı", L("/sgk-tesvik-programi/")],
      ["SGK Vizite Programı", L("/sgk-vizite-programi/")],
      ["SGK Araçları ve Raporlar", L("/sgk-araclari-ve-raporlar/")],
      ["MYK Analizi ve Takibi", PO("myk-analizi-ve-takibi")],
      ["Kimlik Bildirimi Programı", L("/kimlik-bildirimi-programi/")],
      ["İşkur Bildirimi Programı", L("/iskur-bildirimi-programi/")],
      ["İnsan Kaynakları Araçları", L("/konu/insan-kaynaklari-araclari/")],
      ["SGK Otomasyon", L("/konu/sgk-otomasyon/")],
      ["Tanıtım Videoları ve Broşür", PO("tanitim-videolari-ve-brosur")],
    ]]],
    [["SGK İşveren Rehberi", [
      ["SGK İşveren Rehberi", sitePath("kategori/sgk-isveren-rehberi/")],
      ["SGK Teşvikleri", L("/kategori/sgk-tesvikleri/")],
    ]], ["Danışmanlık Hizmetleri", [
      ["İş ve Sosyal Güvenlik Hukuku Danışmanlığı", L("/danismanlik/is-ve-sosyal-guvenlik-hukuku-danismanligi/")],
      ["İnsan Kaynakları Yönetimi", L("/danismanlik/insan-kaynaklari-yonetimi/")],
      ["Personel Bulma ve İşe Alım", L("/danismanlik/personel-bulma-ve-ise-alim/")],
    ]]],
    [["Segika", [
      ["Hakkımızda", L("/hakkimizda/")],
      ["Duyurular", L("/kategori/duyurular/")],
      ["İletişim", L("/iletisim/")],
      ["Hukuki belgeler", sitePath("kategori/kurallar/")],
      ["Çerez Politikası (AB)", sitePath("cerez-politikasi-ab/")],
      ["Çerez Politikası", sitePath("kurallar/cerez-ayarlari/"), "cerez"],
    ]]],
  ];

  function footer(offer) {
    const soc = `<div class="soc ftr-soc"><a href="https://www.facebook.com/sgktesvikcom" aria-label="Facebook" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 9h3V5h-3c-2.8 0-4 1.8-4 4.3V11H7v4h3v7h4v-7h3l1-4h-4V9.6c0-.4.3-.6.6-.6Z"/></svg></a><a href="https://www.instagram.com/sgktesvikcom/" aria-label="Instagram" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg></a><a href="https://www.linkedin.com/company/sgktesvik/" aria-label="LinkedIn" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.1ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.4H3.5V9h3.6v11.4Z"/></svg></a><a href="${WA}" aria-label="WhatsApp" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23s8.23 3.69 8.23 8.23-3.69 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.24 3.74 1.48.64 2.06.7 2.8.59.45-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z"/></svg></a></div>`;
    const link = ([t, h, modal]) => `<li><a href="${h}"${modal ? ` data-modal="${modal}"` : ""}>${t}</a></li>`;
    // v2 düzeni: her başlık ince dikey çizgili ayrı bir sütun; Segika sütununun altında sosyal bağlantılar.
    const groups = footerCols.flat();
    const cols = groups.map(([title, links], i) => `<nav class="ftr-col" aria-label="${title}"><h2>${title}</h2><ul>${links.map(link).join("")}</ul>${i === groups.length - 1 ? soc : ""}</nav>`).join("");
    return `<footer class="ftr ftr-silk">
      <div class="ftr-fade" aria-hidden="true"></div>
      <div class="silk-fallback" aria-hidden="true"></div>
      <canvas class="ftr-gl" aria-hidden="true"></canvas>
      <div class="ftr-shade" aria-hidden="true"></div>
      <div class="ftr-wrap">
        ${document.querySelector("main .sv-close, main .close-cta") ? "" : `<div class="ftr-close"><h2><span class="ftr-close-a">Şimdi SGK süreçlerinde</span><br>kontrol sizde</h2><p>Bildirim, onay ve raporlama ihtiyaçlarınız için teklif alın.</p><a class="btn btn-o ftr-close-btn" href="${offer}">Teklif alın ${icon("up", 16)}</a></div>`}
        <div class="ftr-nl nl" id="teklif" tabindex="-1"><h2 class="nl-t" id="ftr-nl-t">Bilgi alın, sizi arayalım</h2><p>E-postanızı bırakın, Segika ekibi sizinle iletişime geçsin.</p>
          <form class="nl-form" novalidate aria-labelledby="ftr-nl-t"><label class="sr-only" for="nlm">E-posta adresiniz</label><input id="nlm" type="email" required placeholder="E-posta adresiniz" autocomplete="email"><button class="btn btn-o" type="submit">Bilgi al</button></form>
          <p class="nl-msg" role="status" aria-live="polite"></p>
          <small>Bilgileriniz yalnızca size dönüş yapmak için kullanılır. Ayrıntılar <a href="${sitePath("kurallar/gizlilik-politikasi/")}" data-modal="gizlilik">Gizlilik Politikası</a>’nda.</small></div>
        <div class="ftr-cols">${cols}<button type="button" class="top-btn" aria-label="Sayfanın başına dön"><svg viewBox="0 0 10 10" aria-hidden="true"><path fill="currentColor" d="M4.2 2.3v7.3h1.2V2.3l3.36 3.36.84-.855L4.8 0 0 4.8l.84.855L4.2 2.3Z"/></svg></button></div>
        <div class="ftr-base">
          <span class="mono">© 2026 • Segika Tüm Hakları Saklıdır</span>
          <nav class="ftr-legal" aria-label="Yasal"><a href="${sitePath("kurallar/kullanim-kosullari/")}" data-modal="kosullar">Kullanım Koşulları</a><a href="${sitePath("kurallar/gizlilik-politikasi/")}" data-modal="gizlilik">Gizlilik Politikası</a><a href="#cerez-ayarlari" data-cc="show-preferencesModal">Çerez Ayarları</a></nav>
          <span class="ftr-wordmark" aria-hidden="true">Segika<i></i></span>
        </div>
      </div>
    </footer>`;
  }

  // v2 önizlemedeki ipek yüzey (WebGL). Ekran dışındayken, sekme gizliyken ve azaltılmış harekette çizim durur;
  // WebGL yoksa altındaki degrade görünür.
  function silk(cv) {
    if (!cv) return;
    const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    const fs = `precision highp float;
uniform vec2 R;uniform float T;uniform vec2 M;
float H(vec2 p){vec2 q=p;
q+=.28*vec2(sin(q.y*1.7+T*.11+M.y*.6),cos(q.x*1.3-T*.09+M.x*.6));
q+=.14*vec2(sin(q.y*3.1-T*.07),cos(q.x*2.7+T*.08));
float h=sin(q.x*1.25+q.y*.65+T*.06)*.6;
h+=sin(length(q-vec2(.55+M.x*.15,-.25+M.y*.1))*2.6-T*.13)*.45;
h+=sin(q.y*2.1-q.x*.4+T*.05)*.22;return h;}
void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=(gl_FragCoord.xy-.5*R)/R.y*1.6;
float e=.0025;float h=H(p);vec2 g=vec2(H(p+vec2(e,0.))-h,H(p+vec2(0.,e))-h)/e;
float k=h*2.35;float band=sin(k);float side=smoothstep(-.18,.18,band);
vec3 n=normalize(vec3(-g*.22,1.));vec3 L=normalize(vec3(-.45,.55,.75));
float dif=clamp(dot(n,L),0.,1.);float spec=pow(clamp(dot(reflect(-L,n),vec3(0.,0.,1.)),0.,1.),22.);
float edge=exp(-abs(band)*26.)*(.55+.45*side);float rim=exp(-abs(cos(k))*9.)*.35;
vec3 deep=vec3(.020,.090,.045);vec3 forest=vec3(.050,.215,.115);vec3 seg=vec3(.173,.737,.388);
vec3 sage=vec3(.50,.66,.56);vec3 mist=vec3(.80,.87,.82);vec3 warm=vec3(.42,.33,.22);
vec3 a=mix(deep,forest,dif);vec3 b=mix(forest,sage,dif*.9);b=mix(b,seg,.22*(1.-dif));
vec3 c=mix(a,b,side);c=mix(c,warm,rim*(1.-side)*.55);c+=spec*mist*.55+edge*mist*.75;
float glow=smoothstep(.9,.0,length(p-vec2(.3,-.35)))*.18;c+=glow*vec3(.6,.8,.68)*side;
c*=mix(.72,1.,smoothstep(1.25,.25,length(uv-vec2(.55,.45))));gl_FragColor=vec4(c,1.);}`;
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; };
    const v = sh(gl.VERTEX_SHADER, vs), fr = sh(gl.FRAGMENT_SHADER, fs);
    if (!v || !fr) return;
    const pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, fr); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, "R"), uT = gl.getUniformLocation(pr, "T"), uM = gl.getUniformLocation(pr, "M");
    let mx = 0, my = 0, tx = 0, ty = 0, visible = false, raf = 0;
    const t0 = performance.now();
    const draw = (now) => {
      mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
      gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, 40 + (now - t0) / 1000); gl.uniform2f(uM, mx, my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 1.5) * 0.75;
      cv.width = Math.max(1, Math.round(cv.clientWidth * d)); cv.height = Math.max(1, Math.round(cv.clientHeight * d));
      gl.viewport(0, 0, cv.width, cv.height);
      if (!raf) draw(performance.now());
    };
    const loop = (now) => { raf = 0; draw(now); start(); };
    const start = () => { if (!still.matches && visible && !document.hidden && !raf) raf = requestAnimationFrame(loop); };
    const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };
    size();
    cv.classList.add("is-ready");
    addEventListener("resize", size);
    cv.parentElement.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - 0.5; ty = 0.5 - (e.clientY - r.top) / r.height; });
    new IntersectionObserver((en) => { visible = en[en.length - 1].isIntersecting; visible ? start() : stop(); }).observe(cv);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    still.addEventListener("change", () => (still.matches ? stop() : start()));
  }

  function init() {
    const b = document.body;
    const page = b.dataset.page || "home";
    const layout = b.dataset.layout || "full";
    const homeOffer = page === "home" && b.hasAttribute("data-home-offer");
    const offer = homeOffer ? "#teklif" : sitePath("#teklif");
    document.getElementById("header-slot").outerHTML = header(page, layout, offer);
    // "İçeriğe geç" hedefi: #main yoksa ilk <main> ya da header'dan sonraki ilk öğe kullanılır; odak alabilsin diye tabindex=-1
    (() => {
      const skip = document.querySelector("a.skip");
      if (!skip) return;
      let main = document.getElementById("main") || document.querySelector("main") || document.getElementById("hdr")?.nextElementSibling;
      if (!main) return;
      if (!main.id) main.id = "main";
      if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
      skip.setAttribute("href", "#" + main.id);
      if (skip !== document.body.firstElementChild) document.body.prepend(skip);
    })();
    document.getElementById("footer-slot").outerHTML = footer(offer);
    silk(document.querySelector(".ftr-gl"));
    document.querySelector(".ftr .top-btn")?.addEventListener("click", () => {
      scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      document.getElementById("main")?.focus({ preventScroll: true });
    });
    document.querySelectorAll("[data-badge]").forEach((el) => { const [big, small, band] = el.dataset.badge.split("|"); el.innerHTML = badgeSvg(big, small, band); });
    document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = icon(el.dataset.icon, Number(el.dataset.size) || 22)));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;


    // Header: kaydırınca küçül, altındaki bölümün rengine uy
    const hdr = document.getElementById("hdr");
    const isDark = (el) => !document.documentElement.classList.contains("theme-light") && !!(el && el.closest(".hero, .phero, .dark, .close-cta, .ftr, .sv-hero, .sv-cons, .sv-price, .sv-close, .splash"));
    const onScroll = () => {
      const y = scrollY;
      hdr.classList.toggle("scrolled", y > 40);
      const probe = document.elementFromPoint(innerWidth / 2, hdr.offsetHeight + 2);
      const dark = isDark(probe);
      hdr.classList.toggle("light", y > 40 && !dark);
      hdr.classList.toggle("darkbg", y > 40 && dark);
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // Açık / koyu mod düğmesi (Bordo)
    const temaBtn = document.querySelector(".tema-btn");
    const temaYaz = () => {
      const acik = document.documentElement.classList.contains("theme-light");
      if (temaBtn) { temaBtn.setAttribute("aria-pressed", String(acik)); temaBtn.setAttribute("aria-label", acik ? "Koyu moda geç" : "Açık moda geç"); }
      const mc = document.querySelector('meta[name="theme-color"]');
      if (mc) {
        const brandPage = getComputedStyle(document.documentElement).getPropertyValue("--sg-page").trim();
        mc.content = brandPage || (acik ? "#efebe4" : "#18181b");
      }
    };
    temaYaz();
    const temaUygula = () => {
      const acik = document.documentElement.classList.toggle("theme-light");
      try { localStorage.setItem("segika-tema", acik ? "acik" : "koyu"); } catch (e) {}
      temaYaz(); onScroll();
    };

    // Mürekkep geçişi. Görünüm Codemure "Ink Bleed" (MIT, github.com/codemure-official/ink-bleed-theme-changer)
    // shader'ının yayılma matematiğinden: yön gürültüsüyle düzensiz loblar, ilerledikçe uzayan ince dallar, önden
    // giden damlacıklar, koyu pigment kenarı ve sonda tüm köşelerin kaplanması; 1,4 sn, power3.out.
    // Sayfa görüntülerini tarayıcı alır (View Transitions): ana iş parçacığı hiç kilitlenmez, grafikler, dönen
    // rakamlar, kapalı paneller ekrandaki gibi kalır. Orijinal html2canvas ile tüm sayfayı kopyaladığı için sayfa
    // açılırken saniyelerce donuyordu (1 Aralık 2026 ölçümü: 4,2 + 3,3 sn), bu yüzden kullanılmıyor.
    // Desteklemeyen tarayıcıda ve azaltılmış harekette tema anında değişir.
    const INK = { duration: 1400, growth: 0.7, cleanupFrom: 0.45, cleanupReach: 0.4 };
    let inkRun = null;
    const hash = (n, seed) => { const x = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); };
    // Açıya göre periyodik değer gürültüsü (cells hücre), t ile kayar.
    const angNoise = (th, cells, t, seed) => {
      const u = ((th / 6.283185) * cells + t) % cells, i = Math.floor(u), f = u - i;
      const a = hash(((i % cells) + cells) % cells, seed), b2 = hash((((i + 1) % cells) + cells) % cells, seed);
      const k = (1 - Math.cos(f * Math.PI)) / 2;
      return (a + (b2 - a) * k) * 2 - 1;
    };
    const fbm = (th, base, t, seed) => angNoise(th, base, t, seed) * 0.6 + angNoise(th, base * 2, t * 1.7, seed + 7) * 0.28 + angNoise(th, base * 4, t * 2.3, seed + 13) * 0.12;
    const inkPath = (cx, cy, R, clean, t, seed) => {
      let d = "";
      for (let i = 0; i < 360; i++) {
        const th = (i / 360) * 6.283185;
        const lobe = fbm(th, 5, 0, seed) * 0.22;                       // yöne bağlı kalıcı loblar
        const blob = fbm(th, 9, t * 0.35, seed + 3) * 0.2;             // zamanla kıvrılan gövde
        const ridge = Math.pow(Math.max(0, 1 - Math.abs(angNoise(th, 46, t * 0.6, seed + 21))), 6); // ince dallar
        const r = R * (1 + lobe + blob) + ridge * R * 0.24 + clean;
        d += `${i ? "L" : "M"}${(cx + r * Math.cos(th)).toFixed(1)} ${(cy + r * Math.sin(th)).toFixed(1)}`;
      }
      return d + "Z";
    };
    const canInk = () => typeof document.startViewTransition === "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inkToggle = (x, y) => {
      if (!canInk()) { temaUygula(); return; }
      inkRun?.skipTransition();
      const root = document.documentElement, w = innerWidth, h = innerHeight;
      const far = Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y)) + 4;
      const seed = Math.random() * 100;
      const drops = Array.from({ length: 26 }, (_, i) => ({ th: hash(i, seed + 40) * 6.283185, d: 1.08 + hash(i, seed + 41) * 0.5, r: 1.2 + hash(i, seed + 42) * 4.5 }));
      const toLight = !root.classList.contains("theme-light");
      // Pigment kenarı: yeni temanın üstünde canlı bir SVG katmanı (kendi geçiş adıyla en üstte durur).
      const rim = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      rim.setAttribute("class", "ink-rim"); rim.setAttribute("aria-hidden", "true");
      rim.setAttribute("viewBox", `0 0 ${w} ${h}`);
      rim.innerHTML = `<path fill="none" stroke="${toLight ? "#ffffff" : "#030806"}" stroke-width="5" stroke-linejoin="round"/>`;
      const rimPath = rim.firstChild;
      const frame = (p, t) => {
        const linear = Math.min(1, t / INK.duration);
        const ramp = Math.max(0, (linear - INK.cleanupFrom) / (1 - INK.cleanupFrom));
        const clean = ramp * ramp * far * INK.cleanupReach + Math.max(0, (linear - 0.97) / 0.03) * far;
        const R = Math.max(2, p * far * INK.growth);
        const d = inkPath(x, y, R, clean, t / 1000, seed);
        const dots = drops.map((o) => { const dd = (R + clean) * o.d; const show = Math.min(1, Math.max(0, (R * 1.5 - dd) / 40)); return show > 0 ? `<circle cx="${(x + dd * Math.cos(o.th)).toFixed(1)}" cy="${(y + dd * Math.sin(o.th)).toFixed(1)}" r="${(o.r * show).toFixed(1)}"/>` : ""; }).join("");
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><g fill="#fff"><path d="${d}"/>${dots}</g></svg>`;
        root.style.setProperty("--ink-mask", `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
        rimPath.setAttribute("d", d);
        rimPath.setAttribute("stroke-opacity", String(0.55 * (1 - linear)));
      };
      frame(0, 0);
      root.classList.add("ink-vt");
      inkRun = document.startViewTransition(() => { temaUygula(); document.body.appendChild(rim); });
      inkRun.ready.then(() => {
        const t0 = performance.now();
        const tick = (now) => {
          const t = now - t0, lin = Math.min(1, t / INK.duration);
          frame(1 - Math.pow(1 - lin, 3), t);
          if (lin < 1 && inkRun) requestAnimationFrame(tick); else inkRun?.skipTransition();
        };
        requestAnimationFrame(tick);
      }).catch(() => {});
      inkRun.finished.finally(() => { rim.remove(); root.classList.remove("ink-vt"); root.style.removeProperty("--ink-mask"); inkRun = null; });
    };
    if (temaBtn) temaBtn.addEventListener("click", (e) => {
      const r = temaBtn.getBoundingClientRect();
      // detail === 0: klavyeyle basıldı, mürekkep düğmenin ortasından yayılır.
      const fromPointer = e.detail > 0;
      inkToggle(fromPointer ? e.clientX : r.left + r.width / 2, fromPointer ? e.clientY : r.top + r.height / 2);
    });


    // Yasal metin penceresi: Gizlilik/KVKK, Kullanım Koşulları, Çerez Politikası (metinler ilk açılışta yüklenir)
    const DOCS = {
      gizlilik: { title: "Gizlilik Politikası ve KVKK Aydınlatma Metni", page: "kurallar/gizlilik-politikasi/" },
      kosullar: { title: "Kullanım Koşulları", page: "kurallar/kullanim-kosullari/" },
      cerez: { title: "Çerez Politikası", page: "kurallar/cerez-ayarlari/" },
    };
    const dlg = document.createElement("dialog");
    dlg.className = "pmodal"; dlg.setAttribute("aria-labelledby", "pm-title");
    dlg.innerHTML = `<div class="pm-head"><h2 id="pm-title"></h2><button type="button" class="pm-x" aria-label="Kapat">${icon("close", 20)}</button></div><div class="pm-body" tabindex="0"><p>Yükleniyor…</p></div><div class="pm-foot"><button type="button" class="btn btn-o pm-ok">Okudum, anladım</button></div>`;
    b.appendChild(dlg);
    const body = dlg.querySelector(".pm-body"), ttl = dlg.querySelector("#pm-title");
    let opener = null, cur = null;
    let request;
    async function openDoc(event) {
      const trigger = event.currentTarget;
      const doc = DOCS[trigger.dataset.modal];
      if (!doc || typeof dlg.showModal !== "function") return;
      event.preventDefault();
      opener = trigger;
      cur = trigger.dataset.modal;
      ttl.textContent = doc.title;
      body.textContent = "Yükleniyor…";

      request?.abort();
      const load = new AbortController();
      request = load;
      if (!dlg.open) {
        dlg.showModal();
        b.style.overflow = "hidden";
      }

      try {
        const response = await fetch(sitePath(doc.page), { signal: load.signal });
        if (!response.ok) throw new Error("Yasal metin bulunamadı");
        const html = new DOMParser().parseFromString(await response.text(), "text/html");
        const article = html.querySelector("[data-legal-copy]");
        if (!article) throw new Error("Yasal metin bulunamadı");
        if (load.signal.aborted) return;
        body.replaceChildren(...article.childNodes);
        body.scrollTop = 0;
      } catch {
        if (load.signal.aborted) return;
        const link = document.createElement("a");
        link.href = sitePath(doc.page);
        link.textContent = "Yasal metin sayfasını açın";
        body.replaceChildren("Metin yüklenemedi. ", link);
      }
    }
    const closeP = () => dlg.close();
    dlg.addEventListener("close", () => { request?.abort(); b.style.overflow = ""; if (opener && document.contains(opener)) opener.focus(); });
    dlg.querySelector(".pm-x").addEventListener("click", closeP);
    dlg.querySelector(".pm-ok").addEventListener("click", () => {
      closeP();
      const cb = cur === "gizlilik" && opener && opener.closest(".cons") && opener.closest(".cons").querySelector("input[type=checkbox]");
      if (cb) { cb.checked = true; cb.dispatchEvent(new Event("change", { bubbles: true })); }
    });
    dlg.addEventListener("click", (e) => { if (e.target === dlg) closeP(); });
    document.addEventListener("click", (e) => { const a = e.target.closest("[data-modal]"); if (a && DOCS[a.dataset.modal]) openDoc({ currentTarget: a, preventDefault: () => e.preventDefault() }); });

    // Çerez izni (vanilla-cookieconsent 3.1.0, MIT, assets/vendor). İlk ziyarette bant çıkar; tercih 182 gün saklanır.
    // Footer'daki "Çerez Ayarları" (data-cc="show-preferencesModal") tercih penceresini açar.
    (() => {
      const V = sitePath("assets/vendor/cookieconsent/");
      const css = document.createElement("link"); css.rel = "stylesheet"; css.href = V + "cookieconsent.css?v=3.1.0"; document.head.appendChild(css);
      const js = document.createElement("script"); js.src = V + "cookieconsent.umd.js?v=3.1.0-p3-focus1"; js.defer = true;
      const resetFocusStart = () => {
        const root = document.documentElement, active = document.activeElement;
        if (root.classList.contains("show--preferences") || (active && active !== document.body && !active.closest("#cc-main"))) return;
        const body = document.body, had = body.hasAttribute("tabindex");
        body.setAttribute("tabindex", "-1");
        body.focus({ preventScroll: true });
        if (!had) body.removeAttribute("tabindex");
      };
      js.onload = () => window.CookieConsent && window.CookieConsent.run({
        hideFromBots: false, // otomasyonla açılan tarayıcılarda da bant ve "Çerez Ayarları" çalışsın
        // İlk ziyaret bandı kapanınca odak gizlenen pencerede kalır ve sonraki Tab sayfa sonuna düşer. Sıralı odak
        // başlangıcını görünür odak halkası oluşturmadan belgenin başına alır: ilk Tab "İçeriğe geç" bağlantısıdır.
        onFirstConsent: () => setTimeout(resetFocusStart, 0),
        onModalHide: ({ modalName }) => { if (modalName === "consentModal") setTimeout(resetFocusStart, 0); },
        // Bant modal değildir: ekran okuyucuya sayfanın geri kalanını gizleyen aria-modal kaldırılır, bölge olarak duyurulur.
        onModalReady: ({ modalName, modal }) => {
          if (modalName !== "consentModal" || !modal) return;
          modal.removeAttribute("aria-modal");
          modal.setAttribute("role", "region");
          modal.setAttribute("aria-label", "Çerez tercihi");
        },
        guiOptions: { consentModal: { layout: "bar inline", position: "bottom", equalWeightButtons: false }, preferencesModal: { layout: "box", equalWeightButtons: false } },
        categories: { necessary: { enabled: true, readOnly: true }, functionality: {}, analytics: {}, marketing: {} },
        language: { default: "tr", translations: { tr: {
          consentModal: {
            // İnce alt bant: başlık yok, kısa metin; yasal bağlantılar metnin içinde (ayrı alt satır yok)
            description: `Zorunlu çerezlerin yanında, izin verirseniz deneyimi iyileştiren ek çerezler de kullanırız. <a href="${sitePath("kurallar/cerez-ayarlari/")}" data-modal="cerez">Çerez Politikası</a><span class="cc-kvkk"> · <a href="${sitePath("kurallar/gizlilik-politikasi/")}" data-modal="gizlilik">Gizlilik ve KVKK</a></span>`,
            acceptAllBtn: "Kabul et", acceptNecessaryBtn: "Yalnızca zorunlu", showPreferencesBtn: "Tercihleri yönet",
          },
          preferencesModal: {
            title: "Çerez tercihleri", acceptAllBtn: "Tümünü kabul et", acceptNecessaryBtn: "Tümünü reddet", savePreferencesBtn: "Seçimimi kaydet", closeIconLabel: "Kapat",
            sections: [
              { title: "Çerezleri nasıl kullanıyoruz?", description: `Çerezleri, tarayıcınızda bilgi saklamak veya tarayıcınızdan bilgi toplamak amacıyla kullanıyoruz. Bu bilgiler çoğunlukla sitenin istediğiniz şekilde çalışmasını sağlar. Ayrıntılar için <a href="${sitePath("kurallar/cerez-ayarlari/")}" data-modal="cerez">Çerez Politikası</a>’nı okuyabilirsiniz.` },
              { title: "Zorunlu çerezler <span class=\"pm__badge\">Her zaman açık</span>", description: "Web sitesinin çalışması için gereklidir ve devre dışı bırakılamaz. Gizlilik tercihlerinizi belirlemek, oturum açmak veya form doldurmak gibi işlemleriniz doğrultusunda ayarlanır.", linkedCategory: "necessary" },
              { title: "İşlevsel çerezler", description: "Sitenin gelişmiş işlevsellik ve kişiselleştirme sunmasını sağlar. İzin vermezseniz bu hizmetlerin bazıları doğru çalışmayabilir.", linkedCategory: "functionality" },
              { title: "Performans çerezleri", description: "Ziyaret sayısını ve etkinlikleri ölçerek sitenin performansını iyileştirmemize yardımcı olur. İzin vermezseniz sitenin performansını izleyemeyiz.", linkedCategory: "analytics" },
              { title: "Reklam amaçlı çerezler", description: "Reklam iş ortaklarımız tarafından ilgi alanlarınıza uygun reklamlar göstermek için kullanılabilir. İzin vermezseniz daha az hedefli reklam görürsünüz.", linkedCategory: "marketing" },
              { title: "Sorularınız için", description: "Çerez politikamız ve tercihleriniz hakkında <a href=\"mailto:sgk@turksab.com\">sgk@turksab.com</a> adresine yazabilirsiniz." },
            ],
          },
        } } },
      });
      document.head.appendChild(js);
      // Bant odak tuzağı kurmasın: kütüphane bant açılınca odağı banda taşır ve Tab'ı bandın içinde döndürür.
      // Bant modal değil; odak belgenin başında kalır (ilk Tab "İçeriğe geç"), Tab bandın düğmelerinden sayfaya doğal sırayla geçer.
      document.addEventListener("focusin", (e) => {
        if (e.target instanceof Element && e.target.matches("#cc-main .cm") && !document.documentElement.classList.contains("show--preferences")) setTimeout(resetFocusStart, 0);
      }, true);
      addEventListener("keydown", (e) => {
        if (e.key !== "Tab" || document.documentElement.classList.contains("show--preferences")) return;
        const a = document.activeElement;
        if (a && a.closest && a.closest("#cc-main .cm")) e.stopPropagation();
      }, true);
      // "Çerez Ayarları": kütüphanenin data-cc bağlamasına güvenmeden tercih penceresini aç
      let wantPrefs = false;
      js.addEventListener("load", () => { if (wantPrefs && window.CookieConsent) window.CookieConsent.showPreferences(); });
      document.addEventListener("click", (e) => {
        const a = e.target.closest('[data-cc="show-preferencesModal"]'); if (!a) return;
        e.preventDefault(); e.stopPropagation();
        if (window.CookieConsent && window.CookieConsent.getConfig && window.CookieConsent.getConfig("language")) window.CookieConsent.showPreferences(); else wantPrefs = true;
      }, true);
    })();

    // Aynı #hash'e yeniden tıklanınca hashchange tetiklenmez; seçimi yine çalıştır
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href*="#"]');
      if (a && a.hash && a.hash === location.hash && a.pathname === location.pathname) setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange")), 0);
    });
    // Mega menü: tek ortak zemin (mm-bg) açık panelin boyutuna ve konumuna kayar; paneller yön duyarlı geçer.
    (() => {
      const nav = document.querySelector(".mm-nav");
      if (!nav) return;
      const bar = nav.closest(".container");
      const bg = nav.querySelector(".mm-bg");
      const triggers = [...nav.querySelectorAll(".mm-trigger")];
      const hover = matchMedia("(hover: hover) and (pointer: fine)");
      const hl = nav.querySelector(".mm-hl");
      const items = [...nav.querySelectorAll(".menu > li > a, .mm-top > a, .mm-top > button")];
      let current = null, closeT = 0, openT = 0, hoverOpened = false, hlOn = false;

      // Menü öğeleri arasında kayan tek vurgu hapı: ilk görünüşte yerinde belirir, sonra kayar.
      function highlight(el) {
        if (!el) { if (!current) { nav.classList.remove("mm-hl-on"); hlOn = false; } else highlight(current); return; }
        el = el.closest(".mm-top") || el;
        const barBox = bar.getBoundingClientRect(), box = el.getBoundingClientRect();
        nav.classList.toggle("mm-hl-jump", !hlOn);
        nav.style.setProperty("--hl-x", Math.round(box.left - barBox.left) + "px");
        nav.style.setProperty("--hl-w", Math.round(box.width) + "px");
        nav.classList.add("mm-hl-on");
        hlOn = true;
      }
      items.forEach((el) => el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") highlight(el); }));
      nav.querySelector(".menu").addEventListener("pointerleave", () => highlight(null));

      // Klavye: sağ/sol ok üst öğeler arasında gezer, aşağı ok paneli açıp ilk bağlantıya gider.
      items.forEach((el, i) => el.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next = items[(i + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length];
          next.focus();
          if (current && next.classList.contains("mm-trigger")) open(next);
          else if (current) close();
        } else if (e.key === "ArrowDown" && el.closest(".mm-top")) {
          e.preventDefault();
          const btn = el.closest(".mm-top").querySelector(".mm-trigger");
          open(btn);
          setTimeout(() => panelOf(btn).querySelector("a[href]")?.focus(), 30);
        }
      }));

      const panelOf = (btn) => document.getElementById(btn.getAttribute("aria-controls"));
      function place(btn) {
        const panel = panelOf(btn);
        const barBox = bar.getBoundingClientRect();
        const btnBox = btn.getBoundingClientRect();
        const width = panel.offsetWidth;
        // Panel önce sayfa içerik hizasında (kapsayıcının iç kenarları) kalır; sığmazsa ekran kenarından 16 px.
        const cs = getComputedStyle(bar), center = btnBox.left + btnBox.width / 2;
        let lo = barBox.left + parseFloat(cs.paddingLeft), hi = barBox.right - parseFloat(cs.paddingRight);
        if (hi - lo < width) { lo = 16; hi = innerWidth - 16; }
        const x = Math.round(Math.min(Math.max(center - width / 2, lo), hi - width) - barBox.left);
        panel.style.setProperty("--mm-x", x + "px");
        bar.style.setProperty("--mm-x", x + "px");
        bar.style.setProperty("--mm-w", width + "px");
        bar.style.setProperty("--mm-h", panel.offsetHeight + "px");
      }
      function open(btn) {
        clearTimeout(closeT);
        if (current === btn) return;
        const prev = current;
        if (prev) {
          const dir = triggers.indexOf(btn) > triggers.indexOf(prev) ? 1 : -1;
          const old = panelOf(prev);
          old.dataset.leave = dir > 0 ? "left" : "right";
          old.classList.remove("is-open");
          prev.setAttribute("aria-expanded", "false");
          panelOf(btn).dataset.enter = dir > 0 ? "right" : "left";
        } else {
          delete panelOf(btn).dataset.enter;
        }
        current = btn;
        btn.setAttribute("aria-expanded", "true");
        place(btn);
        highlight(btn);
        nav.classList.toggle("mm-morph", !!prev);
        nav.classList.add("mm-open");
        requestAnimationFrame(() => panelOf(btn).classList.add("is-open"));
      }
      function close(returnFocus) {
        clearTimeout(openT);
        if (!current) return;
        const btn = current, panel = panelOf(btn);
        current = null;
        hoverOpened = false;
        btn.setAttribute("aria-expanded", "false");
        panel.classList.remove("is-open");
        delete panel.dataset.enter;
        nav.classList.remove("mm-open", "mm-morph");
        if (!nav.querySelector(".menu").matches(":hover")) highlight(null);
        if (returnFocus) btn.focus();
      }
      triggers.forEach((btn) => {
        const li = btn.closest("li"), panel = panelOf(btn);
        panel.addEventListener("transitionend", () => { if (!panel.classList.contains("is-open")) delete panel.dataset.leave; });
        btn.addEventListener("click", () => {
          // Fareyle açılmış panelde başlığa ilk tıklama paneli kapatmaz.
          if (current === btn && !hoverOpened) close(); else open(btn);
          hoverOpened = false;
        });
        li.addEventListener("pointerenter", (e) => {
          if (e.pointerType !== "mouse" || !hover.matches) return;
          clearTimeout(closeT); clearTimeout(openT);
          openT = setTimeout(() => { if (current !== btn) { open(btn); hoverOpened = true; } }, current ? 0 : 90);
        });
        li.addEventListener("pointerleave", (e) => {
          if (e.pointerType !== "mouse" || !hover.matches) return;
          clearTimeout(openT); clearTimeout(closeT);
          closeT = setTimeout(() => close(), 260);
        });
        panel.addEventListener("click", (e) => { if (e.target.closest("a[href]")) close(); });
      });
      nav.querySelectorAll(".menu > li > a").forEach((a) => a.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse" && hover.matches && current) { clearTimeout(closeT); closeT = setTimeout(() => close(), 120); }
      }));
      addEventListener("keydown", (e) => { if (e.key === "Escape" && current) close(nav.contains(document.activeElement)); });
      document.addEventListener("click", (e) => { if (current && !nav.contains(e.target)) close(); });
      nav.addEventListener("focusout", (e) => { if (current && e.relatedTarget && !nav.contains(e.relatedTarget)) close(); });
      addEventListener("resize", () => { if (current) { place(current); highlight(current); } });
      matchMedia("(max-width: 1060px)").addEventListener("change", (m) => m.matches && close());
    })();
    const burger = hdr.querySelector(".burger");
    const setMenu = (open) => {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      hdr.classList.toggle("open", open);
      b.classList.toggle("menu-open", open);
    };
    if (burger) {
      burger.addEventListener("click", () => setMenu(!hdr.classList.contains("open")));
      hdr.querySelectorAll(".mnav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
      addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || !hdr.classList.contains("open")) return;
        setMenu(false);
        burger.focus();
      });
      matchMedia("(min-width: 1061px)").addEventListener("change", (m) => m.matches && setMenu(false));
    }

    document.querySelectorAll(".fu").forEach((el) => el.classList.add("in"));

    // Sekme + kart şeridi senkronu (Tek platform bölümü)
    document.querySelectorAll("[data-rail-tabs]").forEach((tabs) => {
      const rail = document.getElementById(tabs.dataset.railTabs);
      const btns = [...tabs.querySelectorAll("[role=tab]")];
      const cards = [...rail.children];
      btns.forEach((b, j) => { const c = cards[j]; if (!c) return; if (!b.id) b.id = rail.id + "-t" + j; if (!c.id) c.id = rail.id + "-p" + j; b.setAttribute("aria-controls", c.id); c.setAttribute("role", "tabpanel"); c.setAttribute("aria-labelledby", b.id); });
      const activate = (i, scroll) => {
        btns.forEach((x, j) => { x.setAttribute("aria-selected", String(i === j)); x.tabIndex = i === j ? 0 : -1; });
        cards.forEach((c, j) => c.classList.toggle("active", i === j));
        // Mobilde sekmeler yatay kayar: seçili sekmeyi yalnız yatayda görünür alana getir (sayfa dikeyde oynamaz)
        if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: btns[i].offsetLeft - (tabs.clientWidth - btns[i].offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
        if (scroll) rail.scrollTo({ left: cards[i].offsetLeft - (rail.clientWidth - cards[i].clientWidth) / 2, behavior: reduce ? "auto" : "smooth" });
      };
      btns.forEach((x, i) => {
        x.addEventListener("click", () => activate(i, true));
        x.addEventListener("keydown", (e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { const n = (i + d + btns.length) % btns.length; activate(n, true); btns[n].focus(); } });
      });
      cards.forEach((c, i) => c.addEventListener("click", () => activate(i, true)));
      let t; rail.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(() => {
        const mid = rail.scrollLeft + rail.clientWidth / 2;
        let best = 0, bd = 1e9; cards.forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
        activate(best, false);
      }, 120); }, { passive: true });
      requestAnimationFrame(() => activate(Number(tabs.dataset.start || 0), true));
    });

    // Scroll stepper: kaydırdıkça sol madde aktif, sağdaki yapışkan görsel değişir
    document.querySelectorAll(".stepper:not([data-auto])").forEach((st) => {
      const items = [...st.querySelectorAll(".st-item")];
      const panels = [...st.querySelectorAll(".st-panel")];
      const set = (i) => { items.forEach((x, j) => x.classList.toggle("active", i === j)); panels.forEach((x, j) => x.classList.toggle("active", i === j)); };
      set(0);
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && set(items.indexOf(e.target))), { rootMargin: "-45% 0px -45% 0px" });
        items.forEach((x) => io.observe(x));
      }
    });

    // Otomatik geçen adımlar: 7 sn'de bir sıradaki madde,
    // sol çizgi dolar; aktif maddenin üzerindeyken durur, tıklayınca o maddeye geçer.
    // Bölüm görünür değilken bekler; 900 px altında ve hareket azaltmada otomatik geçiş yok.
    document.querySelectorAll(".stepper[data-auto]").forEach((st) => {
      const items = [...st.querySelectorAll(".st-item")], panels = [...st.querySelectorAll(".st-panel")];
      st.style.setProperty("--st-dur", (Number(st.dataset.auto) || 7000) + "ms");
      items.forEach((it) => { if (!it.querySelector(".st-bar")) it.insertAdjacentHTML("afterbegin", '<span class="st-bar" aria-hidden="true"><i></i></span>'); });
      let cur = 0, first = true;
      const set = (i) => {
        const prev = cur;
        cur = (i + items.length) % items.length;
        items.forEach((x, j) => { x.classList.toggle("active", j === cur); x.classList.toggle("done", j < cur); x.setAttribute("aria-current", j === cur ? "step" : "false"); });
        // Yalnız eski ve yeni panel hareket eder; aradakiler geçişsiz yerine oturur.
        // Eski panel yukarı çıkar, yeni panel hep alttan girer (başa dönüşte de).
        panels.forEach((x, j) => {
          const moving = !first && (j === cur || j === prev);
          if (!moving) x.classList.add("jump");
          x.classList.toggle("active", j === cur);
          x.classList.toggle("before", j === prev && j !== cur ? true : (!moving && j < cur));
        });
        if (!first && panels[cur]) { const n = panels[cur]; n.classList.add("jump"); n.classList.remove("active", "before"); void n.offsetWidth; n.classList.remove("jump"); n.classList.add("active"); }
        requestAnimationFrame(() => panels.forEach((x) => x.classList.remove("jump")));
        first = false;
        const bar = items[cur].querySelector(".st-bar i"); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
      };
      items.forEach((it, i) => {
        it.tabIndex = 0;
        // Mobil akordeon: üstteki madde kapanırken dokunulan madde ekranda yerinde kalsın
        const pick = () => { const mob = !st.closest(".sv-sticky") && matchMedia("(max-width:900px)").matches, top0 = it.getBoundingClientRect().top; set(i); if (mob && !reduce) { const t0 = performance.now(); const keep = (t) => { scrollBy(0, it.getBoundingClientRect().top - top0); if (t - t0 < 360) requestAnimationFrame(keep); }; requestAnimationFrame(keep); } };
        it.addEventListener("click", (e) => { if (!e.target.closest("a") && i !== cur) pick(); });
        it.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target === it) { e.preventDefault(); set(i); } });
        it.querySelector(".st-bar i").addEventListener("animationend", () => { if (i === cur && !st.contains(document.activeElement)) set(cur + 1); });
        it.addEventListener("focusin", (e) => { st.classList.add("focus-hold"); if (e.target !== it && i !== cur) set(i); });
        it.addEventListener("focusout", (e) => { if (!st.contains(e.relatedTarget)) st.classList.remove("focus-hold"); });
      });
      set(0);
      st._set = set;
      // Hizmetler (sv-sticky) ≤1023 px: tüm maddeler açık ve tıklanmaz; maddeler Tab sırasına girmesin
      if (st.closest(".sv-sticky")) { const smq = matchMedia("(max-width: 1023px)"); const tab = () => items.forEach((it) => (it.tabIndex = smq.matches ? -1 : 0)); tab(); smq.addEventListener("change", tab); }
      // Liste yüksekliği sabit: tüm maddeler kapalıyken boy + en uzun açıklamanın açık hali
      const list = st.querySelector(".st-list");
      const fixH = () => {
        if (!matchMedia("(min-width: 901px)").matches) { list.style.minHeight = ""; return; }
        let base = 0, extra = 0;
        items.forEach((it) => {
          const cs = getComputedStyle(it), sm = it.querySelector("small"), h = it.querySelector("h3"), pp = it.querySelector(":scope > p"), ln = it.querySelector(":scope > .link");
          base += parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + (sm ? sm.offsetHeight + 8 : 0) + (h ? h.offsetHeight : 0);
          extra = Math.max(extra, (pp ? pp.scrollHeight + 16 : 0) + (ln ? 48 : 0));
        });
        list.style.minHeight = Math.ceil(base + extra) + "px";
      };
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(fixH);
      addEventListener("resize", fixH);
      // Menüden #vizite gibi bir maddeye gelinirse o madde açılsın
      const byHash = () => { const i = items.findIndex((x) => x.id && "#" + x.id === location.hash); if (i > -1) set(i); };
      byHash(); addEventListener("hashchange", byHash);
      st.classList.add("paused");
      if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => st.classList.toggle("paused", !e.isIntersecting), { threshold: 0.5 }).observe(st);
      else st.classList.remove("paused");
    });

    // Kanal kartları: sütunda üzerine gelinen / odaklanan kart açılır,
    // aynı sütundaki diğerleri kapanır. Fare ayrılınca son açılan açık kalır.
    document.querySelectorAll(".chn-col").forEach((col) => {
      const cs = [...col.querySelectorAll(".cx")];
      const open = (c) => cs.forEach((x) => x.classList.toggle("active", x === c));
      let hoverT;
      cs.forEach((c) => { c.addEventListener("mouseenter", () => { if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return; clearTimeout(hoverT); hoverT = setTimeout(() => open(c), 140); }); c.addEventListener("mouseleave", () => clearTimeout(hoverT)); c.addEventListener("click", () => { clearTimeout(hoverT); if (matchMedia("(min-width: 901px)").matches) open(c); }); /* mobilde akordeonu m-b.js yönetir */ c.addEventListener("focusin", () => { if (matchMedia("(min-width: 901px)").matches) open(c); }); });
    });

    // Danışmanlık: solda alan sekmeleri (dikey), sağda seçili alanın başlıkları iki sütunda
    document.querySelectorAll(".cn").forEach((cn) => {
      const tabs = [...cn.querySelectorAll(".cn-tab")];
      const strip = cn.querySelector(".cn-tabs"), horiz = matchMedia("(max-width: 1023px)");
      const orient = () => strip && strip.setAttribute("aria-orientation", horiz.matches ? "horizontal" : "vertical");
      orient(); horiz.addEventListener("change", orient);
      const sel = (t, focus) => { tabs.forEach((x) => { const on = x === t; x.classList.toggle("on", on); x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute("aria-controls")).hidden = !on; }); if (focus) t.focus({ preventScroll: true }); if (strip && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: Math.max(0, t.offsetLeft - strip.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2), behavior: reduce ? "auto" : "smooth" }); };
      tabs.forEach((t, i) => {
        t.addEventListener("click", () => sel(t));
        t.addEventListener("keydown", (e) => { const d = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : ["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 0; if (d) { e.preventDefault(); sel(tabs[(i + d + tabs.length) % tabs.length], true); } });
      });
      const byHash = () => { const t = tabs.find((x) => "#" + x.id === location.hash); if (t) sel(t); };
      byHash(); addEventListener("hashchange", byHash);
    });

    // Modül haritası: kaynak/çıktı kartlarını merkeze kavisli çizgilerle bağla (masaüstü)
    document.querySelectorAll(".sv-map-panel.mf").forEach((pn) => {
      const svg = pn.querySelector(".mf-lines"), core = pn.querySelector(".mf-core"), NS = "http://www.w3.org/2000/svg";
      const draw = () => {
        svg.querySelectorAll("path").forEach((p) => p.remove());
        if (!matchMedia("(min-width: 901px)").matches) return;
        const P = pn.getBoundingClientRect(), C = core.getBoundingClientRect();
        svg.setAttribute("viewBox", `0 0 ${P.width} ${P.height}`);
        pn.querySelectorAll(".mf-n").forEach((n, i) => {
          const r = n.getBoundingClientRect(), left = n.dataset.side === "l";
          const x1 = (left ? r.right : r.left) - P.left, y1 = r.top + r.height / 2 - P.top;
          const x2 = (left ? C.left + 6 : C.right - 6) - P.left, y2 = C.top + C.height / 2 - P.top;
          const mx = (x1 + x2) / 2, d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
          const base = document.createElementNS(NS, "path"); base.setAttribute("d", d); base.setAttribute("class", "mf-path");
          const flow = document.createElementNS(NS, "path"); flow.setAttribute("d", d); flow.setAttribute("class", "mf-flow" + (left ? "" : " out")); flow.style.animationDelay = (-i * 0.35) + "s";
          svg.append(base, flow);
        });
      };
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(draw); addEventListener("resize", draw); draw();
    });

    // WCAG 2.2.2: kendiliğinden hareket eden içerik için duraklat / oynat düğmesi
    const PAUSE_I = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
    const PLAY_I = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 5l12 7-12 7z" fill="currentColor"/></svg>';
    const motionBtn = (host, label, onToggle) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "motion-btn";
      const set = (paused) => { b.setAttribute("aria-pressed", String(paused)); b.setAttribute("aria-label", (paused ? "Oynat: " : "Duraklat: ") + label); b.innerHTML = paused ? PLAY_I : PAUSE_I; b.title = paused ? "Oynat" : "Duraklat"; };
      set(false); b.addEventListener("click", () => { const p = b.getAttribute("aria-pressed") !== "true"; set(p); onToggle(p); });
      host.appendChild(b); return b;
    };
    document.querySelectorAll(".irows").forEach((el) => { el.classList.add("has-motion"); motionBtn(el, "entegrasyon bandı", (p) => el.classList.toggle("is-paused", p)); });
    // Footer "Bilgi al" formu (önizlemeden). Sunucu yok: geçerli e-postayla e-posta taslağı açılır, gönderimi kullanıcı yapar.
    document.querySelectorAll(".nl-form").forEach((f) => f.addEventListener("submit", (e) => {
      e.preventDefault();
      const em = f.querySelector('input[type="email"]'), msg = f.parentElement.querySelector(".nl-msg");
      const ok = em.checkValidity() && em.value.trim() !== "";
      em.setAttribute("aria-invalid", String(!ok));
      if (!ok) { msg.className = "nl-msg bad"; msg.textContent = "Geçerli bir e-posta adresi girin."; em.focus(); return; }
      const href = "mailto:sgk@turksab.com?subject=" + encodeURIComponent("Segika bilgi talebi") + "&body=" + encodeURIComponent("Merhaba,\r\n\r\nSegika hakkında bilgi almak istiyorum." + (f.dataset.note ? "\r\n" + f.dataset.note : "") + "\r\n\r\nE-posta: " + em.value.replace(/[\r\n]+/g, " ").trim());
      msg.className = "nl-msg ok"; msg.textContent = "E-posta taslağınız açılıyor; gönderdiğinizde talebiniz bize ulaşır.";
      if (f.dispatchEvent(new CustomEvent("segika:maildraft", { detail: href, cancelable: true }))) location.href = href;
    }));

    // Duyuru şeridi (önizlemeden): 5 sn'de bir döner; fare/odak üstündeyken, duraklatılınca, sekme gizliyken,
    // sayfa kaydırılınca ve azaltılmış harekette durur. Gizli mesajlar inert + aria-hidden.
    document.querySelectorAll(".tk").forEach(async (tk) => {
      const list = tk.querySelector(".tk-list");
      const first = list.querySelector(".tk-it");
      let headlines = document.querySelectorAll("#dyr-sheet .dyr-t a[href]");
      if (!headlines.length) {
        try {
          const response = await fetch(announcementsUrl);
          if (!response.ok) return;
          const archive = document.createElement("template");
          archive.innerHTML = await response.text();
          headlines = archive.content.querySelectorAll("#dyr-sheet .dyr-t a[href]");
        } catch {
          return;
        }
      }

      const seen = new Set();
      const its = [];
      for (const headline of headlines) {
        const title = headline.textContent.trim();
        const url = new URL(headline.getAttribute("href"), announcementsUrl);
        if (!title || seen.has(url.href) ||
            (url.origin !== siteRoot.origin && url.origin !== "https://www.segika.com")) continue;
        seen.add(url.href);
        const item = its.length ? first.cloneNode(true) : first;
        item.querySelector("a").href = url.href;
        item.querySelector(".tk-txt").textContent = title;
        if (its.length) list.append(item);
        its.push(item);
      }
      if (its.length < 2) return;
      const rmq = matchMedia("(prefers-reduced-motion: reduce)");
      let cur = 0, userPaused = false, hover = tk.matches(":hover"), focus = tk.contains(document.activeElement);
      const show = (n) => {
        const prev = cur; cur = n;
        its.forEach((it, j) => {
          const on = j === cur;
          it.classList.toggle("is-on", on);
          it.classList.toggle("is-out", j === prev && !on);
          it.inert = !on;
          if (on) it.removeAttribute("aria-hidden"); else it.setAttribute("aria-hidden", "true");
          const a = it.querySelector("a"); if (on) a.removeAttribute("tabindex"); else a.tabIndex = -1;
        });
      };
      const btn = motionBtn(tk, "duyuru başlıkları", (p) => { userPaused = p; tk.classList.toggle("is-paused", p); });
      btn.classList.add("tk-btn");
      const setRm = () => { btn.hidden = rmq.matches; if (rmq.matches && cur !== 0) show(0); };
      show(0);
      setRm(); rmq.addEventListener("change", setRm);
      tk.addEventListener("mouseenter", () => (hover = true));
      tk.addEventListener("mouseleave", () => (hover = false));
      tk.addEventListener("focusin", () => (focus = true));
      tk.addEventListener("focusout", (e) => { if (!tk.contains(e.relatedTarget)) focus = false; });
      setInterval(() => { if (!userPaused && !hover && !focus && !rmq.matches && !document.hidden && !hdr.classList.contains("scrolled")) show((cur + 1) % its.length); }, 5000);
    });
    document.querySelectorAll(".stepper[data-auto]").forEach((st) => { st.classList.add("has-motion"); motionBtn(st, "otomatik geçiş", (p) => st.classList.toggle("user-paused", p)); });

    // Teklif ana sayfası iletişim seçeneklerini formun yanında gösterir.
    if (!homeOffer) b.insertAdjacentHTML("beforeend", `<div class="waw" data-waw><div class="waw-panel" id="waw-panel" role="dialog" aria-labelledby="waw-t" hidden><div class="waw-head"><span class="waw-av" aria-hidden="true"><svg class="" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 5.83 2.42 8.17 8.17 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z"/></svg></span><div class="waw-hd"><p class="waw-t" id="waw-t">Segika ile iletişim</p><p class="waw-s">SGK teşvik, otomasyon ve danışmanlık</p></div><button class="waw-x" type="button" aria-label="Kapat"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div><div class="waw-body"><p class="waw-bubble">Merhaba! Sorunuzu WhatsApp’tan yazın ya da bizi arayın; ekibimiz size yardımcı olsun.</p></div><div class="waw-acts"><a class="waw-go" href="https://wa.me/905551427171?text=Merhaba%2C%20Segika%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." rel="noopener"><svg class="" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 5.83 2.42 8.17 8.17 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z"/></svg><span><b>WhatsApp’tan yazın</b><small>(0555) 142 71 71 · Satış</small></span></a><a class="waw-tel" href="tel:+902129099941"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg><span><b>Telefonla arayın</b><small>(0212) 909 99 41 · Müşteri desteği</small></span></a></div></div><button class="wa-fab" type="button" aria-expanded="false" aria-controls="waw-panel" aria-label="WhatsApp ve telefon ile iletişim"><svg class="waw-ic-wa" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 5.83 2.42 8.17 8.17 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z"/></svg><svg class="waw-ic-x" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>`);

    // Vaka akordeonu (hover / tık / klavye)
    document.querySelectorAll(".cases").forEach((wrap) => {
      const cs = [...wrap.querySelectorAll(".case")];
      const set = (c) => cs.forEach((x) => { x.classList.toggle("active", x === c); x.setAttribute("aria-expanded", String(x === c)); });
      let hoverT; // Fareyle kartların üstünden geçerken her karta açılmasın: kısa niyet gecikmesi
      cs.forEach((c) => { c.addEventListener("click", () => { clearTimeout(hoverT); if (c.classList.contains("active")) return; const mob = matchMedia("(max-width:900px)").matches, top0 = c.getBoundingClientRect().top; set(c); if (mob) { const t0 = performance.now(); const keep = (t) => { scrollBy(0, c.getBoundingClientRect().top - top0); if (t - t0 < 560) requestAnimationFrame(keep); }; requestAnimationFrame(keep); } }); c.addEventListener("mouseenter", () => { if (!matchMedia("(hover:hover) and (min-width:901px)").matches) return; clearTimeout(hoverT); hoverT = setTimeout(() => set(c), 140); }); c.addEventListener("mouseleave", () => clearTimeout(hoverT)); c.addEventListener("focus", () => set(c)); });
    });

    // Filtre sekmeleri (rakamlar bölümü)
    document.querySelectorAll(".ftabs").forEach((ft) => {
      const bs = [...ft.querySelectorAll("button")];
      bs.forEach((x) => x.addEventListener("click", () => {
        bs.forEach((y) => y.setAttribute("aria-selected", String(y === x)));
        const g = x.dataset.g;
        document.querySelectorAll(ft.dataset.target + " > [data-g]").forEach((p) => (p.hidden = g !== "all" && p.dataset.g !== g));
      }));
    });

    // Kaynak şeridi okları
    document.querySelectorAll("[data-arrows]").forEach((a) => {
      const rail = document.getElementById(a.dataset.arrows);
      const [prev, next] = a.querySelectorAll("button");
      const step = () => (rail.firstElementChild ? rail.firstElementChild.clientWidth + 24 : 300);
      prev.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
      next.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
    });

    // ===== Hizmetler sayfası bileşenleri =====
    // Mobilde: yapışkan görseldeki maket her maddenin altına kopyalanır
    document.querySelectorAll(".sv-sticky .stepper").forEach((st) => {
      const panels = st.querySelectorAll(".st-panel");
      st.querySelectorAll(".st-item").forEach((it, i) => { const m = it.querySelector(".mob"); if (m && panels[i] && !m.children.length) m.innerHTML = panels[i].innerHTML; });
    });
    // Sekmeli kartlar (WAI-ARIA tabs)
    // Sekme çubuğu: çerçeve + dönen kenar ışığı dış kapta sabit kalsın, sekmeler iç katmanda kaysın
    document.querySelectorAll(".sv-tabbar[role=tablist]").forEach((bar) => {
      if (bar.querySelector(":scope > .tb-in")) return;
      const inner = document.createElement("div"); inner.className = "tb-in";
      ["role", "aria-label", "aria-labelledby"].forEach((a) => { if (bar.hasAttribute(a)) { inner.setAttribute(a, bar.getAttribute(a)); bar.removeAttribute(a); } });
      while (bar.firstChild) inner.appendChild(bar.firstChild);
      bar.appendChild(inner); bar.classList.add("tbw");
      const fade = () => { inner.classList.toggle("has-more", inner.scrollLeft + inner.clientWidth < inner.scrollWidth - 2); inner.classList.toggle("has-prev", inner.scrollLeft > 2); };
      inner.addEventListener("scroll", fade, { passive: true }); addEventListener("resize", fade); requestAnimationFrame(fade);
    });
    document.querySelectorAll(".sv-tabbar").forEach((bar) => {
      const tabs = [...bar.querySelectorAll("[role=tab]")];
      const sel = (t, focus) => { tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute("aria-controls")).hidden = !on; }); if (focus) t.focus(); t.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" }); };
      tabs.forEach((t, i) => { t.addEventListener("click", () => sel(t)); t.addEventListener("keydown", (e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); sel(tabs[(i + d + tabs.length) % tabs.length], true); } }); });
    });
    // İlerleme çubuklu akordeon: 10 sn'de bir sıradaki madde, tıklayınca o madde
    document.querySelectorAll("[data-pacc]").forEach((box) => {
      const its = [...box.querySelectorAll(".pacc-it")], sl = [...box.querySelectorAll(".pacc-slide")];
      const DUR = 10000; let cur = -1, timer = null, started = false, userPaused = false;
      const go = (i) => {
        if (cur >= 0) { its[cur].classList.remove("active"); its[cur].setAttribute("aria-expanded", "false"); sl[cur].classList.remove("active"); sl[cur].classList.add("prev"); const old = sl[cur]; setTimeout(() => old.classList.remove("prev"), 620); }
        cur = i; const bi = its[i].querySelector(".pacc-bar i"); if (bi) { bi.style.animation = "none"; void bi.offsetWidth; bi.style.animation = ""; } its[i].classList.add("active"); its[i].setAttribute("aria-expanded", "true"); sl[i].classList.remove("prev"); sl[i].classList.add("active");
      };
      box.style.setProperty("--pacc-dur", DUR / 1000 + "s");
      box.classList.add("has-motion");
      motionBtn(box, "otomatik geçiş", (p) => { userPaused = p; box.classList.toggle("user-paused", p); });
      its.forEach((it, i) => it.querySelector(".pacc-bar i")?.addEventListener("animationend", () => { if (i === cur && started) go((cur + 1) % its.length); }));
      its.forEach((it, i) => it.addEventListener("click", () => go(i)));
      box.classList.add("idle"); go(0);
      if ("IntersectionObserver" in window && !reduce) new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) { started = true; box.classList.remove("idle"); const b = its[cur].querySelector(".pacc-bar i"); if (b) { b.style.animation = "none"; void b.offsetWidth; b.style.animation = ""; } } }, { threshold: 0.2 }).observe(box);
    });
    // Teşvik kodları: Yürürlükte / Geçmiş dönem sekmeleri (ok tuşlarıyla da gezilir)
    document.querySelectorAll("[data-tt]").forEach((box) => {
      const tabs = [...box.querySelectorAll('[role="tab"]')];
      const sel = (t, focus) => { tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute("aria-controls")).hidden = !on; }); if (focus) t.focus(); };
      tabs.forEach((t, i) => { t.addEventListener("click", () => sel(t)); t.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); sel(tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length], true); } }); });
    });
    // Fiyat odometresi: iStoc sepetindeki number-flow animasyonu; sekme değişince yalnız değişen basamaklar döner
    const priceOf = (el) => { if (!el) return null; const n = Number((el.dataset.price || el.textContent).replace(/[^0-9]/g, "")); return n > 0 ? n : null; };
    const rollPrice = (el, from, suffix) => {
      const to = priceOf(el);
      if (!el || to == null || !customElements.get("number-flow")) return;
      el.dataset.price = String(to);
      let nf = el.querySelector("number-flow");
      if (!nf) {
        nf = document.createElement("number-flow");
        nf.locales = "tr-TR"; nf.format = { useGrouping: true, maximumFractionDigits: 0 }; nf.numberSuffix = suffix;
        nf.transformTiming = { duration: 500, easing: "cubic-bezier(.23, 1, .32, 1)" }; nf.opacityTiming = { duration: 280, easing: "ease-out" };
        el.setAttribute("aria-label", el.textContent.trim()); el.textContent = ""; el.appendChild(nf);
      }
      nf.animated = false; nf.update(from == null ? to : from);
      requestAnimationFrame(() => { nf.animated = !reduce; nf.update(to); el.setAttribute("aria-label", to.toLocaleString("tr-TR") + suffix); });
    };
    // Rakam kartları: ekrana girince 0'dan sayarak gelsin (number-flow; yüklü değilse metin olduğu gibi kalır)
    const counters = document.querySelectorAll("[data-count]");
    if (counters.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((ents) => ents.forEach((en) => {
        if (!en.isIntersecting) return; io.unobserve(en.target);
        const el = en.target, to = Number(el.dataset.count), dec = Number(el.dataset.dec || 0);
        if (reduce || !customElements.get("number-flow") || !Number.isFinite(to)) return;
        const nf = document.createElement("number-flow");
        nf.locales = "tr-TR"; nf.format = { minimumFractionDigits: dec, maximumFractionDigits: dec }; nf.numberSuffix = el.dataset.suffix || "";
        nf.transformTiming = { duration: 900, easing: "cubic-bezier(.23, 1, .32, 1)" }; nf.spinTiming = { duration: 900, easing: "cubic-bezier(.23, 1, .32, 1)" };
        el.setAttribute("aria-label", el.textContent.trim()); el.textContent = ""; el.appendChild(nf);
        nf.animated = false; nf.update(0);
        requestAnimationFrame(() => setTimeout(() => { nf.animated = true; nf.update(to); }, 120));
      }), { threshold: 0.6 });
      customElements.whenDefined?.("number-flow").then(() => counters.forEach((c) => io.observe(c)));
    }
    // Paket karşılaştırma: mobilde paket seçici (yalnız seçilen paketin sütunu görünür)
    document.querySelectorAll(".pk").forEach((pk) => {
      const bs = [...pk.querySelectorAll(".pk-seg button")];
      bs.forEach((b) => b.addEventListener("click", () => { const from = priceOf(pk.querySelector(".pk-tbl thead .pk-" + pk.dataset.sel + " .pk-price b")); bs.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); pk.dataset.sel = b.dataset.pk; rollPrice(pk.querySelector(".pk-tbl thead .pk-" + b.dataset.pk + " .pk-price b"), from, ""); }));
    });
    // Fiyatlandırma, mobil: paket sekmeleri (tek kart görünür)
    document.querySelectorAll(".pr-seg").forEach((seg) => {
      const grid = (seg.closest(".pr-segw") || seg).nextElementSibling, bs = [...seg.querySelectorAll("button")];
      const reveal = (b, smooth) => { const l = b.offsetLeft - (seg.clientWidth - b.offsetWidth) / 2; seg.scrollTo({ left: Math.max(0, l), behavior: smooth && !reduce ? "smooth" : "auto" }); };
      const fade = () => seg.classList.toggle("has-more", seg.scrollLeft + seg.clientWidth < seg.scrollWidth - 2);
      seg.addEventListener("scroll", fade, { passive: true });
      requestAnimationFrame(() => { const a = bs.find((x) => x.getAttribute("aria-pressed") === "true"); if (a) reveal(a, false); fade(); });
      bs.forEach((b) => b.addEventListener("click", () => reveal(b, true)));
      bs.forEach((b) => b.addEventListener("click", () => { const cur = grid.children[Number(grid.dataset.sel)]; const pvOf = (c) => c && (c.querySelector(".sv-pv [data-tier]") || c.querySelector(".sv-pv")); const from = priceOf(pvOf(cur)); bs.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); grid.dataset.sel = b.dataset.i; const el = grid.children[Number(b.dataset.i)]; const pv = pvOf(el); rollPrice(pv, from, pv && pv.hasAttribute("data-tier") ? "" : " TL"); }));
    });
    // Paket filtresi
    document.querySelectorAll(".sv-filter").forEach((f) => {
      const tbl = f.parentElement.querySelector(".sv-tbl");
      f.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { f.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); tbl.dataset.plan = b.dataset.plan; }));
    });
    // Hero logo değişimi (5 sn, 100 ms kademeli)
    // Açılır liste: asıl <select> formda gizli kalır (değer, required, doğrulama),
    // üstüne WAI-ARIA "select-only combobox" deseninde düğme + liste kurulur.
    document.querySelectorAll("select").forEach((sel, n) => {
      // Tek açılır liste bileşeni: sitedeki her <select> aynı görünür (DESIGN.md "Açılır listeler").
      if (sel.closest(".dd") || sel.hasAttribute("data-native")) return;
      const id = "dd" + n, ph = [...sel.options].find((o) => o.value === ""), opts = [...sel.options].filter((o) => o.value !== "");
      const wrap = document.createElement("div"); wrap.className = "dd";
      sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(sel);
      sel.classList.add("dd-native"); sel.tabIndex = -1; sel.setAttribute("aria-hidden", "true");
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "dd-btn"; btn.id = id + "b";
      btn.setAttribute("role", "combobox"); btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", id + "l");
      if (sel.required) btn.setAttribute("aria-required", "true");
      btn.innerHTML = '<span class="dd-v"></span><svg class="dd-chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      const lab = sel.id && document.querySelector('label[for="' + sel.id + '"]');
      if (lab) { lab.id = lab.id || id + "lab"; btn.setAttribute("aria-labelledby", lab.id); lab.htmlFor = btn.id; }
      const list = document.createElement("ul"); list.className = "dd-list"; list.id = id + "l"; list.setAttribute("role", "listbox"); list.tabIndex = -1; list.hidden = true;
      if (lab) list.setAttribute("aria-labelledby", lab.id);
      opts.forEach((o, i) => { const li = document.createElement("li"); li.id = id + "o" + i; li.setAttribute("role", "option"); li.textContent = o.text; li.dataset.v = o.value; list.appendChild(li); });
      wrap.append(btn, list);
      const lis = [...list.children], v = btn.querySelector(".dd-v");
      let act = -1, typed = "", typedT, keyboardMode = false;
      const sync = () => { const i = opts.findIndex((o) => o.value === sel.value && sel.value !== ""); v.textContent = i > -1 ? opts[i].text : (ph ? ph.text : ""); btn.classList.toggle("ph", i < 0); lis.forEach((li, j) => li.setAttribute("aria-selected", String(j === i))); return i; };
      const mark = (i) => { act = Math.max(0, Math.min(lis.length - 1, i)); lis.forEach((li, j) => li.classList.toggle("on", j === act)); btn.setAttribute("aria-activedescendant", lis[act].id); lis[act].scrollIntoView({ block: "nearest" }); };
      const open = () => { if (!list.hidden) return; list.hidden = false; wrap.classList.add("open"); btn.setAttribute("aria-expanded", "true"); const i = sync(); mark(i > -1 ? i : 0); };
      const close = () => { if (list.hidden) return; list.hidden = true; wrap.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.removeAttribute("aria-activedescendant"); };
      const pick = (i) => { sel.value = opts[i].value; sync(); sel.dispatchEvent(new Event("input", { bubbles: true })); sel.dispatchEvent(new Event("change", { bubbles: true })); const fl = sel.closest(".fld"); if (fl) fl.classList.remove("bad"); sel.setAttribute("aria-invalid", "false"); close(); btn.focus(); };
      btn.addEventListener("click", () => { keyboardMode = false; list.hidden ? open() : close(); });
      btn.addEventListener("keydown", (e) => {
        keyboardMode = true;
        const k = e.key, isOpen = !list.hidden;
        if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(k)) e.preventDefault();
        if (!isOpen) { if (["ArrowDown", "ArrowUp", "Enter", " ", "Home", "End"].includes(k)) { open(); if (k === "ArrowUp" || k === "End") mark(lis.length - 1); if (k === "Home") mark(0); } return; }
        if (k === "ArrowDown") mark(act + 1); else if (k === "ArrowUp") mark(act - 1); else if (k === "Home") mark(0); else if (k === "End") mark(lis.length - 1);
        else if (k === "Enter" || k === " ") pick(act); else if (k === "Escape") { e.preventDefault(); close(); } else if (k === "Tab") { pick(act); }
        else if (k.length === 1) { clearTimeout(typedT); typed += k.toLocaleLowerCase("tr"); typedT = setTimeout(() => (typed = ""), 600); const j = opts.findIndex((o) => o.text.toLocaleLowerCase("tr").startsWith(typed)); if (j > -1) mark(j); }
      });
      lis.forEach((li, i) => { li.addEventListener("mouseenter", () => { if (!keyboardMode) mark(i); }); li.addEventListener("mousemove", (e) => { if (e.movementX || e.movementY) { keyboardMode = false; mark(i); } }); li.addEventListener("mousedown", (e) => e.preventDefault()); li.addEventListener("click", () => pick(i)); });
      document.addEventListener("pointerdown", (e) => { if (!wrap.contains(e.target)) close(); });
      btn.addEventListener("blur", () => setTimeout(() => { if (!wrap.contains(document.activeElement)) close(); }, 0));
      sel.addEventListener("focus", () => btn.focus());
      new MutationObserver(() => { const inv = sel.getAttribute("aria-invalid"); if (inv) btn.setAttribute("aria-invalid", inv); }).observe(sel, { attributes: true, attributeFilter: ["aria-invalid"] });
      if (sel.form) sel.form.addEventListener("reset", () => setTimeout(sync, 0));
      sel.addEventListener("change", sync); // değer koddan değişince (ör. hesaplayıcı) düğme yazısı da güncellensin
      sync();
    });

    // Lead formu
    // Telefon: rakam, boşluk, +, -, ( ) kabul; en az 10 rakam
    const leadOk = (inp) => inp.type === "checkbox" ? inp.checked : inp.type === "tel" ? /^[0-9 +()\-]+$/.test(inp.value.trim()) && inp.value.replace(/\D/g, "").length >= 10 : inp.checkValidity() && inp.value.trim() !== "";
    document.querySelectorAll("form[data-lead]").forEach((f) => ["input", "change"].forEach((ev) => f.addEventListener(ev, (e) => {
      const inp = e.target; if (!inp.matches || !inp.matches("[required]") || inp.getAttribute("aria-invalid") !== "true" || !leadOk(inp)) return;
      const fl = inp.closest(".fld, .cons"); if (fl) fl.classList.remove("bad"); inp.setAttribute("aria-invalid", "false");
    })));
    document.querySelectorAll("form[data-lead]").forEach((f) => f.addEventListener("submit", (e) => {
      e.preventDefault(); let first = null;
      f.querySelectorAll("[required]").forEach((inp) => {
        const ok = leadOk(inp);
        const fl = inp.closest(".fld, .cons"); if (fl) fl.classList.toggle("bad", !ok);
        inp.setAttribute("aria-invalid", String(!ok)); if (!ok && !first) first = inp;
      });
      if (first) return first.focus();
      // Backend yok: alanlar sgk@turksab.com'a e-posta taslağı olarak kodlanır, gönderimi kullanıcı tamamlar.
      // Testler iptal edilebilir "segika:maildraft" olayıyla gerçek e-posta uygulamasını açmadan doğrular.
      const val = (sel) => { const el = f.querySelector(sel); return el ? String(el.value).replace(/[\r\n]+/g, " ").trim() : ""; };
      const lab = (el) => { const fl = el.closest(".fld"), l = (el.id && f.querySelector('label[for="' + el.id + '"]')) || (fl && fl.querySelector("label")); return l ? l.textContent.replace(/\s*\(.*\)$/, "").trim() : el.id; };
      const lines = ["Merhaba,", "", (document.getElementById("kayit") ? "Segika için ücretsiz kayıt ve bilgi talep ediyorum." : "Segika hakkında bilgi ve demo talep ediyorum."), ""];
      f.querySelectorAll("input:not([type=checkbox]), select, textarea").forEach((el) => { const v = val("#" + CSS.escape(el.id)); if (el.id && v) lines.push(lab(el) + ": " + v); });
      lines.push("", "KVKK aydınlatma metnini okudum.");
      const href = "mailto:sgk@turksab.com?subject=" + encodeURIComponent(document.getElementById("kayit") ? "Segika ücretsiz kayıt ve bilgi talebi" : "Segika bilgi ve demo talebi") + "&body=" + encodeURIComponent(lines.join("\r\n"));
      const card = f.closest(".fcard"), ok = card && card.querySelector(".okbox");
      if (card && ok) { const again = ok.querySelector("[data-mail-again]"); if (again) again.href = href; card.classList.add("done"); ok.focus(); }
      if (f.dispatchEvent(new CustomEvent("segika:maildraft", { detail: href, cancelable: true }))) {
        try { sessionStorage.setItem("segika:draft", href); } catch (err) {}
        location.href = href;
        setTimeout(() => { location.assign(f.dataset.next || sitePath("tesekkurler.html")); }, 1200);
      }
    }));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
