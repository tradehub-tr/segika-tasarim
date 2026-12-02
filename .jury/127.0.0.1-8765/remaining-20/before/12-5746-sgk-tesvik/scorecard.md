# 5746 SGK Teşvik — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: Segika presents the 5746 research and design payroll incentive as a readable eligibility guide leading employers toward its SGK software and a quote.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero and s-keyboard-main show controlled large typography, deep green/cream contrast and a clean legal-summary strip; d-02-scroll gives the article a readable sidebar grid. d-03-scroll leaves an orphan fourth related card and large empty space; the page remains a familiar product-guide composition. |
| Usability | 7 | Breadcrumbs, explicit quote/detail links and an article index orient quickly (d-01-hero, s-mobile320-content). Mobile has no overflow and 60 fps (report.mobile); the initial cookie panel covers substantial content (m-01 through m-04), but supplement confirms dismissal and a working skip-to-main sequence. Primary CTA/menu/FAQ operation beyond the sampled navigation is untested. |
| Creativity | 6 | The incentive-specific legal strip and guide hierarchy are useful (s-keyboard-main), but gradient hero, rounded related cards and large branded footer (d-03, d-04) are established patterns. The receipt visible on the destination homepage (d-91) is subject-specific, but does not distinguish this guide itself. |
| Content | 7 | s-keyboard-main and d-02-scroll provide legal basis, reporting codes, support period, preparation steps and dated source links; the article is concrete. Preparation copy remains broad and lacks a worked 5746 personnel/period example; source accuracy and linked destinations were not independently tested. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL; report.desktop.h1 contains one descriptive heading and supplement.keyboard reaches MAIN#main. Audit warns no robots.txt or sitemap. Only one page was crawled; sitewide title uniqueness and 404 behavior are not established by this packet. |
| Animations | 6 | h-02 visibly adds a pill and rotates its chevron; h-01 changes the pause control subtly. report.hover has no noHoverChange or colorOnly samples, and both scroll passes measure 60 fps. d-90-a/b/c already show the destination, so a continuous page transition is unproven; quote/detail CTA hover was not sampled. reduced.moving is false. |
| Accessibility | 7 | report.a11y has zero serious violations; k-01 through k-04 show visible cookie-control focus. The initial cookie modal explains keyboard.skipLinkFirst=false; supplement.keyboard confirms the first post-dismissal link is İçeriğe geç and reaches MAIN. reduced.hiddenText=52 is not proof of lost article content: supplement.mainHiddenText is empty. Report lists 17/21px link targets and 44 contrast checks needing review; full focus traversal remains untested. |
| WPO | 7 | Throttled mobile LCP is 2528ms, just above the 2500ms bar; CLS=0, no loader and 60fps (report.mobile). audit.txt reports about 605KB total and 32KB gzipped JS, but 502KB fonts with nine TTF warnings. Desktop LCP=300ms and CLS=.019. |
| Responsive | 7 | m-01 through m-04 use stacked content with full-width CTA and clear type. s-mobile320-consented/content show composed 320px hero, stacked legal facts and no overflow, matching supplement.mobile320.overflow=false. report.mobile.smallTargets still contains a 167x17 source link, and the cookie panel occupies roughly the lower third of the initial phone view. |
| Metadata | 6 | audit.txt reports no FAIL, but explicitly flags missing og:image and twitter:card. report.desktop.title is descriptive. A valid share preview image is therefore absent; other metadata is not individually shown in this audit excerpt. |

## Öncelikli öneriler

1. {"issue": "The initial consent panel obstructs the reading path, especially on phones.", "evidence": "m-01 through m-04 cover about the lower third; d-02 obscures sources and FAQ. supplement and s-keyboard-main prove dismissal works, so this is obstruction before choice, not a broken dismissal.", "change": "Reduce the mobile panel footprint with tighter copy and spacing while retaining equally reachable accept/necessary/preferences controls."}
2. {"issue": "Guide content lacks a practical 5746 example.", "evidence": "d-02 preparation steps are generic checks despite the specific legal basis and reporting codes in s-keyboard-main.", "change": "Add one sourced, clearly illustrative personnel/period eligibility example and explain which records support each check."}
3. {"issue": "The fourth related card creates an unbalanced desktop composition.", "evidence": "r-02-mid shows three cards followed by one isolated card with two vacant columns; d-03 repeats the large gap before the final CTA.", "change": "Use a balanced two-by-two desktop grid or a compact four-item layout and tighten the gap to the closing CTA."}
4. {"issue": "Small source and index link targets miss the 24px target bar.", "evidence": "report.desktop.smallTargets lists 21px index links and 17px source links; report.mobile.smallTargets lists the 167x17 source link.", "change": "Give these links at least 24px effective height through inline-block padding and preserve clear separation."}
5. {"issue": "Fonts dominate transfer and mobile LCP narrowly misses the performance bar.", "evidence": "audit.txt: fonts 502KB, nine TTF warnings; report.mobile.vitals.lcpMs=2528.", "change": "Ship subset WOFF2 files and remove unused families/weights, then remeasure the throttled hero LCP."}
6. {"issue": "Sharing and crawl discovery are incomplete.", "evidence": "audit.txt warns missing og:image, twitter:card, robots.txt and sitemap.", "change": "Add a page-appropriate reachable social image and Twitter card plus robots.txt and a sitemap containing this canonical page."}
7. {"issue": "Interaction coverage is incomplete rather than demonstrated broken.", "evidence": "report.hover samples only pause and submenu; d-90 frames show the destination rather than the outgoing-to-incoming sequence.", "change": "Capture quote/detail hover and focus, mobile menu and FAQ states, and the actual navigation boundary; correct any missing feedback or discontinuity those checks reveal."}

## Ölçümler ve sınırlar

Mobil LCP 2528 ms, CLS 0, FPS 60; masaüstü CLS 0.019. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/12-5746-sgk-tesvik/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 14 WARN
