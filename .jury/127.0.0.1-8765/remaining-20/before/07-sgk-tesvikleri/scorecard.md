# SGK Teşvikleri — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: A dark-green Segika knowledge directory helps employers find SGK incentive guidance by subject and connect it to the software offering.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero and s-keyboard-main show a controlled green/cream palette, strong two-line heading and clear section contrast; d-02-scroll has tidy but repetitive cards, and d-03-scroll supplies a more memorable luminous CTA. h-02 gives the submenu trigger a full soft pill, while h-01 changes a small pause control. The spacious directory composition remains conventional. |
| Usability | 7 | s-mobile320-content shows a labeled search field, clear reset, result count and readable topic cards; s-mobile320-consented preserves a clear hierarchy without overflow. supplement.keyboard reaches skip link, main and breadcrumb after consent, correcting report.keyboard.skipLinkFirst=false observed inside the consent dialog. report.mobile.scrollFps=60; mobile LCP=3120ms limits speed credit. Search results and form submission behavior are untested. |
| Creativity | 6 | d-01-hero, d-02-scroll and s-mobile320-content communicate the subject through specific text, but use familiar gradient hero, uniform cards and pill CTA patterns. d-03-scroll has a recognizable brand glow without a distinctive incentive-directory interaction. |
| Content | 7 | d-02-scroll and s-mobile320-content name real incentive codes 14857, 2828, 5510, 5746, 6111 and 6322 with useful scope summaries; hero copy specifies disability employment, R&D and premium reductions. Cards lack visible review dates or source citations for each topic; the single generic source footer is weaker than topic-specific provenance. |
| SemanticsSEO | 7 | audit.txt reports zero FAILs and report.desktop shows one descriptive H1 and page title SGK Teşvikleri / Segika; supplement.keyboard reaches MAIN. audit warns no robots.txt or sitemap. Only one page was crawled, so title uniqueness across pages and real 404 behavior are untested. |
| Animations | 6 | h-02-rest/hover show a pill backdrop and rotated chevron; h-01-rest/hover show a modest pause-control treatment. report.hover has no noHoverChange or colorOnly entries, but samples only two header controls, leaving directory cards and CTAs untested. d-90 a-c already display the destination page, so these frames do not demonstrate a continuous page transition. report gives 60fps and reduced.moving=false. |
| Accessibility | 7 | report.a11y has zero serious/critical violations; k-01..04 show visible consent-control focus. supplement.keyboard confirms a skip link first after dismissal, and s-mobile320-consented shows clear breadcrumb focus. report.reduced.hiddenText=52 is not corroborated as missing main content: supplement.mainHiddenText=[] and r-01/r-02 retain visible page content. Remaining hidden text and 44 contrastNeedsReview items require inspection, not a proven failure. |
| WPO | 7 | audit.txt gives approximately 604KB total and 32KB gzipped JS; report.mobile CLS=0 and 60fps, with no loader. Throttled mobile LCP=3120ms misses 2.5s; the LCP element is the consent description. Fonts account for 502KB and include nine TTF warnings. Desktop LCP=312ms is strong. |
| Responsive | 7 | s-mobile320-consented and s-mobile320-content show deliberate single-column layout, readable cards and full-width CTA; supplement.mobile320.overflow=false and report.mobile.overflowX=false. report.mobile.smallTargets includes a 167x17 source link. m-01..04 show a large consent panel occupying roughly the lower third of the viewport until dismissed; content after dismissal is available in supplemental frames. |
| Metadata | 6 | audit.txt has zero FAILs but explicitly warns missing og:image and twitter:card. No social preview image is evidenced. report.desktop.title is descriptive; broader metadata completeness is not fully enumerated by this audit output. |

## Öncelikli öneriler

1. {"issue": "Topic cards provide little decision support beyond the incentive number.", "evidence": "d-02-scroll; s-mobile320-content show repeated Teşvik rehberi labels and short summaries without review dates or topic-specific authority.", "change": "Within the existing cards, add concise eligibility/audience hints, a last-reviewed date and a source link for each guide; keep the current directory structure."}
2. {"issue": "Mobile LCP exceeds the performance target, dominated by consent rendering and font cost.", "evidence": "report.mobile.vitals.lcpMs=3120, lcpElement=p#cm__desc; audit fonts=502KB with nine TTF warnings.", "change": "Subset and convert fonts to WOFF2, load only required weights, and render the consent message with an immediately available font; measure throttled LCP again."}
3. {"issue": "Social preview metadata is incomplete.", "evidence": "audit.txt: missing og:image and twitter:card.", "change": "Add a working page-relevant OG image and Twitter card metadata, then verify the image loads."}
4. {"issue": "The source link is below the minimum target height.", "evidence": "report.mobile.smallTargets: Segika ürün ve bilgi say 167x17; desktop also reports several 21px-high anchors.", "change": "Increase clickable padding or line box height to at least 24px without changing the directory hierarchy."}
5. {"issue": "Crawler discovery files are absent.", "evidence": "audit.txt: no robots.txt; no sitemap.", "change": "Publish robots.txt referencing a sitemap of canonical public URLs."}
6. {"issue": "Interaction coverage cannot establish the craft of the main directory actions.", "evidence": "report.hover.targets contains only announcement pause and Program Özellikleri submenu; d-90 frames begin on the destination; search and contact submission are untested.", "change": "Capture rest/hover/focus states for guide links and both hero actions, test search and submission outcomes, and capture actual navigation onset before judging transition continuity."}
7. {"issue": "Reduced-motion hidden-text and contrast signals remain unresolved.", "evidence": "report.reduced.hiddenText=52, a11y.contrastNeedsReview=44; supplement.mainHiddenText=[]; r-01/r-02 show intact main content.", "change": "Inspect the flagged elements after consent and in reduced motion, distinguish hidden dialog/menu content from required reading content, and repair only confirmed visibility or contrast failures."}

## Ölçümler ve sınırlar

Mobil LCP 3120 ms, CLS 0, FPS 60; masaüstü CLS 0.012. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/07-sgk-tesvikleri/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 14 WARN
