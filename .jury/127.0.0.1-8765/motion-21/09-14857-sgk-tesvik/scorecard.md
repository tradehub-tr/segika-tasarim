# 14857 SGK Teşvik — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** A numbered SGK incentive dossier guides employers through scope, conditions, period and application for disability employment premium support.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png has a controlled dark green palette, strong two-line headline and numbered dossier; s-guide-reading.png gives the reading column a clear hierarchy. Repeated rounded cards in r-02-mid.png are conventional, and the initial cookie panel obscures the dossier in d-01-hero.png. |
| Usability | 7 | s-guide-reading.png provides chapter navigation and reading progress; final-verification.json confirms chapter jumps move focus and the skip link activates main. m-01-hero.png shows a large consent panel obscuring the lower hero; mobile.vitals.lcpMs is 3184 despite smooth 60 fps scrolling. |
| Creativity | 7 | s-desktop-consented.png makes statute number 14857 into a guide dossier with four chapter controls, a subject-specific idea carried into s-guide-reading.png. Its visual execution remains familiar cards, chapter dots and a reading progress bar. |
| Content | 7 | s-desktop-consented.png identifies disability employment support and cites Law 4857 article 30; s-guide-reading.png supplies application checks, a source link and a checked date. The visible preparation instructions remain broad and offer no worked employer example. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL across the crawled page; report.json lists one descriptive H1 and a specific title. audit.txt warns that robots.txt and sitemap are absent. |
| Animations | 7 | h-02-rest/hover.png shows a filled hover pill and rotating chevron; hover.noHoverChange and colorOnly are empty. Mobile scrollFps is 60; final-verification.json confirms chapter/progress behavior and zero reduced-motion animations. No page-transition frames are supplied, so continuity is unverified. |
| Accessibility | 7 | k-01 through k-04 show clear focus outlines. final-verification.json confirms a first post-consent skip link, focus at main and no serious violations. Reduced scene is readable and still, but report.json reduced.hiddenText=52 remains unexplained by the later verification. |
| WPO | 7 | audit.txt gives approximately 235 KB total and 36 KB gzipped JS; mobile CLS is 0 and there is no loader. Throttled mobile LCP 3184 ms misses the 2500 ms threshold; desktop LCP is 116 ms. |
| Responsive | 8 | m-01 through m-03 show stacked sections and readable type; s-mobile320-hero.png and s-mobile320-scene.png preserve an orderly two-column chapter control grid. mobile.overflowX=false, smallTargets=[]; supplement.mobile320 confirms no overflow or small main text. |
| Metadata | 8 | audit.txt reports 0 FAIL for the audited page, including no reported markup/metadata failures; report.json supplies the specific title 14857 SGK Teşvik / Segika. No additional page metadata coverage is evidenced. |

## Öncelikli bulgular

1. {"issue": "The initial consent panel masks the signature guide and reading content.", "evidence": "d-01-hero.png, m-01-hero.png and m-02-scroll.png show persistent large overlays.", "change": "Compress the initial notice and place policy details behind the existing preferences control so the guide remains visible while retaining equally accessible consent choices."}
2. {"issue": "Throttled mobile reading starts later than the performance target.", "evidence": "report.json mobile.vitals.lcpMs=3184; audit.txt fonts=123 KB.", "change": "Reduce initial font payload and prioritize the headline font or render it immediately with a close fallback; verify mobile LCP under 2500 ms."}
3. {"issue": "The dossier is distinctive in topic but still communicates mostly an index.", "evidence": "s-desktop-consented.png repeats chapter names as both rows and controls; s-guide-reading.png offers broad preparation checks.", "change": "Use the dossier space for a concise support-scope summary and a worked employer preparation example tied to the four chapters, retaining the existing chapter controls."}
4. {"issue": "Reduced-motion text coverage is unresolved.", "evidence": "report.json reduced.hiddenText=52 while final-verification.json only verifies stillness and serious violations.", "change": "Identify the reported text nodes and verify each meaningful reading item remains available under reduced motion; remove any reveal dependency if found."}
5. {"issue": "Crawler discovery files are absent.", "evidence": "audit.txt warns no robots.txt and no sitemap.", "change": "Provide production robots.txt and a sitemap containing the canonical incentive guide URL."}

## Ölçülenler

Mobil LCP 3184 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Çekim anında ciddi axe bulgusu 0. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
