# 2828 SGK Teşvik — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** A numbered SGK incentive dossier turns the 2828 employment support scheme into four readable chapters and routes employers toward Segika services.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png pairs a confident two-line title with a numbered dossier, restrained green palette and clear spacing; s-guide-reading.png maintains a readable editorial hierarchy. d-02-scroll.png and r-02-mid.png return to conventional rounded related-product cards, so the signature composition is concentrated in the hero. |
| Usability | 7 | s-guide-reading.png shows current chapter and reading progress; final-verification.json confirms chapter jumps focus reading content and the post-consent skip link focuses main. m-01-hero.png and m-02-scroll.png show the consent panel covering a substantial part of the phone viewport. report.json mobile.vitals.lcpMs is 3176. |
| Creativity | 7 | s-desktop-consented.png gives this legal subject an identifiable 02828 dossier with Kapsam/Koşullar/Dönem/Başvuru chapter links. s-guide-reading.png carries the idea into chapter tracking, but the remaining FAQ and product-card compositions in d-02-scroll.png use familiar patterns. |
| Content | 7 | s-desktop-consented.png names the specific population and legal provision; s-guide-reading.png includes evidence-preparation instructions, source links and a dated review. Its visible checklist remains broad: verify records, check law/period, compare reports, without a worked 2828 application example. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL and a page-specific path; report.json has one descriptive h1 and the title 2828 SGK Teşvik / Segika. audit.txt warns that robots.txt and sitemap are absent. A real 404 and cross-page uniqueness are not established by this single-page evidence. |
| Animations | 7 | h-01-rest/hover.png shows the pause control responding with a surface treatment; h-02-rest/hover.png shows a rounded highlight and rotating submenu chevron. report.json hover.noHoverChange and colorOnly are empty; mobile.scrollFps is 60. final-verification.json confirms chapter/progress updates and zero reduced-motion running animations. Page transitions and primary hero CTA hover are not supplied, so their quality is unjudged. |
| Accessibility | 7 | k-01 through k-04 show visible consent-control focus. final-verification.json confirms the first post-consent stop is İçeriğe geç, activation focuses main, and the final serious-accessibility check passes. report.json reduced.moving is false, but reduced.hiddenText is 52 without element-level explanation; the supplied reduced frames preserve the visible guide and hero. |
| WPO | 7 | audit.txt estimates 235 KB total and 36 KB gzipped JS; report.json mobile CLS is 0, loaderMs is null and throttled scroll is 60 fps. Throttled mobile LCP is 3176 ms, above the rubric’s 2500 ms threshold. |
| Responsive | 8 | m-01-hero.png stacks the headline, full-width CTA and dossier; m-02-scroll.png gives FAQ rows ample touch space. s-mobile320-hero.png and s-mobile320-scene.png remain legible at 320 px. report.json mobile.overflowX is false with no smallTargets, and supplement.json independently confirms no 320 px overflow or small main text. |
| Metadata | 7 | audit.txt reports 0 FAIL; report.json supplies the specific page title. The saved audit summary does not enumerate OG/Twitter tags, accessible-name results or a successfully loaded og:image, so there is insufficient positive evidence to award the complete 8-level row. |

## Öncelikli bulgular

1. {"issue": "The phone consent panel consumes too much of the reading viewport.", "evidence": "m-01-hero.png and m-02-scroll.png: the fixed panel covers the lower dossier/product content and occupies roughly the bottom quarter of the screen.", "change": "Reduce the initial phone panel to a concise explanation and the two consent choices; move policy links and preference details into its expanded management view while retaining immediate access."}
2. {"issue": "Throttled mobile first meaningful display misses the performance target.", "evidence": "report.json mobile.vitals.lcpMs=3176 for h1#ap-title; audit.txt lists 123 KB fonts against a 235 KB page.", "change": "Prioritize the critical text font, subset the delivered font assets and defer noncritical font faces/styles; remeasure the heading LCP under the same throttling until below 2500 ms."}
3. {"issue": "The guide’s practical instructions are less specific than its 2828 dossier framing.", "evidence": "s-guide-reading.png: the visible preparation checklist asks readers to verify records and compare reports without demonstrating the exact inputs or result.", "change": "Add a concise 2828-specific worked preparation example with named evidence fields, a period and the resulting checklist, citing the applicable source beside it."}
4. {"issue": "The reduced-motion hidden-text result remains unexplained.", "evidence": "report.json reduced.hiddenText=52, although r-01-hero.png and s-reduced-scene.png retain visible primary content and final-verification.json confirms zero running animations.", "change": "Inspect the 52 elements and distinguish intentionally hidden navigation/duplicates from reading content; ensure every intended reading element is visible without animation and record the element-level result."}
5. {"issue": "Search discovery files are absent.", "evidence": "audit.txt warns no robots.txt and no sitemap.", "change": "Serve robots.txt and a sitemap containing the canonical incentive guide URL."}

## Ölçülenler

Mobil LCP 3176 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Çekim anında ciddi axe bulgusu 0. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
