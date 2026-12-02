# SGK Teşvikleri — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** Segika turns a seven-item SGK incentive directory into a topic index that filters relevant guidance and leads employers toward its services.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png balances a confident two-line heading with a restrained green index panel; s-mobile320-hero.png deliberately recomposes that panel horizontally. d-02-scroll.png repeats conventional rounded cards, so the distinctive index language does not yet shape the entire page. |
| Usability | 7 | s-directory-filtered.png provides a labeled search, reset and explicit one-result count; final-verification.json confirms topic filtering, reset and a working first post-consent skip link. m-01-hero.png shows consent covering the index, and report.json mobile.vitals.lcpMs is 3164 under throttling. |
| Creativity | 7 | s-desktop-consented.png makes the seven-content topic index the hero object; supplement.json and final-verification.json verify that its choices actually filter content. The circular count and stacked rows are familiar interface patterns; d-02-scroll.png returns to a standard card grid. |
| Content | 7 | s-directory-filtered.png names 5746 and explains its Ar-Ge/design/support-personnel scope; d-02-scroll.png names 6322 and investment, region and employment scope. Copy is relevant and specific but the visible teasers and broad source link do not show dated guidance or concrete eligibility examples. |
| SemanticsSEO | 7 | audit.txt reports zero FAILs across the one crawled page; report.json desktop.h1 has one relevant heading and desktop.title is SGK Teşvikleri / Segika. audit.txt warns that robots.txt and sitemap are absent; cross-page uniqueness is untested. |
| Animations | 7 | h-02-rest.png/h-02-hover.png show a filled rounded hover treatment with a rotated chevron; h-01 pairs show the pause target responding. report.json hover.noHoverChange and colorOnly are empty; mobile.scrollFps is 60. supplement.json reduced.animations is 0 and final-verification.json confirms the still reduced-motion scene. Continuous page transitions are not evidenced and their quality is unscored. |
| Accessibility | 7 | k-01 through k-04 show visible consent focus outlines; final-verification.json confirms no serious violations and the first post-consent skip link focuses main. report.json reduced.hiddenText reports 52, while r-01-hero.png/r-02-mid.png visibly retain main content and reduced.moving is false; the hidden-text measurement cannot establish missing content from this evidence. |
| WPO | 7 | audit.txt heaviest-page estimate is 234 KB with 36 KB gzipped JS. report.json mobile.vitals.cls is 0, mobile.scrollFps is 60 and there is no loader, but throttled mobile LCP is 3164 ms, exceeding the 2500 ms rubric target. |
| Responsive | 7 | s-mobile320-hero.png and s-mobile320-scene.png show an intentional compact index and readable stacked layout; supplement.json mobile320.overflow is false and report.json mobile.smallTargets is empty. report.json desktop.smallTargets lists five links only 21 px high, below the 24 px criterion. |
| Metadata | 8 | audit.txt reports zero FAILs and only robots/sitemap warnings, with no markup/meta-data failures; report.json gives a specific page title and a11y.violations is empty. Evidence is limited to this audited page. |

## Öncelikli bulgular

1. {"issue": "The index concept gives way to generic supporting cards.", "evidence": "s-desktop-consented.png introduces a numbered topic index, while d-02-scroll.png uses uniform unnumbered rounded cards.", "change": "Carry the existing index numbers and topic labels into the article cards, using an editorial list rhythm that makes their relationship to the selected topic explicit."}
2. {"issue": "Consent obscures the page’s distinguishing control on first visit.", "evidence": "d-01-hero.png covers the lower topic rows; m-01-hero.png covers almost the whole visible index.", "change": "Reduce the initial notice footprint by collapsing secondary legal links and preference details into the preferences view while keeping both consent decisions immediately visible."}
3. {"issue": "Throttled mobile content paint misses the performance target.", "evidence": "report.json mobile.vitals.lcpMs is 3164 for h1#ap-title; audit.txt attributes 123 KB to fonts.", "change": "Prioritize the heading font, subset Turkish glyph coverage and use an immediate font fallback; remeasure under the same throttling until LCP is below 2500 ms."}
4. {"issue": "Directory teasers stop short of decision-useful context.", "evidence": "s-directory-filtered.png gives a short 5746 scope sentence and a general Segika source link.", "change": "Add a concise eligibility example and review date to each incentive teaser, with a direct source link for that specific incentive."}
5. {"issue": "Some desktop links fall below the target height.", "evidence": "report.json desktop.smallTargets lists five anchors with a 21 px height.", "change": "Increase those anchors’ hit areas to at least 24 px using block or inline-flex padding without crowding adjacent links."}
6. {"issue": "Crawler discovery files are absent.", "evidence": "audit.txt warns no robots.txt and no sitemap.", "change": "Provide robots.txt and an XML sitemap listing canonical indexable routes."}

## Ölçülenler

Mobil LCP 3164 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Çekim anında ciddi axe bulgusu 0. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
