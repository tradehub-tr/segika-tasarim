/* Bridge Ali's examples to the site's shared dropdown; no second UI component. */
(() => {
  'use strict';
  document.addEventListener('change', event => {
    const select = event.target.closest('select[data-ali-select]');
    if (!select) return;
    const root = select.closest('[data-filter]');
    if (root) root.dispatchEvent(new CustomEvent('ali:select', { bubbles: true, detail: { value: select.value } }));
  });
  // Keep floating contact controls clear of phone-sized examples and reading areas.
  // An open or focused contact panel stays available until the user closes it.
  if ('IntersectionObserver' in window) {
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) visible.add(entry.target); else visible.delete(entry.target); });
      document.body.classList.toggle('ali-reading-visible', visible.size > 0);
    }, { rootMargin: '-110px 0px 0px 0px' });
    document.querySelectorAll('[data-ap-widget],.ap-search,.ap-prose,[data-ax-root]').forEach(e => observer.observe(e));
  }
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
