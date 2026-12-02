# SGK Teşvik Raporları — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** Segika makes SGK incentive reporting understandable through an example dashboard and a staged comparison of calculated, declared and difference amounts.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | d-01-hero.png and s-desktop-consented.png show controlled dark-green typography, a strong two-column hierarchy and a legible example dashboard; s-reduced-scene.png extends the palette into a subject-specific comparison. d-02-scroll.png uses much safer text-and-rule composition, and the large consent panel obscures the dashboard in d-01 and much of the phone viewport in m-01. |
| Usability | 7 | s-desktop-consented.png makes the purpose and CTA clear; m-01-hero.png and s-mobile320-hero.png preserve hierarchy. final-verification.json confirms a working first post-consent skip link, keyboard selection that pauses playback and no serious accessibility violations. report.json mobile LCP is 3240 ms; the initial phone consent panel occupies roughly a quarter of the viewport. Hover evidence covers only two controls, so complete primary-target feedback is unverified. |
| Creativity | 7 | s-scene-stage0.png and s-scene-stage2.png express the reporting subject through calculated-versus-declared totals and a highlighted 15.600 TL difference, rather than unrelated decoration. The concept is specific but the dashboard, bars, rounded cards and three-step treatment remain familiar UI patterns. |
| Content | 7 | s-desktop-consented.png provides concrete months, TL values and a calculated/declared/difference table; m-02-scroll.png distinguishes product Excel export from the page's example CSV. s-reduced-scene.png labels representative data honestly. No customer outcome or substantive real reporting example is present in the supplied frames to earn an 8. |
| SemanticsSEO | 8 | audit.txt records 0 FAIL for the crawled page; report.json has one descriptive h1 and the specific title 'SGK Teşvik Raporları / Segika'. audit.txt warns that robots.txt and sitemap are absent. The evidence covers only this page, not cross-page uniqueness. |
| Animations | 7 | h-01 rest/hover visibly changes the pause control treatment; h-02 rest/hover changes its background and chevron orientation. report.json hover.noHoverChange and colorOnly are empty for those two sampled controls. s-scene-stage0/stage2 show meaningful stage emphasis, supplement.json records six transition animations, and final-verification.json confirms keyboard pause, offscreen stop and still reduced motion. Both scrollFps fields are 60. Page-to-page continuity and the motion's feel are not evidenced. |
| Accessibility | 7 | k-01 through k-04 show clear focus rings. Later final-verification.json supersedes the earlier serious accessible-name violations and confirms the skip link activates main after consent. Reduced motion is still in report.json and supplement.json. report.json reduced.hiddenText remains 52 without later text-parity evidence; the visible reduced frames retain their displayed text, so this count needs explanation rather than being treated as 52 proven missing passages. |
| WPO | 7 | audit.txt reports approximately 235 KB total and 36 KB gzipped JS; report.json mobile CLS is 0, no loader, and mobile scroll is 60 fps. Throttled mobile LCP of 3240 ms exceeds the 2500 ms rubric threshold, despite fast desktop LCP of 76 ms. |
| Responsive | 8 | m-01 through m-03 compose the content in readable single columns with generous controls. s-mobile320-hero.png and s-mobile320-scene.png preserve the dashboard and stack the comparison coherently at 320 px. report.json mobile overflowX is false and smallTargets is empty; supplement.json confirms no 320 px overflow or small main text. |
| Metadata | 8 | audit.txt has 0 FAIL, including no reported metadata failures; report.json confirms a page-specific title. No positive evidence of additional metadata craft beyond the passing audit warrants a higher score. |

## Öncelikli bulgular

1. {"issue": "The consent panel competes with the main product explanation.", "evidence": "d-01-hero.png covers the report's right columns; m-01-hero.png and m-02-scroll.png devote roughly a quarter of the viewport to the persistent panel.", "change": "Reduce consent-panel padding and secondary-link footprint on phones, and use a compact initial presentation that keeps both consent choices readily available while exposing more of the reporting example."}
2. {"issue": "Throttled mobile first content is slower than the rubric target.", "evidence": "report.json mobile.vitals.lcpMs = 3240 for h1#ap-title; audit.txt reports 123 KB fonts out of approximately 235 KB total.", "change": "Investigate the heading's critical font and stylesheet path, prioritize the needed font subset or a metrically compatible immediate fallback, and remeasure throttled LCP below 2500 ms."}
3. {"issue": "The reporting comparison has a useful idea but its graphics explain little beyond the totals.", "evidence": "s-reduced-scene.png contrasts three calculated bars against three unlabeled declared strokes; stage0/stage2 mainly shift emphasis while the figures remain visible.", "change": "Label corresponding periods on both sides and display their matched calculated, declared and difference figures so each selected stage explains how the total difference is formed."}
4. {"issue": "Reduced-motion text parity is unresolved.", "evidence": "report.json reduced.hiddenText = 52; final-verification.json verifies stillness and accessible-name repairs but contains no later hidden-text result.", "change": "Inspect the flagged nodes, distinguish inactive duplicate scene content from essential prose, and record a fresh reduced-motion text-parity result; keep all essential content readable."}
5. {"issue": "Discovery support is absent from the audited site.", "evidence": "audit.txt warns of no robots.txt and no sitemap.", "change": "Provide a valid robots.txt and sitemap covering canonical public pages."}

## Ölçülenler

Mobil LCP 3240 ms, CLS 0, FPS 60; masaüstü CLS 0.014. Çekim anında ciddi axe bulgusu 1. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.

## Önceki incelemeye göre fark

- Design: 7 → 7
- Usability: 7 → 7
- Creativity: 6 → 7
- Content: 7 → 7
