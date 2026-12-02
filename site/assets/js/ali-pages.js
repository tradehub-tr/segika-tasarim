/* Ali's page interactions. Every dataset in the device frames is illustrative. */
(() => {
  'use strict';
  if (!document.body.hasAttribute('data-ali-family')) return;
  const status = document.querySelector('[data-ap-status]');
  const announce = text => { if (status) status.textContent = text; };
  const data = JSON.parse(document.getElementById('ap-data').textContent);
  const widget = document.querySelector('[data-ap-widget]')?.dataset.apWidget;
  const formatNumber = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 });
  const money = n => `${formatNumber.format(n)} TL`;
  const filterValue = key => document.querySelector(`[data-filter="${key}"] select`)?.value;
  const panels = data.panels || [];
  const tabs = [...document.querySelectorAll('[data-ap-tab]')];
  const showPanel = (index, focus = false) => {
    const panel = panels[index];
    if (!panel) return;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      if (i === index && focus) tab.focus({ preventScroll: true });
    });
    const pane = document.getElementById('ap-pane');
    if (tabs.length) { pane.setAttribute('role', 'tabpanel'); pane.setAttribute('aria-labelledby', `ap-tab-${index}`); }
    document.querySelector('[data-choice-heading]').textContent = panel.heading;
    document.querySelector('[data-choice-text]').textContent = panel.text;
    const list = document.querySelector('[data-choice-items]');
    list.replaceChildren(...panel.items.map(text => {
      const li = document.createElement('li');
      const mark = document.createElement('span'); mark.className = 'ap-skeleton-mark'; mark.setAttribute('aria-hidden', 'true');
      const copy = document.createElement('span'); copy.textContent = text;
      li.append(mark, copy); return li;
    }));
    if (!tabs.length) announce(`${panel.label} seçildi. Örnek görünüm güncellendi.`);
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => showPanel(index));
    tab.addEventListener('keydown', e => {
      let next;
      if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { e.preventDefault(); showPanel(next, true); }
    });
  });
  if (panels.length) showPanel(0);
  // Synthetic report figures; never used for a real eligibility calculation.
  const periods = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül'];
  const reportBase = { central: 12000, production: 8000, office: 4000 };
  let reportRows = [];
  const renderReport = () => {
    const workplace = filterValue('ap-business') || 'all';
    const period = Number(filterValue('ap-period') || 0);
    const base = workplace === 'all' ? Object.values(reportBase).reduce((a, b) => a + b, 0) : reportBase[workplace];
    reportRows = Array.from({ length: 3 }, (_, i) => {
      const month = period * 3 + i;
      const calculated = base + month * (workplace === 'all' ? 2000 : 1000);
      const declared = calculated * 0.8;
      return [periods[month], calculated, declared, calculated - declared];
    });
    const tbody = document.querySelector('[data-report-rows]');
    tbody.replaceChildren(...reportRows.map(row => {
      const tr = document.createElement('tr');
      row.forEach((value, i) => { const cell = document.createElement(i === 0 ? 'th' : 'td'); if (i === 0) cell.scope = 'row'; cell.textContent = i === 0 ? value : money(value); tr.append(cell); });
      return tr;
    }));
    const total = reportRows.reduce((sum, row) => sum + row[1], 0);
    document.querySelector('[data-report-total]').textContent = money(total);
    const maximum = Math.max(...reportRows.map(row => row[1]));
    document.querySelectorAll('.ap-report-bars i').forEach((bar, i) => { bar.style.height = `${reportRows[i][1] / maximum * 100}%`; });
    document.querySelectorAll('[data-bar-value]').forEach((e,i) => { e.textContent=money(reportRows[i][1]); });
    document.querySelectorAll('[data-bar-period]').forEach((e,i) => { e.textContent=reportRows[i][0]; });
    announce(`Örnek rapor güncellendi. Toplam ${money(total)}.`);
    document.dispatchEvent(new CustomEvent('ali:reportupdate',{detail:{total,declared:reportRows.reduce((sum,row)=>sum+row[2],0),period:document.querySelector('#ap-period').selectedOptions[0].textContent,workplace:document.querySelector('#ap-business').selectedOptions[0].textContent}}));
  };
  if (widget === 'reports') {
    renderReport();
    document.querySelector('[data-ap-download]').addEventListener('click', () => {
      const csv = '\ufeff' + [['Dönem', 'Hesaplanan', 'Bildirilen', 'Fark'], ...reportRows].map(row => row.join(';')).join('\r\n');
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      const link = document.createElement('a'); link.href = url; link.download = 'segika-ornek-tesvik-raporu.csv'; document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      announce('Seçtiğiniz örnek rapor CSV dosyası olarak hazırlandı.');
    });
  }
  const renderHealth = () => {
    const selected = filterValue('ap-status') || 'all';
    let count = 0;
    document.querySelectorAll('[data-record-status]').forEach(record => {
      record.hidden = selected !== 'all' && record.dataset.recordStatus !== selected;
      if (!record.hidden) count++;
    });
    document.querySelector('[data-health-count]').textContent = `${count} örnek kayıt gösteriliyor.`;
    announce(`${count} örnek sağlık raporu gösteriliyor.`);
  };
  const renderSimulation = () => {
    const countInput = document.getElementById('ap-count');
    const unitInput = document.getElementById('ap-unit');
    const count = countInput.valueAsNumber;
    const unit = unitInput.valueAsNumber;
    const sites = Number(filterValue('ap-sites') || 3);
    const countValid = Number.isInteger(count) && count >= 0 && count <= 1000;
    const unitValid = Number.isInteger(unit) && unit >= 0 && unit <= 100000;
    countInput.setAttribute('aria-invalid', String(!countValid));
    unitInput.setAttribute('aria-invalid', String(!unitValid));
    const error = document.getElementById('ap-sim-error');
    error.hidden = countValid && unitValid;
    error.textContent = !countValid ? 'Çalışan sayısını 0–1.000 arasında bir tam sayı olarak girin.' : !unitValid ? 'Örnek birim tutarı 0–100.000 TL arasında bir tam sayı olarak girin.' : '';
    const valid = countValid && unitValid;
    const total = valid ? count * unit : 0;
    document.querySelector('[data-sim-total]').textContent = valid ? money(total) : '—';
    document.querySelector('[data-sim-year]').textContent = valid ? money(total * 12) : '—';
    document.querySelector('[data-sim-formula]').textContent = valid ? `${formatNumber.format(count)} çalışan × ${money(unit)}` : 'Hesaplamak için girişleri düzeltin.';
    const list = document.querySelector('[data-sim-distribution]');
    list.replaceChildren();
    if (valid) {
      document.getElementById('ap-range').value = String(count);
      for (let i = 0; i < sites; i++) {
        const employees = Math.floor(count / sites) + (i < count % sites ? 1 : 0);
        const li = document.createElement('li'); li.textContent = `İşyeri ${i + 1}: ${employees} çalışan · ${money(employees * unit)}`;
        const share = document.createElement('span'); share.className = 'ax-share-bar'; share.setAttribute('aria-hidden','true'); share.style.transform = `scaleX(${count ? employees/count : 0})`; li.append(share); list.append(li);
      }
      announce(`Örnek senaryo güncellendi. Aylık toplam ${money(total)}.`);
    }
  };
  if (widget === 'simulation') {
    document.getElementById('ap-range').addEventListener('input', e => { document.getElementById('ap-count').value = e.target.value; renderSimulation(); });
    document.getElementById('ap-count').addEventListener('input', renderSimulation);
    document.getElementById('ap-unit').addEventListener('input', renderSimulation);
    renderSimulation();
  }
  document.addEventListener('ali:select', e => {
    const key = e.target.dataset.filter;
    if (key === 'ap-choice') showPanel(Number(e.detail.value));
    if (key === 'ap-business' || key === 'ap-period') renderReport();
    if (key === 'ap-status') renderHealth();
    if (key === 'ap-sites') renderSimulation();
  });
  const search = document.getElementById('ap-search');
  if (search) {
    const cards = [...document.querySelectorAll('#icerikler [data-ap-card]')];
    const normalize = text => text.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[-–—]/g, '');
    const apply = () => {
      const query = normalize(search.value.trim());
      let count = 0;
      cards.forEach(card => { card.hidden = !normalize(card.textContent).includes(query); if (!card.hidden) count++; });
      document.querySelector('[data-ap-result]').textContent = `${count} içerik listeleniyor.`;
      document.querySelector('[data-ap-empty]').hidden = count > 0;
    };
    search.addEventListener('input', apply);
    document.querySelector('[data-ap-reset]').addEventListener('click', () => { search.value = ''; apply(); search.focus(); });
  }
  document.querySelectorAll('[data-ap-enhanced]').forEach(e => { e.hidden = false; });
})();
