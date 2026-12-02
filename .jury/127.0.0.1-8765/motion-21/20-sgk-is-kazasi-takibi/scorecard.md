# SGK İş Kazası Takibi — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** Segika makes workplace accident records visible to the right team through a three-stage record, notification and follow-up flow.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png has a controlled green palette, clear large heading and purposeful two-column hierarchy; s-scene-stage0.png/2.png extend the system to a readable process board. d-03-scroll.png repeats conventional rounded cards, while m-01-hero.png shows a substantial consent panel masking the illustrative content. |
| Usability | 7 | s-mobile320-hero.png presents a clear offer and full-width CTA; supplement.mobile320.overflow is false and report.mobile.scrollFps is 60. final-verification.json confirms working post-consent skip navigation and no serious accessibility violations. report.mobile.vitals.lcpMs is 3200; the mobile consent panel in m-02-scroll.png occupies much of the reading area. |
| Creativity | 7 | s-scene-stage0.png, s-scene-transition.png and s-scene-stage2.png show one record travelling between subject-specific stages; the metaphor communicates handoff directly. The hero laptop and repeated cards in s-desktop-consented.png/d-03-scroll.png remain familiar software marketing patterns. |
| Content | 7 | d-02-scroll.png explicitly distinguishes tracking and email information from the employer notification obligation; s-reduced-scene.png labels the demonstration and explains the workflow. r-02-mid.png includes concrete FAQs. The moving record remains generic “Örnek kayıt A” rather than demonstrating useful record detail or a specific outcome. |
| SemanticsSEO | 7 | audit.txt records 0 FAILs; report.desktop.h1 contains one specific heading and title identifies SGK İş Kazası Takibi. Audit warns of missing robots.txt and sitemap; the supplied evidence does not establish unique metadata across pages or a real 404. |
| Animations | 7 | s-scene-transition.png visibly places the record between stages, supplement.normal.animationsDuringTransition is 11, and manual selection pauses playback. final-verification.motionBehavior confirms offscreen stopping and zero reduced-motion animations. h-02-rest/hover shows a surface response and rotated chevron; report.hover.noHoverChange is empty. d-90 frames already show the destination, so continuous navigation choreography is not demonstrated. |
| Accessibility | 8 | Later final-verification.finalAccessibility passes with no serious violations; postConsentKeyboard confirms the skip link first and activation focuses main. reducedMainHiddenText is empty and motionBehavior reports zero reduced-motion animations. k-01 through k-04 show clear focus rings, and report.keyboard has no invisible/noVisibleFocus entries. |
| WPO | 7 | audit.txt estimates 235 KB total and 36 KB gzipped JS. report.mobile.vitals shows CLS 0 and throttled LCP 3200 ms, above the 2500 ms criterion; no loader and mobile.scrollFps is 60. |
| Responsive | 7 | m-01-hero.png and s-mobile320-hero.png stack the hero and expand the CTA intentionally; s-mobile320-scene.png stacks stages while retaining selectors. Both report viewports and supplement.mobile320 report no overflow; mobile.smallTargets is empty. report.desktop.smallTargets lists five links only 21 px tall. |
| Metadata | 8 | audit.txt reports 0 FAILs across the audited page, supporting the markup/meta checks; report.desktop.title and mobile.title agree on the specific page title. No metadata defect is evidenced. |

## Öncelikli bulgular

1. {"issue": "Throttled mobile heading paints after the performance target.", "evidence": "report.mobile.vitals.lcpMs = 3200; LCP element h1#ap-title.", "change": "Prioritize first-screen text rendering: trim blocking styles and ensure the heading can paint before custom fonts finish; remeasure until throttled LCP is below 2500 ms."}
2. {"issue": "Consent consumes a large persistent portion of the phone reading area.", "evidence": "m-01-hero.png and m-02-scroll.png show the consent panel covering the lower screen and workflow content.", "change": "Reduce phone panel padding and secondary-link footprint while preserving equal accept/necessary choices and visible focus."}
3. {"issue": "The workflow explains movement but gives little concrete information about the record itself.", "evidence": "s-scene-stage0.png and s-scene-stage2.png repeat “Örnek kayıt A / Merkez sicil · Temsili”.", "change": "Give the clearly marked sample a concise record date, relevant workplace identifier and recipient/status detail so each stage demonstrates what the team learns."}
4. {"issue": "Desktop text links fall below the rubric target size.", "evidence": "report.desktop.smallTargets lists five anchors of height 21 px.", "change": "Increase their clickable block height to at least 24 px using padding or line-height without crowding adjacent links."}
5. {"issue": "Discovery metadata files are absent.", "evidence": "audit.txt warns no robots.txt and no sitemap.", "change": "Serve a robots.txt referencing a sitemap of canonical public page URLs."}

## Ölçülenler

Mobil LCP 3200 ms, CLS 0, FPS 60; masaüstü CLS 0.026. Çekim anında ciddi axe bulgusu 1. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
