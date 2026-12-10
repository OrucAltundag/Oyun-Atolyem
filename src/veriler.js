// Başlangıç kayıtları örnektir, gerçek oyun dokümanı değildir.
export const ilkVeriler = {
  oyunlar: [
    {id: 'kutu-sende', ad: 'Kutu Sende', tur: 'Bilgi ve şans', platform: 'Mobil', durum: 'Geliştiriliyor', tanim: 'Oyuncunun kutular arasından seçim yaptığı ve bankacı tekliflerini değerlendirdiği bir oyun.', not: 'Bankacı karakterleri ve görev akışı üzerinde çalışılıyor.'},
    {id: 'kalbindeki-ev', ad: 'Kalbindeki Ev', tur: '3D keşif', platform: 'Web', durum: 'Geliştiriliyor', tanim: 'Oyuncunun odaları keşfederek anılara ve sürprizlere ulaştığı bir ev deneyimi.', not: 'Oda tasarımları ve mobil kontroller geliştiriliyor.'},
    {id: 'diger', ad: 'Diğer', tur: 'Prototip', platform: 'Web', durum: 'Planlanıyor', tanim: 'Yeni oyun fikirleri için örnek çalışma alanı.', not: ''}
  ],
  gorevler: [
    {id:'g1', oyun:'kutu-sende', ad:'Bankacı Karakteri Tasarımı', aciklama:'Bankacı karakterinin tasarımını oluştur.', oncelik:'yuksek', durum:'Devam Ediyor'},
    {id:'g2', oyun:'kalbindeki-ev', ad:'İkinci Kat Tasarımı', aciklama:'Evin ikinci katına yeni odalar ekle.', oncelik:'orta', durum:'Bekliyor'},
    {id:'g3', oyun:'kutu-sende', ad:'Ana menü taslağı', aciklama:'Örnek menü görünümünü hazırla.', oncelik:'dusuk', durum:'Tamamlandı'},
    {id:'g4', oyun:'diger', ad:'Yeni oyun fikrini yaz', aciklama:'Prototip için fikirleri listele.', oncelik:'orta', durum:'Bekliyor'}
  ],
  kurallar: [
    {id:'k1', oyun:'kutu-sende', ad:'Kutu seçimi', kategori:'Oynanış', aciklama:'Oyuncu başlangıçta kendi kutusunu seçer.'},
    {id:'k2', oyun:'kutu-sende', ad:'Bankacı teklifi', kategori:'Oynanış', aciklama:'Oyuncu sunulan teklifi kabul edebilir veya oyuna devam edebilir.'},
    {id:'k3', oyun:'kalbindeki-ev', ad:'Odaları keşfet', kategori:'Keşif', aciklama:'Oyuncu evdeki odaları sırayla keşfedebilir.'},
    {id:'k4', oyun:'diger', ad:'Örnek kural', kategori:'Prototip', aciklama:'İlk oyun kuralını burada düzenleyebilirsin.'}
  ],
  karakterler: [
    {id:'c1', oyun:'kutu-sende', ad:'Simell', rol:'Bankacı', ozellik:'Sakin, kararlı', aciklama:'Bankacı karakteri için örnek kayıt.'},
    {id:'c2', oyun:'kutu-sende', ad:'Origi', rol:'Bankacı', ozellik:'Analitik, dikkatli', aciklama:'Mühendis bankacı için örnek kayıt.'},
    {id:'c3', oyun:'kalbindeki-ev', ad:'Sibel', rol:'Ana karakter', ozellik:'Meraklı, keşif odaklı', aciklama:'Ev deneyiminin ana karakteri için örnek kayıt.'},
    {id:'c4', oyun:'diger', ad:'Prototip karakter', rol:'Oyuncu', ozellik:'Henüz belirlenmedi', aciklama:'Yeni karakter taslağı.'}
  ],
  gruplar: [
    {id:'r1', oyun:'kutu-sende', tip:'gorsel', ad:'Arayüz Taslakları'},
    {id:'r2', oyun:'kutu-sende', tip:'gorsel', ad:'Karakterler'},
    {id:'r3', oyun:'kutu-sende', tip:'ses', ad:'Efektler'},
    {id:'r4', oyun:'kalbindeki-ev', tip:'gorsel', ad:'Oda Tasarımları'},
    {id:'r5', oyun:'kalbindeki-ev', tip:'ses', ad:'Ortam Sesleri'},
    {id:'r6', oyun:'diger', tip:'gorsel', ad:'Konseptler'},
    {id:'r7', oyun:'diger', tip:'ses', ad:'Test Sesleri'}
  ]
};

// Bu örnek dosyalar proje içinde bulunur, kullanıcı dosyalarıyla karışmaz.
export const ilkMedya = [
  {id:'m1', grup:'r1', tip:'gorsel', ad:'Kutu arayüzü.svg', url:'/ornekler/kutular.svg', gecici:false},
  {id:'m2', grup:'r2', tip:'gorsel', ad:'Karakter kartı.svg', url:'/ornekler/karakter.svg', gecici:false},
  {id:'m3', grup:'r3', tip:'ses', ad:'Seçim efekti.wav', url:'/ornekler/secim.wav', gecici:false},
  {id:'m4', grup:'r4', tip:'gorsel', ad:'Oda planı.svg', url:'/ornekler/oda.svg', gecici:false},
  {id:'m5', grup:'r5', tip:'ses', ad:'Ortam örneği.wav', url:'/ornekler/ortam.wav', gecici:false},
  {id:'m6', grup:'r6', tip:'gorsel', ad:'Konsept kartı.svg', url:'/ornekler/karakter.svg', gecici:false},
  {id:'m7', grup:'r7', tip:'ses', ad:'Test efekti.wav', url:'/ornekler/secim.wav', gecici:false}
];

export const durumlar = ['Bekliyor','Devam Ediyor','Tamamlandı'];
export const oncelikler = {dusuk:'Düşük', orta:'Orta', yuksek:'Yüksek'};
export function yeniId() { return crypto.randomUUID(); }
export const depoAnahtari = 'oyun-atolyem-v1';

export function verileriOku() {
  try {
    const kayit = localStorage.getItem(depoAnahtari);
    if (kayit) {
      const veri = JSON.parse(kayit);
      if (Array.isArray(veri.oyunlar) && veri.oyunlar.length > 0 &&
          Array.isArray(veri.gorevler) && Array.isArray(veri.kurallar) &&
          Array.isArray(veri.karakterler) && Array.isArray(veri.gruplar) &&
          Array.isArray(veri.gizliOrnekler)) return veri;
    }
  } catch (hata) { console.warn('Kayıt okunamadı:', hata); }
  return {...ilkVeriler, gizliOrnekler: []};
}
