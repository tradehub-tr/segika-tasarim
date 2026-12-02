/* Ana sayfa araçları: rapor panosu (ECharts) ve paket fiyat hesaplayıcı.
   Rapor panosu "SEGİKA — Tasarım incelemesi" dosyasındaki (Downloads/SEGİKA-Tasarım.html, #raporlama) bölümden
   uyarlandı: tek veri seti, üç bağlı görünüm (özet, grafikler, tablo). Renkler sitenin --sg-* değişkenlerinden okunur,
   tema değişince grafikler yeniden çizilir. ECharts yalnız bölüm ekrana yaklaşınca yüklenir.
   Hesaplayıcı aynı dosyadaki senaryo aracından geliştirildi: varsayımsal "çalışan başına tutar" çarpımı yerine
   fiyatlandırma sayfasındaki gerçek paket fiyatlarını (assets/js/pricing.js ile aynı tablo) kullanır. */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const money = (v) => new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(v);
  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  // ---------- Rapor panosu ----------
  const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const monthlyTotals = [65000, 82000, 76000, 105000, 96000, 121000, 113000, 142000, 132000, 156000, 174820, 175000];
  const sites = ["Merkez", "Üretim", "Bölge"];
  const siteLabels = { Merkez: "Merkez işletme", Üretim: "Üretim tesisi", Bölge: "Bölge ofisi" };
  const records = monthlyTotals.flatMap((total, month) => {
    const center = month === 10 ? 94400 : Math.round(total * (0.51 + (month % 3) * 0.015));
    const production = month === 10 ? 54190 : Math.round(total * (0.32 - (month % 2) * 0.01));
    return [center, production, total - center - production].map((value, site) => ({
      month, site: sites[site], value,
      previous: Math.round(value * (0.77 + ((month + site) % 4) * 0.035)),
      potential: Math.round(value * (1.08 + (site % 2) * 0.035)),
    }));
  });
  const percentage = (cur, prev) => `${cur >= prev ? "+" : ""}${((cur / prev - 1) * 100).toLocaleString("tr-TR", { maximumFractionDigits: 1 })}%`;
  const sum = (rows, key) => rows.reduce((t, r) => t + r[key], 0);

  const ECHARTS_SRC = new URL("../vendor/echarts/echarts-5.5.1.min.js", document.currentScript ? document.currentScript.src : location.href).href;
  let echartsReady = null;
  const loadECharts = () => (echartsReady ||= new Promise((resolve) => {
    if (window.echarts) return resolve(window.echarts);
    const sc = document.createElement("script");
    sc.src = ECHARTS_SRC;
    sc.onload = () => resolve(window.echarts || null);
    sc.onerror = () => resolve(null);
    document.head.appendChild(sc);
  }));

  document.querySelectorAll("[data-analytics]").forEach((board) => {
    let period = "year", trend = null, share = null;
    const filter = board.querySelector(".workplace-filter");

    function palette() {
      return {
        text: css("--sg-muted") || "#b0c5b7",
        line: css("--sg-line") || "#344b3d",
        series: [css("--sg-action") || "#1ed760", css("--sg-control-line") || "#6b8876", "#d5b574"],
        tipBg: css("--sg-surface") || "#192820",
        tipFg: css("--sg-ink") || "#eff7f0",
      };
    }

    function render() {
      const start = { year: 0, half: 6, quarter: 9 }[period];
      const periodRows = records.filter((r) => r.month >= start);
      const chosen = periodRows.filter((r) => filter.value === "all" || r.site === filter.value);
      const total = sum(chosen, "value"), previous = sum(chosen, "previous");
      board.querySelector('[data-stat="total"]').textContent = money(total);
      board.querySelector('[data-stat="previous"]').textContent = money(previous);
      board.querySelector('[data-stat="change"]').textContent = percentage(total, previous);
      const siteData = sites.map((site) => {
        const rows = periodRows.filter((r) => r.site === site);
        return { name: siteLabels[site], site, value: sum(rows, "value"), previous: sum(rows, "previous") };
      });
      const shown = siteData.filter((r) => filter.value === "all" || r.site === filter.value);
      const cell = (t) => { const td = document.createElement("td"); td.textContent = t; return td; };
      const row = (head, cells) => { const tr = document.createElement("tr"); const th = document.createElement("th"); th.scope = "row"; th.textContent = head; tr.append(th, ...cells.map(cell)); return tr; };
      board.querySelector(".analytics-table tbody").replaceChildren(...shown.map((r) => row(r.name, [money(r.value), money(r.previous), percentage(r.value, r.previous)])));
      board.querySelector(".analytics-table tfoot").replaceChildren(row("Toplam", [money(total), money(previous), percentage(total, previous)]));
      const monthly = monthNames.slice(start).map((name, i) => {
        const rows = chosen.filter((r) => r.month === i + start);
        return [name, sum(rows, "value"), sum(rows, "previous"), sum(rows, "potential")];
      });
      board.querySelector(".monthly-table tbody").replaceChildren(...monthly.map((m) => row(m[0], m.slice(1).map(money))));
      board.querySelector(".trend-chart").setAttribute("aria-label", `${siteLabels[filter.value] || "Tüm iş yerleri"}, ${monthNames[start]}–Aralık 2026. Toplam ${money(total)}. Aylık tutarlar alttaki tabloda.`);
      board.querySelector(".share-chart").setAttribute("aria-label", siteData.map((r) => `${r.name}: ${money(r.value)}`).join(", "));
      board.querySelectorAll("[data-period]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.period === period)));
      board.querySelector(".reset-workplace").disabled = filter.value === "all";
      if (!trend || !share) return;
      const c = palette();
      const axis = { axisLine: { lineStyle: { color: c.line } }, axisTick: { show: false } };
      const tooltip = { confine: true, valueFormatter: money, backgroundColor: c.tipBg, borderColor: c.line, textStyle: { color: c.tipFg, fontSize: 12 } };
      trend.setOption({
        animation: !reduced.matches, animationDurationUpdate: 350,
        textStyle: { fontFamily: "Figtree, system-ui, sans-serif" },
        color: c.series,
        dataset: { source: [["Ay", "Hesaplanan", "Önceki yıl", "Potansiyel"], ...monthly] },
        tooltip: { trigger: "axis", ...tooltip },
        grid: { left: 10, right: 12, top: 35, bottom: 12, containLabel: true },
        xAxis: { type: "category", ...axis, axisLabel: { color: c.text, fontSize: 11, formatter: (v) => v.slice(0, 3) } },
        yAxis: { type: "value", name: "bin TL", nameTextStyle: { color: c.text, fontSize: 10 }, ...axis, axisLabel: { color: c.text, fontSize: 10, formatter: (v) => Math.round(v / 1000) }, splitLine: { lineStyle: { color: c.line } } },
        series: [
          { type: "bar", barMaxWidth: 18, encode: { x: "Ay", y: "Hesaplanan" }, itemStyle: { borderRadius: [3, 3, 0, 0] } },
          { type: "bar", barMaxWidth: 18, encode: { x: "Ay", y: "Önceki yıl" }, itemStyle: { borderRadius: [3, 3, 0, 0] } },
          { type: "line", encode: { x: "Ay", y: "Potansiyel" }, symbol: "circle", symbolSize: 5, lineStyle: { width: 2 } },
        ],
      }, true);
      share.setOption({
        animation: !reduced.matches, animationDurationUpdate: 350,
        textStyle: { fontFamily: "Figtree, system-ui, sans-serif" },
        color: c.series,
        tooltip: { trigger: "item", ...tooltip },
        series: [{ type: "pie", radius: ["48%", "70%"], center: ["50%", "43%"], label: { show: false }, emphasis: { scale: true, label: { show: false } },
          itemStyle: { borderColor: css("--sg-surface") || "#192820", borderWidth: 2 },
          data: siteData.map((r) => ({ ...r, itemStyle: { opacity: filter.value === "all" || filter.value === r.site ? 1 : 0.22 } })) }],
        legend: { bottom: 0, left: "center", textStyle: { color: c.text, fontSize: 11 }, itemWidth: 9, itemHeight: 9, selectedMode: false },
      }, true);
    }

    board.querySelectorAll("[data-period]").forEach((b) => b.addEventListener("click", () => { period = b.dataset.period; render(); }));
    filter.addEventListener("change", render);
    board.querySelector(".reset-workplace").addEventListener("click", () => { filter.value = "all"; render(); });
    render();

    const start = async () => {
      const echarts = await loadECharts();
      if (!echarts) return;
      trend = echarts.init(board.querySelector(".trend-chart"), null, { renderer: "svg" });
      share = echarts.init(board.querySelector(".share-chart"), null, { renderer: "svg" });
      share.on("click", (p) => { filter.value = filter.value === p.data.site ? "all" : p.data.site; render(); });
      board.classList.add("has-charts");
      render();
      addEventListener("resize", () => { trend.resize(); share.resize(); });
      // Tema değişince renkleri yeniden oku.
      new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      reduced.addEventListener("change", render);
    };
    /* ECharts 1 MB (327 KB gz). Kısıtlı bir telefonda (4x CPU, yavaş 4G)
       indirip ayrıştırması ölçümle ~15 saniye sürüyordu; o süre boyunca
       ekranda efsanesi basılı ama boş bir grafik kutusu duruyor, kırık
       görünüyordu. Dar ekranda kütüphane hiç indirilmez; aynı veri zaten
       sayfadaki tablolarda. Geniş ekranda grafik eskisi gibi, görünür alana
       yaklaşınca yüklenir.
       Paneli gizleyen kural CSS'te aynı eşikle duruyor: gizlemeyi JS yaparsa
       panel ilk boyamadan sonra kaybolur ve 500px'lik bir kayma doğar. */
    const wide = matchMedia("(min-width: 641px)");
    let mounted = false;

    function mount() {
      if (mounted || !wide.matches) return;
      mounted = true;
      new IntersectionObserver((entries, io) => { if (entries.some((e) => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: "400px 0px" }).observe(board);
    }

    wide.addEventListener("change", mount);
    mount();
  });

  // ---------- Paket fiyat hesaplayıcı ----------
  const STEPS = [25, 50, 100, 200, 300, 400, 500];
  const PRICES = {
    o: [1600, 2550, 4150, 6250, 8200, 9200, 10150],
    t: [1850, 3000, 4800, 7300, 9600, 10750, 11850],
    to: [2600, 4250, 6850, 10400, 13650, 15300, 16900],
  };
  const NAMES = { o: "SGK Otomasyon", t: "SGK Teşvik", to: "SGK Teşvik ve Otomasyon" };
  document.querySelectorAll("[data-calculator]").forEach((calc) => {
    const range = calc.querySelector('input[type="range"]');
    const out = calc.querySelector(".employee-output");
    const cta = calc.querySelector(".home-calc-cta");
    function render() {
      const n = Number(range.value);
      const pkg = calc.querySelector('input[name="calc-package"]:checked').value;
      range.style.setProperty("--range-position", `${((n - Number(range.min)) / (Number(range.max) - Number(range.min))) * 100}%`);
      const over = n > 500;
      out.textContent = over ? "500+" : n.toLocaleString("tr-TR");
      range.setAttribute("aria-valuetext", over ? "500'den fazla çalışan" : `${n} çalışan`);
      const i = STEPS.findIndex((s) => n <= s);
      const lo = i > 0 ? STEPS[i - 1] + 1 : 1;
      calc.querySelector("[data-calc-tier]").textContent = over ? "500’den fazla çalışan" : `${lo}–${STEPS[i]} çalışan aralığı`;
      calc.classList.toggle("is-custom", over);
      if (over) {
        calc.querySelector("[data-calc-month]").textContent = "Özel teklif";
        calc.querySelector("[data-calc-formula]").textContent = `${NAMES[pkg]} · çalışan sayınıza göre fiyatlandırılır`;
        calc.querySelector("[data-calc-year]").textContent = "—";
        calc.querySelector("[data-calc-each]").textContent = "—";
        calc.querySelector("[data-calc-compare]").replaceChildren();
        cta.textContent = "Özel teklif alın";
        return;
      }
      const price = PRICES[pkg][i];
      calc.querySelector("[data-calc-month]").textContent = money(price);
      calc.querySelector("[data-calc-formula]").textContent = `${NAMES[pkg]} · aylık`;
      calc.querySelector("[data-calc-year]").textContent = money(price * 12);
      calc.querySelector("[data-calc-each]").textContent = money(Math.round(price / n));
      calc.querySelector("[data-calc-compare]").replaceChildren(...Object.keys(PRICES).map((k) => {
        const div = document.createElement("div");
        if (k === pkg) div.className = "is-on";
        const a = document.createElement("span"); a.textContent = NAMES[k];
        const b = document.createElement("strong"); b.textContent = `${money(PRICES[k][i])} / ay`;
        div.append(a, b);
        return div;
      }));
      cta.textContent = "Bu paket için bilgi alın";
    }
    range.addEventListener("input", render);
    calc.querySelectorAll('input[name="calc-package"]').forEach((r) => r.addEventListener("change", render));
    // Teklif formunda seçili paket ve çalışan aralığı hazır gelsin.
    cta.addEventListener("click", () => {
      const pkg = calc.querySelector('input[name="calc-package"]:checked').value;
      const n = Number(range.value);
      // Footer bilgi formunun e-posta taslağına seçim not olarak eklenir.
      const nl = document.querySelector("#teklif .nl-form");
      if (nl) nl.dataset.note = `İlgilendiğim paket: ${NAMES[pkg]}, ${n > 500 ? "500'den fazla" : n} çalışan.`;
      const selPkg = document.getElementById("teklif-paket"), selEmp = document.getElementById("teklif-calisan");
      if (selPkg) { selPkg.value = NAMES[pkg]; selPkg.dispatchEvent(new Event("change", { bubbles: true })); }
      if (selEmp) { selEmp.value = n <= 25 ? "1–25" : n <= 100 ? "26–100" : n <= 500 ? "101–500" : "500'den fazla"; selEmp.dispatchEvent(new Event("change", { bubbles: true })); }
    });
    render();
  });
})();

/* İşlem hacmi: büyük rakamlar ekrana girince basamak basamak dönerek yerine oturur (number-flow, fiyat sayfasıyla
   aynı). Gerçek değer HTML'de yazılıdır; JS yoksa, azaltılmış harekette ya da number-flow yüklenemezse olduğu gibi kalır. */
(() => {
  const box = document.querySelector("[data-volume]");
  if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const run = () => {
    if (!window.customElements || !customElements.get("number-flow")) return;
    box.querySelectorAll(".home-volume-n").forEach((el, i) => {
      const to = Number(el.dataset.to), dec = Number(el.dataset.dec || 0);
      const nf = document.createElement("number-flow");
      nf.locales = "tr-TR";
      nf.format = { minimumFractionDigits: dec, maximumFractionDigits: dec };
      nf.transformTiming = { duration: 1100, easing: "cubic-bezier(.16, 1, .3, 1)" };
      nf.spinTiming = { duration: 1100, easing: "cubic-bezier(.16, 1, .3, 1)" };
      nf.opacityTiming = { duration: 400, easing: "ease-out" };
      nf.animated = false;
      nf.update(0);
      nf.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.className = "sr-only";
      label.textContent = el.textContent;
      el.textContent = "";
      el.append(label, nf);
      setTimeout(() => { nf.animated = true; nf.update(to); }, 120 + i * 90);
    });
    box.classList.add("is-counted");
  };
  new IntersectionObserver((entries, io) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    customElements.whenDefined ? customElements.whenDefined("number-flow").then(run) : run();
  }, { threshold: 0.4 }).observe(box);
})();
