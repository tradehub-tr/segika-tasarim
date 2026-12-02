"""Subject-specific, server-rendered illustrations for Ali's pages."""
from html import escape as e
from ali_signatures import specific_scene, guide, directory, GUIDES

SCENES = {
    'product': ('ledger', 'Döneminizi tek bir dökümde izleyin.', 'Bordrodan rapora', 'Veri aktarımı, dönem kontrolü ve rapor görünümünü aynı akışta inceleyin.', [('Bordro verisi','Çalışan, gün ve kazanç bilgileri'),('Dönem kontrolü','Cari dönem ve değişiklikler'),('Rapor görünümü','İşyeri ve dönem birlikte')]),
    'methods': ('mapping', 'Veri girer, kontrol görünür hale gelir.', 'Hesaplama akışı', 'Hangi aktarım yolunu seçerseniz seçin, veriden sonuca uzanan kontrol adımlarını birlikte görün.', [('Aktarım','Bordro verisini çalışma alanına alın'),('Kontrol','Giriş, çıkış ve eksik bilgileri inceleyin'),('Sonuç','Hesaplama çıktısını değerlendirin')]),
    'reports': ('compare', 'Bir toplamın arkasındaki farkı görün.', 'Raporun iki yüzü', 'Hesaplanan ve bildirilen tutarları aynı dönemde karşılaştırın. Yukarıdaki örnek raporda filtreleri değiştirerek farkları izleyebilirsiniz.', [('Hesaplanan','Hesaplama çıktısı'),('Bildirilen','Dönem bildirim bilgisi'),('Karşılaştırma','İki görünüm arasındaki fark')]),
    'simulation': ('allocation', 'Varsayım değişir, dağılım birlikte değişir.', 'Senaryonun bileşenleri', 'Çalışan sayısı ve örnek birim tutar, toplamın iki ayrı varsayımıdır. Yukarıdaki araç bu varsayımları çarpar; uygunluk kararı vermez.', [('Çalışan sayısı','Planladığınız örnek kadro'),('Birim varsayımı','Çalışan başına örnek tutar'),('İşyeri dağılımı','Aynı toplamın sicillere dağılımı')]),
    'potential': ('candidate', 'İşe alım öncesi sorularınızı yan yana koyun.', 'Adaydan planlamaya', 'Bir adayın değerlendirilmesinde işyeri ve sorgulama bağlamını birlikte görün. Bu sayfada gerçek kişisel veri istenmez.', [('Örnek aday','Kişisel veri içermeyen temsili kayıt'),('İşyeri bağlamı','İlgili sicil ve dönem bilgisi'),('Değerlendirme','İşe alım planına bilgi sağlayan görünüm')]),
    'integration': ('connect', 'Aynı veriyi iki kez düşünmeyin.', 'Bağlantının mantığı', 'Bordro kaynağı, Segika çalışma alanı ve rapor görünümü arasındaki ilişkiyi inceleyin. Bağlantı kapsamı kullandığınız sürüme göre netleştirilir.', [('Bordro kaynağı','Luca, Logo, Mikro, Eta veya Web API'),('Segika','Veriyi değerlendirdiğiniz çalışma alanı'),('Rapor','Dönem ve işyeri görünümü')]),
    'sectors': ('sector-map', 'Sektör değişir, çalışma bağlamı değişir.', 'İşletmenizin akışı', 'Çalışan hareketi, sicil yapısı ve bordro düzeni birlikte düşünülür. Yukarıdan sektörünüzü seçerek ilgili kullanım bağlamını inceleyin.', [('İşletme','Çalışan hareketi ve sicil yapısı'),('Çalışma alanı','Bordro ve takip araçları'),('Ekip','İhtiyacınıza uygun ortak görünüm')]),
    'vizite': ('workspace', 'Bir raporun izini kaybetmeyin.', 'Sicilden takip görünümüne', 'Bir örnek kaydın liste, inceleme ve takip görünümündeki yerini izleyin. Buradaki hareketler gerçek rapor onayı veya kurum bildirimi yapmaz.', [('Liste','Sicille ilişkilendirin'),('İnceleme','Rapor durumunu değerlendirin'),('Takip','İşlem kaydını görünür tutun')]),
    'health': ('calendar', 'Raporun dönemi ve durumu, aynı bakışta.', 'Rapor takvimi', 'Listeyi, raporun bağlı olduğu sicil ve durumuyla birlikte okuyun. Yukarıdaki örnek listede bekleyen ve onaylı kayıtları filtreleyebilirsiniz.', [('Kayıt A','4–6 Kasım · Merkez'),('Kayıt B','7–8 Kasım · Üretim'),('Kayıt C','1–30 Kasım · Bölge')]),
    'approval': ('decision', 'Her kayıt aynı yoldan ilerlemez.', 'Onay akışının sınırları', 'Otomatik işlenecek kayıtlarla manuel inceleme gerekenleri ayırın. Bu temsili akış bir onay kuralı veya uygunluk kararı üretmez.', [('Kayıt','Onay bekleyen raporu görün'),('Kontrol','İşletmenizin kuralını değerlendirin'),('İşlem kaydı','Otomatik akış veya manuel inceleme')]),
    'accident': ('event-log', 'Kayıttan bilgilendirmeye, görünür bir iz.', 'İş kazası takibi', 'Yeni kayıt, ilgili sicil ve ekip bilgilendirmesini birlikte düşünün. Yazılımda takip etmek, resmi bildirim işlemiyle aynı şey değildir.', [('Yeni kayıt','İlgili işyeri sicili'),('Bilgilendirme','Yetkili ekibin haberdar olması'),('Takip','İnceleme ve işlem kaydı')]),
}

