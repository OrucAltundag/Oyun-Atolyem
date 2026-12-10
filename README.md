# OyunAtölyem 🎮

OyunAtölyem, oyun geliştirme projelerinin bilgilerini, görevlerini, kurallarını, karakterlerini ve medya dosyalarını tek bir çalışma alanından yönetmek için geliştirilen bir web uygulamasıdır.

Bu proje, Software Persona Yazılım programının Web Geliştirme – JavaScript eğitimi kapsamında hazırlanmıştır. HTML, CSS ve JavaScript ile başlayan uygulama daha sonra React ve Vite kullanılarak geliştirilmiştir.

![OyunAtölyem ana çalışma alanı](screenshots/01-ana-ekran.png)

## Özellikler

- Oyun ekleme, seçme, düzenleme ve silme; her oyuna ait kayıtları ayrı yönetme.
- Oyun tanımı, türü, platformu, geliştirme durumu ve notlarını düzenleme.
- Görev ekleme, listeleme, güncelleme ve silme (CRUD); durum ve öncelik yönetimi.
- Oyuna ve duruma göre filtreleme, görev adına göre arama.
- Seçilen oyuna veya tüm oyunlara ait görev istatistikleri ve tamamlanma oranı.
- Oyun kuralları ve karakter kayıtları için CRUD ve arama işlemleri.
- Görsel ve ses gruplarını oluşturma, yeniden adlandırma ve silme; dosya önizleme, ses oynatma, taşıma ve kaldırma.
- VS Code tarzında koyu arayüz, hızlı işlemler ve mobil uyumlu tasarım.

## Kullanılan teknolojiler

| Teknoloji | Kullanım amacı |
| --- | --- |
| HTML5 ve JSX | Sayfa ve bileşen yapısı |
| CSS3 (Pure CSS) | Arayüz ve responsive tasarım |
| JavaScript | Veri işleme, CRUD, filtreleme ve hesaplama |
| React | Bileşenler, props, useState ve useEffect ile veri yönetimi |
| Vite | Geliştirme ortamı ve üretim derlemesi |
| LocalStorage | Metin kayıtlarının tarayıcıda saklanması |

## Kurulum ve çalıştırma

Node.js ve npm kurulu olmalıdır. Proje klasörünü VS Code ile açarak terminalde aşağıdaki komutları çalıştırın:

```bash
npm install
npm run dev
```

Terminalde gösterilen yerel adresi tarayıcıda açın (genellikle `http://localhost:5173/`).

Yayınlanabilir sürümü oluşturmak ve yerel olarak önizlemek için:

```bash
npm run build
npm run preview
```

Derleme çıktısı `dist/` klasöründe oluşur. Proje Live Server yerine Vite ile çalışır.

## Ekran görüntüleri

### Oyun bilgileri
Oyun tanımı, genel bilgiler ve geliştirme notları.

![Oyun bilgileri](screenshots/02-oyun-bilgileri.png)

### Görev yönetimi
Görev listesi, arama, filtreler ve oyun bazlı istatistikler.

![Görev yönetimi](screenshots/03-gorevler.png)

### Oyun kuralları
Oyun kurallarının oluşturulması ve yönetilmesi.

![Oyun kuralları](screenshots/04-oyun-kurallari.png)

### Karakterler
Karakter adları, rolleri, özellikleri ve açıklamaları.

![Karakter yönetimi](screenshots/05-karakterler.png)

### Görsel yönetimi
Görsel grupları, dosya seçimi ve önizleme.

![Görsel yönetimi](screenshots/06-medya.png)

### Ses yönetimi
Ses grupları, dosya seçimi ve ses oynatma.

![Ses yönetimi](screenshots/07-music.png)

## Veri saklama

Oyun bilgileri, görevler, kurallar, karakterler ve medya grup isimleri LocalStorage ile tarayıcıda saklanır. Kullanıcının yüklediği fotoğraf ve ses dosyaları yalnızca açık sayfa oturumunda önizlenir; sayfa yenilendiğinde bu geçici dosyalar kaldırılır. Örnek medya dosyaları proje içinde yer alır; örnek dosya taşıma işlemleri de oturumluktur. Dosyalar sunucuya gönderilmez. Uygulamada harici veritabanı, backend veya üyelik sistemi bulunmaz. Veriler cihazlar arasında eşitlenmez.

## Proje yapısı

```text
Oyun-Atolyem/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── OyunBilgileri.jsx
│   ├── Gorevler.jsx
│   ├── Kayitlar.jsx
│   ├── Medya.jsx
│   ├── veriler.js
│   └── style.css
├── public/ornekler/
├── screenshots/
├── docs/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── netlify.toml
└── README.md
```

`src/` güncel React uygulamasını, `public/ornekler/` örnek medya dosyalarını, `screenshots/` proje ekran görüntülerini ve `docs/` proje belgelerini içerir. İlk eğitim aşamalarındaki HTML, CSS ve Vanilla JavaScript çalışmaları güncel React sürümünden ayrıdır.

## Test ve yayınlama durumu

- 50 manuel fonksiyonel test ve oyun bazlı istatistik düzeltmesi için 5 ek test başarılı olarak tamamlandı.
- Vite üretim derlemesi (`npm run build`) başarılı: 34 modül, 575 ms (yerel test ortamında).
- Üretim sürümünün tarayıcı önizlemesi kontrol edildi.
- Netlify için derleme komutu `npm run build`, yayın klasörü `dist` olarak yapılandırılmıştır.
- Canlı uygulama bağlantısı yayınlama tamamlandıktan sonra eklenecektir.

## Hazırlayan

Oruç Altundağ — Software Persona Yazılım / Web Geliştirme – JavaScript Projesi (2026)
