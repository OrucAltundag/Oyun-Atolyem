
// OyunAtölyem JavaScript başlangıcı
console.log("OyunAtölyem JavaScript başarıyla çalışıyor!");



// HTML elemanlarını seçme

const gorevFormu = document.getElementById("gorev-formu");

const gorevAdi = document.getElementById("gorev-adi");

const oyunSecimi = document.getElementById("oyun-secimi");

const aciklama = document.getElementById("aciklama");

const oncelik = document.getElementById("oncelik");

const kaydetBtn = document.getElementById("kaydet-btn");

const gorevlerBolumu = document.getElementById("gorevler");


// Oyun filtreleme menüsünü seç
const oyunFiltre = document.getElementById("oyun-filtre");


// Durum filtreleme menüsünü seç
const durumFiltre = document.getElementById("durum-filtre");


// İstatistik elemanlarını seçme

const toplamGorev = document.getElementById("toplam-gorev");

const bekleyenGorev = document.getElementById("bekleyen-gorev");

const devamGorev = document.getElementById("devam-gorev");

const tamamlananGorev = document.getElementById("tamamlanan-gorev");

const tamamlanmaOrani = document.getElementById("tamamlanma-orani");

const ilerlemeCubugu = document.getElementById("ilerleme-cubugu");

const ilerlemeAciklama = document.getElementById("ilerleme-aciklama");


// Düzenleme işleminin kontrolü
let duzenlenenGorev = null;



// Seçilen elemanları kontrol etme

// console.log(gorevFormu);
// console.log(gorevAdi);
// console.log(oyunSecimi);
// console.log(aciklama);
// console.log(oncelik);
// console.log(kaydetBtn);
// console.log(gorevlerBolumu);


// Görevlerin tutulacağı dizi

const gorevler = [
    {
        id: 1,
        ad: "Bankacı Karakteri Tasarımı",
        oyun: "kutu-sende",
        aciklama: "Bankacı karakterinin tasarımını oluştur.",
        oncelik: "yuksek",
        durum: "Devam Ediyor"
    },
    {
        id: 2,
        ad: "İkinci Kat Tasarımı",
        oyun: "kalbindeki-ev",
        aciklama: "Evin ikinci katına yeni odalar ekle.",
        oncelik: "orta",
        durum: "Bekliyor"
    }
];

console.log("Mevcut görevler:", gorevler);


// Görev istatistiklerini hesaplama
function istatistikleriGuncelle() {

    // Toplam görev sayısı
    const toplam = gorevler.length;

    // Bekleyen görev sayısı
    const bekleyen = gorevler.filter(function (gorev) {
        return gorev.durum === "Bekliyor";
    }).length;

    // Devam eden görev sayısı
    const devamEden = gorevler.filter(function (gorev) {
        return gorev.durum === "Devam Ediyor";
    }).length;

    // Tamamlanan görev sayısı
    const tamamlanan = gorevler.filter(function (gorev) {
        return gorev.durum === "Tamamlandı";
    }).length;

    // Tamamlanma oranını hesapla
    let oran = 0;

    if (toplam > 0) {
        oran = (tamamlanan / toplam) * 100;
    }

    // Yüzdeyi bir ondalık basamakla göster
    const gosterilenOran = oran.toLocaleString("tr-TR", {
        maximumFractionDigits: 1
    });

    // İstatistik değerlerini HTML'e yaz
    toplamGorev.textContent = toplam;
    bekleyenGorev.textContent = bekleyen;
    devamGorev.textContent = devamEden;
    tamamlananGorev.textContent = tamamlanan;

    // Tamamlanma oranını güncelle
    tamamlanmaOrani.textContent = "%" + gosterilenOran;

    // İlerleme çubuğunu güncelle
    ilerlemeCubugu.value = oran;

    // İlerleme açıklamasını güncelle
    ilerlemeAciklama.textContent =
        toplam + " görevden " +
        tamamlanan + " tanesi tamamlandı.";

}


