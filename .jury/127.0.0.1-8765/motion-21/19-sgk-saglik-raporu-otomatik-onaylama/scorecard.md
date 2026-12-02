# SGK Sağlık Raporu Otomatik Onaylama — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** Segika lets employers move pending health reports through their own review rules, shown as a selectable record-to-check-to-log workflow.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png has a balanced two-column hero, controlled large type and a consistent dark-green/bright-green palette; d-03-scroll.png and d-04-scroll.png extend that system into cards and an oversized wordmark. s-scene-stage0.png uses repeated bordered panels and placeholder-like empty rows, which make the signature scene less distinctive than the hero. |
| Usability | 7 | m-01-hero.png provides a clear full-width offer CTA; s-mobile320-hero.png remains readable at 320px. final-verification.json confirms a working post-consent skip link and keyboard stage selection that pauses playback. report.json mobile LCP is 3196ms, and m-02-scroll.png shows the consent panel consuming a substantial portion of the phone viewport. |
| Creativity | 7 | s-scene-stage0.png, s-scene-transition.png and s-scene-stage2.png show the same record changing workflow columns, a subject-specific illustration of approval routing. The generic sample record and empty lane scaffolds limit how fully the approval-rules idea is expressed. |
| Content | 7 | s-desktop-consented.png explicitly distinguishes automatic processing from manual review and labels its screen as illustrative. s-mobile320-scene.png explains the demonstration's limits; d-03-scroll.png gives specific related modules. The scene's 'Örnek kayıt A / Merkez sicil · Temsili' does not explain a concrete rule or an actual outcome. |
| SemanticsSEO | 7 | audit.txt records zero FAILs for the single crawled page; report.json has a specific page title and one H1. The audit warns that robots.txt and sitemap are absent; evidence does not establish unique metadata across other pages or a real 404. |
| Animations | 7 | s-scene-transition.png visibly places the record between the columns shown in stage0/stage2, and supplement.json records 11 animations during transition. report.json has 60fps scroll on both devices and empty noHoverChange/colorOnly arrays; h-02-rest/hover visibly changes the chevron and target background. final-verification.json confirms offscreen pause and reduced-motion stillness. d-90 frames already show the destination, so they do not establish a continuous page-to-page transition. |
| Accessibility | 7 | k-01 through k-04 show visible focus rings; final-verification.json supersedes the earlier serious naming violation with a passing check and confirms the skip link focuses main. Reduced motion has zero scene animations and removes playback controls. report.json reduced.hiddenText=52 remains unexplained by these frames, so complete text parity is not established rather than assumed broken. |
| WPO | 7 | audit.txt reports approximately 235KB total and 36KB gzipped JS; report.json mobile CLS=0, no loader, and scroll FPS=60. Throttled mobile LCP=3196ms misses the rubric's 2500ms target despite the small payload. |
| Responsive | 8 | m-01-hero.png stacks the hero with a full-width CTA; m-03-scroll.png stacks related modules with comfortable text. s-mobile320-scene.png preserves all three stage controls and readable lane cards at 320px. report.json mobile overflowX=false and smallTargets=[]; supplement.json also confirms no 320px overflow or small main text. |
| Metadata | 7 | audit.txt reports zero FAILs, and report.json confirms a subject-specific title. The supplied audit summary does not enumerate OG-image loading or individual metadata checks, so evidence supports a clean audit but does not independently establish every requirement for 8. |

## Öncelikli bulgular

1. {"issue": "The workflow demonstrates movement more clearly than the approval decision.", "evidence": "s-scene-stage0.png and s-scene-stage2.png repeat 'Örnek kayıt A / Merkez sicil · Temsili'; the other lanes are empty row outlines.", "change": "Give the illustrative record a meaningful report attribute, show which sample employer rule is evaluated in Kontrol, and label the resulting automatic/manual destination while retaining the demonstration disclaimer."}
2. {"issue": "Throttled phone rendering misses the fast-paint target.", "evidence": "report.json mobile.vitals.lcpMs=3196 with h1#ap-title as LCP, despite an approximately 235KB page in audit.txt.", "change": "Profile the heading's font and render dependencies, make its first render independent of delayed resources, and remeasure under the same throttling until LCP is below 2500ms."}
3. {"issue": "Consent occupies too much of the phone reading area.", "evidence": "m-02-scroll.png and m-03-scroll.png show the persistent panel covering roughly the bottom quarter of the viewport.", "change": "Reduce the mobile consent panel's vertical padding and text footprint while keeping both consent choices and preference controls comfortably tappable."}
4. {"issue": "Several desktop links have only 21px-high targets.", "evidence": "report.json desktop.smallTargets lists five anchors at 21px high.", "change": "Increase those anchors' interactive boxes to at least 24px high without shrinking the visible text."}
5. {"issue": "Crawler guidance is absent.", "evidence": "audit.txt warns 'no robots.txt' and 'no sitemap'.", "change": "Serve robots.txt and a sitemap containing the canonical public page URLs."}

## Ölçülenler

Mobil LCP 3196 ms, CLS 0, FPS 60; masaüstü CLS 0.015. Çekim anında ciddi axe bulgusu 1. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
