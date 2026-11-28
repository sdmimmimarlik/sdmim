# SDMIM.COM 1:1 Bire Bir Yerel Rekonstrüksiyon ve Hazırlık Külliyatı

**Müellif & Maliki:** Dr. Mimar Serkan Duman  
**Tarih:** 28 Kasım 2026  
**Dizin:** `C:\Users\CASPER\Desktop\sdmim-exact\`  
**Emniyet Yedek Dizini:** `C:\Users\CASPER\Desktop\sdmim-backups\`

---

## 1. Projenin Gayesi ve Stratejik Hedefi
Bu çalışma, `https://www.sdmim.com/` adresinde Wix üzerinde barınan sitenin; haricî bir platform bağımlılığı olmaksızın, saf HTML5, CSS3, modern Vanilla JavaScript, üstün arama motoru optimizasyonu (SEO) ve anlamsal veri mimarisiyle sıfırdan ve 1:1 tam mutabakatla inşa edilmesidir. Nihai merhalede `sdmim.com` alan adı doğrudan bu bağımsız altyapıya bağlanacak ve Wix bütünüyle devreden çıkarılacaktır.

---

## 2. Sayfa ve Bölüm Hiyerarşisi (Eksiksiz Sicil)

### A. Giriş Sahnesi (`index.html`)
- **Tasarım:** 6 adet tam dairelik (278px) GIF etkileşimli kart (`#DE5021` terrakotta hover perdeleme, `Poppins 200` 30px küçük harf tipografi).
- **Merkezleme Nizamı:** Sayfada hiçbir metin paraziti (`<h1>` vb.) bulunmaz. `home-wrapper` flexbox mimarisiyle 6 daire ekranın tam dikey ve yatay merkezine milimetrik olarak oturur. Sol altta ZISOFA amblem rozeti yer alır.
- **Arama Motoru Gücü:** Başlık etiketinde `<title>SDMIM | Dr. Mimar Serkan Duman | Doğal Yapılar & Toprak Mimarlık</title>`, zengin `meta description` ve arka planda `ArchitecturalStudio` ile `Person` Schema.org JSON-LD kartları eksiksizdir.

### B. Doğal Yapılar Rehberi (`dogal-yapilar.html`)
- **Görsel Düzen:** Canlı Wix sitesindeki 12 görselin tamamı metin akışındaki asıl yerlerine raptedilmiştir:
  - Üst afiş: `Tropical Leaves` (banner)
  - "Doğal Yapı Nedir?": Hindistan Auroville sıkıştırılmış toprak fotoğrafı (photo 17)
  - "Nerelere İnşa Edilebilir?": Dağ manzaralı doğal ev görseli
  - "Nasıl Çalışıyoruz?": Sıkıştırılmış toprak şantiye fotoğrafı (photo 22)
  - "Neler Yapıyoruz?": Kerpiç (2 görsel), Ahşap (2 görsel), Taş (2 görsel), Saman (2 görsel).

