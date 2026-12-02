#!/usr/bin/env python3
"""Render Ali's authored content as buildless HTML. Never commits or publishes."""
from pathlib import Path
from html import escape as esc
import json, posixpath, re
from ali_experience import story, accessory, reading_bar
from ali_signatures import GUIDES
ROOT = Path(__file__).resolve().parents[1]
PLAN = json.loads((ROOT/'seo/ali-pages.json').read_text())
CONTENT = json.loads((ROOT/'site/assets/data/ali-pages-content.json').read_text())
FACTS = json.loads((ROOT/'site/assets/data/ali-live-facts.json').read_text())
ROUTES = json.loads((ROOT/'seo/routes.json').read_text())
BY_PATH = {p['path']: p for p in PLAN['pages']}
SEO = {r['path']: r for r in ROUTES['pages']}
P = '/sgk-tesvik-programi/'
V = '/sgk-vizite-programi/'
def htmljson(value):
    return json.dumps(value,ensure_ascii=False).replace('<','\\u003c').replace('&','\\u0026')
def href(path, current):
    if path.startswith(('https:','http:','#')): return path
    target, _, fragment = path.partition('#')
    result = posixpath.relpath(target.strip('/') or '.', current.strip('/'))
    if result == '.': result = './'
    elif not result.endswith('/'): result += '/'
    return result + ('#'+fragment if fragment else '')
def combo(key,label,options):
    option_html=''.join(f'<option value="{esc(value)}">{esc(text)}</option>' for value,text in options)
    return f'<div class="ap-select" data-filter="{key}"><label for="{key}">{esc(label)}</label><select id="{key}" data-ali-select>{option_html}</select></div>'
