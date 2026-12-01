const { chromium } = require('/Users/ahmet/Desktop/segika-tasarim/node_modules/playwright');
const root = 'http://127.0.0.1:8765/';
(async () => {
  const b = await chromium.launch();
  const out = {};
  for (const w of (process.argv[2] || '1440,1280,1100,1061').split(',').map(Number)) {
    const p = await b.newPage({ viewport: { width: w, height: 950 }, reducedMotion: 'reduce' });
    await p.goto(root); await p.waitForTimeout(300);
    for (const id of ['mm-program', 'mm-rehber', 'mm-danismanlik']) {
      await p.hover(`[aria-controls="${id}"]`); await p.waitForTimeout(450);
      out[`${w}/${id}`] = await p.evaluate((id) => {
        const r = (e) => e.getBoundingClientRect();
        const P = document.getElementById(id), pr = r(P);
        const res = { open: P.classList.contains('is-open'), panel: [Math.round(pr.left), Math.round(pr.right), Math.round(pr.width), Math.round(pr.height)], vw: innerWidth, overflowRight: Math.round(pr.right - innerWidth), overflowLeft: Math.round(-pr.left) };
        const list = P.querySelector('.mm-solo, .mm-strip');
        if (list) {
          const lr = r(list), cs = getComputedStyle(list);
          const lis = [...list.children].map((li) => { const a = li.querySelector('.mm-row'), ic = li.querySelector('.mm-ic'), nm = li.querySelector('.mm-name'); const ar = r(a), icr = r(ic), nr = r(nm);
            return { w: +r(li).width.toFixed(1), h: +ar.height.toFixed(1), icL: +(icr.left - pr.left).toFixed(1), icT: +(icr.top - ar.top).toFixed(1), icB: +(ar.bottom - icr.bottom).toFixed(1), gapIcText: +(nr.left - icr.right).toFixed(1), rowR: +(pr.right - ar.right).toFixed(1), top: +(ar.top - pr.top).toFixed(1), bottom: +(pr.bottom - ar.bottom).toFixed(1), lines: Math.round(nr.height / parseFloat(getComputedStyle(nm).lineHeight)) }; });
          res.list = { cls: list.className, padding: cs.padding, insetTop: +(r(list.firstElementChild).top - lr.top).toFixed(1), insetBottom: +(lr.bottom - r(list.lastElementChild).bottom).toFixed(1), items: lis };
        }
        const rows = [...P.querySelectorAll('.mm-cols .mm-row')].map((a) => { const ar = r(a), icr = r(a.querySelector('.mm-ic')), nr = r(a.querySelector('.mm-name')); return [+ar.height.toFixed(1), +(nr.left - icr.right).toFixed(1)]; });
        if (rows.length) res.colRows = { n: rows.length, heights: [...new Set(rows.map((x) => x[0]))], gaps: [...new Set(rows.map((x) => x[1]))] };
        const cols = [...P.querySelectorAll('.mm-col')].map((c) => { const cr = r(c), first = r(c.querySelector('.mm-row .mm-ic')); return { w: Math.round(cr.width), icL: +(first.left - cr.left).toFixed(1) }; });
        if (cols.length) res.cols = cols;
        const bg = document.querySelector('.mm-bg'); const br = r(bg); res.bgMatch = [Math.round(br.width - pr.width), Math.round(br.height - pr.height)];
        return res;
      }, id);
    }
    await p.close();
  }
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
