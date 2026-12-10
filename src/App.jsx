import React, { useState, useEffect } from 'react';
import { verileriOku, depoAnahtari, ilkMedya, yeniId } from './veriler.js';
import Gorevler from './Gorevler.jsx';
import Kayitlar from './Kayitlar.jsx';
import Medya from './Medya.jsx';
import OyunBilgileri from './OyunBilgileri.jsx';

const menuler = [
  ['anasayfa','⌂','Çalışma alanı'], ['bilgi','▤','Oyun bilgileri'],
  ['gorevler','☑','Görevler'], ['kurallar','§','Oyun kuralları'],
  ['karakterler','♙','Karakterler'], ['gorsel','▧','Görseller'], ['ses','♫','Ses dosyaları']
];

export default function App() {
  const [veri, setVeri] = useState(verileriOku);
  const [oyunId, setOyunId] = useState(veri.oyunlar[0].id);
  const [sayfa, setSayfa] = useState('anasayfa');
  const [medya, setMedya] = useState(() => ilkMedya.filter(m => !veri.gizliOrnekler.includes(m.id) && veri.gruplar.some(g => g.id === m.grup)));
  const [kayitDurumu, setKayitDurumu] = useState('Yerel kayıt');
  const [mobilMenu, setMobilMenu] = useState(false);
  const [yeniIslem, setYeniIslem] = useState(0);
  const [hizliForm, setHizliForm] = useState('');

  const oyun = veri.oyunlar.find(o => o.id === oyunId) || veri.oyunlar[0];
  const oyunGorevleri = veri.gorevler.filter(g => g.oyun === oyun.id);
  const biten = oyunGorevleri.filter(g => g.durum === 'Tamamlandı').length;
  const oran = oyunGorevleri.length ? Math.round(biten / oyunGorevleri.length * 100) : 0;
  const baslik = menuler.find(m => m[0] === sayfa)[2];

  // Metin kayıtlarını ve grup isimlerini tarayıcıda sakla.
  useEffect(() => {
    try {
      localStorage.setItem(depoAnahtari, JSON.stringify(veri));
      setKayitDurumu('Yerel kayıt güncel');
    } catch (hata) {
      setKayitDurumu('Yerel kayıt başarısız!');
      console.warn(hata);
    }
  }, [veri]);

  function listeGuncelle(alan, liste) {
    setVeri(eski => ({...eski, [alan]: liste}));
  }

  function sayfaAc(ad) {
    setSayfa(ad);
    setHizliForm('');
    setMobilMenu(false);
  }

  function oyunEkle() {
    const ad = prompt('Yeni oyunun adı:');
    if (!ad || !ad.trim()) return;
    const yeni = {id:yeniId(), ad:ad.trim(), tur:'', platform:'', durum:'Planlanıyor', tanim:'', not:''};
    listeGuncelle('oyunlar', [...veri.oyunlar, yeni]);
    setOyunId(yeni.id);
    sayfaAc('bilgi');
  }

  function medyaKaldir(dosyalar) {
    dosyalar.forEach(m => { if (m.gecici) URL.revokeObjectURL(m.url); });
    const ids = dosyalar.map(m => m.id);
    setMedya(eski => eski.filter(m => !ids.includes(m.id)));
    const ornekIds = dosyalar.filter(m => !m.gecici).map(m => m.id);
    if (ornekIds.length) setVeri(eski => ({...eski, gizliOrnekler:[...eski.gizliOrnekler, ...ornekIds]}));
  }

  function oyunSil() {
    if (veri.oyunlar.length === 1) { alert('En az bir oyun kalmalıdır.'); return; }
    if (!confirm(oyun.ad + ' ve ona ait bütün kayıtlar silinsin mi?')) return;
    const grupIds = veri.gruplar.filter(g => g.oyun === oyun.id).map(g => g.id);
    medyaKaldir(medya.filter(m => grupIds.includes(m.grup)));
    const kalan = veri.oyunlar.filter(o => o.id !== oyun.id);
    setVeri(eski => ({...eski, oyunlar:kalan,
      gorevler:eski.gorevler.filter(g => g.oyun !== oyun.id),
      kurallar:eski.kurallar.filter(g => g.oyun !== oyun.id),
      karakterler:eski.karakterler.filter(g => g.oyun !== oyun.id),
      gruplar:eski.gruplar.filter(g => g.oyun !== oyun.id)}));
    setOyunId(kalan[0].id);
    sayfaAc('anasayfa');
  }

  function hizliIslem(hedef) {
    sayfaAc(hedef);
    setHizliForm(hedef);
    setYeniIslem(n => n + 1);
  }

  return (
    <div className="uygulama">
      <header className="ust-cubuk">
        <div className="marka"><button className="menu-ac" onClick={() => setMobilMenu(!mobilMenu)} aria-label="Menüyü aç veya kapat">☰</button><span className="logo">OA</span><strong>OyunAtölyem</strong><span className="ust-ayrac">/</span><span className="ust-yazi">Çalışma alanı</span></div>
        <div className="oyun-secici"><label htmlFor="aktif-oyun">Aktif oyun</label><select id="aktif-oyun" value={oyun.id} onChange={e => {setOyunId(e.target.value);setHizliForm('');}}>{veri.oyunlar.map(o => <option key={o.id} value={o.id}>{o.ad}</option>)}</select><button className="birincil" onClick={oyunEkle}>+ Oyun</button></div>
      </header>
      <div className="yerlesim">
        <nav className="aktivite" aria-label="Hızlı gezinme">{menuler.map(m => <button key={m[0]} title={m[2]} aria-label={m[2]} aria-current={sayfa === m[0] ? 'page' : undefined} className={sayfa === m[0] ? 'aktif' : ''} onClick={() => sayfaAc(m[0])}>{m[1]}</button>)}</nav>
        <aside className={'sol-panel ' + (mobilMenu ? 'acik' : '')}>
          <div className="panel-baslik">GEZGİN <span>···</span></div>
          <div className="proje-baslik">⌄ {oyun.ad}</div>
          {menuler.map(m => <button key={m[0]} aria-current={sayfa === m[0] ? 'page' : undefined} className={'gezgin-link ' + (sayfa === m[0] ? 'secili' : '')} onClick={() => sayfaAc(m[0])}><span>{m[1]}</span>{m[2]}</button>)}
          <div className="sol-alt"><small>OYUN PROJELERİ</small>{veri.oyunlar.map(o => <button key={o.id} className={'gezgin-link ' + (o.id === oyun.id ? 'secili' : '')} onClick={() => { setOyunId(o.id); setHizliForm(''); setMobilMenu(false); }}>▸ {o.ad}</button>)}</div>
        </aside>
        <main className="editor">
          <div className="sekme"><span>◈</span> {baslik} <button title="Çalışma alanına dön" aria-label="Sekmeyi kapat" onClick={() => sayfaAc('anasayfa')}>×</button></div>
          <div className="adres">{oyun.ad} <span>›</span> {baslik}</div>
          <div className="icerik">
            {sayfa === 'anasayfa' && <div className="bos-editor"><div className="buyuk-logo">OA</div><h1>OyunAtölyem</h1><p>Aktif proje: {oyun.ad}</p><p>Soldaki gezginden bir bölüm aç veya sağdaki hızlı işlemleri kullan.</p><button className="birincil" onClick={() => sayfaAc('bilgi')}>Oyun bilgilerini aç</button></div>}
            {sayfa === 'bilgi' && <OyunBilgileri key={oyun.id} oyun={oyun} kaydet={o => listeGuncelle('oyunlar', veri.oyunlar.map(x => x.id === o.id ? o : x))} sil={oyunSil}/>}
            {sayfa === 'gorevler' && <Gorevler key={oyun.id + '-' + yeniIslem} oyun={oyun} oyunlar={veri.oyunlar} gorevler={veri.gorevler} guncelle={l => listeGuncelle('gorevler',l)} formAc={hizliForm === sayfa}/>}
            {sayfa === 'kurallar' && <Kayitlar key={'k'+oyun.id+'-'+yeniIslem} tip="kurallar" oyun={oyun} kayitlar={veri.kurallar} guncelle={l => listeGuncelle('kurallar',l)} formAc={hizliForm === sayfa}/>}
            {sayfa === 'karakterler' && <Kayitlar key={'c'+oyun.id+'-'+yeniIslem} tip="karakterler" oyun={oyun} kayitlar={veri.karakterler} guncelle={l => listeGuncelle('karakterler',l)} formAc={hizliForm === sayfa}/>}
            {(sayfa === 'gorsel' || sayfa === 'ses') && <Medya key={oyun.id+sayfa} oyun={oyun} tip={sayfa} gruplar={veri.gruplar} medya={medya} grupGuncelle={l => listeGuncelle('gruplar',l)} medyaGuncelle={setMedya} medyaKaldir={medyaKaldir}/>}
          </div>
        </main>
        <aside className="sag-panel">
          <div className="panel-baslik">PROJE ÖZETİ</div>
          <h3>{oyun.ad}</h3><span className="rozet">{oyun.durum}</span>
          <div className="ozet-sayi"><span>Görevler</span><b>{oyunGorevleri.length}</b></div>
          <div className="ozet-sayi"><span>Tamamlanan</span><b>{biten}</b></div>
          <progress max="100" value={oran} aria-label="Oyun tamamlanma oranı"/><small>%{oran} tamamlandı</small>
          <div className="ozet-sayi"><span>Kurallar</span><b>{veri.kurallar.filter(g => g.oyun === oyun.id).length}</b></div>
          <div className="ozet-sayi"><span>Karakterler</span><b>{veri.karakterler.filter(g => g.oyun === oyun.id).length}</b></div>
          <div className="ozet-sayi"><span>Medya grupları</span><b>{veri.gruplar.filter(g => g.oyun === oyun.id).length}</b></div>
          <div className="panel-baslik hizli-baslik">HIZLI İŞLEMLER</div>
          <button className="hizli" onClick={() => hizliIslem('gorevler')}>+ Yeni görev</button>
          <button className="hizli" onClick={() => hizliIslem('kurallar')}>+ Yeni kural</button>
          <button className="hizli" onClick={() => hizliIslem('karakterler')}>+ Yeni karakter</button>
          <button className="hizli" onClick={() => sayfaAc('gorsel')}>▧ Görsel yönetimi</button>
          <button className="hizli" onClick={() => sayfaAc('ses')}>♫ Ses yönetimi</button>
          <div className="bilgi-notu">Metinler bu tarayıcıda saklanır. Yüklenen görseller ve sesler yalnızca oturum boyunca tutulur.</div>
        </aside>
      </div>
      <footer className="durum-cubugu"><span>◈ {oyun.ad}</span><span>{kayitDurumu} · React + CSS</span></footer>
    </div>
  );
}