// Görevleri ekranda listeleme
function gorevleriListele() {

    // Önceki görev kartlarını temizle
    gorevlerBolumu
        .querySelectorAll(".gorev-karti, hr")
        .forEach(function (eleman) {
            eleman.remove();
        });

    // Oyunların görünen isimleri
    const oyunAdlari = {
        "kutu-sende": "Kutu Sende",
        "kalbindeki-ev": "Kalbindeki Ev",
        "diger": "Diğer"
    };

    // Önceliklerin görünen isimleri
    const oncelikAdlari = {
        dusuk: "Düşük",
        orta: "Orta",
        yuksek: "Yüksek"
    };



    // Seçilen filtreleri al
    const secilenOyunFiltresi = oyunFiltre.value;
    const secilenDurumFiltresi = durumFiltre.value;

    // Görevleri oyun ve durum bilgisine göre filtrele
    const filtrelenenGorevler = gorevler.filter(function (gorev) {

        const oyunUyuyor =
            secilenOyunFiltresi === "tumu" ||
            gorev.oyun === secilenOyunFiltresi;

        const durumUyuyor =
            secilenDurumFiltresi === "tumu" ||
            gorev.durum === secilenDurumFiltresi;

        return oyunUyuyor && durumUyuyor;

    });


    // Filtrelenen her görev için kart oluştur
    filtrelenenGorevler.forEach(function (gorev, index) {


        const kart = document.createElement("article");
        kart.className = "gorev-karti";

        const baslik = document.createElement("h3");
        baslik.textContent = (index + 1) + ". " + gorev.ad;

        kart.appendChild(baslik);

        gorevBilgisiEkle(kart, "Oyun:", oyunAdlari[gorev.oyun]);
        gorevBilgisiEkle(kart, "Açıklama:", gorev.aciklama);
        gorevBilgisiEkle(kart, "Öncelik:", oncelikAdlari[gorev.oncelik]);
        


        // Görev durumunu değiştirme alanı
        const durumParagraf = document.createElement("p");

        const durumEtiketi = document.createElement("label");
        durumEtiketi.textContent = "Durum: ";
        durumEtiketi.className = "durum-etiketi";

        // Durum seçim menüsünü oluştur
        const durumSecimi = document.createElement("select");
        durumSecimi.className = "durum-secimi";

        // Kullanılabilecek görev durumları
        const durumlar = [
            "Bekliyor",
            "Devam Ediyor",
            "Tamamlandı"
        ];

        // Seçenekleri oluştur
        durumlar.forEach(function (durum) {

            const secenek = document.createElement("option");

            secenek.value = durum;
            secenek.textContent = durum;

            durumSecimi.appendChild(secenek);

        });

        // Görevin mevcut durumunu seçili göster
        durumSecimi.value = gorev.durum;


        // Durum değişikliğini algıla
        durumSecimi.addEventListener("change", function () {

            gorev.durum = durumSecimi.value;

            console.log("Görev ID:", gorev.id);
            console.log("Yeni durum:", gorev.durum);

            // Aktif durum filtresi varsa listeyi güncelle
            if (durumFiltre.value !== "tumu") {
                gorevleriListele();
            }

        });


        // Durum alanını görev kartına ekle
        durumEtiketi.appendChild(durumSecimi);
        durumParagraf.appendChild(durumEtiketi);
        kart.appendChild(durumParagraf);



        // Sil butonunu oluştur
        const silBtn = document.createElement("button");

        silBtn.textContent = "Sil";
        silBtn.className = "sil-btn";
        silBtn.type = "button";

        // Sil butonuna tıklama işlemi
        silBtn.addEventListener("click", function () {
            gorevSil(gorev.id);
        });

        // Sil butonunu kartın içine ekle
        kart.appendChild(silBtn);


        // Düzenle butonunu oluştur
        const duzenleBtn = document.createElement("button");

        duzenleBtn.textContent = "Düzenle";
        duzenleBtn.className = "duzenle-btn";
        duzenleBtn.type = "button";

        // Düzenle butonuna tıklama işlemi
        duzenleBtn.addEventListener("click", function () {
            gorevDuzenle(gorev);
        });

        // Düzenle butonunu karta ekle
        kart.appendChild(duzenleBtn);



        gorevlerBolumu.appendChild(kart);

    });

}


// Görev kartına bilgi satırı ekleme
function gorevBilgisiEkle(kart, etiket, deger) {

    const paragraf = document.createElement("p");

    const kalinMetin = document.createElement("strong");
    kalinMetin.textContent = etiket;

    paragraf.appendChild(kalinMetin);
    paragraf.append(" " + deger);

    kart.appendChild(paragraf);

}


