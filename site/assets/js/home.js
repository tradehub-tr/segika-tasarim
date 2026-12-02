(() => {
  const form = document.getElementById("home-offer-form");
  if (!form) return; // Teklif formu ana sayfadan kaldırıldı (1 Aralık 2026); teklif bağlantıları footer bilgi formuna gider.
  const ready = document.getElementById("home-offer-ready");
  const name = document.getElementById("teklif-ad");
  const phone = document.getElementById("teklif-tel");
  const mailLink = document.getElementById("home-offer-mail");
  const fields = [...form.querySelectorAll("[required]")];

  function valid(field) {
    if (field === phone) {
      const value = phone.value.trim();
      return /^[\d +()\-]+$/.test(value) && value.replace(/\D/g, "").length >= 10;
    }
    return field.validity.valid && (field !== name || name.value.trim() !== "");
  }

  function setError(field, invalid) {
    const message = document.getElementById(field.dataset.error);
    if (invalid) {
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", message.id);
    } else {
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }
    message.hidden = !invalid;
  }

  fields.forEach((field) => {
    const event = field.type === "checkbox" ? "change" : "input";
    field.addEventListener(event, () => {
      if (field.hasAttribute("aria-invalid")) setError(field, !valid(field));
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid;
    for (const field of fields) {
      const invalid = !valid(field);
      setError(field, invalid);
      if (invalid && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const lines = ["Merhaba,", "", "Segika için teklif almak istiyorum.", ""];
    for (const field of form.querySelectorAll("[data-label]")) {
      const value = field.value.replace(/[\r\n]+/g, " ").trim();
      if (value) lines.push(field.dataset.label + ": " + value);
    }
    lines.push("", "Aydınlatma metnini okudum ve teklif talebim için iletişimi kabul ediyorum.");
    mailLink.href = "mailto:sgk@turksab.com?subject=" + encodeURIComponent("Segika teklif talebi")
      + "&body=" + encodeURIComponent(lines.join("\r\n"));
    form.hidden = true;
    ready.hidden = false;
    document.getElementById("home-offer-ready-title").focus();
  });

  document.getElementById("home-offer-edit").addEventListener("click", () => {
    ready.hidden = true;
    mailLink.href = "mailto:sgk@turksab.com";
    form.hidden = false;
    name.focus();
  });

  form.noValidate = true;
  form.hidden = false;
  form.previousElementSibling.hidden = true;

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href="#teklif"], a[href="#moduller"], a[href="#main"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const target = document.getElementById(link.hash.slice(1));
    // Let the link update the fragment and scroll. Then move keyboard and AT focus to the destination.
    requestAnimationFrame(() => target.focus({ preventScroll: true }));
  });
})();

(() => {
  const strip = document.querySelector(".home-integrations");
  const track = strip.querySelector(".home-integrations-track");
  const toggle = strip.querySelector(".home-integrations-toggle");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const copy = track.firstElementChild.cloneNode(true);
  copy.classList.add("home-integrations-copy");
  copy.setAttribute("aria-hidden", "true");
  copy.inert = true;
  track.append(copy);

  /* is-looping artık HTML'de duruyor (düzen kaymasını önlemek için) ve hareket
     koşulunu CSS'teki media query yönetiyor; burada yalnız duraklat düğmesinin
     görünürlüğü ayarlanır. */
  function syncMotion() {
    toggle.hidden = motion.matches;
  }

  toggle.addEventListener("click", () => {
    const paused = strip.classList.toggle("is-paused");
    toggle.textContent = paused ? "Akışı sürdür" : "Akışı duraklat";
  });
  motion.addEventListener("change", syncMotion);
  syncMotion();
})();

(() => {
  // Hero dökümü: satırlar sırayla basılır, teşvik toplamı birikir, sonra kâğıt yenilenir.
  const figure = document.querySelector(".home-print");
  if (!figure) return;
  const list = figure.querySelector(".home-print-rows");
  const rows = [...list.children];
  const toggle = figure.querySelector(".home-print-toggle");
  const totalEl = figure.querySelector("[data-print-total]");
  const workersEl = figure.querySelector("[data-print-workers]");
  const totalBox = totalEl.parentElement;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const money = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const finalTotal = rows.reduce((sum, row) => sum + Number(row.dataset.amount || 0), 0);
  const finalWorkers = rows.reduce((sum, row) => sum + Number(row.dataset.workers || 0), 0);
  const STEP = 1700, HOLD = 3600;
  const windowEl = figure.querySelector(".home-print-window");
  function startCount() {
    rows[0].classList.add("is-printed");
    const fit = Math.round(windowEl.clientHeight / (rows[0].offsetHeight || 1));
    rows[0].classList.remove("is-printed");
    return Math.min(rows.length - 1, Math.max(1, fit - 1));
  }

  let index = 0, total = 0, workers = 0, timer = 0, paused = false, visible = true, tick = 0;

  function show(value, count) {
    totalEl.textContent = money.format(value);
    workersEl.textContent = String(count);
  }

  function countTo(target) {
    cancelAnimationFrame(tick);
    const from = total, start = performance.now(), duration = 650;
    total = target;
    totalBox.classList.add("is-ticking");
    const frame = (now) => {
      const t = Math.min(1, (now - start) / duration);
      show(from + (target - from) * (1 - Math.pow(1 - t, 3)), workers);
      if (t < 1) tick = requestAnimationFrame(frame);
      else totalBox.classList.remove("is-ticking");
    };
    tick = requestAnimationFrame(frame);
  }

  function print(row, animate) {
    const before = list.getBoundingClientRect().height;
    row.classList.add("is-printed");
    row.classList.toggle("is-new", animate);
    if (animate) {
      const shift = list.getBoundingClientRect().height - before;
      list.animate([{ transform: `translateY(${shift}px)` }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
    if (row.dataset.amount) {
      workers += Number(row.dataset.workers || 0);
      if (animate) countTo(total + Number(row.dataset.amount)); else { total += Number(row.dataset.amount); show(total, workers); }
    }
  }

  function reset() {
    const start = startCount();
    rows.forEach((row) => row.classList.remove("is-printed", "is-new"));
    list.classList.remove("is-cleared");
    index = 0; total = 0; workers = 0;
    while (index < start) print(rows[index++], false);
    show(total, workers);
  }

  function step() {
    timer = 0;
    if (paused || !visible || motion.matches) return;
    if (index < rows.length) {
      print(rows[index++], true);
      timer = setTimeout(step, index < rows.length ? STEP : HOLD);
    } else {
      list.classList.add("is-cleared");
      timer = setTimeout(() => { reset(); timer = setTimeout(step, STEP); }, 600);
    }
  }

  function schedule() {
    clearTimeout(timer);
    timer = paused || !visible || motion.matches ? 0 : setTimeout(step, STEP);
  }

  function setup() {
    clearTimeout(timer);
    cancelAnimationFrame(tick);
    if (motion.matches) {
      figure.classList.remove("is-printing");
      rows.forEach((row) => row.classList.add("is-printed"));
      list.classList.remove("is-cleared");
      total = finalTotal; workers = finalWorkers;
      show(total, workers);
      toggle.hidden = true;
      return;
    }
    figure.classList.add("is-printing");
    toggle.hidden = false;
    reset();
    schedule();
  }

  toggle.addEventListener("click", () => {
    paused = !paused;
    toggle.textContent = paused ? "Dökümü sürdür" : "Dökümü duraklat";
    schedule();
  });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && !document.hidden; schedule(); }).observe(figure);
  document.addEventListener("visibilitychange", () => { visible = !document.hidden; schedule(); });
  motion.addEventListener("change", setup);
  setup();
})();
