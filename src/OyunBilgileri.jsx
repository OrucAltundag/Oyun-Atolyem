import React, {useState} from 'react';

export default function OyunBilgileri({oyun, kaydet, sil}) {
  const [form, setForm] = useState({...oyun});
  const [mesaj, setMesaj] = useState('');
  function degistir(e) { setForm({...form, [e.target.name]:e.target.value}); setMesaj(''); }
  function gonder(e) {
    e.preventDefault();
    if (!form.ad.trim()) return;
    kaydet({...form, ad:form.ad.trim(), tanim:form.tanim.trim(), not:form.not.trim()});
    setMesaj('Oyun bilgileri kaydedildi.');
  }
  return <section>
    <div className="sayfa-baslik"><div><h1>Oyun bilgileri</h1><p>Projenin kimliğini ve tasarım notlarını düzenle.</p></div></div>
    <form className="panel" onSubmit={gonder}>
      <h2>Genel bilgiler</h2>
      <div className="form-grid">
        <label>Oyun adı<input name="ad" value={form.ad} onChange={degistir} required /></label>
        <label>Oyun türü<input name="tur" value={form.tur} onChange={degistir}/></label>
        <label>Platform<input name="platform" value={form.platform} onChange={degistir}/></label>
        <label>Geliştirme durumu<select name="durum" value={form.durum} onChange={degistir}><option>Planlanıyor</option><option>Geliştiriliyor</option><option>Tamamlandı</option></select></label>
      </div>
      <h2>Oyun tanımı</h2><label>Oyunun amacı ve oynanışı<textarea name="tanim" rows={6} value={form.tanim} onChange={degistir}/></label>
      <h2>Geliştirme notları</h2><label>Ek bilgiler<textarea name="not" rows={4} value={form.not} onChange={degistir}/></label>
      <div className="butonlar"><button className="birincil">Bilgileri kaydet</button><button type="button" onClick={() => {setForm({...oyun});setMesaj('');}}>Vazgeç</button></div>
      {mesaj && <p className="basari" role="status">{mesaj}</p>}
    </form>
    <button className="tehlike" onClick={sil}>Bu oyunu sil</button>
  </section>;
}