def rows(items):return '<ul class="ap-detail-list">'+''.join(f'<li>{esc(i)}</li>' for i in items)+'</ul>' if items else ''
def screen(p):
    widget=p['widget']; panels=p['panels']
    if widget in ('listing','article'):return ''
    controls='';body=''
    if panels:
        if widget=='sectors':
            controls='<div data-ap-enhanced hidden>'+combo('ap-choice','Çalışma alanınız',[(str(i),x['label']) for i,x in enumerate(panels)])+'</div>'
        else:
            controls='<div class="ap-tabs" role="tablist" aria-label="Örnek görünümü seçin" data-ap-enhanced hidden>'+''.join(f'<button type="button" role="tab" id="ap-tab-{i}" aria-controls="ap-pane" aria-selected="{str(i==0).lower()}" tabindex="{0 if i==0 else -1}" data-ap-tab="{i}">{esc(x["label"])}</button>' for i,x in enumerate(panels))+'</div>'
        first=panels[0]
        body=f'<div id="ap-pane" tabindex="0" class="ap-choice-pane" role="region" aria-labelledby="ap-choice-title"><h2 id="ap-choice-title" data-choice-heading>{esc(first["heading"])}</h2><p data-choice-text>{esc(first["text"])}</p><ol class="ap-flow" data-choice-items>'+''.join(f'<li><span class="ap-skeleton-mark" aria-hidden="true"></span><span>{esc(x)}</span></li>' for x in first['items'])+'</ol></div>'
    elif widget=='reports':
        controls='<div class="ap-controls" data-ap-enhanced hidden>'+combo('ap-business','Örnek işyeri',[('all','Tüm işyerleri'),('central','Merkez işletme'),('production','Üretim işletmesi'),('office','Bölge ofisi')])+combo('ap-period','Örnek dönem',[('0','Ocak – Mart'),('1','Nisan – Haziran'),('2','Temmuz – Eylül')])+'</div>'
        body='''<div class="ap-report-summary"><span>Hesaplanan örnek toplam</span><strong data-report-total>78.000 TL</strong></div><div class="ap-report-bars" aria-hidden="true"><div><span data-bar-value>24.000 TL</span><div class="ap-bar-track"><i style="height:86%"></i></div><span data-bar-period>Ocak</span></div><div><span data-bar-value>26.000 TL</span><div class="ap-bar-track"><i style="height:93%"></i></div><span data-bar-period>Şubat</span></div><div><span data-bar-value>28.000 TL</span><div class="ap-bar-track"><i style="height:100%"></i></div><span data-bar-period>Mart</span></div></div><p class="ap-table-hint" id="ap-table-hint">Tüm sütunları görmek için tabloyu yatay kaydırabilirsiniz.</p><div class="ap-table-wrap" tabindex="0" role="region" aria-label="Örnek dönem raporu" aria-describedby="ap-table-hint"><table class="ap-table"><caption>Temsili teşvik karşılaştırması</caption><thead><tr><th scope="col">Dönem</th><th scope="col">Hesaplanan</th><th scope="col">Bildirilen</th><th scope="col">Fark</th></tr></thead><tbody data-report-rows><tr><th scope="row">Ocak</th><td>24.000 TL</td><td>19.200 TL</td><td>4.800 TL</td></tr><tr><th scope="row">Şubat</th><td>26.000 TL</td><td>20.800 TL</td><td>5.200 TL</td></tr><tr><th scope="row">Mart</th><td>28.000 TL</td><td>22.400 TL</td><td>5.600 TL</td></tr></tbody></table></div><button type="button" class="at-demo-next" data-ap-download data-ap-enhanced hidden>Örnek CSV’yi indirin</button>'''
    elif widget=='simulation':
        body='''<h2>Örnek senaryonuzu kurun.</h2><p>Çalışan sayısı ve birim tutarla toplamın nasıl değiştiğini görün.</p><div class="ap-simulation-fields" data-ap-enhanced hidden><div class="ap-field"><label for="ap-count">Çalışan sayısı</label><input id="ap-count" type="number" min="0" max="1000" step="1" value="120" inputmode="numeric" aria-describedby="ap-sim-error"><label class="sr-only" for="ap-range">Çalışan sayısını kaydırarak seçin</label><input id="ap-range" type="range" min="0" max="1000" step="1" value="120"></div><div class="ap-field"><label for="ap-unit">Çalışan başına örnek tutar (TL)</label><input id="ap-unit" type="number" min="0" max="100000" step="1" value="800" inputmode="numeric" aria-describedby="ap-sim-error"></div>'''+combo('ap-sites','Örnek işyeri sayısı',[('3','3 işyeri'),('1','1 işyeri'),('6','6 işyeri')])+'''</div><p id="ap-sim-error" class="ap-error" role="alert" hidden></p><div class="ap-sim-result"><span>Örnek aylık toplam</span><strong data-sim-total>96.000 TL</strong><p data-sim-formula>120 çalışan × 800 TL</p><span>12 ay aynı varsayımla</span><b data-sim-year>1.152.000 TL</b></div><ul class="ap-distribution" data-sim-distribution><li>İşyeri 1: 40 çalışan · 32.000 TL</li><li>İşyeri 2: 40 çalışan · 32.000 TL</li><li>İşyeri 3: 40 çalışan · 32.000 TL</li></ul><p class="ap-caption">Bu araç yalnızca varsayımları çarpar; SGK mevzuatına göre uygunluk veya teşvik hesabı yapmaz.</p>'''
    elif widget=='health':
        controls='<div data-ap-enhanced hidden>'+combo('ap-status','Örnek rapor durumu',[('all','Tüm durumlar'),('pending','Onay bekleyen'),('approved','Onaylı')])+'</div>'
        body='''<h2>Örnek rapor listesi</h2><ul class="ap-records"><li data-record-status="pending"><div><strong>Örnek kayıt A</strong><span>Merkez sicil · İstirahat</span><span>Örnek dönem: 4–6 Kasım · 3 gün</span></div><b>Onay bekleyen</b></li><li data-record-status="approved"><div><strong>Örnek kayıt B</strong><span>Üretim sicili · İstirahat</span><span>Örnek dönem: 7–8 Kasım · 2 gün</span></div><b>Onaylı</b></li><li data-record-status="pending"><div><strong>Örnek kayıt C</strong><span>Bölge sicili · Analık</span><span>Örnek dönem: 1–30 Kasım · 30 gün</span></div><b>Onay bekleyen</b></li></ul><p class="ap-caption" data-health-count>3 örnek kayıt gösteriliyor.</p>'''
    caption='İşleyişi anlatan temsili ekran; gerçek işlem yapılmaz.'
    if widget=='reports':caption='İşletmeler ve tutarlar raporlamayı anlatan örnek verilerdir.'
    return f'''<figure class="at-laptop ap-device" data-ap-widget="{widget}"><div class="at-laptop-screen"><div class="at-screen-top"><strong>Segika<span aria-hidden="true">.</span></strong><span>Temsili çalışma alanı</span></div><div class="ap-screen-inner"><span class="at-sample-tag">Örnek görünüm</span>{controls}<div class="ap-screen-content">{body}</div></div></div><div class="at-laptop-base" aria-hidden="true"></div><figcaption>{caption}</figcaption><p class="sr-only" role="status" aria-live="polite" data-ap-status></p></figure>'''
