# SGK Vizite Sistemi — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: A searchable Segika topic hub brings SGK medical-report tracking, automatic approval and workplace-accident information together, then directs employers toward the product and a quotation.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero and s-keyboard-main establish a controlled dark-green/mint palette, clear display hierarchy and generous aligned spacing; d-03-scroll and d-04-scroll supply a more expressive gradient/footer. d-02-scroll and s-mobile320-content remain conventional rounded text cards with little visual distinction between information types. |
| Usability | 7 | s-mobile320-content shows a labeled search field, reset button and result count; s-mobile320-consented retains readable navigation and full-width CTA without overflow. report desktop/mobile scrollFps is 60. m-01 through m-04 show a consent panel obscuring much of the initial phone view, but s- frames confirm dismissal and supplement.keyboard confirms a working skip-to-main path. Search filtering, form submission and mobile menu behavior were not tested in supplied evidence. |
| Creativity | 6 | d-01-hero, d-02-scroll and s-mobile320-content communicate the subject clearly using familiar topic-hub, card-grid and CTA patterns. The distinctive transaction-slip treatment appears on the destination homepage in d-90/d-91, but the reviewed topic page itself does not carry comparable subject-specific visual storytelling. |
| Content | 7 | d-02-scroll and m-02-scroll contain specific descriptions of filtering reports by sicil/type/date, separating automatic approvals and notifying responsible people about accidents. d-03-scroll offers a clear next action. audit.txt flags a product description repeated twice; no dates, authorship or substantive outcomes are visible in the card evidence. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL; report.desktop.h1 contains one topic heading and a specific page title, while supplement.keyboard identifies MAIN#main. Audit warns that robots.txt and sitemap are absent. Unique metadata across other pages and real 404 behavior are untested by this one-page audit. |
| Animations | 6 | h-02-rest/hover show a rounded background and rotating menu chevron; h-01 shows subtle pause-control feedback and hover.noHoverChange/colorOnly are empty for two sampled targets. Both scrollFps fields report 60 and reduced.moving is false. d-90-a already shows the complete destination composition, so a continuous page transition is not established; content-card and CTA hover coverage is untested. |
| Accessibility | 7 | a11y has zero serious/critical violations; k-01 through k-04 show visible consent-control focus. supplement.keyboard records 'İçeriğe geç' followed by MAIN and mainHiddenText is empty, correcting the consent-scoped keyboard.skipLinkFirst=false and the undifferentiated reduced.hiddenText=52 signal. s-mobile320-consented shows a visible breadcrumb focus. report.smallTargets flags 17–21px links and 44 contrast cases remain manual-review items, not confirmed failures. |
| WPO | 6 | Throttled report.mobile.vitals.lcpMs=3352 exceeds 2.5s, although CLS=0, no loader is present and scrollFps=60. audit.txt estimates only 604KB/page and 32KB gzipped JS, but fonts account for 502KB across nine TTF files. LCP element is consent text; consent-dismissed LCP is untested. |
| Responsive | 7 | m-01 through m-04 show intentional stacked cards, CTA and form treatment; s-mobile320-consented/content remain readable at 320px with no horizontal overflow in supplement.mobile320. The consent panel occupies roughly the lower third of m-01 and m-02; report.mobile.smallTargets still finds a 167x17 source link, preventing an 8. |
| Metadata | 6 | audit.txt has 0 FAIL but explicitly warns of missing og:image and twitter:card. A share-image fetch therefore cannot be verified. Other metadata passes are only represented by the aggregate audit result, not a detailed tag inventory. |

## Öncelikli öneriler

1. {"issue": "Topic cards lack differentiated hierarchy and repeat product copy.", "evidence": "d-02-scroll shows three similar cards plus one orphan card; audit.txt flags the same sicil/product-family sentence twice.", "change": "Keep this topic hub, but distinguish the overview card from the three workflow guides, shorten repeated excerpts and add concise guide metadata or specific outcomes so the grid is easier to scan."}
2. {"issue": "Initial phone consent presentation obscures a large part of the browsing surface.", "evidence": "m-01 through m-04 show the panel covering roughly the bottom third; s-mobile320-content demonstrates the usable dismissed state.", "change": "Reduce mobile panel copy and spacing while preserving equal access to essential-only consent and preferences; verify it never covers the current focused content."}
3. {"issue": "Throttled mobile paint misses the performance threshold.", "evidence": "mobile.vitals.lcpMs=3352; audit.txt fonts=502KB and nine TTF warnings.", "change": "Serve subset WOFF2 fonts with fewer weights, prioritize the essential text face and remeasure both first-visit consent and consent-dismissed mobile LCP."}
4. {"issue": "Several inline links have undersized hit areas.", "evidence": "desktop.smallTargets lists 21px links and a 17px source link; mobile.smallTargets retains the 17px source link.", "change": "Increase the interactive boxes to at least 24px high with padding or line-height while keeping text alignment."}
5. {"issue": "Sharing metadata and discovery files are absent.", "evidence": "audit.txt: missing og:image, twitter:card, robots.txt and sitemap.", "change": "Add a topic-specific share image/card and deploy robots.txt and a sitemap containing the canonical topic URL."}
6. {"issue": "Interaction evidence covers only two header controls.", "evidence": "hover.targets contains only announcement pause and menu toggle; d-90-a begins with destination already visible.", "change": "Verify topic-card, quotation CTA, search/reset, form and phone-menu interactions; add consistent focus/hover feedback and a short reduced-motion-aware page transition if navigation currently cuts. These behaviors are untested, not established broken."}

## Ölçümler ve sınırlar

Mobil LCP 3352 ms, CLS 0, FPS 60; masaüstü CLS 0.024. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/20-sgk-vizite-sistemi/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 15 WARN