// Görev düzenleme işlemini başlat
function gorevDuzenle(gorev) {

    // Düzenlenecek görevi belirle
    duzenlenenGorev = gorev;

    // Görev bilgilerini forma aktar
    gorevAdi.value = gorev.ad;
    oyunSecimi.value = gorev.oyun;
    aciklama.value = gorev.aciklama;
    oncelik.value = gorev.oncelik;

    // Form başlığını değiştir
    document.querySelector("#gorev-ekleme h2").textContent =
        "Görevi Düzenle";

    // Buton yazısını değiştir
    kaydetBtn.textContent = "Güncelle";

    // İptal butonunu göster
    document.getElementById("iptal-btn").hidden = false;

    // Form bölümüne kaydır
    document.getElementById("gorev-ekleme").scrollIntoView({
        behavior: "smooth"
    });

}


// Görev silme işlemi
function gorevSil(id) {

    const onay = confirm("Bu görevi silmek istediğinize emin misiniz?");

    if (!onay) {
        return;
    }

    const gorevIndex = gorevler.findIndex(function (gorev) {
        return gorev.id === id;
    });

    if (gorevIndex === -1) {
        return;
    }

    // Görevi diziden sil
    gorevler.splice(gorevIndex, 1);


    // Düzenlenen görev silinirse formu sıfırla
    if (
        duzenlenenGorev !== null &&
        duzenlenenGorev.id === id
    ) {
        formuSifirla();
    }


    // Görev listesini güncelle
    gorevleriListele();

    console.log("Silinen görev ID:", id);
    console.log("Kalan görevler:", gorevler);
    console.log("Toplam görev sayısı:", gorevler.length);

}


// Sayfa ilk açıldığında görevleri listele
gorevleriListele();



function formuSifirla() {

    duzenlenenGorev = null;

    gorevFormu.reset();

    document.querySelector("#gorev-ekleme h2").textContent =
        "Yeni Görev Ekle";

    kaydetBtn.textContent = "Kaydet";

    document.getElementById("iptal-btn").hidden = true;

}



// Kaydet ve güncelleme işlemleri
kaydetBtn.addEventListener("click", function () {

    // Formdaki değerleri al
    const girilenGorevAdi = gorevAdi.value.trim();
    const secilenOyun = oyunSecimi.value;
    const girilenAciklama = aciklama.value.trim();
    const secilenOncelik = oncelik.value;

    // Zorunlu alan kontrolü
    if (
        girilenGorevAdi === "" ||
        secilenOyun === "" ||
        secilenOncelik === ""
    ) {
        alert("Lütfen zorunlu alanları doldurunuz.");
        return;
    }

    // Düzenleme modu
    if (duzenlenenGorev !== null) {

        duzenlenenGorev.ad = girilenGorevAdi;
        duzenlenenGorev.oyun = secilenOyun;
        duzenlenenGorev.aciklama = girilenAciklama;
        duzenlenenGorev.oncelik = secilenOncelik;

        console.log("Görev güncellendi:", duzenlenenGorev);

    } else {

        // Yeni görev ekleme modu
        const yeniGorev = {
            id: Date.now(),
            ad: girilenGorevAdi,
            oyun: secilenOyun,
            aciklama: girilenAciklama,
            oncelik: secilenOncelik,
            durum: "Bekliyor"
        };

        gorevler.push(yeniGorev);

        console.log("Yeni görev eklendi:", yeniGorev);

    }

    // Görev listesini güncelle
    gorevleriListele();

    // Formu başlangıç durumuna döndür
    formuSifirla();

});



// Düzenleme işlemini iptal et
const iptalBtn = document.getElementById("iptal-btn");

iptalBtn.addEventListener("click", function () {
    formuSifirla();
});


// Oyun filtresi değiştiğinde görevleri güncelle
oyunFiltre.addEventListener("change", function () {

    gorevleriListele();

    console.log("Seçilen oyun filtresi:", oyunFiltre.value);

});



// Durum filtresi değiştiğinde görevleri güncelle
durumFiltre.addEventListener("change", function () {

    gorevleriListele();

    console.log("Seçilen durum filtresi:", durumFiltre.value);

});
