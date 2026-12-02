/* Ürün sayfası grafikleri.

   Sözleşme ana sayfadaki assets/js/home-tools.js ile aynıdır: yerel ECharts, SVG renderer,
   renkler --sg-* değişkenlerinden okunur, tema değişince yeniden çizilir, kütüphane yalnız
   bölüm ekrana yaklaşınca yüklenir.

   Fark: veri JavaScript'te tutulmaz. Her grafiğin kaynağı sayfadaki gerçek <table>'dır.
   Tablo HTML'de açık gelir; grafik çizilince JS onu <details> içine katlar. Böylece
   JavaScript çalışmasa da, ECharts yüklenemese de veri okunabilir kalır (DESIGN.md Bölüm 7). */
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const num = (s) => Number(String(s).replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, "")) || 0;

  const SRC = new URL("../vendor/echarts/echarts-5.5.1.min.js",
    document.currentScript ? document.currentScript.src : location.href).href;
  let ready = null;
  const load = () => (ready ||= new Promise((resolve) => {
    if (window.echarts) return resolve(window.echarts);
    const sc = document.createElement("script");
    sc.src = SRC;
    sc.onload = () => resolve(window.echarts || null);
    sc.onerror = () => resolve(null);
    document.head.appendChild(sc);
  }));

  const palette = () => ({
    text: css("--sg-muted") || "#b0c5b7",
    ink: css("--sg-ink") || "#eff7f0",
    line: css("--sg-line") || "#344b3d",
    surface: css("--sg-surface") || "#192820",
    /* Kategorik seri renkleri. Ana sayfanın rapor panosuyla aynı ilk üç renk;
       dördüncü renk --sg-accent değil derin teal, çünkü accent de yeşil ve
       halka grafikte birinci dilimin yanına düşünce ayırt edilemiyor. */
    series: [
      css("--sg-action") || "#1ed760",
      css("--sg-control-line") || "#6b8876",
      "#d5b574",
      "#2f6f8f",
    ],
  });

  /* Tabloyu oku: ilk sütun kategori, kalan sütunlar seri. */
  function readTable(table) {
    const head = [...table.tHead.rows[0].cells].map((c) => c.textContent.trim());
    const rows = [...table.tBodies[0].rows].map((tr) => {
      const cells = [...tr.cells].map((c) => c.textContent.trim());
      return { label: cells[0], values: cells.slice(1).map(num) };
    });
    return { series: head.slice(1), categories: rows.map((r) => r.label), rows };
  }

  function option(kind, data, c, unit) {
    const base = {
      animation: !reduced.matches,
      animationDuration: 420,
      textStyle: { fontFamily: css("--fb") || "Figtree, system-ui, sans-serif" },
      tooltip: {
        trigger: kind === "donut" ? "item" : "axis",
        backgroundColor: c.surface,
        borderColor: c.line,
        textStyle: { color: c.ink, fontSize: 12 },
        valueFormatter: (v) => v.toLocaleString("tr-TR") + (unit ? " " + unit : ""),
      },
      legend: {
        bottom: 0, left: "center", itemWidth: 9, itemHeight: 9,
        textStyle: { color: c.text, fontSize: 11 },
      },
    };
    if (kind === "donut") {
      return {
        ...base,
        tooltip: { ...base.tooltip, trigger: "item" },
        series: [{
          type: "pie", radius: ["58%", "82%"], center: ["50%", "44%"],
          avoidLabelOverlap: true, label: { show: false }, labelLine: { show: false },
          itemStyle: { borderColor: c.surface, borderWidth: 2 },
          data: data.rows.map((r, i) => ({
            name: r.label, value: r.values[0],
            itemStyle: { color: c.series[i % c.series.length] },
          })),
        }],
      };
    }
    return {
      ...base,
      grid: { left: 8, right: 8, top: 14, bottom: 34, containLabel: true },
      xAxis: {
        type: "category", data: data.categories,
        axisLabel: { color: c.text, fontSize: 11 },
        axisLine: { lineStyle: { color: c.line } },
        axisTick: { show: false },
      },
      yAxis: {
        type: "value",
        axisLabel: { color: c.text, fontSize: 11, formatter: (v) => v.toLocaleString("tr-TR") },
        splitLine: { lineStyle: { color: c.line, opacity: .55 } },
      },
      series: data.series.map((name, i) => ({
        name, type: "bar",
        stack: kind === "stacked" ? "t" : undefined,
        barMaxWidth: 26,
        itemStyle: {
          color: c.series[i % c.series.length],
          borderRadius: kind === "stacked" ? 0 : [3, 3, 0, 0],
        },
        data: data.rows.map((r) => r.values[i]),
      })),
    };
  }

  document.querySelectorAll("[data-chart]").forEach((fig) => {
    const table = fig.querySelector("table");
    const host = fig.querySelector(".bp-chart-canvas");
    const details = fig.querySelector("details");
    if (!table || !host) return;
    const kind = fig.dataset.chart;
    const unit = fig.dataset.unit || "";
    let chart = null;

    const draw = () => chart && chart.setOption(option(kind, readTable(table), palette(), unit), true);

    /* Yer ayırma, grafiğin yüklenmesini BEKLEMEZ. Önce tablo katlanır ve tuval
       yüksekliği ayrılır; ECharts sonra bu hazır kutuya çizer. Önceden tablo açık
       durup grafik gelince kapandığı için sayfa zıplıyordu (CLS 0,064).
       Kütüphane yüklenemezse adım geri alınır, tablo yeniden açılır. */
    fig.classList.add("has-chart");
    if (details) details.open = false;

    const start = async () => {
      const echarts = await load();
      if (!echarts) {                           // yüklenemedi: tabloyu geri aç
        fig.classList.remove("has-chart");
        if (details) details.open = true;
        return;
      }
      chart = echarts.init(host, null, { renderer: "svg" });
      draw();
      addEventListener("resize", () => chart.resize());
      new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      reduced.addEventListener("change", draw);
    };

    new IntersectionObserver((entries, io) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); start(); }
    }, { rootMargin: "400px 0px" }).observe(fig);
  });
})();
