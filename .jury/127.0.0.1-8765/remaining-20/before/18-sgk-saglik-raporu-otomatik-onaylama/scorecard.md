# SGK Sağlık Raporu Otomatik Onaylama — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: Segika presents configurable automatic health-report approval as a controlled workflow that separates automatic processing from manual review.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-keyboard-main.png: controlled dark-green palette, clear three-line headline and balanced laptop workflow composition; d-02-scroll.png: restrained light article section. d-03-scroll.png and d-04-scroll.png shift to a generic oversized glow/footer treatment rather than developing the workflow language. |
| Usability | 7 | s-mobile320-consented.png and s-mobile320-content.png: readable stacked hero, full-width CTA and usable demo tabs; supplement.mobile320.overflow=false. Consent initially covers much of the lower phone screen in m-01 through m-04, but s-keyboard-main.png confirms dismissal works. supplement.keyboard confirms skip link reaches MAIN. mobile LCP=2528ms and scrollFps=60. Demo state changes and form submission were not tested. |
| Creativity | 6 | s-keyboard-main.png: laptop and three-step approval flow explain this product, but the familiar SaaS split hero, cards and green-glow CTA in d-03-scroll.png do not form a distinctive subject-driven visual idea. |
| Content | 7 | s-keyboard-main.png explicitly distinguishes automatic and manual review and labels the screen as representative; d-02-scroll.png names pending records, rule scope and result tracking. The explanatory copy remains broad and provides no worked rule example or concrete approval outcome. |
| SemanticsSEO | 6 | report.desktop.h1 contains one specific heading and a page-specific title. audit.txt has zero FAILs but flags h1-to-h3 heading skip, missing robots.txt and sitemap. Description/canonical/404 correctness and uniqueness across pages are untested in the supplied evidence. |
| Animations | 6 | h-02-rest/hover.png shows a filled hover capsule and rotating chevron; h-01 shows a subtle whole-control treatment. report.hover.noHoverChange=[]; both scrollFps=60 and reduced.moving=false. d-90-a/b/c already show the destination hero and mainly changing consent opacity, so a continuous page transition is not established. Primary CTA/demo hover and tab transitions are untested. |
| Accessibility | 7 | report.a11y.serious=0; k-01 through k-04 show visible focus. supplement.keyboard records İçeriğe geç -> MAIN -> breadcrumb, correcting the consent-trapped initial skipLinkFirst=false finding. reduced.moving=false and supplement.mainHiddenText=[]; report.reduced.hiddenText=52 is not evidence of hidden main content. report.smallTargets includes a 167x17 source link; contrastNeedsReview=45 remains unverified rather than confirmed failure. |
| WPO | 7 | mobile.vitals: LCP 2528ms narrowly misses 2500ms, CLS=0; no loader and mobile.scrollFps=60. audit.txt: approximately 605KB total, 32KB gzip JS, but 502KB fonts and nine TTF warnings dominate transfer. |
| Responsive | 7 | m-01 through m-04 show a deliberately stacked layout; s-mobile320-content.png preserves demo readability and tab fit. desktop/mobile overflowX=false and supplement.mobile320.overflow=false. Source link is reported 167x17, below the rubric 24px target height. Consent occupies roughly the bottom third on m-* until dismissed. |
| Metadata | 6 | audit.txt explicitly flags missing og:image and twitter:card. Zero audit FAILs and no reported accessible-name/alt failures support a functional baseline; an OG image that loads is not established. |

## Öncelikli öneriler

1. {"issue": "The workflow explanation is specific in labels but generic in substance.", "evidence": "s-keyboard-main.png; d-02-scroll.png: three broad steps and bullet lists without an actual rule or result.", "change": "Extend the existing approval flow with one clearly labelled illustrative rule, the reason a record requires manual review, and the resulting recorded status; carry the same visual workflow into the article."}
2. {"issue": "Initial consent obscures substantial reading space on phones.", "evidence": "m-01 through m-04: the fixed panel covers roughly the bottom third; s-mobile320-content.png confirms the underlying layout is sound after dismissal.", "change": "Reduce consent copy and vertical spacing on narrow screens while retaining equally reachable accept, necessary-only and preference controls."}
3. {"issue": "Transition and primary interaction coverage is incomplete.", "evidence": "d-90-transition-a/b/c show the destination already rendered; h-* covers only announcement pause and a submenu control. Demo tabs and CTAs are untested, not proven broken.", "change": "Verify and record both demo tab states, primary CTA hover/focus and navigation transitions; add restrained coherent state feedback where missing."}
4. {"issue": "Font transfer consumes most of the page budget.", "evidence": "audit.txt: 502KB fonts within approximately 605KB page; mobile LCP=2528ms.", "change": "Serve subset WOFF2 files and only required weights, then remeasure throttled mobile LCP against 2500ms."}
5. {"issue": "Heading and discovery metadata have documented gaps.", "evidence": "audit.txt: h1 -> h3 skip, no robots.txt/sitemap, missing og:image and twitter:card.", "change": "Restore sequential heading levels, provide robots.txt and sitemap, and add a page-specific social image with Twitter card metadata."}
6. {"issue": "Small text links miss the target-height threshold.", "evidence": "report.mobile.smallTargets: source link 167x17; report.desktop.smallTargets includes article links 21px high.", "change": "Increase inline-block link padding or line-box height so actionable targets reach at least 24px without crowding adjacent text."}

## Ölçümler ve sınırlar

Mobil LCP 2528 ms, CLS 0, FPS 60; masaüstü CLS 0.022. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/18-sgk-saglik-raporu-otomatik-onaylama/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 15 WARN
