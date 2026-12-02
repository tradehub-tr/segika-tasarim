# SGK Teşvik Hesaplama — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: A searchable Segika topic hub helps employers find SGK incentive calculation, reporting, simulation and integration product information.

Eleştirmen: **6.80/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **7.9**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero and d-02-scroll show controlled dark green/mint contrast, a clear type hierarchy and consistent card borders; d-03-scroll gives the closing CTA a distinct luminous composition. Uniform cards and an empty right half of the topic hero limit originality; h-02 has a real rounded background/chevron response. |
| Usability | 7 | d-01-hero clearly labels the topic and offers a content jump; s-mobile320-content shows a labelled search, clear reset and seven-result count. report.mobile and supplement.mobile320 show no overflow and 60 fps; the large consent panel obscures much of m-02/m-03 until dismissed. Search filtering and form submission outcomes were not tested. |
| Creativity | 6 | d-01-hero and d-02-scroll use familiar SaaS hero, pill CTA and card directory patterns. The green atmosphere in d-03-scroll is coherent but the reviewed topic page has no distinctive SGK-specific visual mechanism; the receipt visible after navigation belongs to the home page. |
| Content | 7 | d-02-scroll names actual integrations (Luca, Logo, Mikro, Eta) and explains simulation/reference-period and candidate-query uses; s-mobile320-content provides seven product topics. audit.txt flags a repeated sentence, and product summaries supply little example or outcome detail. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL; report.desktop has one descriptive h1 and a topic-specific title. supplement.keyboard reaches the skip link then MAIN. Missing robots.txt and sitemap are recorded warnings; cross-page uniqueness and real 404 behavior are not established by this one-page evidence. |
| Animations | 6 | h-01 and h-02 show opacity/background and chevron feedback; hover.noHoverChange and colorOnly are empty for the two sampled targets. report mobile/desktop scrollFps is 60 and reduced.moving is false. d-90-a/b/c already show the destination, so a continuous page transition is unproven; article/CTA hover behavior was not sampled. |
| Accessibility | 7 | report.a11y has zero violations/serious results; k-01..04 show visible consent focus. supplement.keyboard confirms a skip link and MAIN after dismissal and mainHiddenText is empty. reduced.hiddenText=52 is a diagnostic needing reconciliation, not proof of missing main copy; 44 contrast items require review. report.mobile.smallTargets identifies a 167x17 source link. |
| WPO | 7 | report.mobile.vitals has LCP 2628 ms, CLS 0 and 60 fps, with no loader; desktop LCP is 720 ms. audit.txt totals about 604 KB with JS 32 KB gzipped, but 502 KB of TTF fonts dominates transfer and mobile narrowly misses the 2.5-second LCP target. |
| Responsive | 7 | m-01..04 retain readable single-column layout; s-mobile320-content shows composed search and cards, and supplement.mobile320.overflow=false. At 320 px s-mobile320-consented wraps the breadcrumb across lines, and the floating WhatsApp button overlaps the search/card edge; report.mobile.smallTargets includes a 17px-high source link. |
| Metadata | 6 | audit.txt has no FAIL but explicitly lacks og:image and twitter:card. report.desktop.title is descriptive. A working share image is therefore absent; other metadata beyond the supplied audit is untested. |

## Öncelikli öneriler

1. {"issue": "Consent UI occupies a large share of the phone reading area.", "evidence": "m-02-scroll and m-03-scroll have the bottom roughly 240 CSS pixels covered by the persistent panel; s-keyboard-main proves the dismissed state is clear.", "change": "Compress the initial mobile consent message and spacing while retaining equally usable accept/necessary/settings controls, so fewer content lines are obscured."}
2. {"issue": "The topic directory is visually repetitive and needs stronger browsing hierarchy.", "evidence": "d-02-scroll uses identical 'Ürün ve özellikler' labels and equal cards; s-mobile320-content begins a long uniform stack.", "change": "Use the existing calculation, reporting, simulation and integration distinctions as concise card labels, remove redundant category text and vary emphasis for the primary calculation path."}
3. {"issue": "Font transfer pushes throttled LCP over the target.", "evidence": "audit.txt lists 502 KB of TTF fonts; report.mobile.vitals.lcpMs=2628.", "change": "Serve subset WOFF2 files with fewer required weights and prioritize only the fonts used above the fold."}
4. {"issue": "Small source link and floating contact button reduce mobile precision.", "evidence": "report.mobile.smallTargets lists a 167x17 link; s-mobile320-content shows WhatsApp overlapping a card edge.", "change": "Give the source link at least a 24px interactive height and place or reserve the contact control so it does not cover search fields or article links."}
5. {"issue": "Social previews and crawl discovery are incomplete.", "evidence": "audit.txt warns about absent og:image, twitter:card, robots.txt and sitemap.", "change": "Provide a loading branded topic preview image, Twitter card metadata, robots.txt and a sitemap listing canonical topic/product URLs."}
6. {"issue": "Descriptions repeat and offer little decision evidence.", "evidence": "audit.txt reports one repeated sentence; d-02-scroll descriptions explain functionality without a concrete example.", "change": "Remove duplicate wording and add concise input/output or use-case details to existing article summaries."}
7. {"issue": "Interaction and reduced-motion coverage is incomplete, not demonstrated broken.", "evidence": "hover samples only two header buttons; d-90 frames begin at the destination; reduced.hiddenText=52 conflicts with supplement.mainHiddenText=[].", "change": "Capture the article/CTA hover and focus states, search/no-results and form responses, earlier navigation frames, and identify the hidden reduced-motion text before claiming failures or awarding higher scores."}

## Ölçümler ve sınırlar

Mobil LCP 2628 ms, CLS 0, FPS 60; masaüstü CLS 0.012. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/15-sgk-tesvik-hesaplama/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 15 WARN
