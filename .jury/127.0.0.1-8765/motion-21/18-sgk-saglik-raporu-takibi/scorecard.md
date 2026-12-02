# SGK Sağlık Raporu Takibi — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** Segika presents health-report tracking as one filterable list and a selectable record-to-status-to-follow-up workflow.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png has disciplined oversized typography, a coherent green palette and a credible framed product list; s-scene-stage0.png and stage2 repeat a fairly standard three-column card composition rather than extending a distinctive visual language. |
| Usability | 7 | m-01-hero.png and s-mobile320-hero.png provide clear heading and full-width CTA; final-verification.json confirms post-consent skip-link activation and keyboard stage selection pauses playback. mobile.vitals.lcpMs=3204 limits the speed claim; m-02-scroll.png shows a long stacked workflow. |
| Creativity | 7 | s-scene-transition.png visibly carries the same report card between subject-specific Kayıt/Durum/Takip columns, supporting the tracking idea; however stage0 and stage2 retain the identical generic record without a visible change in status or follow-up information. |
| Content | 7 | s-desktop-consented.png names registry, report type, dates and pending/approved states; s-reduced-scene.png explicitly identifies the demonstration as representative. r-02-mid.png contains relevant FAQs, but the scene uses Örnek kayıt A rather than a substantive worked tracking example. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL and report.json lists one descriptive h1 and page-specific title; audit warns that robots.txt and sitemap are absent. Only one page was crawled, so uniqueness across the site is unverified. |
| Animations | 7 | s-scene-transition.png captures spatial movement between workflow columns; supplement.json records 11 animations during transition and manual selection pausing. h-02 pair includes a background pill and arrow rotation; hover.noHoverChange and colorOnly are empty. d-90 frames already show the destination and do not establish a continuous page transition. Mobile scrollFps=56. |
| Accessibility | 7 | final-verification.json supersedes earlier serious name-mismatch findings with no serious violations, confirms skip link first after consent and focus moving to main, and reports zero reduced-motion animations. k-01 through k-04 show visible focus. report.reduced.hiddenText=52 remains unexplained; stills do not establish those strings are required visible content. |
| WPO | 7 | audit.txt reports a compact ~235 KB page and 36 KB gzipped JS; mobile.vitals.cls=0 and no loader. Throttled mobile LCP=3204 ms misses the 2500 ms bar; mobile scrollFps=56 with a 183 ms worst frame. |
| Responsive | 8 | m-01 through m-04 show readable stacked content and comfortably sized controls; report.mobile has no overflow or small targets. supplement.mobile320 reports no overflow or small main text, corroborated by s-mobile320-hero.png and s-mobile320-scene.png. |
| Metadata | 8 | audit.txt reports 0 FAIL, including no reported metadata failure; report.json supplies a descriptive title. The audit summary provides no detailed tag values, so this score rests on the supplied automated audit rather than independent tag inspection. |

## Öncelikli bulgular

1. {"issue": "Workflow moves a card without explaining the report-status change.", "evidence": "s-scene-stage0.png, s-scene-stage2.png and s-scene-transition.png retain the same Örnek kayıt A / Merkez sicil · Temsili payload.", "change": "Keep the moving card but expose a concrete pending/approved status in Durum and an explicit review action or owner in Takip, so each selected stage adds useful tracking information."}
2. {"issue": "Throttled mobile first meaningful headline arrives above the performance bar.", "evidence": "report.json mobile.vitals.lcpMs=3204; audit.txt allocates 123 KB to fonts.", "change": "Prioritize the headline font, subset the Turkish glyph set and defer noncritical font weights and below-fold styling; remeasure slow-4G LCP below 2500 ms."}
3. {"issue": "The phone workflow requires substantial vertical travel to reach its stage selectors.", "evidence": "s-mobile320-scene.png stacks three tall panels before the 01/02/03 controls.", "change": "Place stage selection above the phone scene and display a compact current-stage panel with neighboring stage labels retained for orientation."}
4. {"issue": "Search discovery files are missing.", "evidence": "audit.txt warns no robots.txt and no sitemap.", "change": "Add a crawlable sitemap of canonical pages and reference it from robots.txt."}

## Ölçülenler

Mobil LCP 3204 ms, CLS 0, FPS 56; masaüstü CLS 0.019. Çekim anında ciddi axe bulgusu 1. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