### C. Projeler Mimarisi (`projeler.html` ve `projeler/*.html` - 48 Proje)
- **Dizin Düzeni:** Bütün proje sayfaları temiz bir mimariyle `projeler/` klasörü altına toplanmıştır.
- **Kategori Ayrımı (Canlı Site Alt Başlıklarına Göre %100 Sıhhat):**
  - **Doğal Yapı Projeleri (35 Proje):** `dogal-yapi-projeleri.html`
  - **Mimari Projeler (9 Proje):** `mimari-projeler.html`
  - **İç Mekan Projeleri (4 Proje):** `ic-mekan-projeleri.html` (*Aidata Ofis, Beşiktaş'ta Kafe, Kavacık Dilim Börek, Diş Hekimi Kliniği*). Yanlış kategorideki toprak yapılar iç mekan listesinden ayıklanmıştır.
- **Fotoğraf Galerileri:** Her bir projede canlı sitedeki tüm galeri fotoğrafları, proje künyesi ve açıklamaları yer alır.

### D. Hakkımızda (`hakkimizda.html`)
- **3 Dairesel Etkileşim:** Canlı sitedeki 3 adet GIF (Biz Kimiz?, Ne Yaparız?, Nasıl Çalışırız?) fare üzerine geldiğinde terrakotta açıklama perdesiyle açılır.
- **Biyografi ve Telif Duruşu:** Dr. Mimar Serkan Duman'ın Yıldız Teknik Üniversitesi (YTÜ) Mimarlık Tarihi ve Kuramı Doktora derecesi, kitapları (*"Doğu-Batı Ayrımında; Aslında Mimarlık Şehircilik ve Sanat"* ve *"Elvan"*), uluslararası toprak ve fıtrî mimarlık ustalığı vurgulanmıştır.
- **Şahsî Portal Yönlendirmesi:** Biyografi kartının nihayetinde toprak tonlarında asil bir rozet ile `https://www.serkanduman.com` köprüsü eklenmiştir.

### E. Haberler (`haberler.html` - 42 Haber)
- **Gömülü Video Oynatıcıları:** Sitedeki 6 video haberi (Malavi Belgeseli, Kanal 34 TV Röportajı, Mimarlar Odası Söyleşisi, Arel Üniversitesi Konferansı, BİSAV TV Mütalaası, Moral FM Kaydı) doğrudan duyarlı YouTube oynatıcıları (`iframe`) vasıtasıyla sayfada izlenebilir hale getirilmiştir.

### F. Blog ve Makaleler (`blog.html` ve `post/*.html` - 12 Makale)
- **Sıralama (Canlı Site Kronolojisiyle Bire Bir):**
  1. AFETZEDELER İÇİN ALTERNATİF BİR MESKEN MODELİ 1 *(27 Ağu 2024)*
  2. Kerpiç Yapılar Hakkında Merak Edilenler *(24 Ağu 2024)*
  3. Turgut Cansever* *(12 Ağu 2024)*
  4. Mimar olmayan bir mimar: Nail Çakırhan *(30 Tem 2021)*
  5. Kerpiç: Yapı Malzemelerinin Atası *(26 Tem 2021)*
  6. NEDEN DOĞAL EV? - Sık Sorulan Sorular *(26 Tem 2021)*
  7. Alternatif Bir Yapı Malzemesi Olarak Toprak *(26 Tem 2021)*
  8. Ev ve Mimari *(26 Tem 2021 - BİSAV TV Video Oynatıcısı Gömülü)*
  9. Katılımcı belediye için katılımcı bir halk gerek *(26 Tem 2021)*
  10. 10 Adımda Doğal ve Güzel Bir Ev Sahibi Olmak *(15 Tem 2021)*
  11. Mistik bir eko-köy Auroville’e yolculuk *(12 Tem 2021)*
  12. Modern Toprak Binalar *(1 Eyl 2017)*
- **264 Görsel ve Şema:** Bütün makalelerin satır aralarındaki teknik çizimler, şantiye fotoğrafları, şemalar ve `figcaption` altyazıları metin akışındaki asıl yerlerine raptedilmiştir.

---

## 3. SEO ve Teknik Altyapı Denetimi
- **Sayfa Adedi:** 70 HTML dosyası
- **Dahili Bağlantı Sıhhati:** 733 / 733 köprü (%100 hatasız, kırık link sıfır)
- **Schema.org Yapısal Veri:** 70 / 70 sayfada tam JSON-LD (`ArchitecturalStudio`, `Person`, `VisualArtwork`, `BlogPosting`, `ContactPage`, `AboutPage`)
- **Meta Açıklamaları ve Canonical:** 70 / 70 sayfada tam
- **Sosyal Medya Kartları (OpenGraph & Twitter):** 70 / 70 sayfada tam

---

## 4. Emniyet ve Yedekleme Protokolü
Her güncelleme öncesinde çalışan yapının tam bir kopyası `C:\Users\CASPER\Desktop\sdmim-backups\` dizininde tarih ve saat damgasıyla arşivlenmektedir:
- En güncel yedek: `C:\Users\CASPER\Desktop\sdmim-backups\2026-11-28_14-03-57`
