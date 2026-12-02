# SGK Teşvik Hesaplama — jury değerlendirmesi

1 Aralık 2026. Tek sayfalık bağımsız kör değerlendirme. Awwwards ile bağlantılı değildir; puanlar tahmindir. Eleştirmen kodu, tasarım notlarını ve önceki puanları görmedi.

**Algılanan fikir:** Segika explains SGK incentive calculation as a controlled transfer–review–result workflow, pairing a sample software screen with an animated payroll ledger.

**Eleştirmen: 7.35/10.** Ağırlıklar .4 Design + .3 Usability + .2 Creativity + .1 Content.
**Jüri tahmini: yaklaşık 8.4.** Skill'in yalnızca iki ödüllü örnekte ölçülmüş +1.1 farkı. Site of the Day aralığında bir tahmin; resmî sonuç ya da ödül beklentisi değildir. Developer alanlarına fark uygulanmadı.

| Alan | Puan | Kanıt |
|---|---:|---|
| Design | 7.5 | s-desktop-consented.png has a controlled dark-green palette, clear two-column hierarchy and readable software illustration; s-reduced-scene.png gives the workflow a memorable perforated ledger composition. m-01-hero.png and m-02-scroll.png show the consent panel occupying much of the lower screen. Related cards in r-02-mid.png are consistent but repetitive. |
| Usability | 7 | s-desktop-consented.png makes the task and offer CTA immediately clear; s-mobile320-scene.png preserves legible steps and selected-state feedback. supplement.normal.manualSelectionPaused=true demonstrates manual control. Keyboard focus is visible in k-01 through k-04, but keyboard.skipLinkFirst=false and axe reports a serious accessible-name mismatch on three stage controls. Mobile LCP is 3304 ms. |
| Creativity | 7.5 | s-scene-stage0.png and s-scene-stage2.png connect perforated payroll paper, row highlights and a stamped shared workspace to the page's subject. This is a coherent subject-specific idea, though the hero's laptop and surrounding card/FAQ structures remain familiar SaaS patterns. |
| Content | 7.5 | s-desktop-consented.png distinguishes previous-period data, current-month changes and missing-day checks; s-reduced-scene.png clearly labels the scene as representative and nontransactional. r-02-mid.png names integrations and describes reporting/simulation roles. The ledger itself stays schematic: it shows process headings without a concrete example of an input discrepancy and resulting calculation. |
| SemanticsSEO | 7 | audit.txt reports 0 FAIL and a one-page crawl, with missing robots.txt and sitemap warnings. report.desktop.h1 contains one descriptive H1 and desktop.title is page-specific. The supplied summary does not expose individual canonical/structured-data/404 checks, so their completeness is unverified. |
| Animations | 7 | s-scene-stage0.png, s-scene-transition.png and s-scene-stage2.png show row emphasis and selected controls changing; supplement.normal.animationsDuringTransition=6, manualSelectionPaused=true. h-02 adds a full pill background and arrow rotation; h-01 shows a small opacity response. hover.noHoverChange and colorOnly are empty for the two sampled targets. Mobile scroll FPS=57 with worstFrameMs=150; continuous page transitions and primary hero CTA hover are untested. Stills do not establish motion feel. |
| Accessibility | 5 | report.a11y has one serious rule violation affecting all three data-ax-step buttons: label-content-name-mismatch. keyboard.skipLinkFirst=false; all four captured consent focus stops are visible and no invisible focus is reported, but keyboard sampling remains within consent controls. reduced.moving=false and supplement.reduced.animations=0; s-reduced-scene.png retains readable workflow and selection. reduced.hiddenText=52 is an unresolved report flag, not proof that all 52 items are improperly hidden. |
| WPO | 7 | audit.txt gives approximately 235 KB total and 36 KB gzipped JS, comfortably below size limits. mobile.vitals.cls=0 and no loader are positives; throttled mobile LCP=3304 ms misses the 2500 ms target. mobile.scrollFps=57 and worstFrameMs=150 show measured frame stalls. Desktop LCP=1736 ms. |
| Responsive | 8 | m-01-hero.png stacks headline, CTA and preview; s-mobile320-hero.png remains legible at 320 px. s-mobile320-scene.png reflows the ledger while keeping all three stage controls visible. Both report.mobile.overflowX=false and supplement.mobile320.overflow=false; mobile.smallTargets=[] and mobile320.smallMainText=[]. Consent is large but its actions fit. |
| Metadata | 7 | audit.txt records 0 FAIL; report.desktop.title and mobile.title agree on the specific SGK Teşvik Hesaplama title. The supplied audit summary does not enumerate OG image loading, Twitter metadata or favicon checks, so the complete 8-point metadata standard is not independently demonstrated. |

