# Sektörel Faydalar — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** Segika connects sector-specific employee, payroll and reporting needs through a selectable workspace and a business-to-team workflow.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | ["s-desktop-consented.png: clear oversized headline, controlled green palette and balanced workspace illustration.", "s-reduced-scene.png: legible connected cards and clear selected state; repeated rounded-card compositions remain familiar.", "h-02-rest.png/h-02-hover.png: submenu gains a filled backing and rotates its chevron."] |
| Usability | 7 | ["s-mobile320-hero.png and s-mobile320-scene.png: readable single-column composition and usable stage controls.", "final-verification.json: post-consent skip link reaches main; manual stage selection pauses playback.", "report.json mobile.vitals.lcpMs=3288 exceeds 2500ms; m-01-hero.png consent panel covers the workspace until dismissed."] |
| Creativity | 7 | ["s-desktop-consented.png: sector selector directly supports the page subject.", "s-scene-stage0.png/s-scene-stage2.png: business, workspace and team form a subject-related explanation, but generic boxes and broad labels limit distinctiveness."] |
| Content | 7 | ["s-desktop-consented.png: concrete employee movement, incentive and period-report terminology; mock workspace is explicitly disclosed.", "m-02-scroll.png: relevant questions about missing sectors and incentive eligibility.", "s-mobile320-scene.png: broad workflow descriptions lack a concrete sector example or demonstrated outcome."] |
| SemanticsSEO | 7 | ["audit.txt: 0 FAIL, but missing robots.txt and sitemap warnings; crawl covers one page.", "report.json desktop.h1 contains one descriptive heading and title is Sektörel Faydalar / Segika."] |
| Animations | 7 | ["s-scene-stage0.png/s-scene-transition.png/s-scene-stage2.png show selected-stage changes; supplement.json records 10 active transition animations.", "h-01 and h-02 pairs show button backing/chevron response; report.json hover.noHoverChange and colorOnly are empty.", "report.json mobile.scrollFps.fps=60; final-verification.json confirms offscreen stop and zero reduced-motion scene animations. Page-transition continuity is not established by supplied frames."] |
| Accessibility | 7 | ["final-verification.json supersedes earlier serious violations: no serious violations and working post-consent skip link.", "k-01-focus.png through k-04-focus.png show visible consent-control focus rings.", "report.json reduced.hiddenText=52 remains unresolved; r-01-hero.png and s-reduced-scene.png show readable principal content, so missing content is not established."] |
| WPO | 7 | ["report.json throttled mobile LCP=3288ms, CLS=0, no loader and scroll FPS=60.", "audit.txt: approximately 236KB total and 36KB gzipped JavaScript, comfortably within weight limits."] |
| Responsive | 8 | ["s-mobile320-hero.png and s-mobile320-scene.png preserve hierarchy and stack workflow cards with connected vertical lines.", "report.json mobile.overflowX=false, mobile.smallTargets=[]; supplement.json mobile320.overflow=false and smallMainText=[]."] |
| Metadata | 7 | ["audit.txt reports 0 FAIL for the crawled page; report.json supplies a descriptive title. Audit summary does not individually establish loaded OG image, social tags or favicon, limiting stronger claims."] |

## Öncelikli bulgular

1. {"issue": "The workflow explains broad categories without demonstrating the selected sector’s particular benefit.", "evidence": "s-desktop-consented.png selects manufacturing; s-reduced-scene.png still uses generic business/workspace/team labels.", "change": "Carry the selected sector into the three workflow cards with one concrete employee-change example, the relevant payroll task and the resulting team report."}
2. {"issue": "Throttled mobile first meaningful large content misses the performance target.", "evidence": "report.json mobile.vitals.lcpMs=3288, lcpElement=p.at-lead; audit.txt fonts total 123KB.", "change": "Prioritize the lead text paint, inspect font loading and defer noncritical work until after the first screen; target LCP below 2500ms."}
3. {"issue": "Reduced-motion text visibility measurement remains unresolved.", "evidence": "report.json reduced.hiddenText=52; final-verification.json verifies stationary animation but does not replace this field.", "change": "Recheck each reported text node under reduced motion; expose any essential hidden content and record a fresh hiddenText measurement distinguishing intentional hidden panels."}
4. {"issue": "Search discovery endpoints are missing.", "evidence": "audit.txt warns no robots.txt and no sitemap.", "change": "Provide robots.txt referencing a sitemap containing canonical public pages."}

## Ölçülenler

Mobil LCP 3288 ms, CLS 0, FPS 60; masaüstü CLS 0.023. Çekim anında ciddi axe bulgusu 1. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
