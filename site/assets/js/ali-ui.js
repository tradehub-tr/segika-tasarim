/* Select-only combobox for Ali's pages. Keeps focus on the trigger, following
   the WAI-ARIA active-descendant pattern. Escape cancels; Tab closes. */
(() => {
  'use strict';
  document.querySelectorAll('[data-ali-combobox]').forEach(root => {
    const button = root.querySelector('[role="combobox"]');
    const list = root.querySelector('[role="listbox"]');
    const options = [...list.querySelectorAll('[role="option"]')];
    const label = root.querySelector('[data-combo-value]');
    let selected = Math.max(0, options.findIndex(o => o.getAttribute('aria-selected') === 'true'));
    let active = selected;
    let typed = '';
    let typedAt = 0;
    const isOpen = () => button.getAttribute('aria-expanded') === 'true';
    const mark = index => {
      active = (index + options.length) % options.length;
      options.forEach((o, i) => o.classList.toggle('is-active', i === active));
      button.setAttribute('aria-activedescendant', options[active].id);
      options[active].scrollIntoView({ block: 'nearest' });
    };
    const close = () => {
      list.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      button.removeAttribute('aria-activedescendant');
      root.classList.remove('is-above');
      typed = '';
    };
    const open = () => {
      list.hidden = false;
      const availableBelow = window.innerHeight - button.getBoundingClientRect().bottom;
      root.classList.toggle('is-above', availableBelow < list.offsetHeight + 12 && button.getBoundingClientRect().top > list.offsetHeight);
      button.setAttribute('aria-expanded', 'true');
      mark(selected);
    };
    const choose = index => {
      selected = index;
      options.forEach((o, i) => o.setAttribute('aria-selected', String(i === selected)));
      label.textContent = options[selected].textContent;
      button.dataset.value = options[selected].dataset.value;
      close();
      root.dispatchEvent(new CustomEvent('ali:select', { bubbles: true, detail: { value: button.dataset.value } }));
    };
    button.addEventListener('click', () => isOpen() ? close() : open());
    button.addEventListener('keydown', e => {
      const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' ', 'Escape'];
      if (keys.includes(e.key)) e.preventDefault();
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') { close(); return; }
      if (['Enter', ' '].includes(e.key)) { if (isOpen()) choose(active); else open(); return; }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
        const wasOpen = isOpen();
        if (!wasOpen) open();
        if (e.key === 'Home') mark(0);
        else if (e.key === 'End') mark(options.length - 1);
        else if (wasOpen) mark(active + (e.key === 'ArrowDown' ? 1 : -1));
        else if (e.key === 'ArrowUp') mark(options.length - 1);
        return;
      }
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const now = Date.now();
        typed = now - typedAt > 700 ? e.key : typed + e.key;
        typedAt = now;
        const start = typed.toLocaleLowerCase('tr');
        const index = options.findIndex(o => o.textContent.toLocaleLowerCase('tr').startsWith(start));
        if (index !== -1) { e.preventDefault(); if (!isOpen()) open(); mark(index); }
      }
    });
    options.forEach((option, index) => {
      option.addEventListener('pointermove', () => { if (isOpen()) mark(index); });
      option.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') e.preventDefault(); });
      option.addEventListener('click', () => { choose(index); button.focus({ preventScroll: true }); });
    });
    document.addEventListener('pointerdown', e => { if (!root.contains(e.target)) close(); });
    button.addEventListener('blur', close);
  });
  if (document.querySelector('[data-live-fact]')) {
    const url = new URL('../data/ali-live-facts.json', document.currentScript.src);
    fetch(url).then(response => {
      if (!response.ok) throw new Error('Shared facts unavailable');
      return response.json();
    }).then(data => {
      if (!Array.isArray(data.facts)) return;
      document.querySelectorAll('[data-live-fact]').forEach(element => {
        const fact = data.facts.find(item => item.id === element.dataset.liveFact);
        if (fact) element.textContent = fact.display;
      });
    }).catch(() => { /* Keep the sourced HTML snapshot when offline. */ });
  }
})();