## Öncelikli bulgular

1. {"issue": "Stage controls fail visible-label/accessibility-name agreement.", "evidence": "report.a11y: label-content-name-mismatch on button[data-ax-step=\"0\"], [\"1\"], [\"2\"].", "change": "Include the visible step number and Turkish step label verbatim in each accessible name, preserving the existing selected-state announcement; rerun axe."}
2. {"issue": "Keyboard users cannot bypass repeated navigation.", "evidence": "report.keyboard.skipLinkFirst=false; captured keyboard sequence begins inside consent.", "change": "Provide a first-focus skip-to-main link with a visible focused state, then capture keyboard traversal after consent dismissal through the hero and workflow controls."}
3. {"issue": "Throttled mobile reading starts later than the performance target.", "evidence": "report.mobile.vitals.lcpMs=3304, lcpElement=p.at-lead; audit.txt lists 123 KB of fonts.", "change": "Prioritize critical above-fold text and its required font, reduce unnecessary initial font requests, and remeasure on the same throttle until LCP is below 2500 ms."}
4. {"issue": "Consent consumes a large share of the phone viewport.", "evidence": "m-01-hero.png and m-02-scroll.png show the bottom panel covering the preview and related cards.", "change": "Tighten the mobile consent explanation and vertical padding while retaining all visible consent choices and legal links; verify the offer CTA and meaningful page content remain visible."}
5. {"issue": "Reduced-motion text coverage and primary interaction coverage remain unresolved.", "evidence": "report.reduced.hiddenText=52; hover.targets samples only announcement pause and submenu controls; no page-transition frames are supplied.", "change": "Inspect the 52 flagged text items to separate intentionally inactive panels from missing content; capture hero CTA and ledger-control hover/focus states and navigation transitions before claiming complete interaction coverage."}
6. {"issue": "The workflow explains stages without demonstrating a substantive calculation outcome.", "evidence": "s-scene-stage0.png and s-scene-stage2.png use generic row descriptions throughout.", "change": "Within the existing ledger, show one clearly marked illustrative missing-day/input discrepancy and how its reviewed result differs, keeping the representative/nontransactional disclosure."}
7. {"issue": "Crawl discovery files are absent.", "evidence": "audit.txt: no robots.txt and no sitemap.", "change": "Add a production robots.txt and sitemap with the canonical public page URL, then retain a detailed metadata/404 audit so successful checks can be verified."}

## Ölçülenler

Mobil LCP 3304 ms, CLS 0, FPS 57; masaüstü CLS 0.026. Çekim anında ciddi axe bulgusu 1. Yatay taşma False. Hover geri bildirimsiz hedef 0. Azaltılmış harekette hareket False; hiddenText 52 (kapalı menüler dahil tüm DOM). Loader None. Kanıt dizini: shots/.

Çekimler yerel sıkıştırmasız HTTP/headless ortamda paralel alındı; FPS ve WPO fiziksel cihaz/üretim benchmark'ı değildir. Ses ve hareketin hissi puanlanmadı. Düzeltme sırasında sonradan alınan final-verification.json, eski ölçümlerle farklı olduğunda son klavye/erişilebilirlik durumunu verir. İlk görüntülerdeki buton adları ve mobil iletişim örtüşmesi son testlerde düzeltildi; eleştirmenin sayıları değiştirilmedi.

## Önceki incelemeye göre fark

- Design: 7 → 7.5
- Usability: 7 → 7
- Creativity: 7 → 7.5
- Content: 7 → 7.5