def cards(paths,current,category=False):
    out=[]
    for target in paths:
        if target==current:continue
        entry=BY_PATH[target];c=CONTENT.get(target,{})
        title=c.get('title',entry['title']);description=c.get('lead','SGK teşvik hesaplama, raporlama ve entegrasyon özelliklerini birlikte inceleyin.')
        kind='Teşvik rehberi' if entry['template']=='article' else ('Vizite' if target in [V,'/program-ozellikleri/sgk-saglik-raporu-takibi/','/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/','/program-ozellikleri/sgk-is-kazasi-takibi/'] else 'Ürün ve özellikler')
        out.append(f'<article class="ap-link-card" data-ap-card data-category="{esc(kind)}"><span class="at-eyebrow">{kind}</span><h3><a href="{href(target,current)}">{esc(title)}</a></h3><p>{esc(description)}</p></article>')
    return ''.join(out)
def source_note(p):
    extra=f' <a href="{p["officialSource"]}" target="_blank" rel="noopener">SGK: güncel teşvik açıklamaları</a> · 1 Aralık 2026 tarihinde kontrol edildi.' if p.get('officialSource') else ''
    return f'<p class="ap-source">İçerik kaynağı: <a href="{esc(p["source"])}" target="_blank" rel="noopener">Segika ürün ve bilgi sayfası</a>.{extra}</p>'
