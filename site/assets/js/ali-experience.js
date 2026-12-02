/* Subject-led motion. All copy is server-rendered; motion never computes eligibility. */
(() => {
  'use strict';
  const body = document.body;
  if (!body.hasAttribute('data-ali-page')) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const liveAnimations = new Set();
  const ease = 'cubic-bezier(.16,1,.3,1)';
  function animate(node, frames, options = {}) {
    if (!node || reduce.matches || typeof node.animate !== 'function') return;
    node.getAnimations().filter(a => liveAnimations.has(a)).forEach(a => a.cancel());
    const animation = node.animate(frames, { duration:400, easing:ease, ...options });
    liveAnimations.add(animation);
    const done = () => liveAnimations.delete(animation);
    animation.addEventListener('finish', done, { once:true });
    animation.addEventListener('cancel', done, { once:true });
  }
  const roots = [...document.querySelectorAll('[data-ax-root]')];
  const controllers = [];
  let suspended = false;
  roots.forEach(root => {
    const buttons = [...root.querySelectorAll('[data-ax-step]')];
    const items = [...root.querySelectorAll('[data-ax-item]')];
    const play = root.querySelector('[data-ax-play]');
    const status = root.querySelector('[data-ax-status]');
    let stage = 0, timer = null, visible = false, entered = false;
    let wantsRun = root.dataset.axAuto === 'true';
    function setStage(index, user = false) {
      stage = Math.max(0, Math.min(items.length - 1, index));
      root.dataset.axStage = String(stage);
      items.forEach(item => item.classList.toggle('is-active', Number(item.dataset.axItem) === stage));
      buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(i === stage)));
      if (user) {
        wantsRun = false;
        if (status) status.textContent = `${buttons[stage]?.textContent.trim() || 'Aşama'} seçildi. Temsili akış duraklatıldı.`;
        refresh();
      }
      root.dispatchEvent(new CustomEvent('ali:scenechange', { detail:{ stage, user }, bubbles:true }));
    }
    function refresh() {
      if (timer) clearInterval(timer);
      timer = null;
      const running = wantsRun && visible && !suspended && !document.hidden && !reduce.matches && buttons.length > 0;
      root.dataset.axRunning = String(running);
      if (play) {
        play.hidden = reduce.matches;
        play.setAttribute('aria-pressed', String(wantsRun && !reduce.matches));
        play.textContent = wantsRun ? 'Akışı duraklat' : 'Akışı oynat';
      }
      if (running) timer = setInterval(() => setStage((stage + 1) % items.length), 2700);
    }
    buttons.forEach((button,i) => button.addEventListener('click', () => setStage(i, true)));
    play?.addEventListener('click', () => { wantsRun = !wantsRun; refresh(); });
    root.querySelectorAll('[data-ax-controls]').forEach(node => { node.hidden = false; });
    root.dataset.axEnabled = 'true';
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        if (visible && !entered) {
          entered = true;
          const illustration = root.querySelector('.ax-receipt,.av-workspace,.av-health-calendar,.av-decision,.av-event-log,.av-import,.av-candidate,.av-sector-map,.ax-network,.ax-comparison,.ax-allocation,.av-guide-visual,.av-directory') || root;
          animate(illustration, [{ transform:'translateY(12px) rotate('+(illustration.matches('.ax-receipt')?'-1':'0')+'deg)', opacity:.6 }, { transform:'translateY(0) rotate('+(illustration.matches('.ax-receipt')?'-1':'0')+'deg)', opacity:1 }], { duration:550 });
          root.querySelectorAll('.ax-mini-bars i').forEach((bar,i) => animate(bar, [{ transform:'scaleY(.2)' },{ transform:'scaleY(1)' }], { duration:500, delay:i*60 }));
        }
        refresh();
      }, { threshold:.1 }).observe(root);
    } else visible = true;
    controllers.push({ refresh, setStage });
    root.axController = { setStage }; // local element API also drives article reading markers
    setStage(0); refresh();
  });
  function refreshMotion() {
    if (reduce.matches) [...liveAnimations].forEach(animation => animation.cancel());
    controllers.forEach(controller => controller.refresh());
  }
  reduce.addEventListener('change', refreshMotion);
  document.addEventListener('visibilitychange', refreshMotion);
  addEventListener('pagehide', () => { suspended = true; refreshMotion(); });
  addEventListener('pageshow', () => { suspended = false; refreshMotion(); });
  // One short response when the existing examples change. Semantic values update immediately.
  document.querySelectorAll('#ap-pane,.ap-records,[data-sim-total],[data-report-total],.ap-distribution,.at-demo-body').forEach(node => {
    new MutationObserver(() => {
      if (!node.getBoundingClientRect().height) return;
      if (node.matches('.ap-distribution')) {
        node.querySelectorAll('.ax-share-bar').forEach((bar,i) => animate(bar,[{transform:'scaleX(0)'},{transform:bar.style.transform}],{duration:450,delay:Math.min(i,5)*20}));
        return;
      }
      animate(node, [{ opacity:.55,transform:'translateY(6px)' },{ opacity:1,transform:'translateY(0)' }], { duration:280 });
    }).observe(node, { childList:true, subtree:true, attributes:true, attributeFilter:['hidden'] });
  });
  document.addEventListener('ali:reportupdate', event => {
    const data = event.detail, format = n => new Intl.NumberFormat('tr-TR').format(n)+' TL';
    const calculated = document.querySelector('[data-ax-calculated]');
    if (!calculated) return;
    calculated.textContent = format(data.total);
    document.querySelector('[data-ax-declared]').textContent = format(data.declared);
    document.querySelector('[data-ax-difference]').textContent = 'Fark: '+format(data.total-data.declared);
    document.querySelector('[data-ax-period]').textContent = data.period+' · '+data.workplace;
    animate(calculated,[{transform:'translateY(4px)'},{transform:'translateY(0)'}],{duration:250});
  });
  const bars = document.querySelector('.ap-report-bars');
  if (bars && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      bars.querySelectorAll('i').forEach((bar,i) => animate(bar, [{ transform:'scaleY(.2)' },{ transform:'scaleY(1)' }], { duration:500,delay:i*60 }));
      observer.disconnect();
    }); observer.observe(bars);
  }
  // Filter reflow: capture old positions before the existing search handler updates hidden.
  const search = document.getElementById('ap-search');
  if (search) {
    const cards = [...document.querySelectorAll('#icerikler [data-ap-card]')];
    let previous = new Map();
    const snapshot = () => { previous = new Map(cards.filter(card => !card.hidden).map(card => [card,card.getBoundingClientRect()])); };
    search.addEventListener('input', snapshot, true);
    document.querySelector('[data-ap-reset]')?.addEventListener('click', snapshot, true);
    const chips = [...document.querySelectorAll('[data-ax-query]')];
    const update = () => {
      chips.forEach(chip => chip.setAttribute('aria-pressed', String(chip.dataset.axQuery.toLocaleLowerCase('tr') === search.value.trim().toLocaleLowerCase('tr'))));
      const shown = cards.filter(card => !card.hidden);
      const count = document.querySelector('[data-ax-count]');
      if (count) { count.textContent = String(shown.length).padStart(2,'0'); animate(count,[{transform:'translateY(4px)'},{transform:'translateY(0)'}],{duration:220}); }
      shown.forEach((card,i) => {
        const old = previous.get(card), now = card.getBoundingClientRect();
        animate(card,[{transform:`translate(${old ? old.left-now.left : 0}px,${old ? old.top-now.top : 8}px)`,opacity:.6},{transform:'translate(0,0)',opacity:1}],{duration:300,delay:Math.min(i,5)*30});
      }); previous.clear();
    };
    new MutationObserver(update).observe(document.querySelector('[data-ap-result]'),{childList:true,subtree:true});
    chips.forEach(chip => chip.addEventListener('click', () => {
      search.value = chip.dataset.axQuery;
      search.dispatchEvent(new Event('input',{bubbles:true}));
      search.focus({preventScroll:true});
      search.scrollIntoView({block:'center',behavior:reduce.matches?'auto':'smooth'});
    }));
  }
  // Article motion is reading-led: a progress line and a current-section marker, no loop.
  const prose = document.querySelector('.ax-article-reading .ap-prose');
  const toc = document.querySelector('.ax-article-reading .ap-toc');
  if (prose && toc) {
    const sections = [...prose.querySelectorAll('section[id]')];
    const links = [...toc.querySelectorAll('a[href^="#"]')];
    const track = toc.querySelector('[role=progressbar]');
    const dossier = document.querySelector('.ax-dossier');
    let queued = false;
    function read() {
      queued = false;
      const rect = prose.getBoundingClientRect();
      const percent = Math.round(Math.max(0,Math.min(100,(-rect.top+130)/Math.max(1,rect.height-innerHeight+130)*100)));
      if (track) { track.setAttribute('aria-valuenow',String(percent)); track.firstElementChild.style.transform = `scaleX(${percent/100})`; }
      let current = 0;
      sections.forEach((section,i) => { if (section.getBoundingClientRect().top <= Math.max(140,innerHeight*.3)) current=i; });
      links.forEach((link,i) => { if(i===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current'); });
      dossier?.axController?.setStage(current);
      dossier?.querySelectorAll('[data-ax-jump]').forEach((button,i) => { if(i===current)button.setAttribute('aria-current','location');else button.removeAttribute('aria-current'); });
    }
    const schedule = () => { if (!queued) { queued=true; requestAnimationFrame(read); } };
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);read();
    document.querySelectorAll('[data-ax-jump]').forEach(button => button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.axJump);
      target?.focus({preventScroll:true});target?.scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});
    }));
  }
})();
