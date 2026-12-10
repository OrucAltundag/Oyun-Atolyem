# OyunAtölyem — Tester kontrol listesi

Her işlem için Beklenen / Gerçek / Başarılı veya Hata notu yaz. Silme testlerinde örnek kayıtları kullan.

- [ ] 01 — `npm install`, `npm run dev` çalışıyor; sayfa açılıyor; Console'da kırmızı hata yok.
- [ ] 02 — Sol menüdeki tüm bölümler açılıyor, sekmeyi kapatınca orta alan başlangıca dönüyor; sağ hızlı işlem butonları ilgili formu açıyor.
- [ ] 03 — Kutu Sende, Kalbindeki Ev, Diğer arasında geçiş: bilgi, kural, karakter, grup ve sağ özet yalnızca seçili oyuna ait. Görevler ekranında varsayılan aktif oyun ve Tüm oyunlar filtresi doğru.
- [ ] 04 — Yeni oyun ekle, adını/tanımını/platformunu/notlarını güncelle; oyun değiştirip geri dön; bilgiler korunuyor.
- [ ] 05 — Görev ekle, listele, düzenle, iptal et, sil. İptal edilen değişiklik kaydedilmemeli; boş ad/öncelik kabul edilmemeli.
- [ ] 06 — Düzenlenen görevi sil, form kapanmalı. Silme onayını iptal edince görev korunmalı.
- [ ] 07 — Görev durumunu değiştir, iki filtreyi birlikte kullan, adla ara; filtre dışına çıkan görev gizlenmeli fakat silinmemeli.
- [ ] 08 — Görev istatistikleri: başlangıç örneklerinde tüm oyunlar toplam 4, bekleyen 2, devam eden 1, tamamlanan 1, %25. Filtreler genel sayıları değiştirmemeli. Ekleme/silme/durum değişikliği sayıları güncellemeli. Tüm görevleri silince %0 olmalı.
- [ ] 09 — Oyun kuralı ekle, kategori/açıklama güncelle, iptal et, ara, sil; diğer oyunlarda görünmemeli.
- [ ] 10 — Karakter ekle, rol/özellik/bilgi güncelle, iptal et, ara, sil; diğer oyunlarda görünmemeli.
- [ ] 11 — Görseller: örnek SVG görünmeli; grubu ekle/seç/yeniden adlandır/sil. İki görsel dosyası yükle, büyüt, başka gruba taşı, birini kaldır. Grup silinince içindeki dosyalar kaldırılmalı.
- [ ] 12 — Sesler: örnek WAV oynatılmalı; yeni grup oluştur, MP3/WAV yükle, oynat, duraklat, taşı, kaldır; grup silme çalışmalı.
- [ ] 13 — Sayfayı yenile: oyunlar, metin kayıtları, durumlar, istatistikler, grup isimleri korunmalı; yeni yüklenen medya kaybolmalı. Özgün bilgisayar dosyaları değişmemeli. Silinen örnek medya geri gelmemeli.
- [ ] 14 — Oyun silme onayı: iptal edince kayıtlar korunmalı; onaylayınca yalnızca o oyunun kayıtları/grupları silinmeli; son oyun silinememeli.
- [ ] 15 — Chrome cihaz modunda 360px, 768px, 1366px genişlikte gezinme, formlar, kartlar, görsel ve ses kontrolleri kullanılabiliyor; yatay taşma yok.
- [ ] 16 — F12 > Console ve Issues kontrol et; hataları not al. `npm run build` ve `npm run preview` başarılı olmalı.
- [ ] 17 — Proje ekran görüntüsü al, README'ye ekle; GitHub public depo ve Netlify canlı bağlantısını farklı tarayıcıdan doğrula.

Beklenmeyen sonuçlarda ilgili sayfanın görüntüsünü ve Console çıktısını kaydet. Demo başlangıç verilerine dönmek için DevTools Application > Local Storage içinden yalnızca `oyun-atolyem-v1` anahtarını silip yenile (tüm yerel metin kayıtlarını siler).