def render(path,p):
    layout = GUIDES[path.strip('/').split('/')[-1].split('-')[0]][0] if p['widget']=='article' else ('index-'+p['listingGroup'] if p['widget']=='listing' else p['widget'])
    entry=BY_PATH[path];prefix='../'*len(path.strip('/').split('/'));parent=V if 'vizite' in path or 'saglik' in path or 'kazasi' in path else P
    head=f'''<!doctype html>
<html lang="tr" data-brand="segika-green"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{esc(p['title'])} | Segika</title><meta name="description" content="{esc(p['lead'])}"><link rel="canonical" href="{SEO[path]['canonical']}"><meta name="robots" content="{SEO[path]['robots']}"><meta property="og:type" content="{'article' if p['widget']=='article' else 'website'}"><meta property="og:site_name" content="Segika"><meta property="og:locale" content="tr_TR"><meta property="og:title" content="{esc(p['title'])} | Segika"><meta property="og:description" content="{esc(p['lead'])}"><meta property="og:url" content="{SEO[path]['canonical']}"><meta name="theme-color" content="#101713"><link rel="icon" href="{prefix}assets/media/brand/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{prefix}assets/media/brand/apple-touch-icon.png"><link rel="manifest" href="{prefix}site.webmanifest"><script>try{{if(localStorage.getItem('segika-tema')==='acik')document.documentElement.classList.add('theme-light')}}catch(e){{}}</script><link rel="stylesheet" href="{prefix}assets/css/ali-fonts.css?v=1" data-segika-local-fonts>
'''
    for f in ['base.css?v=green1','mobile-overlays.css?v=green1','light-mode.css?v=green1','palette.css?v=3','theme.css?v=25','ali-pages-base.css?v=5','ali-pages.css?v=3','ali-experience.css?v=3']:head+=f'<link rel="stylesheet" href="{prefix}assets/css/{f}">\n'
    for font in ['figtree-latin','figtree-latin-ext','red-hat-display-latin','red-hat-display-latin-ext']:
        head+=f'<link rel="preload" href="{prefix}assets/fonts/ali/{font}.woff2" as="font" type="font/woff2" crossorigin>\n'
    # Load consent positioning before its asynchronous script can focus the modal.
    head+=f'<link rel="stylesheet" href="{prefix}assets/vendor/cookieconsent/cookieconsent.css?v=3.1.0">\n'
    for f in ['layout.js?v=20261201ink5','ali-ui.js?v=4','ali-pages.js?v=3','ali-experience.js?v=2']:head+=f'<script src="{prefix}assets/js/{f}" defer></script>\n'
    social='https://www.segika.com/assets/media/ali-social/'+path.strip('/').replace('/','-')+'.png'
    head+=f'<meta property="og:image" content="{social}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{esc(p["title"])} — Segika"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{esc(p["title"])} | Segika"><meta name="twitter:description" content="{esc(p["lead"])}"><meta name="twitter:image" content="{social}">\n'
    schema={'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Ana sayfa','item':'https://www.segika.com/'},{'@type':'ListItem','position':2,'name':p['title'],'item':SEO[path]['canonical']}]}
    head+=f'<script type="application/ld+json">{htmljson(schema)}</script></head>\n'
    body=f'''<body data-page="ali-{path.strip('/').split('/')[-1]}" data-layout="full" data-ali-page data-ali-family="{p['widget']}" data-ali-layout="{layout}"><div id="header-slot"><a class="skip" href="#main">İçeriğe geç</a><div class="container at-fallback"><a class="logo" href="{prefix}" aria-label="Segika ana sayfa">Segika<i></i></a><a class="btn btn-o" href="{prefix}#teklif">Teklif alın</a></div></div><main id="main" tabindex="-1"><section class="at-hero ap-hero" data-ap-surface="hero" aria-labelledby="ap-title"><div class="container"><nav class="at-breadcrumb" aria-label="İçerik yolu"><ol><li><a href="{prefix}">Ana sayfa</a></li><li aria-current="page">{esc(p['title'])}</li></ol></nav><div class="{'ap-hero-text ax-has-accessory' if p['widget'] in ['article','listing'] else 'at-hero-grid'}"><div class="at-intro"><p class="at-eyebrow">{esc(p['title'])}</p><h1 id="ap-title">{esc(p['hero'])}</h1><p class="at-lead">{esc(p['lead'])}</p><div class="at-actions"><a class="btn btn-o" href="{prefix}#teklif">Teklif alın</a><a class="at-text-link" href="#{'icerikler' if p['widget']=='listing' else 'ayrintilar'}">{'İçerikleri bulun' if p['widget']=='listing' else 'Ayrıntıları inceleyin'}</a></div></div>{screen(p)}{accessory(path,p)}</div></div></section>'''
    body+=f'<nav class="at-section-nav" aria-label="Ürünler ve rehber"><div class="container"><a href="{href(P,path)}">SGK Teşvik</a><a href="{href(V,path)}">SGK Vizite</a><a href="{href("/kategori/sgk-tesvikleri/",path)}">Teşvik rehberi</a></div></nav>'
    if p['widget'] not in ('listing','article'): body+=story(path,p)
    if p['widget']=='listing':
        group=p['listingGroup'];members=[x for x in BY_PATH if (BY_PATH[x]['template']=='article' if group=='articles' else x in ([P]+[x for x in BY_PATH if x.startswith('/program-ozellikleri/') and not any(y in x for y in ['saglik','kazasi'])] if group=='incentives' else [V,'/program-ozellikleri/sgk-saglik-raporu-takibi/','/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/','/program-ozellikleri/sgk-is-kazasi-takibi/']))]
        placeholder={'articles':'Örneğin: 6111, Ar-Ge, prim indirimi','incentives':'Örneğin: rapor, entegrasyon, simülasyon','vizite':'Örneğin: sağlık raporu, onay, iş kazası'}.get(group,'Başlık veya konu')
        body+=f'<section class="at-section at-paper" data-ap-surface="directory" id="icerikler" tabindex="-1" aria-labelledby="ap-list-title"><div class="container"><h2 id="ap-list-title">İlgili içerikler</h2><div class="ap-search" data-ap-enhanced hidden><label for="ap-search">Başlık veya konu arayın</label><input id="ap-search" type="search" placeholder="{placeholder}" autocomplete="off" aria-controls="ap-card-list" aria-describedby="ap-search-status"><button type="button" class="ap-reset" data-ap-reset>Aramayı temizle</button></div><p id="ap-search-status" role="status" aria-live="polite" data-ap-result>{len(members)} içerik listeleniyor.</p><div class="ap-card-grid" id="ap-card-list">{cards(members,path)}</div><p class="ap-empty" data-ap-empty hidden>Aramanızla eşleşen içerik bulunamadı. Farklı bir kelime deneyin veya aramayı temizleyin.</p>{source_note(p)}</div></section>'
    else:
        toc='<nav class="ap-toc" aria-label="Bu sayfada"><strong>Bu sayfada</strong>'+''.join(f'<a href="#{s["id"]}">{esc(s["heading"])}</a>' for s in p['sections'])+'</nav>'
        if p['widget']=='article': toc=toc.replace('</nav>',reading_bar()+'</nav>')
        blocks=''.join(f'<section data-ax-chapter="{i+1:02d}" id="{s["id"]}" tabindex="-1" aria-labelledby="{s["id"]}-title"><h2 id="{s["id"]}-title">{esc(s["heading"])}</h2><p>{esc(s["text"])}</p>{rows(s["items"])}</section>' for i,s in enumerate(p['sections']))
        meta=f'<dl class="ap-law-meta"><div><dt>Yasal dayanak</dt><dd>{esc(p["basis"])}</dd></div><div><dt>Bildirim kodu</dt><dd>{esc(p["reportCode"])}</dd></div></dl>' if p['widget']=='article' else ''
        if p['widget']=='article':
            meta+=f'<p class="ap-reviewed">Güncellik kontrolü: 1 Aralık 2026 · <a href="{esc(p["officialSource"])}" target="_blank" rel="noopener">Güncel SGK kaynağı</a></p>'
        body+=f'<section class="at-section at-paper" data-ap-surface="reading" id="ayrintilar" tabindex="-1" aria-label="{esc(p["title"])} ayrıntıları"><div class="container ap-editorial {"ax-editorial" if p["widget"]!="article" else "ax-article-reading"}">{toc}<div class="ap-prose">{meta}{blocks}{source_note(p)}</div></div></section>'
    if p.get('statistics'):
        body+='<section class="at-section" data-ap-surface="facts" aria-labelledby="ap-stat-title"><div class="container"><p class="at-eyebrow">Segika’nın aylık işlem hacmi</p><h2 id="ap-stat-title">Birlikte yürütülen işlerin ölçeği.</h2><dl class="at-stats">'+''.join(f'<div><dt>{f["label"]}</dt><dd data-live-fact="{f["id"]}">{f["display"]}</dd></div>' for f in FACTS['facts'])+'</dl><p class="at-source-note">'+esc(FACTS['scopeNote'])+f' <a href="{FACTS["scopeSource"]}" target="_blank" rel="noopener">Kaynak ve kapsam</a></p></div></section>'
    if p.get('phone'):
        body+='<section class="at-section" data-ap-surface="use" aria-labelledby="ap-phone-title"><div class="container at-use-grid"><div><p class="at-eyebrow">Sicil ve durum birlikte</p><h2 id="ap-phone-title">Ekibiniz için anlaşılır bir özet.</h2><p>Raporun hangi işyerine ait olduğunu ve takip aşamasını aynı görünümde değerlendirin.</p></div><figure class="at-phone-scene"><div class="at-phone"><div class="at-phone-speaker" aria-hidden="true"></div><div class="at-phone-content"><span class="at-eyebrow">Temsili mobil ekran</span><h3>Rapor özeti</h3><p>Örnek işyeri</p><div class="at-phone-metric"><span>Örnek kayıt</span><strong>3</strong></div><dl><div><dt>Takip</dt><dd>Liste</dd></div><div><dt>Onay</dt><dd>Kural</dd></div><div><dt>İş kazası</dt><dd>Bilgi</dd></div></dl><span class="at-phone-home" aria-hidden="true"></span></div></div><figcaption>İşleyişi anlatan temsili rapor görünümü.</figcaption></figure></div></section>'
    if p['faq']:
        body+='<section class="at-section at-paper" data-ap-surface="faq" aria-labelledby="ap-faq-title"><div class="container at-faq-grid"><div><p class="at-eyebrow">Merak ettikleriniz</p><h2 id="ap-faq-title">Sık sorulan sorular</h2></div><div class="at-faq">'+''.join(f'<details><summary>{esc(f["question"])}</summary><div><p>{esc(f["answer"])}</p></div></details>' for f in p['faq'])+'</div></div></section>'
    body+='<section class="at-section" data-ap-surface="related" aria-labelledby="ap-related-title"><div class="container"><h2 id="ap-related-title">Birlikte inceleyin</h2><div class="ap-card-grid" data-card-count="'+str(len([x for x in p['related'] if x!=path]))+'">'+cards(p['related'],path)+'</div></div></section>'
    body+=f'</main><div id="footer-slot"><footer class="container at-fallback"><a href="{prefix}">Segika ana sayfa</a><a href="{prefix}#teklif">Teklif alın</a></footer></div><script type="application/json" id="ap-data">{htmljson({"panels":p["panels"]})}</script></body></html>\n'
    return (head+body).replace('><', '>\n<')
