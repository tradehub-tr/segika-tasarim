# 5510 SGK Teşvik — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** A numbered SGK incentive dossier turns employer premium relief into a four-chapter reading guide, with Segika offering help alongside it.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png: deliberate dark-green palette, strong title hierarchy and numbered dossier composition; s-guide-reading.png: orderly light reading surface. Repeated rounded related-product cards in r-02-mid.png remain conventional. |
| Usability | 7 | s-guide-reading.png and final-verification.json show chapter navigation, progress and focus transfer; s-mobile320-hero.png remains readable. m-01-hero.png consent panel obscures the lower guide and report.json mobile.vitals.lcpMs is 3172. |
| Creativity | 7 | s-desktop-consented.png and s-reduced-scene.png carry the subject-specific 05510 dossier through numbered chapters and direct chapter controls; final-verification.json confirms reading progress updates. The supporting card-grid and FAQ compositions remain familiar. |
| Content | 7 | s-guide-reading.png provides concrete period-preparation checks, source links and a checked date; s-desktop-consented.png cites the relevant law provisions. The hero repeats its topic rather than supplying a concrete example of how period or sector changes the assessment. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL, with report.json desktop.h1 containing one descriptive heading and a specific page title. robots.txt and sitemap are explicitly absent; the supplied one-page audit does not establish cross-page uniqueness. |
| Animations | 7 | h-01 pairs show a visible button treatment; h-02 pairs show a rounded hover surface and rotated chevron, beyond text-color changes. report.json hover.noHoverChange and colorOnly are empty, mobile.scrollFps is 60; final-verification.json confirms chapter/progress behavior. Continuous page transitions are not evidenced, and motion feel cannot be established from stills. |
| Accessibility | 8 | k-01 through k-04 show visible focus. final-verification.json supersedes earlier keyboard/reduced counts: post-consent skip link reaches main, reducedMainHiddenText is empty and final serious violations are absent. supplement.json reports zero reduced-motion animations. |
| WPO | 7 | audit.txt heaviest page is approximately 235 KB with 36 KB gzipped JS; report.json mobile CLS is 0, scroll is 60 fps and no loader exists. Throttled mobile LCP 3172 ms misses the 2500 ms bar. |
| Responsive | 8 | m-01 through m-03 show a deliberately stacked mobile hierarchy and generous controls; s-mobile320-hero.png and s-mobile320-scene.png retain readable content and a two-column control grid. report.json mobile overflowX is false and smallTargets is empty; supplement.json confirms no 320px overflow. |
| Metadata | 8 | audit.txt reports zero FAIL across the supplied audit, including no reported metadata failures; report.json supplies a subject-specific title. No additional metadata excellence beyond the audit baseline is evidenced. |

## Öncelikli bulgular

1. {"issue": "The consent panel covers much of the guide before dismissal.", "evidence": "d-01-hero.png hides the dossier controls; m-01-hero.png and m-02-scroll.png show a large persistent lower-screen panel.", "change": "Compress the first consent view by reducing vertical padding and placing explanatory and policy details behind the preference control, while preserving clear accept and necessary-only actions."}
2. {"issue": "Throttled mobile first reading paint exceeds the performance bar.", "evidence": "report.json mobile.vitals.lcpMs=3172, LCP element p.at-lead; audit.txt lists 123 KB of fonts.", "change": "Prioritize the font used by the title and lead, use immediate fallback rendering, and defer font variants or styles not needed for the initial viewport; remeasure the lead LCP below 2500 ms."}
3. {"issue": "The hero explanation restates its title without making period/sector distinctions tangible.", "evidence": "s-desktop-consented.png lead says to assess by period and sector but supplies no example; s-guide-reading.png preparation copy remains general.", "change": "Add one sourced, dated example showing which period and workplace-sector facts the reader must compare before proceeding to the relevant chapter."}
4. {"issue": "Search discovery files are absent.", "evidence": "audit.txt explicitly warns no robots.txt and no sitemap.", "change": "Provide a robots.txt that references a sitemap containing the canonical guide URL."}

## Ölçülenler

Mobil LCP 3172 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Çekim anında ciddi axe bulgusu 0. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
