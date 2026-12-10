# OyunAtölyem — Geliştirme Planı

**Proje:** Tek sayfalı, mobil uyumlu oyun geliştirme görev takip uygulaması  
**Planlanan V1 teknolojileri:** HTML5, CSS3, Vanilla JavaScript; tarayıcıda `localStorage`  
**Mevcut aşama:** Aşama 1 — planlama ve klasör iskeleti  
**Durum:** Bu doküman bir geliştirme planıdır; aşağıdaki özellikler henüz uygulanmamıştır.

## 1. Proje amacı ve kapsam

Oyun geliştirme görevlerini tek bir panoda oluşturmak, listelemek, güncellemek, silmek ve takip etmek.

### V1 işlevleri

- **Oluşturma:** Yeni görev ekleme.
- **Listeleme:** Mevcut görevleri görüntüleme.
- **Güncelleme:** Görev alanlarını ve durumunu değiştirme.
- **Silme:** Seçilen görevi kaldırma.
- **Filtreleme:** Görevleri oyuna ve duruma göre gösterme.
- **İstatistik:** Tamamlanan görev sayısını gösterme.
- **Saklama:** Görevleri JavaScript aşamasında `localStorage` ile tarayıcıda saklama.

### Görev bilgileri (planlanan)

| Alan | Açıklama |
| --- | --- |
| `id` | Bir görevi diğerlerinden ayıran benzersiz kimlik. |
| `ad` | Görev başlığı. |
| `oyun` | Kutu Sende, Kalbindeki Ev veya Diğer. |
| `aciklama` | Görevin ayrıntıları. |
| `oncelik` | Düşük, Orta veya Yüksek. |
| `durum` | Bekliyor, Devam Ediyor veya Tamamlandı. |

Bu bir veri tasarımı önerisidir, çalışan JavaScript kodu değildir.

## 2. Temel arayüz bölümleri

1. **Üst alan (`header`):** OyunAtölyem başlığı ve kısa açıklama.
2. **Görev formu:** Ad, oyun seçimi, açıklama, öncelik ve kayıt eylemi.
3. **Görev filtreleri:** Oyun ve durum seçimleri.
4. **Özet alanı:** Toplam ve tamamlanan görev sayısı.
5. **Görev listesi:** Her görev için bilgi kartı, durum, düzenleme ve silme denetimleri.
6. **Alt alan (`footer`):** Kısa proje bilgisi.

İlk HTML alıştırmasındaki semantik yapı korunacak; sonradan yeni arayüz parçaları eklenecek.

## 3. Dosya ve klasör sorumlulukları

| Yol | Sorumluluk |
| --- | --- |
| `index.html` | Tek sayfanın semantik HTML yapısı ve form/kart alanları. |
| `css/style.css` | İlerleyen aşamalarda dış CSS, kart/form görünümü ve responsive kurallar. |
| `js/app.js` | İlerleyen aşamalarda görev CRUD işlemleri, filtreleme ve saklama mantığı. |
| `assets/images/` | Daha sonra gerekirse kullanılacak yerel görseller. |
| `docs/PLAN.md` | Aşamalar, hedefler ve tamamlanma kriterleri. |
| `README.md` | Projenin amacı, teknolojileri, özellikleri ve durumu. |

## 4. Aşama aşama geliştirme

### Aşama 1 — Mevcut HTML yapısının kontrolü
**Hedef:** Var olan `index.html` dosyasını ve semantik başlık, form, örnek görev kartlarını denetlemek; mevcut içeriği korumak.  
**Tamamlanma kriteri:** Dosya konumu tespit edilmiş; varsa içerik değiştirilmeden incelenmiş; eksikse temel HTML5 iskeleti hazır.  
**Durum:** Başlangıç paketi hazırlanmıştır; kullanıcı bilgisayarındaki gerçek `index.html` henüz doğrudan incelenememiştir.

