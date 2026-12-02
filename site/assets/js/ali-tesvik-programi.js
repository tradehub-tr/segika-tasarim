/* Demo data is synthetic, independent of the sourced corporate statistics. */
(() => {
  'use strict';
  if (!document.body.matches('[data-page="ali-tesvik-programi"]')) return;
  const steps = [...document.querySelectorAll('[data-demo-step]')];
  const workplaces = {
    central: { name: 'Merkez işletme', groups: [12, 8, 4] },
    production: { name: 'Üretim işletmesi', groups: [24, 16, 8] },
    office: { name: 'Bölge ofisi', groups: [6, 4, 2] },
  };
  const status = document.querySelector('[data-demo-status]');
  const show = (step, focusTab = false) => {
    steps.forEach(tab => {
      const selected = tab.dataset.demoStep === step;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
      if (selected && focusTab) tab.focus({ preventScroll: true });
    });
    // aria-selected identifies tab changes; avoid a duplicate live announcement.
  };
  steps.forEach((tab, index) => {
    tab.addEventListener('click', () => show(tab.dataset.demoStep));
    tab.addEventListener('keydown', e => {
      let next;
      if (e.key === 'ArrowRight') next = (index + 1) % steps.length;
      if (e.key === 'ArrowLeft') next = (index + steps.length - 1) % steps.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = steps.length - 1;
      if (next !== undefined) { e.preventDefault(); show(steps[next].dataset.demoStep, true); }
    });
  });
  document.querySelectorAll('[data-demo-next]').forEach(button => button.addEventListener('click', () => show(button.dataset.demoNext, true)));
  const sync = value => {
    const data = workplaces[value];
    if (!data) return;
    const count = data.groups.reduce((sum, n) => sum + n, 0);
    document.querySelectorAll('[data-demo-business]').forEach(e => { e.textContent = data.name; });
    document.querySelectorAll('[data-demo-count]').forEach(e => { e.textContent = String(count); });
    document.querySelectorAll('[data-demo-group]').forEach(e => { e.textContent = String(data.groups[Number(e.dataset.demoGroup)]); });
    document.querySelectorAll('[data-demo-bar]').forEach(e => { e.style.width = (data.groups[Number(e.dataset.demoBar)] / count * 100) + '%'; });
    status.textContent = `${data.name} seçildi. Temsili ekran ${count} örnek çalışanla güncellendi.`;
  };
  document.addEventListener('ali:select', e => sync(e.detail.value));
  document.querySelectorAll('[data-ali-enhanced]').forEach(e => { e.hidden = false; });
})();
