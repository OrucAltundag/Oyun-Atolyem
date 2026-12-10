import React, {useState} from 'react';
import {yeniId} from './veriler.js';

// Kurallar ve karakterler benzer işlemler kullandığı için aynı bileşen.
export default function Kayitlar({tip, oyun, kayitlar, guncelle, formAc}) {
  const karakter = tip === 'karakterler';
  const ad = karakter ? 'Karakter' : 'Kural';
  const bosForm = {ad:'', kategori:'', rol:'', ozellik:'', aciklama:''};
  const [form,setForm] = useState(bosForm);
  const [duzenlenen,setDuzenlenen] = useState(null);
  const [acik,setAcik] = useState(formAc || false);
  const [arama,setArama] = useState('');
  const liste = kayitlar.filter(k => k.oyun === oyun.id && k.ad.toLocaleLowerCase('tr-TR').includes(arama.trim().toLocaleLowerCase('tr-TR')));
  function sifirla() {setForm(bosForm);setDuzenlenen(null);setAcik(false);}
  function degistir(e) {setForm({...form,[e.target.name]:e.target.value});}
  function kaydet(e) {
    e.preventDefault();
    if (!form.ad.trim()) return;
    const kayit = {...form, ad:form.ad.trim(), aciklama:form.aciklama.trim(), oyun:oyun.id};
    if (duzenlenen) guncelle(kayitlar.map(k=>k.id===duzenlenen ? {...k,...kayit} : k));
    else guncelle([...kayitlar,{...kayit,id:yeniId()}]);
    sifirla();
  }
  function sil(id) {
    if (!confirm(ad+' kaydı silinsin mi?')) return;
    guncelle(kayitlar.filter(k=>k.id!==id));
    if (duzenlenen===id) sifirla();
  }
  return <section>
    <div className="sayfa-baslik"><div><h1>{karakter?'Karakterler':'Oyun kuralları'}</h1><p>{oyun.ad} · {karakter?'Karakter bilgileri, rolleri ve özellikleri.':'Oynanış kurallarını ve açıklamalarını yönet.'}</p></div><button className="birincil" onClick={()=>{sifirla();setAcik(true);}}>+ {ad} ekle</button></div>
    {acik && <form className="panel" onSubmit={kaydet}><h2>{duzenlenen?ad+' düzenle':ad+' ekle'}</h2><div className="form-grid"><label>{ad} adı<input name="ad" required value={form.ad} onChange={degistir}/></label>
      {karakter?<><label>Rol<input name="rol" value={form.rol} onChange={degistir}/></label><label>Özellikler<input name="ozellik" value={form.ozellik} onChange={degistir} placeholder="Örn. sakin, hızlı"/></label></>:<label>Kategori<input name="kategori" value={form.kategori} onChange={degistir} placeholder="Örn. oynanış"/></label>}
    </div><label>{karakter?'Karakter bilgisi / hikâye':'Kural açıklaması'}<textarea name="aciklama" rows={5} value={form.aciklama} onChange={degistir}/></label><div className="butonlar"><button className="birincil">{duzenlenen?'Güncelle':'Kaydet'}</button><button type="button" onClick={sifirla}>İptal</button></div></form>}
    <label className="arama">{ad} ara<input value={arama} onChange={e=>setArama(e.target.value)} placeholder={ad+' adı'}/></label>
    <div className="liste-baslik">{liste.length} kayıt</div>
    {liste.map(k=><article className="kayit" key={k.id}><div className="satir"><h3>{k.ad}</h3><span className="rozet">{(karakter?k.rol:k.kategori)||'Genel'}</span></div>{karakter&&<p><b>Özellikler:</b> {k.ozellik||'Belirtilmedi'}</p>}<p>{k.aciklama||'Açıklama eklenmedi.'}</p><div className="butonlar"><button onClick={()=>{setForm({...bosForm,...k});setDuzenlenen(k.id);setAcik(true);}}>Düzenle</button><button className="tehlike" onClick={()=>sil(k.id)}>Sil</button></div></article>)}
    {!liste.length&&<div className="bos">Henüz {ad.toLocaleLowerCase('tr-TR')} kaydı bulunmuyor.</div>}
  </section>;
}