for path,p in CONTENT.items():
    target=ROOT/'site'/BY_PATH[path]['file'];target.parent.mkdir(parents=True,exist_ok=True);target.write_text(render(path,p))
for entry in PLAN['pages']:
    entry['status']='implemented'
    route=SEO[entry['path']];route['file']=entry['file']
PLAN['scope']='Ali’ye ait 21 sayfa uygulandı; kullanıcı incelemesi bekleniyor.'
(ROOT/'seo/ali-pages.json').write_text(json.dumps(PLAN,ensure_ascii=False,indent=2)+'\n')
# Preserve the original one-route-per-line inventory formatting for easy staging.
route_path=ROOT/'seo/routes.json';lines=route_path.read_text().splitlines(keepends=True)
for i,line in enumerate(lines):
    match=re.search(r'"path": "([^"]+)"',line)
    if match and match[1] in BY_PATH and '"file"' not in line:
        tail=line.rstrip('\n');nl='\n' if line.endswith('\n') else ''
        end=tail.rfind('}');lines[i]=tail[:end]+', "file": '+json.dumps(BY_PATH[match[1]]['file'])+tail[end:]+nl
route_path.write_text(''.join(lines))
print(f'{len(CONTENT)} sayfa oluşturuldu; 21 rota eşleştirildi.')
