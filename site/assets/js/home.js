(() => {
  const form = document.getElementById("home-offer-form");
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
