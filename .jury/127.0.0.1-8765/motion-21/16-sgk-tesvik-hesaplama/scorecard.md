# SGK Teşvik Hesaplama — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** A green topic index helps employers find the calculation, reporting and simulation resources relevant to their SGK incentive work.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png gives the large two-line heading and angled topic-index panel a clear hierarchy; d-02-scroll.png maintains a disciplined pale card grid and d-03-scroll.png adds a distinct luminous closing composition. The repeated cards remain conventional; s-mobile320-scene.png breaks Hesaplama across two lines mid-word. |
| Usability | 7 | s-directory-filtered.png visibly shows query rapor, two matching cards, result count and clear reset; final-verification.json confirms topic filtering and reset. Mobile has no overflow or small targets, and post-consent skip activation reaches main. The initial consent panel obscures index controls in d-01-hero.png and a substantial lower portion of m-01-hero.png; throttled mobile LCP is 3160 ms. |
| Creativity | 7 | s-desktop-consented.png turns the seven-topic directory into a numbered index object, and s-directory-filtered.png plus final-verification.json show that it controls actual content discovery. This is a subject-relevant idea partly carried through, while the card grid and closing CTA in d-02-scroll.png/d-03-scroll.png remain familiar patterns. |
| Content | 7 | d-02-scroll.png distinguishes current-month calculation, reference-period simulation, employee/group reports, candidate checks and named integrations. It is useful, specific Turkish copy. audit.txt flags the programme summary repeated twice, also visible between d-02-scroll.png and d-03-scroll.png; the directory offers summaries rather than deeper examples or evidence. |
| SemanticsSEO | 7 | audit.txt reports zero FAILs; report.json records one descriptive H1 and a topic-specific title. audit.txt warns that robots.txt and sitemap are absent. A single crawled page cannot establish cross-page uniqueness. |
| Animations | 7 | h-01-rest/hover show a filled pause-control response; h-02-rest/hover show a background pill and rotating chevron, with no unchanged or color-only tested primary target. Both measured scroll passes reach 60 fps. Reduced scene is still with zero running animations in final-verification.json. d-90-a/b/c already show the destination, so continuous page-transition choreography is not demonstrated; motion feel cannot be judged from these stills. |
| Accessibility | 7 | k-01 through k-04 show visible consent focus. final-verification.json supersedes the original skip-link result: post-consent first stop is İçeriğe geç and activation focuses main; no serious violations remain. report.json reduced.hiddenText=52 is unexplained by later verification; r-01/r-02 and s-reduced-scene.png retain visible principal content, so this count is an unresolved check rather than proof that content is missing. |
| WPO | 7 | audit.txt measures approximately 234 KB total and 36 KB gzipped JS; mobile CLS is 0 and scrolling is 60 fps with no loader. Throttled mobile LCP 3160 ms exceeds the 2500 ms rubric threshold despite the small payload; loadMs 3708 is not treated as blank-screen time. |
| Responsive | 7 | m-01 through m-04 provide readable single-column layouts and large controls; report.json mobile has no overflow or small targets, and supplement.json confirms no overflow at 320 px. s-mobile320-hero.png and s-mobile320-scene.png show Hesaplama breaking as Hesaplam/a, weakening the compact index control. |
| Metadata | 8 | audit.txt reports zero FAILs across the audited page, including metadata checks; report.json records the descriptive SGK Teşvik Hesaplama İçerikleri / Segika title. No metadata defect is evidenced by the supplied audit. |

## Öncelikli bulgular

1. {"issue": "Consent panel covers the topic-index controls and competes strongly with mobile content.", "evidence": "d-01-hero.png obscures Hesaplama/Raporlar; m-01-hero.png overlays much of the index and m-03-scroll.png overlaps the closing CTA.", "change": "Reduce the consent panel footprint, particularly on phones, while retaining the visible accept, necessary-only and preferences actions."}
2. {"issue": "The topic-index label breaks within a short Turkish word at 320 px.", "evidence": "s-mobile320-scene.png and s-mobile320-hero.png render Hesaplam/a.", "change": "Give this control enough width, reduce its horizontal padding, or stack the three controls so Hesaplama stays intact."}
3. {"issue": "Throttled mobile largest-content paint misses the performance target.", "evidence": "report.json mobile.vitals.lcpMs=3160 with p.at-lead as LCP; audit payload is only approximately 234 KB.", "change": "Inspect the lead text paint and font readiness, remove any initial visibility delay, and retest throttled LCP below 2500 ms."}
4. {"issue": "Reduced-motion text-count discrepancy remains unresolved.", "evidence": "report.json reduced.hiddenText=52, while final-verification.json establishes zero running animations and the screenshots retain principal content.", "change": "Verify those 52 text nodes against the normal state and ensure meaningful text is equally available under reduced motion; save the resulting count."}
5. {"issue": "Programme copy is duplicated across directory and related-product sections.", "evidence": "audit.txt repeated-sentence warning; d-02-scroll.png/d-03-scroll.png programme summaries.", "change": "Use the related-product placement to explain the next step or relationship instead of repeating the same summary."}
6. {"issue": "Crawler discovery files are absent.", "evidence": "audit.txt warns no robots.txt and no sitemap.", "change": "Provide robots.txt and a sitemap listing the public content routes."}

## Ölçülenler

Mobil LCP 3160 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Çekim anında ciddi axe bulgusu 0. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
