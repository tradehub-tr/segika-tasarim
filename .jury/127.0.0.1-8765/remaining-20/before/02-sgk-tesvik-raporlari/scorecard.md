# SGK Teşvik Raporları — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: Segika makes SGK incentive reporting understandable through a representative workplace-and-period dashboard, then explains how employees, business groups and exports fit the workflow.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png: controlled forest/bright-green palette, large tightly tracked heading, clear dashboard and consistent borders; d-02-scroll.png: practical but largely plain article/bullets; d-03/d-04: stronger oversized closing type. Hero has substantial empty space above its left heading and the dashboard extends below the first viewport. |
| Usability | 7 | m-01 and s-mobile320-consented.png: legible stacked hierarchy, full-width offer CTA and distinct detail link; report.mobile.overflowX=false; consent dismissal demonstrated. m-01..04: persistent consent card occupies roughly the lower third and covers useful content before choice. supplement.keyboard demonstrates skip link then MAIN, correcting initial consent-only keyboard sample. Mobile LCP=2636ms narrowly misses 2.5s. |
| Creativity | 6 | s-desktop-consented.png: subject-specific report totals, periods, workplace filters and comparison table support the reporting message, but presentation remains familiar rounded SaaS dashboard plus article/cards; d-03 closing glow is generic. No distinctive reporting interaction demonstrated. |
| Content | 7 | d-01 and s-desktop-consented.png: concrete calculated/reported/difference columns and honest 'Örnek'/'Temsili' labels; d-02: employee/law/business-group detail, clearly distinguishes product Excel export from page CSV example. No customer outcome or actual reporting case study is demonstrated. |
| SemanticsSEO | 7 | audit.txt: 0 FAIL, but no robots.txt or sitemap; report.desktop has one descriptive H1 and specific title. Audit supplies no unique-description or real-404 details, so 8 is unproven. |
| Animations | 6 | h-01 pair shows subtle whole pause-control response; h-02 adds rounded highlight and rotating chevron, so neither is text-color-only. hover.noHoverChange=[] for those two targets only. d-90-a..c already show destination rather than demonstrated continuous page transition. Mobile scroll=57fps, worst frame 150ms; main CTAs and dashboard changes were not captured. |
| Accessibility | 7 | report.a11y: 0 serious/critical violations; k-01..04 show clear consent focus; supplement.keyboard shows 'İçeriğe geç' then MAIN and mainHiddenText=[]; reduced.moving=false and r-01/r-02 content present. Initial reduced.hiddenText=52 cannot be called lost main content given supplement. report.mobile.smallTargets includes source link 167x17; contrastNeedsReview=45 remains unverified. |
| WPO | 7 | report.mobile throttled LCP=2636ms, CLS=.001, loaderMs=null, scroll=57fps; audit page ~605KB, JS32KB gz. LCP misses 2500ms requirement; fonts consume 502KB and audit lists nine TTF assets. |
| Responsive | 7 | m-01..04 have composed stacking and readable content; report mobile overflowX=false and supplement.mobile320.overflow=false. s-mobile320-content.png: report table has local horizontal overflow (244px viewport/311px content) hiding Fark column without a visible scroll cue; WhatsApp control overlays report edge. Source link only17px high. |
| Metadata | 6 | audit.txt explicitly missing og:image and twitter:card. 0 FAIL but absent preview image prevents an 8; remaining tags are not individually detailed in provided evidence. |

## Öncelikli öneriler

1. {"issue": "Consent surface obscures the reporting demonstration and long-page content.", "evidence": "d-01, m-01..04; s-desktop-consented.png proves clear layout once dismissed.", "change": "Reduce pre-choice card height with tighter copy and spacing, preserve equally usable accept/necessary controls, and position it to cover less of the example. Keep existing accessible focus behavior."}
2. {"issue": "The 320px table hides the comparison's difference column without clear discovery.", "evidence": "s-mobile320-content.png; supplement tableScroll width244/scrollWidth311.", "change": "Add a visible horizontal-scroll hint and edge fade or labelled scroll region; keep period visible while scrolling, and reserve room so floating WhatsApp does not cover values."}
3. {"issue": "Dashboard chart is visually decorative compared with the useful data table.", "evidence": "s-desktop-consented.png: three unlabeled bars, little height differentiation; total and period table provide the actual meaning.", "change": "Label bars with months/values and make their relative heights match the represented calculated amounts; tie active workplace/period changes to table, total and chart with restrained shared feedback."}
4. {"issue": "Mobile LCP narrowly misses the performance target, with disproportionate font transfer.", "evidence": "mobile.vitals.lcpMs2636; audit fonts502KB and TTF warnings.", "change": "Ship subset WOFF2 fonts, remove unused weights and prioritize the heading font required for first paint; remeasure throttled LCP below2.5s."}
5. {"issue": "Interaction coverage and page transition craft remain limited.", "evidence": "h-01/h-02 only; d-90-a..c show destination frames.", "change": "Capture and refine offer/detail/export/filter interactions with visible state feedback and keyboard equivalents; use a short continuous page transition that also has a calm reduced-motion path. Treat these flows as untested, not broken."}
6. {"issue": "Discovery and social metadata are incomplete.", "evidence": "audit missing robots.txt, sitemap, og:image and twitter:card.", "change": "Provide robots and sitemap for the public page, add a loadable branded report preview image and summary-large-image Twitter metadata; verify canonical, unique description and true404."}
7. {"issue": "One content source link misses minimum target height.", "evidence": "report.mobile.smallTargets 'Segika ürün ve bilgi say'167x17.", "change": "Increase its interactive line box/padding to at least24px without disrupting article spacing."}

## Ölçümler ve sınırlar

Mobil LCP 2636 ms, CLS 0.001, FPS 57; masaüstü CLS 0.037. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/02-sgk-tesvik-raporlari/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 15 WARN
