# 3294 SGK Teşvik — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** A numbered SGK incentive dossier turns the 3294 employment subsidy into four navigable reading chapters, within Segika’s green employer-software identity.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png: strong two-column headline/dossier composition, restrained green palette and clear sans/monospace hierarchy; s-guide-reading.png keeps a readable article grid. d-01-hero.png and m-01-hero.png: the large consent card obscures the signature guide. Repeated rounded related-product cards in r-02-mid.png are competent but familiar. |
| Usability | 7 | s-desktop-consented.png immediately identifies the subject and primary actions; s-guide-reading.png provides chapter navigation and progress. final-verification.json confirms chapter jumps transfer focus and progress updates. mobile320 has no overflow and clear stacked actions, but report.json mobile.vitals.lcpMs=3116 misses the fast-paint bar and initial mobile consent occupies much of the lower viewport. |
| Creativity | 7 | s-desktop-consented.png and s-reduced-scene.png give the subject a specific 03294 dossier with Kapsam/Koşullar/Dönem/Başvuru chapters. final-verification.json verifies chapter/progress behavior. The concept carries into reading navigation, although the surrounding hero, card grid and FAQ remain familiar SaaS patterns. |
| Content | 7 | s-guide-reading.png names social assistance, İŞKUR, hiring records and the prior-year employment average, then lists preparation steps and dated sources. The hero specifically identifies the employment incentive. The displayed guidance is useful but remains broad: the visible application section says verify records and compare reports without showing an example or the precise evidence required. |
| SemanticsSEO | 7 | audit.txt: 0 FAIL and a page-specific crawl; report.json desktop.h1 contains one relevant heading and desktop.title is specific. audit.txt warns that robots.txt and sitemap are absent. The supplied audit summary does not expose real-404 or individual structured-data results, so those are unverified rather than faults. |
| Animations | 7 | h-01 pair shows a button-surface response; h-02 pair shows a surface treatment and chevron rotation, with report.json hover.noHoverChange and colorOnly empty. desktop.scrollFps=59 and mobile.scrollFps=60. final-verification.json verifies the reading scene and reduced-motion stop. No page-transition frames are supplied in this shots directory, so transition continuity and motion feel remain unverified. |
| Accessibility | 8 | k-01 through k-04 show clear focus outlines. final-verification.json supersedes the earlier keyboard/reduced counts: skip link is first after consent and activates main; reducedMainHiddenText is empty; final accessibility has no serious violations. report.json keyboard.noVisibleFocus/invisibleFocus are empty and reduced.moving=false; supplement.json reduced.animations=0. |
| WPO | 7 | audit.txt: approximately 235 KB total and 36 KB gzipped JS. report.json: mobile CLS=0, no loader, 60 FPS scroll; throttled mobile LCP=3116 ms exceeds 2500 ms. Desktop LCP=64 ms and CLS=0.001 are strong, but do not replace the phone result. |
| Responsive | 7 | m-01 through m-03 show deliberate single-column layouts; s-mobile320-hero.png and s-mobile320-scene.png remain readable, with supplement.json mobile320.overflow=false and smallMainText empty. report.json mobile.smallTargets is empty, but desktop.smallTargets lists five 21px-high links, below the rubric’s 24px target threshold. |
| Metadata | 8 | audit.txt reports 0 FAIL, with warnings confined to repeated copy, robots.txt and sitemap; no metadata failure is reported. report.json confirms the specific title “3294 SGK Teşvik / Segika”. Individual OG image and tag results are not expanded in the supplied audit summary. |

## Öncelikli bulgular

1. {"issue": "Initial consent hides the defining guide and lower mobile content.", "evidence": "d-01-hero.png: overlay covers guide actions; m-01-hero.png and m-02-scroll.png: consent occupies a substantial lower section.", "change": "Compress the consent presentation, especially legal-link spacing and vertical padding on phones, while keeping equally clear accept and necessary-only actions."}
2. {"issue": "The dossier communicates chapter labels more strongly than concrete eligibility substance.", "evidence": "s-desktop-consented.png ends with “Koşulları birlikte değerlendirin”; s-guide-reading.png uses broad verification steps.", "change": "Add a concise sourced eligibility summary or worked documentation example to the dossier/reading section, so its four-chapter concept conveys useful distinctions immediately."}
3. {"issue": "Throttled mobile paint exceeds the performance bar.", "evidence": "report.json mobile.vitals.lcpMs=3116, lcpElement=p.at-lead; audit.txt fonts account for 123 KB of roughly 235 KB.", "change": "Prioritize the hero text’s font delivery, subset/preload the necessary face and defer secondary font variants; remeasure until throttled LCP is below 2500 ms."}
4. {"issue": "Several desktop link hit areas are below the minimum target height.", "evidence": "report.json desktop.smallTargets lists five links at 21px high.", "change": "Give those link hit areas at least 24px height through line-height or vertical padding without crowding adjacent links."}
5. {"issue": "Crawler discovery files are absent.", "evidence": "audit.txt warns no robots.txt and no sitemap.", "change": "Publish robots.txt and an XML sitemap containing the canonical public guide URL."}

## Ölçülenler

Mobil LCP 3116 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Çekim anında ciddi axe bulgusu 0. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
