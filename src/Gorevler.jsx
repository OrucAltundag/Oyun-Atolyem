import React, {useState} from 'react';
import {durumlar, oncelikler, yeniId} from './veriler.js';

export default function Gorevler({oyun, oyunlar, gorevler, guncelle, formAc}) {
  const bosForm = {ad:'', oyun:oyun.id, aciklama:'', oncelik:'', durum:'Bekliyor'};
  const [form, setForm] = useState(bosForm);
  const [duzenlenen, setDuzenlenen] = useState(null);
  const [acik, setAcik] = useState(formAc || false);
  const [oyunFiltre, setOyunFiltre] = useState(oyun.id);
  const [durumFiltre, setDurumFiltre] = useState('tumu');
  const [arama, setArama] = useState('');

  const gorunen = gorevler.filter(g => (oyunFiltre === 'tumu' || g.oyun === oyunFiltre) && (durumFiltre === 'tumu' || g.durum === durumFiltre) && g.ad.toLocaleLowerCase('tr-TR').includes(arama.trim().toLocaleLowerCase('tr-TR')));
  // İstatistikler seçilen oyuna göre hesaplanır.
  const istatistikGorevleri = gorevler.filter(g => oyunFiltre === 'tumu' || g.oyun === oyunFiltre);
  const toplam = istatistikGorevleri.length;
  const bekleyen = istatistikGorevleri.filter(g => g.durum === 'Bekliyor').length;
  const devam = istatistikGorevleri.filter(g => g.durum === 'Devam Ediyor').length;
  const biten = istatistikGorevleri.filter(g => g.durum === 'Tamamlandı').length;
  const oran = toplam ? biten / toplam * 100 : 0;
  const istatistikBaslik = oyunFiltre === 'tumu' ? 'Genel tamamlanma oranı' : 'Oyunun tamamlanma oranı';
  const istatistikOyunAdi = oyunFiltre === 'tumu' ? 'Tüm oyunların istatistiği.' : (oyunlar.find(o => o.id === oyunFiltre)?.ad || 'Seçilen oyun') + ' istatistiği.';

  function sifirla() {setForm(bosForm);setDuzenlenen(null);setAcik(false);}
  function degistir(e) {setForm({...form, [e.target.name]:e.target.value});}
  function kaydet(e) {
    e.preventDefault();
    if (!form.ad.trim() || !form.oyun || !form.oncelik) {alert('Zorunlu alanları doldur.');return;}
    const yeni = {...form, ad:form.ad.trim(), aciklama:form.aciklama.trim()};
    if (duzenlenen) guncelle(gorevler.map(g => g.id === duzenlenen ? {...g,...yeni,durum:g.durum} : g));
    else guncelle([...gorevler,{...yeni,id:yeniId(),durum:'Bekliyor'}]);
    sifirla();
  }
  function duzenle(g) {setForm({...g});setDuzenlenen(g.id);setAcik(true);}
  function sil(id) {if (confirm('Bu görev silinsin mi?')) {guncelle(gorevler.filter(g => g.id !== id));if (duzenlenen === id) sifirla();}}
  function durumDegistir(id,durum) {guncelle(gorevler.map(g => g.id === id ? {...g,durum} : g));}

  return <section>
    <div className="sayfa-baslik"><div><h1>Görevler</h1><p>Geliştirme işlerini planla ve takip et.</p></div><button className="birincil" onClick={() => {sifirla();setAcik(true);}}>+ Yeni görev</button></div>
    <div className="istatistik-grid">{[['Toplam',toplam],['Bekleyen',bekleyen],['Devam eden',devam],['Tamamlanan',biten]].map(([ad,sayi]) => <div className="istatistik" key={ad}><small>{ad}</small><strong>{sayi}</strong></div>)}</div>
    <div className="panel ilerleme"><div className="satir"><span>{istatistikBaslik}</span><b>%{oran.toLocaleString('tr-TR',{maximumFractionDigits:1})}</b></div><progress max="100" value={oran} aria-label={istatistikBaslik}/><small>{toplam} görevden {biten} tanesi tamamlandı. {istatistikOyunAdi}</small></div>
    {acik && <form className="panel" onSubmit={kaydet}><h2>{duzenlenen ? 'Görevi düzenle' : 'Yeni görev ekle'}</h2><div className="form-grid">
      <label>Görev adı<input required name="ad" value={form.ad} onChange={degistir}/></label>
      <label>Oyun<select required name="oyun" value={form.oyun} onChange={degistir}>{oyunlar.map(o => <option key={o.id} value={o.id}>{o.ad}</option>)}</select></label>
      <label>Öncelik<select required name="oncelik" value={form.oncelik} onChange={degistir}><option value="">Seçiniz</option>{Object.keys(oncelikler).map(k => <option key={k} value={k}>{oncelikler[k]}</option>)}</select></label>
    </div><label>Açıklama<textarea name="aciklama" rows="3" value={form.aciklama} onChange={degistir}/></label><div className="butonlar"><button className="birincil">{duzenlenen ? 'Güncelle' : 'Kaydet'}</button><button type="button" onClick={sifirla}>İptal</button></div></form>}
    <div className="filtreler"><label>Oyun<select value={oyunFiltre} onChange={e=>setOyunFiltre(e.target.value)}><option value="tumu">Tüm oyunlar</option>{oyunlar.map(o=><option key={o.id} value={o.id}>{o.ad}</option>)}</select></label><label>Durum<select value={durumFiltre} onChange={e=>setDurumFiltre(e.target.value)}><option value="tumu">Tüm durumlar</option>{durumlar.map(d=><option key={d}>{d}</option>)}</select></label><label>Ara<input placeholder="Görev adı" value={arama} onChange={e=>setArama(e.target.value)}/></label></div>
    <div className="liste-baslik">{gorunen.length} görev gösteriliyor</div>
    {gorunen.map((g,i)=><article className="kayit" key={g.id}><div className="satir"><h3>{i+1}. {g.ad}</h3><span className={'rozet '+g.oncelik}>{oncelikler[g.oncelik]}</span></div><small>{oyunlar.find(o=>o.id===g.oyun)?.ad}</small><p>{g.aciklama || 'Açıklama eklenmedi.'}</p><div className="satir kayit-alt"><label className="yan-yana">Durum <select value={g.durum} onChange={e=>durumDegistir(g.id,e.target.value)}>{durumlar.map(d=><option key={d}>{d}</option>)}</select></label><div className="butonlar"><button onClick={()=>duzenle(g)}>Düzenle</button><button className="tehlike" onClick={()=>sil(g.id)}>Sil</button></div></div></article>)}
    {!gorunen.length && <div className="bos">Filtreye uygun görev bulunamadı.</div>}
  </section>;
}
