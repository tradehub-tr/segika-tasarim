# SGK Teşvik Hesaplama — jury

1 Aralık 2026. Tek sayfalık bağımsız kör inceleme; Awwwards ile bağlantısı olmayan tahmindir. Düzeltme öncesi puan; sonrasında yeniden puanlama yapılmadı.

Algılanan fikir: Segika presents SGK incentive calculation as a controlled payroll workflow, illustrated through a clearly labelled sample workspace with four import methods.

Eleştirmen: **6.95/10** (.4 Design + .3 Usability + .2 Creativity + .1 Content). Jüri tahmini: yaklaşık **8.1**; iki ödüllü örneğe dayalı +1.1 kalibrasyonu. Site of the Day aralığında tahmin; resmî sonuç değildir. Developer puanlarına kalibrasyon uygulanmaz.

| Ölçüt | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero and s-keyboard-main: coherent forest-green palette, clear large heading, balanced two-column composition and a bespoke workspace illustration. d-03/d-04 provide a stronger typographic finish, while d-02 is a conventional article/FAQ arrangement. Consent obscures the illustration and FAQ in d-01/d-02. |
| Usability | 7 | m-01 and s-mobile320-content show readable stacked layouts and clear offer/detail actions; mobile overflowX false, 60fps. Consent panel occupies roughly the bottom 250 CSS px on 390px phone and obscures later sections. Mobile LCP 2632ms just misses 2.5s. Supplement keyboard demonstrates skip link then main, correcting consent-only initial traversal. |
| Creativity | 6.5 | s-keyboard-main: subject-specific four-method workflow and connected data-check steps make the subject tangible. Laptop shell, rounded cards and green SaaS CTA patterns remain familiar; no distinctive interaction demonstrated for the sample tabs. |
| Content | 7.5 | d-02/m-02 specifically explain current/past-period comparison and explicitly avoid implying recovery of past incentives. m-03 names Luca, Logo, Mikro, Eta and Web API. s-keyboard-main honestly labels the sample as non-operational; no concrete calculation outcome or worked example appears in the inspected feature frames. |
| SemanticsSEO | 7 | report desktop.h1 contains one specific heading and unique page title; audit 0 FAIL. Audit warns h1→h3 skip, absent robots.txt/sitemap. One-page evidence cannot establish site-wide uniqueness or real 404 behavior. |
| Animations | 6.5 | h-02 pair shows full rounded navigation treatment and rotating chevron; h-01 pause response is subtle. hover.noHoverChange and colorOnly empty, scroll FPS 60. d-90 a–c already show destination, so a continuous inter-page transition is not established. reduced.moving false. |
| Accessibility | 7 | axe serious 0; k-01–04 show visible focus. supplement.keyboard reaches skip link then main; s-keyboard-main keeps all main text visible. reduced.hiddenText 52 is not evidence of missing main content because supplement.mainHiddenText is empty and r-01/r-02 show intact sections. contrastNeedsReview 45 remains unresolved; complete post-consent keyboard and reduced-motion main text audit not evidenced. |
| WPO | 7 | Throttled mobile LCP 2632ms, CLS .001, 60fps, no loader; desktop CLS .057 exceeds .05 threshold. Audit page ~605KB, JS 32KB gzip, but fonts 502KB across nine TTF assets. Page is small overall; font payload is the clear optimization target. |
| Responsive | 7 | m-01–04 and s-mobile320-content show intentional single-column arrangement and readable workflow with no overflow at 390/320. report smallTargets lists source link 167×17 mobile; consent covers substantial phone content. Floating WhatsApp overlaps the lower-right workflow at 320px. |
| Metadata | 6 | audit warns missing og:image and twitter:card. 0 FAIL alone does not establish full social metadata; loading OG image criterion cannot be met without an image. |

## Öncelikli öneriler

1. {"issue": "Consent panel hides primary explanatory content and FAQ on first visit.", "evidence": "d-01,d-02,m-02,m-03; s-keyboard-main proves the workspace is otherwise complete.", "change": "Compact the initial panel and reduce mobile vertical padding/copy density while retaining visible accept, necessary-only and preferences controls; avoid covering the sample tab content and main FAQ."}
2. {"issue": "Feature presentation stops at a familiar static laptop workflow.", "evidence": "s-keyboard-main, s-mobile320-content; four import methods are visible, but only automatic state is demonstrated.", "change": "Carry the existing import-and-check idea through each sample state with a clearly labelled input→checks→illustrative result, and a short worked example below; verify tab keyboard navigation and selected-state feedback."}
3. {"issue": "Font transfer and small layout shift miss performance thresholds.", "evidence": "audit fonts 502KB/nine TTF; mobile.vitals.lcpMs2632, desktop.vitals.cls.057.", "change": "Ship subset WOFF2 with only used families/weights; reserve announcement/header/font layout space and retest LCP<2500ms and CLS<.05."}
4. {"issue": "Social previews are incomplete and heading order skips a level.", "evidence": "audit missing og:image/twitter:card, h1→h3, robots/sitemap warnings.", "change": "Add a valid page OG image and Twitter card; promote the intervening section heading to h2, publish robots and sitemap, and verify 404 behavior separately."}
5. {"issue": "Small source link and floating utility crowd narrow screens.", "evidence": "mobile.smallTargets 167×17; s-mobile320-content WhatsApp overlaps workflow edge.", "change": "Give the source link at least 24px height and place the floating utility clear of sample controls, using reserved edge space or a less intrusive position."}
6. {"issue": "Motion/accessibility evidence is incomplete, not a proven failure.", "evidence": "d-90 a–c begin after navigation; reduced.hiddenText52 versus supplement.mainHiddenText[]; contrastNeedsReview45.", "change": "Capture the actual page-to-page transition, all primary CTA/tab hover and focus states, post-consent reduced-motion text visibility, and manual contrast checks before claiming an 8."}

## Ölçümler ve sınırlar

Mobil LCP 2632 ms, CLS 0.001, FPS 60; masaüstü CLS 0.057. Ciddi axe: 0; taşma: False. Hover değişimsiz: 0. Azaltılmış harekette hareket: False. Loader: None; hiddenText: 52 (kapalı menüler dahil; supplement main'i ayrıca denetler).

Kanıtlar shots/ ve audit.txt. Headless ölçümdür; ilk çekimler ikişer paralel süreçte yürütüldü. WPO gerçek cihaz benchmark'ı değildir. Hareketin hissi ve ses puanlanmadı. Son doğrulama ../../after/01-sgk-tesvik-hesaplama/postcheck.json; yeni puan verilmedi. Uygulanan değişiklikler ../../../../../artifacts/ali/jury-20-review.md içinde.

Audit: 0 FAIL, 15 WARN
