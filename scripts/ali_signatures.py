"""Page-specific compositions. Shared controls do not imply shared main scenes."""
from html import escape as e

GUIDES = {
 '14857': ('eligibility', 'İstihdam dosyası', ['Engelli sigortalı','İşyeri koşulları','Beyanname kontrolü']),
 '2828': ('referral', 'Hak sahipliğinden işe girişe', ['Hak sahipliği','İşe giriş','Dönem bildirimi']),
 '3294': ('household', 'İki bağlamı birlikte okuyun', ['Sosyal yardım kapsamı','Çalışanın istihdamı','İşveren koşulları']),
 '5510': ('periods', 'Dönem ve sektör görünümü', ['İşveren prim indirimi','Sektör ayrımı','Geçiş dönemi']),
 '5746': ('research', 'Ar-Ge çalışma dosyası', ['Faaliyet kapsamı','Personel niteliği','Proje ve süre']),
 '6111': ('employment', 'İstihdam profilini birlikte değerlendirin', ['İşe giriş','Yaş ve belge','İstihdam ortalaması']),
 '6322': ('investment', 'Yatırımın kapsam haritası', ['Teşvik belgesi','Bölge ve yatırım','Tamamlama vizesi']),
}

def specific_scene(widget, steps):
    if widget == 'methods':
        return '''<div class="av-import"><div class="av-import-source"><span class="av-caption">Örnek aktarım</span><strong>Bordro dosyası</strong><span class="av-file-extension" aria-hidden="true">.xls</span><span>Alanları aynı kayıtta eşleştirin.</span></div><div class="av-mapping"><div class="av-table-head"><span>Kaynak alan</span><span>Çalışma alanı</span></div>'''+''.join(f'<div data-ax-item="{i}"><span>{a}</span><span aria-hidden="true">→</span><strong>{b}</strong></div>' for i,(a,b) in enumerate([('Çalışan bilgisi','Sigortalı kaydı'),('Gün ve kazanç','Dönem bilgisi'),('İşyeri bilgisi','Sicil eşleşmesi')]))+'''<p>Temsili alan eşleştirmesi · Dosya yüklenmez.</p></div></div>'''
    if widget == 'potential':
        return '''<div class="av-candidate"><div class="av-candidate-profile"><span class="av-caption">İşe alım hazırlığı</span><div class="av-profile-mark" aria-hidden="true">A</div><strong>Örnek aday</strong><span>Kişisel veri içermez.</span><span class="av-profile-label">Değerlendirme bağlamı</span></div><dl class="av-candidate-context">'''+''.join(f'<div data-ax-item="{i}"><dt><span>{i+1:02d}</span> {a}</dt><dd>{b}</dd></div>' for i,(a,b) in enumerate([('Aday','İşe giriş öncesi sorgulama'),('İşyeri','İlgili sicil ve dönem'),('Planlama','Sorgu sonucu ve işe alım kararı ayrı değerlendirilir.')]))+'</dl></div>'
    if widget == 'sectors':
        return '''<div class="av-sector-map"><div class="av-sector-center"><span class="av-caption">İşletmenizin yapısı</span><strong>Sicil · Çalışan · Ekip</strong><p>Tek bir başlangıç, ihtiyaca göre farklı araçlar.</p></div>'''+''.join(f'<div class="av-sector-module av-sector-module--{i}" data-ax-item="{i}"><span class="av-sector-symbol" aria-hidden="true">{symbol}</span><div><strong>{a}</strong><p>{b}</p></div></div>' for i,(symbol,a,b) in enumerate([('▦','Bordro düzeni','Çalışan hareketlerini ve veri aktarımını birlikte düşünün.'),('≋','Raporlama','İşyeri ve dönem görünümünü seçin.'),('◎','Ekip kullanımı','Takip ve onay ihtiyaçlarını belirleyin.')]))+'</div>'
    if widget == 'vizite':
        return '''<div class="av-workspace"><div class="av-workspace-title"><strong>Rapor merkezi</strong><span>Temsili çalışma alanı</span></div><div class="av-workspace-body"><div class="av-sicil-rail"><span class="av-caption">Sicil görünümü</span><strong>Merkez</strong><span>Üretim</span><span>Bölge</span></div><div class="av-file-preview"><div class="av-document-tab">Örnek rapor A</div><div class="av-document-heading"><span class="av-document-icon" aria-hidden="true">≡</span><div><strong>Bir kayıt, ortak görünüm.</strong><p>Sicil ve işlem bilgisi aynı dosyada.</p></div></div><ol>'''+''.join(f'<li data-ax-item="{i}"><span aria-hidden="true">{symbol}</span><div><strong>{a}</strong><p>{b}</p></div></li>' for i,(symbol,a,b) in enumerate([('↳','Liste görünümü','Raporu ilgili sicille bulun.'),('◉','Rapor incelemesi','Türünü ve durumunu birlikte okuyun.'),('✓','Takip kaydı','İnceleme geçmişine geri dönün.')]))+'</ol></div></div></div>'
    if widget == 'health':
        days=''.join(f'<span class="{("av-day-record" if n in [4,5,6] else "")}" aria-hidden="true">{n}</span>' for n in range(1,31))
        return '<div class="av-health-calendar"><div class="av-calendar-sheet"><div class="av-calendar-head"><span>Örnek dönem</span><strong>Kasım</strong></div><div class="av-calendar-days">'+days+'''</div><div class="av-calendar-key"><i aria-hidden="true"></i> Örnek istirahat günleri</div><p>Takvim yalnızca rapor dönemini anlatır.</p></div><div class="av-calendar-records"><span class="av-caption">Rapor dönemi ve durum</span>'''+''.join(f'<div data-ax-item="{i}"><span class="av-record-letter">{letter}</span><div><strong>Örnek kayıt {letter}</strong><span>{period}</span></div><b>{status}</b></div>' for i,(letter,period,status) in enumerate([('A','4–6 Kasım · Merkez','Bekleyen'),('B','7–8 Kasım · Üretim','Onaylı'),('C','1–30 Kasım · Bölge','Bekleyen')]))+'</div></div>'
    if widget == 'approval':
        return '''<div class="av-decision"><div class="av-decision-entry" data-ax-item="0"><span class="av-caption">Temsili kayıt</span><strong>Onay bekleyen rapor</strong></div><div class="av-decision-trunk" aria-hidden="true"></div><div class="av-decision-question" data-ax-item="1"><span aria-hidden="true">?</span><strong>İşletmenin tanımladığı kontrol</strong><p>Kapsam ve kurallar kurulumda netleştirilir.</p></div><span class="av-fork-label">İki ayrı yol</span><div class="av-decision-branches" data-ax-item="2"><div><span>Otomatik akış</span><strong>İşlem kaydı</strong><p>Tanımlanan kapsam içinde.</p></div><div><span>Manuel inceleme</span><strong>Yetkili kontrolü</strong><p>Ayrı değerlendirme gereken kayıt.</p></div></div><p class="av-decision-note">Bu şema örnek bir ayrımdır; uygunluk kuralı veya gerçek onay üretmez.</p></div>'''
    if widget == 'accident':
        return '''<div class="av-event-log"><div class="av-event-heading"><span class="av-caption">Örnek kayıt A</span><strong>Kayıt izi</strong><p>Yazılımdaki takibi kurum bildiriminden ayrı izleyin.</p></div><ol>'''+''.join(f'<li data-ax-item="{i}"><span class="av-event-marker" aria-hidden="true">{i+1:02d}</span><div><span class="av-event-type">{a}</span><strong>{b}</strong><p>{c}</p></div></li>' for i,(a,b,c) in enumerate([('KAYIT','İlgili sicil ile ilişkilendirin.','İş kazası kaydını çalışma alanında takip edin.'),('EKİP','Yetkili ekibi bilgilendirin.','E-posta bilgisi, kayıtla aynı bağlamda değerlendirilir.'),('İZLEME','Yapılan işlemi görünür tutun.','Kurum bildirim süreci ayrıca yerine getirilmelidir.')]))+'''</ol><div class="av-notification"><span aria-hidden="true">↗</span><div><strong>Ekip bilgilendirmesi</strong><span>Temsili e-posta görünümü · Gönderim yapılmaz.</span></div></div></div>'''
    return None

