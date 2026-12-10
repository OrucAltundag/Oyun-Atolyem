import React, {useState} from 'react';
import {yeniId} from './veriler.js';

export default function Medya({oyun,tip,gruplar,medya,grupGuncelle,medyaGuncelle,medyaKaldir}) {
  const gorsel = tip === 'gorsel';
  const liste = gruplar.filter(g=>g.oyun===oyun.id && g.tip===tip);
  const [secili,setSecili] = useState(liste[0]?.id || '');
  const [grupAdi,setGrupAdi] = useState('');
  const [buyukGorsel,setBuyukGorsel] = useState(null);
  const grup = liste.find(g=>g.id===secili);
  const dosyalar = medya.filter(m=>m.grup===secili && m.tip===tip);

  function grupEkle(e) {
    e.preventDefault();
    if (!grupAdi.trim()) return;
    const yeni = {id:yeniId(),oyun:oyun.id,tip,ad:grupAdi.trim()};
    grupGuncelle([...gruplar,yeni]);setSecili(yeni.id);setGrupAdi('');setBuyukGorsel(null);
  }
  function grupDuzenle() {
    if (!grup) return;
    const ad = prompt('Grubun yeni adı:',grup.ad);
    if (!ad || !ad.trim()) return;
    grupGuncelle(gruplar.map(g=>g.id===secili?{...g,ad:ad.trim()}:g));
  }
  function grupSil() {
    if (!grup || !confirm(grup.ad+' ve içindeki dosyalar kaldırılsın mı?')) return;
    medyaKaldir(dosyalar);
    grupGuncelle(gruplar.filter(g=>g.id!==secili));
    setSecili(liste.find(g=>g.id!==secili)?.id||'');setBuyukGorsel(null);
  }
  function dosyaEkle(e) {
    if (!grup) return;
    const eklenen = [];
    const tur = gorsel?'image/':'audio/';
    for (const dosya of e.target.files) {
      if (!dosya.type.startsWith(tur)) {alert(dosya.name+' uygun dosya türünde değil.');continue;}
      if (dosya.size > 30*1024*1024) {alert(dosya.name+' 30 MB sınırını aşıyor.');continue;}
      eklenen.push({id:yeniId(),grup:secili,tip,ad:dosya.name,url:URL.createObjectURL(dosya),gecici:true});
    }
    medyaGuncelle(eski=>[...eski,...eklenen]);
    e.target.value='';
  }
  function dosyaSil(m) {if (confirm(m.ad+' kaldırılsın mı?')) {medyaKaldir([m]);setBuyukGorsel(null);}}
  function dosyaTasi(id,hedef) {
    if (!hedef || hedef===secili) return;
    if (!confirm('Dosya seçilen gruba taşınsın mı?')) return;
    medyaGuncelle(eski=>eski.map(m=>m.id===id?{...m,grup:hedef}:m));setBuyukGorsel(null);
  }
  return <section>
    <div className="sayfa-baslik"><div><h1>{gorsel?'Oyun görselleri':'Ses dosyaları'}</h1><p>{oyun.ad} · Dosyaları gruplandır ve önizle.</p></div></div>
    <div className="bilgi-notu">Yüklediğin dosyalar sunucuya gönderilmez. Sayfayı yenileyince geçici dosyalar kaybolur; grup isimleri kalır. Örnek dosyalar proje içindedir. Örnek dosya taşımaları oturumluktur.</div>
    <form className="panel" onSubmit={grupEkle}><h2>Gruplar</h2><div className="yan-yana"><input aria-label="Yeni grup adı" placeholder="Yeni grup adı" value={grupAdi} onChange={e=>setGrupAdi(e.target.value)} required/><button className="birincil">+ Grup ekle</button></div><div className="grup-listesi">{liste.map(g=><button type="button" className={secili===g.id?'grup-secili':''} key={g.id} onClick={()=>{setSecili(g.id);setBuyukGorsel(null);}}>▰ {g.ad} ({medya.filter(m=>m.grup===g.id).length})</button>)}</div></form>
    {grup ? <><div className="satir medya-baslik"><h2>{grup.ad}</h2><div className="butonlar"><button onClick={grupDuzenle}>Grubu düzenle</button><button className="tehlike" onClick={grupSil}>Grubu sil</button></div></div><label className="yukleme">+ {gorsel?'Görsel':'Ses'} dosyası seç (en fazla 30 MB / dosya)<input type="file" multiple accept={gorsel?'image/*':'audio/*'} onChange={dosyaEkle}/></label>
    <div className="medya-grid">{dosyalar.map(m=><article className="panel medya-karti" key={m.id}>{gorsel?<button className="resim-onizleme" onClick={()=>setBuyukGorsel(m)} aria-label={m.ad+' büyüt'}><img src={m.url} alt={m.ad}/></button>:<audio controls preload="metadata" src={m.url}/>}<h3>{m.ad}</h3><small>{m.gecici?'Oturumluk dosya':'Örnek dosya'}</small><label>Grup değiştir<select value={secili} onChange={e=>dosyaTasi(m.id,e.target.value)}>{liste.map(g=><option key={g.id} value={g.id}>{g.ad}</option>)}</select></label><button className="tehlike" onClick={()=>dosyaSil(m)}>Dosyayı kaldır</button></article>)}</div>
    {!dosyalar.length&&<div className="bos">Bu grupta henüz dosya yok.</div>}</>:<div className="bos">Dosya eklemek için önce bir grup oluştur veya seç.</div>}
    {buyukGorsel&&<div className="modal" role="dialog" aria-label="Görsel önizleme" aria-modal="true" onClick={()=>setBuyukGorsel(null)}><div className="modal-icerik" onClick={e=>e.stopPropagation()}><div className="satir"><h3>{buyukGorsel.ad}</h3><button onClick={()=>setBuyukGorsel(null)}>Kapat ×</button></div><img src={buyukGorsel.url} alt={buyukGorsel.ad}/></div></div>}
  </section>;
}
