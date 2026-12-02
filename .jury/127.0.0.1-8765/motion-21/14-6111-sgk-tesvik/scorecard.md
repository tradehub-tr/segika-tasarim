# 6111 SGK Teşvik — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** A chaptered SGK incentive dossier helps employers examine 6111 employment conditions and follow a structured application guide.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png pairs a strong two-line headline with a restrained numbered dossier; the green palette, monospace labels and fine rules are coherent. s-guide-reading.png sustains clear editorial hierarchy, though repeated rounded panels and the doubled chapter list/buttons keep the composition conventional. |
| Usability | 7 | s-mobile320-hero.png has clear actions and readable stacking; supplement.json and final-verification.json verify chapter progress and focus transfer. The consent panel visibly covers the dossier on d-01-hero.png and a substantial phone area in m-01-hero.png; mobile.vitals.lcpMs is 3104. |
| Creativity | 7 | s-desktop-consented.png turns statutory code 06111 into a dossier with numbered chapters, and s-guide-reading.png carries that reading metaphor into navigation and progress. The subject-specific idea is legible but expressed through familiar card and article patterns. |
| Content | 7 | s-guide-reading.png gives concrete application preparation steps, source links and a dated review; d-01-hero.png clearly names the intended employment groups. The captured preparation guidance lacks a worked eligibility example or an explicit comparison of support periods that would deepen the explanation. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL and report.json lists one descriptive h1 and title. audit.txt warns that robots.txt and sitemap are absent; only one page was crawled, so unique metadata across pages and sitewide semantics are not established. |
| Animations | 7 | h-02-rest/hover.png show a filled hover treatment and arrow rotation; h-01 pair shows a small opacity response. report.json hover.noHoverChange and colorOnly are empty; mobile.scrollFps is 60. final-verification.json verifies chapter focus/progress and a still reduced-motion scene. No page-transition frames are supplied, so continuous route choreography is unverified rather than broken. |
| Accessibility | 8 | k-01 through k-04 show visible focus. final-verification.json confirms a first post-consent skip link that focuses main, no serious accessibility violations, reducedMainHiddenText empty and zero reduced-motion animations; these later checks supersede earlier hiddenText and skip-link findings. report.json keyboard shows no invisible focus. |
| WPO | 7 | audit.txt gives approximately 235 KB total and 36 KB gzipped JS; report.json has no loader, mobile CLS 0 and 60 FPS. Throttled mobile LCP 3104 ms misses the 2500 ms bar despite the lightweight payload. |
| Responsive | 8 | m-01-hero.png, m-02-scroll.png and s-mobile320-hero.png show deliberate stacked typography and full-width actions. report.json mobile.overflowX is false with no smallTargets; supplement.json confirms no 320 px overflow or undersized main text. The chapter index compresses into practical buttons in s-mobile320-scene.png. |
| Metadata | 7 | audit.txt reports 0 FAIL; report.json confirms a descriptive page title and no failed assets. The saved audit summary does not individually expose OG image, favicon or social tags, so the evidence supports a clean checked page but not a fully evidenced 8. |

## Öncelikli bulgular

1. {"issue": "Consent obscures the distinctive guide and occupies excessive phone space.", "evidence": "d-01-hero.png hides lower dossier controls; m-01-hero.png and m-02-scroll.png retain a large bottom panel over content.", "change": "Reduce the mobile consent panel height with tighter copy and spacing and place secondary policy links in the preference view; keep both acceptance choices equally accessible."}
2. {"issue": "The statutory dossier repeats its four chapters without adding useful information.", "evidence": "s-desktop-consented.png shows Kapsam/Koşullar/Dönem/Başvuru both as rows and as a second button grid.", "change": "Make the numbered desktop rows the chapter controls and use the recovered space for a concise current-chapter summary; retain the compact phone grid."}
3. {"issue": "Throttled mobile first content misses the performance bar.", "evidence": "report.json mobile.vitals.lcpMs 3104, lcpElement h1#ap-title; audit.txt fonts 123 KB.", "change": "Prioritize the headline font or render it immediately with a metrically compatible fallback, reduce initially required font subsets and defer noncritical styles; verify LCP below 2500 ms on the same throttle."}
4. {"issue": "Preparation guidance has limited explanatory depth.", "evidence": "s-guide-reading.png lists verification tasks without a worked case; the hero promises examination of age, documentation and employment-average conditions.", "change": "Add one sourced, clearly dated example showing how those conditions are checked together and where support duration differs, linked from the relevant chapters."}
5. {"issue": "Discovery files are absent and desktop inline links fall below the target-height bar.", "evidence": "audit.txt warns no robots.txt and no sitemap; report.json desktop.smallTargets lists five 21 px-high links.", "change": "Publish robots.txt and a canonical sitemap and add vertical padding or an equivalent clickable area to bring those links to at least 24 px without changing text size."}

## Ölçülenler

Mobil LCP 3104 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Çekim anında ciddi axe bulgusu 0. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
