# 14857 SGK Teşvik — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: A calm green employer guide explains disability-employment premium support under notification code 14857 and directs readers toward Segika assistance.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero and s-keyboard-main: clear large headline, restrained dark/light green palette, aligned article/contents columns and legible hierarchy. d-03-scroll and r-02-mid: one related card left alone above an oversized generic conversion section weakens page rhythm. h-02 pairs show a filled hover surface and rotated chevron; h-01 shows only a modest opacity response. |
| Usability | 7 | s-mobile320-consented/content: clear heading, full-width CTA, stacked contents and legal summary with no overflow; supplement.keyboard confirms skip link reaches MAIN. k-01..04 show visible consent focus. m-01..04: persistent consent panel occupies a substantial part of the phone viewport until dismissed. mobile.vitals.lcpMs=3124; mobile.scrollFps.fps=60. |
| Creativity | 6 | d-01-hero, d-02-scroll and s-mobile320-content use familiar SaaS hero/article/contents patterns. Legal code and law summary provide subject context but do not substantially shape the visual idea. d-90..91 receipt motif is on the navigation destination and does not establish a distinctive concept for this guide. |
| Content | 7 | s-keyboard-main and s-mobile320-content name law 4857 article 30 and code 14857; d-02-scroll supplies preparation steps, source links and a checked date. The visible steps remain broad record-verification advice; no worked support example is demonstrated in the supplied frames. |
| SemanticsSEO | 7 | audit.txt: 0 FAIL across one crawled page, but no robots.txt or sitemap. report.desktop.h1 contains one meaningful heading and title is page-specific; supplement.keyboard confirms MAIN. Cross-page title uniqueness and real 404 behavior are untested by this evidence. |
| Animations | 6 | h-02 rest/hover has a background capsule and chevron rotation; h-01 has a subtle opacity response, with noHoverChange/colorOnly empty. d-90-a..c already show the destination, with consent fading in; a continuous page-to-page treatment is not demonstrated. Both scroll passes report 60fps; reduced.moving=false. Motion feel and unrecorded CTA hovers are untested. |
| Accessibility | 7 | a11y.serious=0 and violations=[]; k-01..04 show clear focus rings. supplement.keyboard starts with İçeriğe geç then MAIN, correcting the consent-trapped initial report interpretation. reduced.hiddenText=52 is not evidence of lost article text: supplement.mainHiddenText=[] and r frames retain content. 44 contrast checks remain unresolved; small source links are reported below 24px. |
| WPO | 7 | mobile throttled LCP=3124ms exceeds 2500ms, although its measured element is consent copy. CLS=0, no loader and 60fps are strong. audit.txt estimates 605KB total and 32KB gzipped JS, but 502KB fonts and multiple TTF files are avoidable weight. desktop LCP=260ms. |
| Responsive | 7 | m-01..04 and s-mobile320-consented/content show deliberate full-width CTAs and stacked content; report.mobile.overflowX=false and supplement.mobile320.overflow=false. mobile.smallTargets includes a 167x17 source link; desktop has several 17–21px links. Initial consent panel covers much of the mobile reading area. |
| Metadata | 6 | audit.txt records missing og:image and twitter:card. It reports 0 FAIL, but no working share image is demonstrated. Other absent failures should not be interpreted as proof of every metadata case. |

## Öncelikli öneriler

1. {"issue": "Guide specificity stops short of a useful example.", "evidence": "d-02-scroll preparation steps are broad record and period checks; legal summary in s-keyboard-main gives code and law but no calculation example in supplied frames.", "change": "Add a compact, clearly labelled illustrative 14857 example and concrete document/checklist details next to the legal summary, with a direct official reference and relevant period caveats."}
2. {"issue": "Related-content and closing-section rhythm becomes sparse and generic.", "evidence": "d-03-scroll and r-02-mid leave the final related card alone across a three-column region before the large closing CTA.", "change": "Balance the related links into an intentional complete row or narrower grouped list, reduce the gap beneath it, and tighten the closing CTA spacing for this short guide."}
3. {"issue": "Initial phone consent occupies a large persistent reading area.", "evidence": "m-01..04 show the same large overlay across hero, body and footer; s-keyboard-main and s-mobile320-consented show the content works after dismissal.", "change": "Reduce initial consent copy and vertical padding while retaining equally clear accept, necessary-only and preferences actions; preserve the demonstrated keyboard focus behavior."}
4. {"issue": "Throttled mobile largest paint misses the target.", "evidence": "mobile.vitals.lcpMs=3124, measured on consent copy; audit.txt fonts=502KB with multiple TTF resources.", "change": "Ship subset WOFF2 fonts with fewer weights and prioritize the initial text/consent font path; remeasure throttled LCP after this targeted reduction."}
5. {"issue": "Small inline source targets miss the 24px baseline.", "evidence": "mobile.smallTargets reports a 167x17 source link; desktop.smallTargets lists 17–21px links.", "change": "Give standalone source links at least 24px line boxes or padded target areas while keeping the article text density."}
6. {"issue": "Share and crawl metadata are incomplete.", "evidence": "audit.txt: missing og:image, twitter:card, robots.txt and sitemap.", "change": "Add a loading page-relevant social image, Twitter card metadata, robots file and sitemap. Verify image response and crawl discovery."}
7. {"issue": "Interaction and accessibility coverage is incomplete, not proven broken.", "evidence": "Only two header hover targets were sampled; 44 contrast checks remain for review; transition frames do not capture an identifiable connective page treatment. supplement.mainHiddenText=[] counters the raw reduced.hiddenText lead.", "change": "Capture guide CTA/link hover and focus states, verify contrast manually, and record the full navigation transition before deciding whether additional motion or accessibility fixes are needed."}

## Ölçümler ve sınırlar

Mobil LCP 3124 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/08-14857-sgk-tesvik/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 14 WARN