def controls(steps, auto):
    short={'Rapor görünümü':'Rapor','Hesaplanan':'Hesap','Bildirilen':'Bildirim','Karşılaştırma':'Fark','Değerlendirme':'İncele','Bilgilendirme':'Bilgi','Birim varsayımı':'Birim tutar','İşyeri dağılımı':'Dağılım','Bordro kaynağı':'Bordro','Çalışma alanı':'Alan','Dönem kontrolü':'Dönem'}
    buttons=''.join(f'<button type="button" data-ax-step="{i}" aria-pressed="{str(i==0).lower()}"><span>{i+1:02d}</span> {e(short.get(s[0],s[0]))}</button>' for i,s in enumerate(steps))
    play='<button type="button" class="ax-play" data-ax-play aria-pressed="false">Akışı oynat</button>' if auto else ''
    return f'<div class="ax-controls" data-ax-controls hidden><div class="ax-step-buttons" role="group" aria-label="Akış aşamasını seçin">{buttons}</div>{play}<span class="sr-only" data-ax-status role="status" aria-live="polite"></span></div>'

def story(path,p):
    kind,title,label,text,steps=SCENES[p['widget']]
    custom = specific_scene(p['widget'], steps)
    if custom is not None:
        scene = custom
    elif kind=='ledger':
        rows=''.join(f'<div class="ax-ledger-row" data-ax-item="{i}"><span class="ax-row-number">{i+1:02d}</span><div><strong>{e(s[0])}</strong><p>{e(s[1])}</p></div><span class="ax-check" aria-hidden="true">✓</span></div>' for i,s in enumerate(steps))
        scene=f'<div class="ax-receipt"><div class="ax-receipt-head"><strong>Segika.</strong><span>Temsili dönem dökümü</span></div>{rows}<div class="ax-stamp">ORTAK ÇALIŞMA ALANI</div></div>'
    elif kind=='connect':
        chunks=[]
        for i,s in enumerate(steps):
            chunks.append(f'<div class="ax-node" data-ax-item="{i}"><span class="ax-node-symbol" aria-hidden="true">{["↥","S.","≡"][i]}</span><strong>{e(s[0])}</strong><p>{e(s[1])}</p></div>')
            if i<2:chunks.append('<div class="ax-wire" aria-hidden="true"><i></i></div>')
        scene='<div class="ax-network">'+''.join(chunks)+'</div>'
    elif kind=='compare':
        scene='''<div class="ax-comparison"><div class="ax-comparison-sheet" data-ax-item="0"><span>Hesaplanan</span><strong data-ax-calculated>78.000 TL</strong><span>Dönem dökümü · Örnek veri</span><div class="ax-mini-bars" aria-hidden="true"><i></i><i></i><i></i></div></div><span class="ax-equals" aria-hidden="true">⇄</span><div class="ax-comparison-sheet" data-ax-item="1"><span>Bildirilen</span><strong data-ax-declared>62.400 TL</strong><span>Bildirim görünümü · Örnek veri</span><div class="ax-mini-lines" aria-hidden="true"><i></i><i></i><i></i></div></div><div class="ax-comparison-note" data-ax-item="2"><span aria-hidden="true">↳</span> <span data-ax-difference>Fark: 15.600 TL</span><span data-ax-period>Ocak – Mart · Tüm işyerleri</span></div></div>'''
    else:
        scene='<div class="ax-allocation">'+''.join(f'<div class="ax-allocation-part" data-ax-item="{i}"><span class="ax-allocation-index">{i+1:02d}</span><strong>{e(s[0])}</strong><p>{e(s[1])}</p><div class="ax-distribution-lines" aria-hidden="true"><i></i><i></i><i></i></div></div>' for i,s in enumerate(steps))+'</div>'
    return f'''<section class="at-section ax-story ax-story--{kind}" data-ap-surface="workflow" aria-labelledby="ax-title" data-ax-root data-ax-kind="{kind}" data-ax-signature="{kind}" data-ax-auto="true" data-ax-stage="0"><div class="container ax-story-grid"><div class="ax-story-copy"><p class="at-eyebrow">{e(label)}</p><h2 id="ax-title">{e(title)}</h2><p>{e(text)}</p><p class="ax-disclaimer">İşleyişi anlatan temsili görünüm. Gerçek işlem yapılmaz.</p></div><div class="ax-visual"><figure class="ax-scene">{scene}<figcaption>Temsili görünümü aşağıdaki kontrollerle inceleyin.</figcaption></figure>{controls(steps,True)}</div></div></section>'''

def accessory(path,p):
    if p['widget']=='article': return guide(path,p)
    if p['widget']=='listing': return directory(p)
    return ''

def reading_bar():
    return '<div class="ax-reading"><span>Okuma konumu</span><div class="ax-reading-track" role="progressbar" aria-label="Okuma ilerlemesi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div></div>'
