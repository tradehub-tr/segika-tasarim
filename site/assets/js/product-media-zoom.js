(() => {
  "use strict";

  const dialog = document.createElement("dialog");
  if (typeof dialog.showModal !== "function") return;

  dialog.className = "sg-device-dialog";
  dialog.setAttribute("aria-label", "Uygulama ekranı önizlemesi");
  dialog.innerHTML = `
    <button type="button" class="sg-device-dialog-close" aria-label="Kapat" autofocus>×</button>
    <div class="sg-device sg-device--laptop">
      <div class="sg-device-screen"></div>
    </div>`;

  let opener = null;
  const screen = dialog.querySelector(".sg-device-screen");
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    screen.replaceChildren();
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  });

  document.body.append(dialog);

  for (const trigger of document.querySelectorAll("a[data-device-zoom]")) {
    const image = trigger.querySelector("img");
    if (!image) continue;

    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      opener = trigger;
      trigger.focus({ preventScroll: true });
      const preview = image.cloneNode();
      preview.loading = "eager";
      screen.replaceChildren(preview);
      dialog.showModal();
    });
  }
})();
