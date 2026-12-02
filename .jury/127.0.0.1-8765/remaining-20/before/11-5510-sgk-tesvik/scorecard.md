# 5510 SGK Teşvik — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: A calm green employer guide explains the 5510 premium discount and channels readers into Segika consultation and automation.

Eleştirmen: **6.50/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.6**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 6.5 | d-01-hero and s-keyboard-main show disciplined green/ivory contrast, clear display hierarchy and a useful article/sidebar grid; d-03-scroll has a stranded fourth card and a large generic glow CTA. h-02 has a real rounded hover background and rotating chevron; hero CTA hover was not tested. |
| Usability | 7 | s-keyboard-main gives clear breadcrumbs, article navigation and two hero actions. s-mobile320-content stacks legal facts cleanly, supplement.mobile320.overflow=false; mobile.scrollFps=60. m-01 through m-04 show a persistent consent panel consuming a substantial phone viewport. Supplement keyboard confirms a functioning skip link despite the consent-dialog-only baseline keyboard run. |
| Creativity | 5.5 | d-01-hero, d-03-scroll and d-04-scroll use familiar SaaS gradient, rounded-card, pill-button and oversized-footer patterns. The legal summary is subject-specific but no distinctive interaction or composition explains the discount beyond prose. |
| Content | 7 | s-keyboard-main identifies article 81/ı, temporary article 108 and code 05510; d-02-scroll distinguishes 2026 general and manufacturing rates and gives dated source links. Copy is concrete, but visible preparation advice remains broad and lacks a worked employer example. Accuracy and outbound-source contents were not independently tested. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL; report.desktop.h1 contains one descriptive heading and a specific page title. supplement.keyboard reaches MAIN#main. Audit warns robots.txt and sitemap absent; multi-page uniqueness and real 404 behavior are not demonstrated by this one-page capture. |
| Animations | 6 | h-01 shows opacity response and h-02 shows rounded fill plus chevron rotation; hover.noHoverChange and colorOnly are empty. d-90-transition-a/b/c shows a fade/settling into registration rather than an especially crafted continuous transition. Both scroll FPS values are 60; reduced.moving=false. Hero CTA and article-link motion were not sampled. |
| Accessibility | 7 | a11y.serious=0 and violations=[]; k-01 through k-04 have clear focus rings; supplement.keyboard confirms the skip link reaches MAIN and mainHiddenText=[]. Baseline reduced.hiddenText=52 cannot be assigned to missing article text because supplementary main inspection is empty. Reduced-motion main content is visible and reduced.moving=false. a11y.contrastNeedsReview=44 remains unverified. |
| WPO | 6 | Throttled mobile LCP=3416ms exceeds 2.5s; its element is the consent description. CLS=0, no loader, scroll FPS=60. audit.txt gives approximately 605KB total and 32KB gzipped JS, but 502KB fonts including nine TTF resources; desktop LCP=308ms. |
| Responsive | 7 | m-01 through m-04 preserve readable hierarchy, stacked actions and a collapsed header; s-mobile320-consented/content show intact 320px stacking, supplement.mobile320.overflow=false. report.mobile.smallTargets includes a 167x17 source link below the 24px target requirement. Consent panel dominates the lower phone viewport. |
| Metadata | 6 | audit.txt has 0 FAIL but explicitly warns missing og:image and twitter:card. No working share image is demonstrated; report.desktop.title is specific. Other metadata are not individually exposed in the supplied audit output. |

## Öncelikli öneriler

1. {"issue": "Consent UI overwhelms reading and leaves an ambiguous empty captured panel after dismissal.", "evidence": "m-01 through m-04 have a large fixed panel; s-desktop-consented still shows its empty dark container, while s-keyboard-main is clear.", "change": "Make the phone consent summary more compact while retaining equal access to choices; ensure dismissal removes the container and backdrop completely. Recheck the empty supplemental frame to distinguish a transition capture from a persistent defect."}
2. {"issue": "The legal guidance has weak visual specificity and no concrete calculation example.", "evidence": "d-01-hero gives one generic sentence; d-02-scroll explains sector/period differences only in paragraphs.", "change": "Use the existing legal-summary styling to display period, sector and applicable-rate distinctions, then add one dated worked example with inputs and an explicit source. Preserve the current guide concept."}
3. {"issue": "The related-content grid ends with an isolated fourth card.", "evidence": "r-02-mid shows three cards above one left-aligned card; d-03-scroll shows the resulting asymmetric empty area.", "change": "Use a balanced two-column desktop arrangement for these four cards and reduce the excess gap before the concluding CTA."}
4. {"issue": "Mobile first meaningful paint is late despite a small application payload.", "evidence": "mobile.vitals.lcpMs=3416; audit.txt fonts=502KB and nine TTF font warnings.", "change": "Replace shipped TTFs with subset WOFF2, remove unused families/weights, and ensure the consent description and article text render immediately with fallback fonts; rerun throttled LCP."}
5. {"issue": "Source links have undersized touch areas.", "evidence": "mobile.smallTargets lists a 167x17 source link; desktop.smallTargets contains several 17–21px links.", "change": "Add block or inline-block padding to guarantee at least 24px target height without shrinking article text."}
6. {"issue": "Social metadata and crawl discovery are incomplete.", "evidence": "audit.txt warns missing og:image, twitter:card, robots.txt and sitemap.", "change": "Provide a loadable branded share image and Twitter card metadata, then add robots.txt and a sitemap listing canonical public pages."}
7. {"issue": "Interaction coverage cannot substantiate the primary conversion controls.", "evidence": "hover.targets contains only the announcement pause and submenu controls; no hero CTA or article-link pair is supplied.", "change": "Capture hover/focus states for Teklif alın, Ayrıntıları inceleyin and the article navigation. Where absent, apply a coherent visible fill, underline or arrow transition; treat current coverage as untested rather than broken."}

## Ölçümler ve sınırlar

Mobil LCP 3416 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/11-5510-sgk-tesvik/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 14 WARN
