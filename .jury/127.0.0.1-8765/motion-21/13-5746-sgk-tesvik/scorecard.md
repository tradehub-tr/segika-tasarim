# 5746 SGK Teşvik — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** A navigable SGK incentive dossier helps employers understand 5746 R&D and design premium support through four reading chapters.

**Eleştirmen: 7.00/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.1.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7 | s-desktop-consented.png pairs a strong two-line heading with a restrained numbered dossier; s-guide-reading.png carries the green rules and hierarchy into reading. d-03-scroll.png adds memorable oversized brand typography, while the related-card grid in r-02-mid.png remains conventional. |
| Usability | 7 | s-guide-reading.png clearly identifies the current chapter; final-verification.json verifies chapter focus and reading progress, post-consent skip activation and no serious accessibility violations. Mobile layouts remain readable, but report.json mobile.vitals.lcpMs is 3272 and m-01-hero.png shows consent obscuring the guide. |
| Creativity | 7 | s-desktop-consented.png turns legal codes 05746/15746 into a chapter-linked dossier, a subject-specific idea carried into the reading tracker in s-guide-reading.png. Conventional FAQ and related-card layouts in d-02-scroll.png and r-02-mid.png limit its reach. |
| Content | 7 | The hero identifies R&D/design support, specific law codes and article; s-guide-reading.png provides a dated source line and practical preparation checklist. Its advice remains broad: verify records, law number and reporting period, without a worked example or concrete documentary detail. |
| SemanticsSEO | 8 | audit.txt records zero FAILs for the crawled page; report.json desktop.h1 contains one descriptive heading and a page-specific title. Missing robots.txt and sitemap are explicit warnings. Evidence covers one page only. |
| Animations | 7 | h-01 pair visibly changes the pause-control treatment; h-02 pair adds background treatment and rotates the chevron. report.json hover.noHoverChange and colorOnly are empty; scrollFps is 59 desktop and 60 throttled mobile. final-verification.json verifies chapter/progress updates and a still reduced-motion scene. Page transition choreography is untested. |
| Accessibility | 8 | k-01 through k-04 show visible focus rings. final-verification.json supersedes earlier checks: post-consent skip is first and activates main, reducedMainHiddenText is empty and finalAccessibility passes with no serious violations. supplement.json records zero reduced-motion animations. report.json contrastNeedsReview is 44, an unresolved review count rather than confirmed failures. |
| WPO | 7 | audit.txt heaviest-page estimate is approximately 235 KB with 36 KB gzipped JS. report.json mobile CLS is 0 and scroll is 60 fps, with no loader; throttled mobile LCP 3272 ms exceeds the 2500 ms target despite the small transfer budget. |
| Responsive | 8 | m-01 through m-03 show deliberate single-column hierarchy and generous controls. s-mobile320-hero.png and s-mobile320-scene.png retain readable text and usable two-column chapter buttons at 320 px. report.json mobile has no overflow or small targets; supplement.json mobile320 has no overflow or small main text. |
| Metadata | 8 | audit.txt reports zero FAILs, including the metadata audit area, and report.json confirms the descriptive title 5746 SGK Teşvik / Segika. No metadata failure is evidenced. |

## Öncelikli bulgular

1. {"issue": "The dossier stops short of concrete instructional substance.", "evidence": "s-guide-reading.png offers general verification bullets; s-desktop-consented.png names the law and chapters but does not preview a practical outcome.", "change": "Add a compact worked period example within the existing chapters, with specific records to gather, the checks performed and a documented outcome; cite the relevant source alongside it."}
2. {"issue": "First-visit consent hides much of the signature guide on phones.", "evidence": "m-01-hero.png consent covers the chapter controls; m-02-scroll.png covers the related-content card. The consented 320 px frame confirms the underlying layout works.", "change": "Reduce the initial consent panel height by putting policy links and detailed explanatory text inside preference management while preserving equally clear accept and required-only controls."}
3. {"issue": "Throttled mobile reading starts beyond the performance target.", "evidence": "report.json mobile.vitals.lcpMs=3272 with h1#ap-title as the LCP element, despite an approximately 235 KB page in audit.txt.", "change": "Profile the heading paint dependency and prioritize its critical styles/font; remove any render delay on the heading and verify throttled LCP falls below 2500 ms."}
4. {"issue": "Discovery files are absent.", "evidence": "audit.txt warns no robots.txt and no sitemap.", "change": "Provide robots.txt and a sitemap listing canonical public pages."}

## Ölçülenler

Mobil LCP 3272 ms, CLS 0, FPS 60; masaüstü CLS 0.001. Çekim anında ciddi axe bulgusu 0. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.