### Aşama 2 — External CSS bağlantısı ve temel seçiciler
**Hedef:** `css/style.css` dosyasını HTML'ye bağlamak, etiket/class/id seçicilerini kullanmak.  
**Tamamlanma kriteri:** Harici CSS sayfaya uygulanıyor; temel seçiciler beklenen öğeleri etkiliyor.

### Aşama 3 — Renk, yazı tipi, kenarlık ve boşluk düzenlemeleri
**Hedef:** Tutarlı renkler, tipografi, `margin`, `padding` ve `border` belirlemek.  
**Tamamlanma kriteri:** Sayfa genelinde tutarlı ve okunabilir temel görünüm oluşmuş.

### Aşama 4 — Kart ve form tasarımı
**Hedef:** Görev kartlarını ve görev ekleme formunu düzenlemek.  
**Tamamlanma kriteri:** Form alanları ve kartlar görsel olarak ayırt ediliyor; alan etiketleri ve denetimler kullanılabilir.

### Aşama 5 — Responsive tasarım
**Hedef:** Panonun dar ve geniş ekranlarda uygun görünmesini sağlamak.  
**Tamamlanma kriteri:** Mobil ve masaüstü boyutlarında yatay taşma olmadan form ve kartlar okunabiliyor.

### Aşama 6 — JavaScript ile görev işlemleri
**Hedef:** Görev ekleme, listeleme, güncelleme ve silme işlemlerini uygulamak.  
**Tamamlanma kriteri:** Dört CRUD işlemi sayfa açıkken doğru çalışıyor; geçersiz/boş zorunlu girdiler kabul edilmiyor.

### Aşama 7 — Filtreleme, durum yönetimi ve istatistikler
**Hedef:** Oyuna ve duruma göre filtreleme, durum değiştirme, tamamlanan görev sayısı.  
**Tamamlanma kriteri:** Filtreler doğru sonuçları veriyor; durum değişikliği ve istatistik sayısı verilerle eşleşiyor.

### Aşama 8 — localStorage ile veri saklama
**Hedef:** Görevleri tarayıcıda kalıcılaştırmak ve sayfa açılınca geri yüklemek.  
**Tamamlanma kriteri:** Ekleme, güncelleme ve silme sonrasında sayfa yenilendiğinde veriler korunuyor; bozuk/eksik saklanan veri uygulamayı çökertmiyor.

### Aşama 9 — Test, hata düzeltme ve son kontroller
**Hedef:** Form, CRUD, filtreler, istatistikler, depolama ve mobil görünümü sınamak.  
**Tamamlanma kriteri:** Temel kullanıcı akışları ve hata senaryoları kontrol edilmiş; belirlenen sorunlar çözülmüş; teslim şartları ayrıca gözden geçirilmiş.

## 5. Koruma ilkeleri

- Mevcut `index.html`, CSS veya JavaScript dosyaları **üzerine yazılmayacak**.
- Farklı yerde bulunan dosyalar kullanıcı onayı olmadan **taşınmayacak**.
- Her aşamada yalnızca ilgili değişiklik yapılacak ve sonuç test edilecek.
- Aşama 1 kapsamında görsel tasarım, görev işlemleri veya veri depolama **uygulanmayacak**.

## 6. Resmî proje yönergesi için uyumluluk notu

Eğitmenin ayrıca paylaşılan proje yönergesinde modern bir JavaScript kütüphanesi/framework seçimi, GitHub'da açık depo ve Netlify veya benzeri bir platformda yayın talep edilmektedir. Bu **hazırlık aşaması** kullanıcı isteğine uygun şekilde saf HTML/CSS/Vanilla JavaScript olarak planlanmıştır; dolayısıyla henüz tüm resmî teslim şartlarını karşılamaz. Nihai teslimden önce bu fark değerlendirilecek; kullanıcı istemeden şimdi framework kurulmayacak veya sonraki aşamaya geçilmeyecektir.
