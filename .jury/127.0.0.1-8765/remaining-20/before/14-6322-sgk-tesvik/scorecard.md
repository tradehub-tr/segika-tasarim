# 6322 SGK Teşvik — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: Segika explains investment-linked SGK premium support in a restrained green information guide, then directs employers to its automation services and a quotation.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero and s-keyboard-main show disciplined green/cream contrast, clear display typography, aligned article/sidebar and a compact legal summary; d-03-scroll/r-02-mid show a four-card grid leaving an isolated fourth card and large empty area. h-02 has an intentional filled hover and rotating indicator; h-01 response is subtle. |
| Usability | 7 | Breadcrumb, clear quotation/details actions and article contents aid orientation (d-01, s-mobile320-content). Consent occupies almost a third of m-01 through m-04 but dismisses successfully (s-keyboard-main). Both viewport reports show no overflow and 60 fps; mobile LCP is 3516 ms. Full form/menu operation is untested. |
| Creativity | 6 | d-01 and d-02 present a competent informational layout; the subject-specific legal summary helps, but rounded cards, gradient CTA and oversized footer logo (d-03/d-04) remain familiar SaaS patterns. The distinct receipt seen after home navigation does not carry into this guide. |
| Content | 7 | s-keyboard-main and s-mobile320-content name the legal basis and 16322/26322 codes; d-02 includes practical preparation, source links and a review date. The scope/duration explanation remains general and does not illustrate how investment document conditions change a decision. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL and report.desktop.h1 contains one relevant heading and a specific title. supplement.keyboard confirms MAIN and working skip navigation. robots.txt and sitemap are absent; unique metadata across other pages and a real 404 were not established by this one-page audit. |
| Animations | 6 | h-02-rest/hover show a filled menu treatment and rotated chevron, h-01 a subtle opacity response; hover.noHoverChange and colorOnly are empty. Scroll is 60 fps. d-90-a/b/c already show the destination and consent fade, so a continuous page transition is unproven; r-01/r-02 are complete and reduced.moving=false. |
| Accessibility | 7 | a11y reports zero serious/critical violations; k-01 through k-04 have clear focus outlines. Initial keyboard is correctly contained in consent; supplement confirms skip link then MAIN after dismissal, and mainHiddenText=[] qualifies reduced.hiddenText=52 rather than proving missing article copy. ContrastNeedsReview=44 remains unverified; 17px/21px inline targets are reported. |
| WPO | 6 | Throttled mobile LCP=3516 ms exceeds 2500 ms, although CLS=0, no loader and scroll=60 fps are sound. audit.txt totals ~605KB and 32KB gzipped JS, but fonts account for 502KB and nine TTF warnings. |
| Responsive | 7 | m-01 through m-04 and s-mobile320 screenshots retain readable type, stacked cards and full-width CTA; both report.mobile.overflowX and supplement.mobile320.overflow=false. Article contents precedes the article as a large block at 320px; report.mobile.smallTargets includes a 167x17 source link. |
| Metadata | 6 | audit.txt reports no FAIL but missing og:image and twitter:card. report has a relevant title; sharing image behavior cannot be verified because none is declared. |

## Öncelikli öneriler

1. {"issue": "Mobile first meaningful paint misses the performance bar.", "evidence": "report.mobile.vitals.lcpMs=3516; audit font payload 502KB, nine TTF warnings.", "change": "Convert shipped font families to subset WOFF2, reduce unused weights and prioritize only the initial reading face; rerun throttled LCP."}
2. {"issue": "The guide has little subject-specific visual or explanatory substance beyond its legal summary.", "evidence": "d-01 generic gradient hero; d-02 scope/duration prose asks readers to evaluate documents without a concrete worked example.", "change": "Extend the existing legal summary with a sourced example showing which investment-document, region and employment fields must be checked, and their impact on support scope; preserve the guide layout."}
3. {"issue": "Related-content grid ends with an orphan card and unused space.", "evidence": "r-02-mid and d-03-scroll show three cards then one left-aligned card.", "change": "Use a balanced two-column desktop layout for these four related links and retain a single column on phones."}
4. {"issue": "Consent crowds initial mobile reading.", "evidence": "m-01 through m-04 have a persistent large bottom panel; s-keyboard-main proves successful dismissal.", "change": "Reduce consent copy/padding while keeping both consent choices equally accessible; preserve the demonstrated modal focus behavior."}
5. {"issue": "Small inline links and review-only contrast remain below a fully evidenced accessibility pass.", "evidence": "report.desktop.smallTargets lists 21px navigation and 17px source links; mobile has a 17px source link; contrastNeedsReview=44.", "change": "Provide at least 24px link target height and manually verify flagged contrast combinations. Keep untested contrast separate from confirmed failures."}
6. {"issue": "Search discovery and sharing metadata are incomplete.", "evidence": "audit.txt warns missing robots.txt, sitemap, og:image and twitter:card.", "change": "Add crawl discovery files and complete social metadata with a loading branded image; verify the page-specific title/description and 404 response separately."}
7. {"issue": "Transition evidence does not establish a continuous navigation treatment.", "evidence": "d-90-a/b/c begin at the destination; hover coverage contains only pause and submenu controls.", "change": "Capture primary CTA/link hover pairs and the full navigation interval; if navigation is a hard cut, add a short coherent transition honoring reduced motion."}

## Ölçümler ve sınırlar

Mobil LCP 3516 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/14-6322-sgk-tesvik/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 14 WARN
