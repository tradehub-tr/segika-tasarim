# Graph Report - segika-github-1m9203mv  (2026-11-30)

## Corpus Check
- 13 files · ~47,457 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: .css 11, (none) 2, .sha256 1)

## Summary
- 88 nodes · 118 edges · 13 communities (7 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b5394f45`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- number-flow.min.js
- browser-audit.cjs
- Segika tasarım ve uygulama rehberi
- Segika yeşil site incelemesi
- dismiss
- init
- cookieconsent.umd.js
- pricing.js
- support.js
- audit

## God Nodes (most connected - your core abstractions)
1. `Segika tasarım ve uygulama rehberi` - 10 edges
2. `launchPage()` - 8 edges
3. `dismiss()` - 8 edges
4. `flows()` - 7 edges
5. `update()` - 5 edges
6. `addNewAndUpdateExisting()` - 5 edges
7. `assert` - 5 edges
8. `audit()` - 5 edges
9. `legacyLead()` - 5 edges
10. `quoteNavigation()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `audit()` --calls--> `launchPage()`  [EXTRACTED]
  tests/browser-audit.cjs → tests/browser-audit.cjs  _Bridges community 4 → community 10_

## Import Cycles
- None detected.

## Communities (13 total, 6 thin omitted)

### Community 0 - "number-flow.min.js"
Cohesion: 0.18
Nodes (12): addChar(), addNewAndUpdateExisting(), constructor(), data(), didUpdate(), getDelta(), pop(), Q() (+4 more)

### Community 1 - "browser-audit.cjs"
Cohesion: 0.12
Nodes (11): axe, { chromium }, fs, output, params, path, { randomUUID }, routes (+3 more)

### Community 2 - "Segika tasarım ve uygulama rehberi"
Cohesion: 0.18
Nodes (11): 1. Amaç ve kapsam, 2. Görsel yön, 3. Ortak yeşil tasarım sistemi, 4. Yeni bileşenler için yerleşim ve görsel kurallar, 5. Ana sayfa, 6. Teklif formu, 7. Hareket, medya ve metin, 8. Sayfaları paralel geliştirme (+3 more)

### Community 3 - "Segika yeşil site incelemesi"
Cohesion: 0.20
Nodes (7): Bulgular ve düzeltmeler, Claude, Codex, Segika yeşil site incelemesi, Sürüm ve kanıt, Segika tanıtım sitesi, Yerel önizleme

### Community 4 - "dismiss"
Cohesion: 0.47
Nodes (10): assert, dismiss(), fallback404(), flows(), landingFormOverlays(), launchPage(), legacyLead(), legalPages() (+2 more)

### Community 5 - "init"
Cohesion: 0.60
Nodes (3): footer(), header(), init()

### Community 10 - "audit"
Cohesion: 0.67
Nodes (3): audit(), compactAxe(), readPageMetrics()

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Segika tasarım ve uygulama rehberi` connect `Segika tasarım ve uygulama rehberi` to `Segika yeşil site incelemesi`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `browser-audit.cjs` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._