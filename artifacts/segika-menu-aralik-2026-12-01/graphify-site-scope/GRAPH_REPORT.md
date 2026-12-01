# Graph Report - site  (2026-12-01)

## Corpus Check
- 8 files · ~31,940 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: .css 11, (none) 1, .webmanifest 1)

## Summary
- 52 nodes · 74 edges · 10 communities (4 shown, 6 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1923a7d9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- home.js
- init
- number-flow.min.js
- addNewAndUpdateExisting
- cookieconsent.umd.js
- pricing.js
- support.js
- addChar

## God Nodes (most connected - your core abstractions)
1. `init()` - 8 edges
2. `show()` - 5 edges
3. `reset()` - 5 edges
4. `highlight()` - 5 edges
5. `update()` - 5 edges
6. `addNewAndUpdateExisting()` - 5 edges
7. `setup()` - 4 edges
8. `countTo()` - 3 edges
9. `print()` - 3 edges
10. `step()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `addNewAndUpdateExisting()` --calls--> `addChar()`  [EXTRACTED]
  site/assets/vendor/number-flow/number-flow.min.js → site/assets/vendor/number-flow/number-flow.min.js  _Bridges community 7 → community 3_

## Import Cycles
- None detected.

## Communities (10 total, 6 thin omitted)

### Community 0 - "home.js"
Cohesion: 0.32
Nodes (8): countTo(), print(), reset(), schedule(), setup(), show(), startCount(), step()

### Community 1 - "init"
Cohesion: 0.33
Nodes (8): footer(), header(), init(), close(), highlight(), open(), place(), megaPanel()

### Community 2 - "number-flow.min.js"
Cohesion: 0.27
Nodes (4): data(), didUpdate(), getDelta(), willUpdate()

### Community 3 - "addNewAndUpdateExisting"
Cohesion: 0.40
Nodes (6): addNewAndUpdateExisting(), pop(), Q(), rt(), unpop(), update()

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `update()` connect `addNewAndUpdateExisting` to `number-flow.min.js`?**
  _High betweenness centrality (0.002) - this node is a cross-community bridge._