def guide(path,p):
    code=path.strip('/').split('/')[-1].split('-')[0]
    variant,title,items=GUIDES[code]
    names=['Kapsam','Koşullar','Dönem','Başvuru']
    links=''.join(f'<button type="button" data-ax-jump="{e(s["id"])}">{e(names[i])}<span aria-hidden="true">↗</span></button>' for i,s in enumerate(p['sections']))
    marker=''.join(f'<div data-ax-item="{i}"><span>{i+1:02d}</span><strong>{e(label)}</strong></div>' for i,label in enumerate(items))
    return f'''<aside class="ax-dossier av-guide av-guide--{variant}" data-ax-root data-ax-kind="dossier" data-ax-signature="{variant}" data-ax-stage="0" aria-label="Rehberin özeti"><span class="ax-dossier-label">{e(title)}</span><span class="ax-dossier-code">{e(p['reportCode'])}</span><p>{e(p['basis'])}</p><div class="av-guide-visual">{marker}</div><div class="ax-dossier-links">{links}</div><span class="ax-dossier-foot">Koşulları birlikte değerlendirin.</span></aside>'''

def directory(p):
    group=p['listingGroup']
    groups={'articles':[('Tümü',''),('İstihdam','istihdam'),('Ar-Ge','Ar-Ge')],'incentives':[('Tümü',''),('Hesap','hesaplama'),('Raporlar','rapor')],'vizite':[('Tümü',''),('Takip','takip'),('Onay','onay')]}
    chips=''.join(f'<button type="button" data-ax-query="{e(query)}" aria-pressed="{str(not query).lower()}">{e(label)}<span aria-hidden="true">↗</span></button>' for label,query in groups[group])
    if group=='articles':
        visual='<div class="av-catalog-tabs" aria-hidden="true"><span>14857</span><span>5510</span><span>6111</span></div><div class="av-catalog-cover"><span>TEŞVİK REHBERLERİ</span><strong data-ax-count>07</strong><p>İstihdamdan yatırıma<br>konuya göre bir rehber.</p></div>'
    elif group=='incentives':
        visual='<div class="av-tool-index"><strong data-ax-count>07</strong><span>ürün ve özellik</span></div><ol class="av-tools-overview"><li><b>01</b> Hesaplama ve sorgu</li><li><b>02</b> Rapor ve senaryo</li><li><b>03</b> Entegrasyon ve sektör</li></ol>'
    else:
        visual='<div class="av-vizite-index"><strong data-ax-count>04</strong><span>bağlantılı başlık</span></div><div class="av-topic-route"><span>Rapor takibi</span><i aria-hidden="true">↘</i><span>Onay akışı</span><i aria-hidden="true">↘</i><span>Kayıt ve bilgilendirme</span></div>'
    return f'<aside class="ax-directory av-directory av-directory--{group}" data-ax-root data-ax-kind="directory" data-ax-signature="index-{group}" aria-label="Konu dizini">{visual}<div class="ax-query-links">{chips}</div></aside>'
