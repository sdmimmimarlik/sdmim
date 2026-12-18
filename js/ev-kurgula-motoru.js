/* SDMIM Mimarî Ev Kurgulama & Ön Yorumlama Stüdyosu Motoru (TR / EN / AR)
 * Dr. Mimar Serkan Duman | sdmim.com
 * Tüm tercihler (tipoloji, çatı, üslup, malzeme, iklim, çevre, fert, oda, kat, yönelim,
 * hayat ritmi, kademe, eklentiler, enerji ve bahçe) hem canlı izometrik eskize hem 2D plana işlenir.
 * Paylaşım URL'si, e-posta formu ve maliyet/cost/ar-cost otomatik veri aktarımı dahildir.
 */
(function () {
  "use strict";

  var WA_PHONE = "905530648444";

  var ROOM_PRESETS = {
    "2+1": { living: 36, kitchen: 14, master: 18, beds: [13], baths: 2, bathSqm: 11, hall: 12, scale: 0.76, winCount: 2 },
    "3+1": { living: 42, kitchen: 16, master: 20, beds: [14, 13], baths: 2, bathSqm: 13, hall: 15, scale: 0.94, winCount: 3 },
    "4+1": { living: 48, kitchen: 18, master: 22, beds: [14, 14, 13], baths: 3, bathSqm: 18, hall: 19, scale: 1.09, winCount: 4 },
    "5+1": { living: 56, kitchen: 20, master: 24, beds: [15, 14, 14, 13], baths: 3, bathSqm: 21, hall: 23, scale: 1.24, winCount: 5 }
  };

  var HOUSEHOLD_TO_ROOMS = { "1_2": "2+1", "3_4": "3+1", "5_6": "4+1", "7_plus": "5+1" };

  function areaToRooms(sqm) {
    if (sqm < 105) return "2+1";
    if (sqm <= 155) return "3+1";
    if (sqm <= 215) return "4+1";
    return "5+1";
  }

  var MODULE_DEFS = [
    { id: "avlu", closedSqm: 0, semiSqm: 32 },
    { id: "veranda", closedSqm: 0, semiSqm: 26 },
    { id: "somine", closedSqm: 12, semiSqm: 0 },
    { id: "kis_bahcesi", closedSqm: 18, semiSqm: 0 },
    { id: "atolye", closedSqm: 20, semiSqm: 0 },
    { id: "kiler", closedSqm: 14, semiSqm: 0 },
    { id: "misafir", closedSqm: 32, semiSqm: 0 }
  ];

  var SYSTEM_IDS = ["ges", "isi_pompasi", "sarnic"];
  var GARDEN_IDS = ["yuzme_havuzu", "selsebil", "yansima_havuzu", "bostan", "tas_firin"];

  var REF_PROJECTS = [
    {
      id: "gul", url: "projeler/gul-evi.html", img: "images/galeri/6bd410_db1770232c0c4cf181b0a4f220d73ec5~mv2.jpg",
      typos: ["avlulu", "yatay"], climates: ["akdeniz_ege", "sicak_kurak"],
      tr: { title: "GÜL EVİ", tag: "Avlulu & Sıcak İklim", note: "Sıkıştırılmış toprak duvarlar ve mahrem avlu kurgusu." },
      en: { title: "GÜL HOUSE", tag: "Courtyard & Warm Climate", note: "Monolithic rammed earth walls around a serene courtyard." },
      ar: { title: "منزل غول", tag: "فناء داخلي ومناخ دافئ", note: "جدران طين مدكوك تحيط بفناء داخلي هادئ." }
    },
    {
      id: "kursunlar", url: "projeler/kursunlar-evi.html", img: "images/kursunlar-evi/kursunlar-evi-02-tamamlanan-toprak-yapi.jpg",
      typos: ["yatay", "avlulu"], climates: ["karasal", "akdeniz_ege"],
      tr: { title: "KURŞUNLAR EVİ", tag: "Yatay Toprak Kır Evi", note: "Toprağa oturan, nefes alan, tek katlı yalın kır meskeni." },
      en: { title: "KURŞUNLAR HOUSE", tag: "Horizontal Earthen Home", note: "Grounded single-story breathable earthen residence." },
      ar: { title: "منزل كورشونلار", tag: "منزل ريفي أفقي", note: "مسكن طيني أفقي من طابق واحد يندمج مع الأرض." }
    },
    {
      id: "kemalpasa", url: "projeler/kemalpasada-ev.html", img: "images/kemalpasada-ev/kemalpasa-ev-05-ahsap-ve-sivali-cephe.jpg",
      typos: ["yatay", "terasli"], climates: ["akdeniz_ege", "karadeniz"],
      tr: { title: "KEMALPAŞA'DA EV", tag: "Ahşap & Fıtrî Sıva", note: "Geniş saçaklı, sıcak-ılıman iklime uyumlu tabiî yapı." },
      en: { title: "HOUSE IN KEMALPAŞA", tag: "Timber & Natural Plaster", note: "Deep eaves and breathable lime-earth envelope." },
      ar: { title: "منزل في كمال باشا", tag: "خشب ولياسة طبيعية", note: "أفاريز واسعة وغلاف طيني متنفس للمناخ المعتدل." }
    },
    {
      id: "ah", url: "projeler/ah-evi.html", img: "images/galeri/6bd410_e3479527d8df424fbb8546c630035106~mv2.jpg",
      typos: ["terasli", "avlulu"], climates: ["akdeniz_ege", "sicak_kurak"],
      tr: { title: "AH EVİ — BODRUM", tag: "Eğimli Arazi & Teras", note: "Arazi eğimine yaslanan kademeli kütle ve taş-toprak ahengi." },
      en: { title: "AH HOUSE — BODRUM", tag: "Sloped Site & Terraces", note: "Stepped earthen massing tailored to Aegean hillside contours." },
      ar: { title: "منزل آه — بودروم", tag: "أرض منحدرة وتراسات", note: "كتل متدرجة تتناغم مع ميلان التل ومناخ إيجة." }
    },
    {
      id: "ankara", url: "projeler/ankara-koy-konaklari.html", img: "images/galeri/6bd410_867666a9bece423986475d34c7206c6d~mv2.jpg",
      typos: ["konak", "avlulu"], climates: ["karasal", "sicak_kurak"],
      tr: { title: "ANKARA KÖY KONAKLARI", tag: "Çift Kanatlı Aile Konağı", note: "Karasal iklime dayanıklı, çok kuşaklı aile yaşamına uygun konak." },
      en: { title: "ANKARA VILLAGE MANORS", tag: "Dual-Wing Family Manor", note: "High thermal-mass architecture for continental climates." },
      ar: { title: "قصور قرية أنقرة", tag: "قصر عائلي بجناحين", note: "عمارة ذات كتلة حرارية عالية للمناخ القاري." }
    },
    {
      id: "kocalar", url: "projeler/kocalar-evi.html", img: "images/galeri/6bd410_e5ec31d5e0f0494cad0be925260d81ca~mv2.jpg",
      typos: ["konak", "terasli"], climates: ["karadeniz", "karasal"],
      tr: { title: "KOCALAR EVİ", tag: "İki Katlı Fıtrî Ev", note: "Eğimli arazide iki katlı, aile ve misafir dengeli kurgu." },
      en: { title: "KOCALAR HOUSE", tag: "Two-Story Natural Home", note: "Balanced two-level natural residence on sloped terrain." },
      ar: { title: "منزل كوجالار", tag: "منزل طبيعي بطابقين", note: "مسكن طبيعي متوازن من طابقين على أرض منحدرة." }
    }
  ];

  var I18N = {
    tr: {
      locale: "tr-TR", costPage: "maliyet.html", shareBase: "https://sdmim.com/evini-tasarla.html",
      floorsShort: { 1: "Tek Katlı", 2: "İki Katlı" },
      planCaption: "2D MİMARÎ PLAN ŞEMASI — ÖN KURGU",
      isoCaption: "CANLI İZOMETRİK ESKİZ — KÜTLE, MALZEME, ÇATI & ÇEVRE",
      northLbl: "K", streetLbl: "SOKAK / KALDIRIM CEPHESİ", dualEntryLbl: "ÇİFT GİRİŞLİ DÜZEN",
      poolLbl: "TABİÎ HAVUZ", selsebilLbl: "SELSEBİL", bostanLbl: "BOSTAN", ovenLbl: "FIRIN",
      netWord: "net", grossWord: "brüt", semiWord: "Yarı Açık",
      draftLbl: "Taslak Kodu:", dateLbl: "Düzenleme Tarihi:",
      copiedToast: "Paylaşım bağlantısı kopyalandı", copiedBtn: "Bağlantı Kopyalandı ✓",
      mobExpand: "Büyüt", mobHide: "Gizle", mobShow: "Göster",
      climates: { sicak_kurak: "Sıcak ve Kurak", akdeniz_ege: "Akdeniz / Ege Ilıman", karadeniz: "Karadeniz / Nemli", karasal: "Sert Karasal / Yüksek" },
      terrains: { duz: "Düz Arsa (Kır / Ova)", sehir: "Şehir / Kent Parseli", hafif_egim: "Hafif Eğimli", dik_yamac: "Dik Yamaç", orman_kir: "Orman / Kır" },
      styles: { geleneksel: "Geleneksel / Yöresel", sentez: "Geleneksel–Çağdaş Sentez", modern: "Çağdaş / Minimalist Fıtrî", organik: "Organik / Heykelsi Toprak" },
      households: { "1_2": "1–2 Kişi", "3_4": "3–4 Kişi", "5_6": "5–6 Kişi", "7_plus": "7+ Kalabalık Hane" },
      materials: { rammed: "Sıkıştırılmış Toprak", kerpic: "Kerpiç / Alker Tuğla", tas: "Tabiî Taş Ağırlıklı", ahsap: "Masif Ahşap Ağırlıklı", karma: "Karma (Toprak + Taş + Ahşap)" },
      rhythms: { daimi: "Dört Mevsim Daimî", yari_zamanli: "Yarı Zamanlı & Atölye", cok_kusakli: "Çok Kuşaklı Aile", misafirli: "Misafir Ağırlamalı" },
      levels: { sade: "Sade / Fıtrî Kademe", sdmim: "Orta–Üst Müstakil (SDMIM)", zisofa: "Sessiz Lüks (ZISOFA)" },
      roofs: { duz_dam: "Düz Dam (Toprak / Yeşil)", kirma: "Kırma Ahşap Çatı", besik: "Beşik Çatı", tek_egim: "Tek Eğimli Çatı", kubbe: "Kubbe / Tonoz" },
      orientations: { S: "Güney", SE: "G.Doğu", SW: "G.Batı", E: "Doğu", W: "Batı" },
      typos: {
        avlulu: { code: "TİP 01 · AVLU EKSENLİ", name: "İçe Dönük Avlulu Ev" },
        yatay: { code: "TİP 02 · YATAY KIR EVİ", name: "Manzaraya Açık Yatay Ev" },
        terasli: { code: "TİP 03 · KADEMELİ TERAS", name: "Teraslı & Kademeli Ev" },
        konak: { code: "TİP 04 · ÇİFT KANATLI", name: "Çift Kanatlı Aile Konağı" }
      },
      rooms: {
        living: "Başoda / Oturma & Yemek", kitchen: "Mutfak & Günlük Sofra", master: "Ebeveyn Odası & Giyinme",
        bed: "Yatak Odası", bath: "Banyo & Islak Hacimler", hall: "Giriş Holü & Dolaşım",
        avlu: "İç Avlu / Eyvan (Yarı Açık)", veranda: "Geniş Veranda & Revak (Yarı Açık)",
        somine: "Şömineli Ocakbaşı Nişi", kis_bahcesi: "Pasif Güneş Odası / Kış Bahçesi (Sera Etkisi)",
        atolye: "Çalışma & Sanat Atölyesi", kiler: "Toprak Kiler & Mahzen", misafir: "Bağımsız Misafir Kanadı"
      },
      systems: { ges: "Güneş Enerjisi Panelleri (GES)", isi_pompasi: "Isı Pompası", sarnic: "Yağmur Suyu Hasadı & Sarnıç" },
      garden: { yuzme_havuzu: "Tabiî / Biyolojik Yüzme Havuzu", selsebil: "Selsebil (Su Sesi & Serinlik Havuzu)", yansima_havuzu: "Yansıma Havuzu", bostan: "Bostan / Sebze Tarhları", tas_firin: "Geleneksel Taş Fırın & Açık Mutfak" },
      svgShort: {
        living: "BAŞODA", kitchen: "MUTFAK", master: "EBEVEYN", bed: "ODA", bath: "BANYO", hall: "SOFA / HOL",
        avlu: "İÇ AVLU", veranda: "VERANDA / REVAK", somine: "OCAKBAŞI", kis_bahcesi: "GÜNEŞ ODASI",
        atolye: "ATÖLYE", kiler: "KİLER", misafir: "MİSAFİR KANADI", teras: "MANZARA TERASI"
      },
      kindClosed: "Kapalı Net", kindSemi: "Yarı Açık",
      totalNetRow: "Toplam Net Kapalı Alan",
      totalGrossRow: "Tahminî Brüt İnşaat Alanı (+%15 Kalın Fıtrî Duvar)",
      totalSemiRow: "Yarı Açık Mekânlar (Avlu / Veranda)",
      diagFn: function (st, T) {
        return [
          T.households[st.household] + " ölçeğindeki bir hane için " + T.climates[st.climate].toLowerCase() + " iklim kuşağında, " + T.terrains[st.terrain].toLowerCase() + " çevresinde " + T.typos[st.typo].name + " kurgusu, \"" + T.styles[st.style] + "\" üslubu, " + T.materials[st.material].toLowerCase() + " malzeme temayülü ve " + T.roofs[st.roof].toLowerCase() + " örtüsü tercih edilmiştir.",
          "Bu ön program (" + st.rooms + ", " + T.floorsShort[st.floors].toLowerCase() + ", " + T.orientations[st.orientation].toLowerCase() + " yönelimi, " + T.levels[st.level] + "); SDMIM ofisinin talebinizi doğru okuyabilmesi için bir ön bilgi edinme ve yorumlama zeminidir."
        ];
      },
      waIntro: "Merhaba SDMIM, sdmim.com Ev Kurgulama Stüdyosu üzerinden ön mimarî ihtiyaç ve yorumlama föyü hazırladım:",
      waClose: "Bu ön mimarî bilgiler çerçevesinde SDMIM ile istişare görüşmesi yapmak istiyorum.",
      mailIntro: "Merhaba,\n\nsdmim.com Ev Kurgulama Stüdyosu üzerinden hazırladığınız ön mimarî ihtiyaç ve yorumlama föyü SDMIM (Dr. Mimar Serkan Duman) ofisine ulaşmıştır:",
      mailLinkLbl: "Kurgunuzu tekrar görüntülemek için bağlantı:",
      mailFoot: "Not: Bu föy kesin proje değil, ön bilgi edinme ve yorumlama aracıdır. En kısa sürede sizinle irtibata geçilecektir.\nSDMIM Mimarlık | bilgi@sdmim.com"
    },
    en: {
      locale: "en-US", costPage: "cost.html", shareBase: "https://sdmim.com/design-your-home.html",
      floorsShort: { 1: "Single Story", 2: "Two Stories" },
      planCaption: "2D ARCHITECTURAL PLAN DIAGRAM — PRELIMINARY",
      isoCaption: "LIVE ISOMETRIC SKETCH — VOLUME, MATERIAL, ROOF & SITE",
      northLbl: "N", streetLbl: "STREET / SIDEWALK FRONTAGE", dualEntryLbl: "DUAL-ENTRY LAYOUT",
      poolLbl: "NATURAL POOL", selsebilLbl: "SALSABIL", bostanLbl: "GARDEN", ovenLbl: "OVEN",
      netWord: "net", grossWord: "gross", semiWord: "Semi-Open",
      draftLbl: "Draft Code:", dateLbl: "Date:",
      copiedToast: "Share link copied", copiedBtn: "Link Copied ✓",
      mobExpand: "Expand", mobHide: "Hide", mobShow: "Show",
      climates: { sicak_kurak: "Hot & Arid", akdeniz_ege: "Mediterranean / Aegean", karadeniz: "Humid / Temperate", karasal: "Continental / Highland" },
      terrains: { duz: "Flat Rural / Plain", sehir: "Urban / City Plot", hafif_egim: "Gentle Slope", dik_yamac: "Steep Hillside", orman_kir: "Forest / Rural" },
      styles: { geleneksel: "Traditional / Vernacular", sentez: "Traditional–Contemporary", modern: "Contemporary Minimalist", organik: "Organic / Sculptural Earth" },
      households: { "1_2": "1–2 People", "3_4": "3–4 People", "5_6": "5–6 People", "7_plus": "7+ Extended Family" },
      materials: { rammed: "Rammed Earth", kerpic: "Adobe / Alker Brick", tas: "Natural Stone Dominant", ahsap: "Mass Timber Dominant", karma: "Hybrid (Earth + Stone + Timber)" },
      rhythms: { daimi: "Year-Round Primary", yari_zamanli: "Seasonal & Studio", cok_kusakli: "Multi-Generational", misafirli: "Guest-Oriented" },
      levels: { sade: "Essential Natural Tier", sdmim: "Upper-Mid Bespoke (SDMIM)", zisofa: "Quiet Luxury (ZISOFA)" },
      roofs: { duz_dam: "Flat Earthen / Green Roof", kirma: "Hipped Timber Roof", besik: "Gable Roof", tek_egim: "Mono-Pitch Roof", kubbe: "Dome / Vault (Earthen)" },
      orientations: { S: "South", SE: "SE", SW: "SW", E: "East", W: "West" },
      typos: {
        avlulu: { code: "TYPE 01 · COURTYARD", name: "Introverted Courtyard House" },
        yatay: { code: "TYPE 02 · HORIZONTAL", name: "Panoramic Horizontal House" },
        terasli: { code: "TYPE 03 · TERRACED", name: "Terraced & Stepped House" },
        konak: { code: "TYPE 04 · DUAL-WING", name: "Dual-Wing Family Manor" }
      },
      rooms: {
        living: "Main Living & Dining Hall", kitchen: "Kitchen & Daily Table", master: "Primary Suite & Dressing",
        bed: "Bedroom", bath: "Bathrooms & Wet Areas", hall: "Entry Hall & Circulation",
        avlu: "Inner Courtyard / Iwan (Semi-Open)", veranda: "Deep Veranda / Loggia (Semi-Open)",
        somine: "Hearth & Fireplace Alcove", kis_bahcesi: "Passive Solar Sunspace / Winter Garden",
        atolye: "Study & Art Studio", kiler: "Earthen Pantry & Cellar", misafir: "Independent Guest Wing"
      },
      systems: { ges: "Solar PV Panels", isi_pompasi: "Heat Pump", sarnic: "Rainwater Cistern" },
      garden: { yuzme_havuzu: "Natural / Biological Pool", selsebil: "Salsabil (Sound & Cooling Water Feature)", yansima_havuzu: "Reflecting Pool", bostan: "Kitchen Garden / Beds", tas_firin: "Stone Oven & Outdoor Kitchen" },
      svgShort: {
        living: "LIVING", kitchen: "KITCHEN", master: "MASTER", bed: "BED", bath: "BATH", hall: "HALL",
        avlu: "COURTYARD", veranda: "VERANDA", somine: "HEARTH", kis_bahcesi: "SUNSPACE",
        atolye: "STUDIO", kiler: "PANTRY", misafir: "GUEST WING", teras: "TERRACE"
      },
      kindClosed: "Enclosed Net", kindSemi: "Semi-Open",
      totalNetRow: "Total Net Enclosed Area",
      totalGrossRow: "Est. Gross Built Area (+15% Breathable Walls)",
      totalSemiRow: "Semi-Open Spaces (Courtyard / Veranda)",
      diagFn: function (st, T) {
        return [
          "For a household of " + T.households[st.household] + " on a " + T.terrains[st.terrain].toLowerCase() + " site in a " + T.climates[st.climate].toLowerCase() + " climate, this brief outlines a " + T.typos[st.typo].name + " in \"" + T.styles[st.style] + "\" character, with " + T.materials[st.material].toLowerCase() + " emphasis and a " + T.roofs[st.roof].toLowerCase() + ".",
          "This preliminary program (" + st.rooms + ", " + T.floorsShort[st.floors].toLowerCase() + ", " + T.orientations[st.orientation] + " orientation, " + T.levels[st.level] + ") serves as an interpretive briefing tool for SDMIM ahead of bespoke architectural design."
        ];
      },
      waIntro: "Hello SDMIM, I prepared a preliminary architectural brief on sdmim.com Home Design Studio:",
      waClose: "I would like to schedule a preliminary architectural consultation with SDMIM.",
      mailIntro: "Hello,\n\nYour preliminary architectural brief from sdmim.com Home Design Studio has been received by SDMIM (Dr. Architect Serkan Duman):",
      mailLinkLbl: "Link to reopen your configuration:",
      mailFoot: "Note: This brief is a preliminary interpretive tool, not a final permit project. We will get in touch shortly.\nSDMIM Architecture | bilgi@sdmim.com"
    },
    ar: {
      locale: "ar-SA", costPage: "ar-cost.html", shareBase: "https://sdmim.com/ar-design-your-home.html",
      floorsShort: { 1: "طابق واحد", 2: "طابقان" },
      planCaption: "مخطط معماري أولي (2D) — تصور مبدئي",
      isoCaption: "رسم أيزومتري حي — الكتلة، المادة، السقف والبيئة",
      northLbl: "ش", streetLbl: "واجهة الشارع / الرصيف", dualEntryLbl: "توزيع بمدخلين",
      poolLbl: "مسبح طبيعي", selsebilLbl: "سلسبيل", bostanLbl: "بستان", ovenLbl: "فرن",
      netWord: "صافي", grossWord: "إجمالي", semiWord: "شبه مفتوح",
      draftLbl: "رمز المسودة:", dateLbl: "التاريخ:",
      copiedToast: "تم نسخ رابط المشاركة", copiedBtn: "تم النسخ ✓",
      mobExpand: "تكبير", mobHide: "إخفاء", mobShow: "إظهار",
      climates: { sicak_kurak: "حار وجاف", akdeniz_ege: "متوسطي / إيجة معتدل", karadeniz: "رطب وممطر", karasal: "قاري / مرتفعات" },
      terrains: { duz: "أرض مستوية (ريف/سهل)", sehir: "قطعة أرض داخل المدينة", hafif_egim: "ميلان خفيف", dik_yamac: "منحدر حاد", orman_kir: "غابة / ريف" },
      styles: { geleneksel: "تقليدي / محلي أصيل", sentez: "توليف تقليدي–معاصر", modern: "معاصر بسيط (مينيمال)", organik: "عضوي / طين نحتي" },
      households: { "1_2": "1–2 أفراد", "3_4": "3–4 أفراد", "5_6": "5–6 أفراد", "7_plus": "7+ عائلة كبيرة" },
      materials: { rammed: "التراب المدكوك", kerpic: "الطوب اللبن / الألكر", tas: "الحجر الطبيعي", ahsap: "الخشب المصمت", karma: "مختلط (طين + حجر + خشب)" },
      rhythms: { daimi: "سكن دائم طوال العام", yari_zamanli: "موسمي ومرسم عمل", cok_kusakli: "عائلة متعددة الأجيال", misafirli: "استضافة ضيوف بكثرة" },
      levels: { sade: "مستوى طبيعي بسيط", sdmim: "مستقل متوسط–عالٍ (SDMIM)", zisofa: "فخامة هادئة (ZISOFA)" },
      roofs: { duz_dam: "سطح مستوٍ (طيني / أخضر)", kirma: "سقف خشبي هرمي", besik: "سقف جملوني (مائلان)", tek_egim: "سقف بميل واحد", kubbe: "قبة / قبو طيني تقليدي" },
      orientations: { S: "جنوب", SE: "ج.شرق", SW: "ج.غرب", E: "شرق", W: "غرب" },
      typos: {
        avlulu: { code: "نمط 01 · فناء داخلي", name: "بيت الفناء الداخلي المحافظ" },
        yatay: { code: "نمط 02 · ريفي أفقي", name: "بيت أفقي مفتوح للإطلالة" },
        terasli: { code: "نمط 03 · مدرّج", name: "بيت مدرّج بتراسات" },
        konak: { code: "نمط 04 · جناحان", name: "قصر عائلي بجناحين" }
      },
      rooms: {
        living: "المجلس الرئيسي والطعام", kitchen: "المطبخ والمائدة اليومية", master: "جناح النوم الرئيسي",
        bed: "غرفة نوم", bath: "الحمامات والخدمات", hall: "المدخل والموزع",
        avlu: "فناء داخلي / إيوان (شبه مفتوح)", veranda: "شرفة واسعة / رواق (شبه مفتوح)",
        somine: "ركن المدفأة", kis_bahcesi: "غرفة شمسية سلبية / حديقة شتوية",
        atolye: "مكتب عمل / مرسم", kiler: "مخزن طيني ومؤونة", misafir: "جناح ضيوف مستقل"
      },
      systems: { ges: "ألواح الطاقة الشمسية", isi_pompasi: "مضخة حرارية", sarnic: "حصاد مياه الأمطار وصهريج" },
      garden: { yuzme_havuzu: "مسبح طبيعي بيولوجي", selsebil: "سلسبيل (حوض صوت الماء والتبريد)", yansima_havuzu: "حوض انعكاس مائي", bostan: "بستان / أحواض زراعة", tas_firin: "فرن حجري تقليدي ومطبخ مفتوح" },
      svgShort: {
        living: "المجلس", kitchen: "المطبخ", master: "الرئيسية", bed: "نوم", bath: "حمام", hall: "موزع",
        avlu: "فناء داخلي", veranda: "شرفة / رواق", somine: "مدفأة", kis_bahcesi: "غرفة شمسية",
        atolye: "مرسم", kiler: "مخزن", misafir: "جناح ضيوف", teras: "تراس"
      },
      kindClosed: "مغلق صافي", kindSemi: "شبه مفتوح",
      totalNetRow: "إجمالي المساحة المغلقة الصافية",
      totalGrossRow: "المساحة الإجمالية التقديرية (+15% سماكة الجدران)",
      totalSemiRow: "المساحات شبه المفتوحة (فناء / شرفة)",
      diagFn: function (st, T) {
        return [
          "لأسرة مكوّنة من (" + T.households[st.household] + ") ضمن مناخ (" + T.climates[st.climate] + ") وفي موقع (" + T.terrains[st.terrain] + ")، تم اختيار تكوين «" + T.typos[st.typo].name + "» بطابع «" + T.styles[st.style] + "» وبغلبة مادة (" + T.materials[st.material] + ") مع (" + T.roofs[st.roof] + ").",
          "هذا البرنامج الأولي (" + st.rooms + "، " + T.floorsShort[st.floors] + "، توجيه " + T.orientations[st.orientation] + "، " + T.levels[st.level] + ") يُعدّ أداة تعريف واستشارة مبدئية لمكتب SDMIM قبل التصميم المعماري الأصيل."
        ];
      },
      waIntro: "مرحباً SDMIM، أعددت ملف احتياج معماري أولي عبر استوديو تصميم المنزل في sdmim.com:",
      waClose: "أرغب في ترتيب استشارة معمارية أولية مع مكتب SDMIM بناءً على هذا التكوين.",
      mailIntro: "مرحباً،\n\nتم استلام ملف الاحتياج المعماري الأولي الذي أعددتموه عبر استوديو sdmim.com لدى مكتب SDMIM (د. معمار سركان دومان):",
      mailLinkLbl: "رابط لإعادة فتح تكوينك:",
      mailFoot: "ملاحظة: هذا الملف أداة استشارة أولية وليس مشروع ترخيص نهائياً. سنتواصل معكم قريباً.\nSDMIM Architecture | bilgi@sdmim.com"
    }
  };

  function escXml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function computeProgram(st, T) {
    var base = ROOM_PRESETS[st.rooms] || ROOM_PRESETS["3+1"];
    var rows = [];
    rows.push({ key: "living", name: T.rooms.living, kind: "closed", sqm: base.living });
    rows.push({ key: "kitchen", name: T.rooms.kitchen, kind: "closed", sqm: base.kitchen });
    rows.push({ key: "master", name: T.rooms.master, kind: "closed", sqm: base.master });
    base.beds.forEach(function (b, i) { rows.push({ key: "bed_" + i, name: T.rooms.bed + " " + (i + 1), kind: "closed", sqm: b }); });
    rows.push({ key: "bath", name: T.rooms.bath + " (" + base.baths + ")", kind: "closed", sqm: base.bathSqm });
    rows.push({ key: "hall", name: T.rooms.hall, kind: "closed", sqm: base.hall + (st.floors === 2 ? 12 : 0) });

    var closedTotal = 0, semiTotal = 0;
    rows.forEach(function (r) { closedTotal += r.sqm; });

    MODULE_DEFS.forEach(function (m) {
      if (!st.modules[m.id]) return;
      if (m.closedSqm > 0) { rows.push({ key: m.id, name: T.rooms[m.id], kind: "closed", sqm: m.closedSqm }); closedTotal += m.closedSqm; }
      if (m.semiSqm > 0) { rows.push({ key: m.id, name: T.rooms[m.id], kind: "semi", sqm: m.semiSqm }); semiTotal += m.semiSqm; }
    });

    if (st.areaManuallyPicked && st.targetArea >= 40 && closedTotal > 0) {
      var target = Math.round(st.targetArea);
      var ratio = target / closedTotal;
      var scaledSum = 0;
      var firstClosed = null;
      rows.forEach(function (r) {
        if (r.kind !== "closed") return;
        if (!firstClosed) firstClosed = r;
        r.sqm = Math.max(4, Math.round(r.sqm * ratio));
        scaledSum += r.sqm;
      });
      if (firstClosed && scaledSum !== target) {
        firstClosed.sqm = Math.max(12, firstClosed.sqm + (target - scaledSum));
      }
      closedTotal = target;
    }

    var spLiving = base.living, spKitchen = base.kitchen, spMaster = base.master, spBeds = base.beds.slice();
    rows.forEach(function (r) {
      if (r.key === "living") spLiving = r.sqm;
      else if (r.key === "kitchen") spKitchen = r.sqm;
      else if (r.key === "master") spMaster = r.sqm;
      else if (r.key && r.key.indexOf("bed_") === 0) spBeds[Number(r.key.slice(4))] = r.sqm;
    });

    return {
      rows: rows,
      closedNet: Math.round(closedTotal),
      grossBuilt: Math.round(closedTotal * 1.15),
      semiOpen: Math.round(semiTotal),
      scaledPreset: { living: spLiving, kitchen: spKitchen, master: spMaster, beds: spBeds, scale: base.scale, winCount: base.winCount }
    };
  }

  function buildCostUrl(st, prog, T) {
    var siteKey = st.terrain === "dik_yamac" ? "zorlu" : (st.terrain === "hafif_egim" ? "egimli" : "duz");
    var mods = [];
    MODULE_DEFS.forEach(function (md) { if (st.modules[md.id]) mods.push(T.rooms[md.id].split(" (")[0]); });
    var extras = [];
    SYSTEM_IDS.forEach(function (id) { if (st.systems[id]) extras.push(T.systems[id]); });
    GARDEN_IDS.forEach(function (id) { if (st.garden[id]) extras.push(T.garden[id]); });

    var parts = [
      T.typos[st.typo].name,
      T.styles[st.style],
      T.materials[st.material],
      T.roofs[st.roof],
      T.climates[st.climate],
      T.households[st.household] + " (" + st.rooms + ", " + T.orientations[st.orientation] + ")",
      T.rhythms[st.rhythm]
    ];
    var summaryNote = parts.join(" / ");
    if (prog.semiOpen > 0) summaryNote += " | " + T.semiWord + ": " + prog.semiOpen + " m²";
    if (mods.length) summaryNote += " | " + mods.join(", ");
    if (extras.length) summaryNote += " | " + extras.join(", ");
    if (st.note && st.note.trim()) summaryNote += " — " + st.note.trim();

    return T.costPage + "?" + [
      "alan=" + encodeURIComponent(prog.closedNet),
      "kat=" + encodeURIComponent(st.floors),
      "arsa=" + encodeURIComponent(siteKey),
      "seviye=" + encodeURIComponent(st.level),
      "not=" + encodeURIComponent(summaryNote),
      "kaynak=sdmim-studyo"
    ].join("&");
  }

  function buildShareUrl(st, T) {
    var base = window.location.origin && window.location.origin !== "null"
      ? (window.location.origin + window.location.pathname)
      : T.shareBase;
    var mods = MODULE_DEFS.filter(function (m) { return st.modules[m.id]; }).map(function (m) { return m.id; }).join(",");
    var syss = SYSTEM_IDS.filter(function (id) { return st.systems[id]; }).join(",");
    var gars = GARDEN_IDS.filter(function (id) { return st.garden[id]; }).join(",");
    var q = [
      "t=" + encodeURIComponent(st.typo), "c=" + encodeURIComponent(st.roof), "u=" + encodeURIComponent(st.style),
      "m=" + encodeURIComponent(st.material), "i=" + encodeURIComponent(st.climate), "a=" + encodeURIComponent(st.terrain),
      "f=" + encodeURIComponent(st.household), "o=" + encodeURIComponent(st.rooms), "k=" + encodeURIComponent(st.floors),
      "y=" + encodeURIComponent(st.orientation), "r=" + encodeURIComponent(st.rhythm), "l=" + encodeURIComponent(st.level),
      "md=" + encodeURIComponent(mods), "sy=" + encodeURIComponent(syss), "gr=" + encodeURIComponent(gars)
    ];
    if (st.areaManuallyPicked && st.targetArea) q.push("al=" + encodeURIComponent(st.targetArea));
    return base + "?" + q.join("&");
  }

  function matchProjects(st) {
    var scored = REF_PROJECTS.map(function (p) {
      var s = 0;
      if (p.typos.indexOf(st.typo) !== -1) s += 4;
      if (p.climates.indexOf(st.climate) !== -1) s += 2;
      return { p: p, s: s };
    });
    scored.sort(function (a, b) { return b.s - a.s; });
    return scored.slice(0, 3).map(function (x) { return x.p; });
  }

  function sunArrowAngles(ori) {
    var map = { S: 90, SE: 50, SW: 130, E: 0, W: 180 };
    return map[ori] != null ? map[ori] : 90;
  }

  function pushBedrooms(rooms, x, y, w, h, beds, bedLbl, layout) {
    var n = beds.length;
    if (n <= 1) {
      rooms.push({ x: x, y: y, w: w, h: h, label: bedLbl + " 1", sub: beds[0] + " m²", fill: "#ffffff" });
    } else if (layout === "row") {
      var cw = w / n;
      for (var i = 0; i < n; i++) {
        rooms.push({ x: x + i * cw, y: y, w: cw, h: h, label: bedLbl + " " + (i + 1), sub: beds[i] + " m²", fill: "#ffffff" });
      }
    } else if (layout === "col") {
      var ch = h / n;
      for (var j = 0; j < n; j++) {
        rooms.push({ x: x, y: y + j * ch, w: w, h: ch, label: bedLbl + " " + (j + 1), sub: beds[j] + " m²", fill: "#ffffff" });
      }
    } else {
      // grid (2x2 for 3-4 beds, 2 cols for 2 beds)
      var cols = n >= 3 ? 2 : 1;
      var rowsN = Math.ceil(n / cols);
      var gw = w / cols, gh = h / rowsN;
      for (var k = 0; k < n; k++) {
        var rIdx = Math.floor(k / cols), cIdx = k % cols;
        var span = (k === n - 1 && n % cols !== 0) ? (cols - cIdx) : 1;
        rooms.push({ x: x + cIdx * gw, y: y + rIdx * gh, w: gw * span, h: gh, label: bedLbl + " " + (k + 1), sub: beds[k] + " m²", fill: "#ffffff" });
      }
    }
  }

  function renderPlanSVG(st, prog, T) {
    var S = T.svgShort;
    var m = st.modules;
    var preset = prog.scaledPreset || ROOM_PRESETS[st.rooms] || ROOM_PRESETS["3+1"];
    var beds = preset.beds;
    var nBeds = beds.length; // 1 (2+1), 2 (3+1), 3 (4+1), 4 (5+1)
    var rooms = [];

    if (st.typo === "avlulu") {
      var wingH = 92 + nBeds * 16; // 2+1: 108, 3+1: 124, 4+1: 140, 5+1: 156
      var leftW = 86 + (nBeds >= 3 ? 12 : 0);
      var rightW = 78 + (nBeds >= 3 ? 16 : 0);
      var mainW = 286 + (nBeds - 1) * 14;
      var startX = Math.round(240 - mainW / 2);
      var avluW = mainW - leftW - rightW;

      rooms.push({ x: startX, y: 54, w: Math.round(mainW * 0.64), h: 82 + nBeds * 4, label: S.living, sub: preset.living + " m²" + (m.somine ? " · " + S.somine : ""), fill: "#ffffff" });
      rooms.push({ x: startX + Math.round(mainW * 0.64), y: 54, w: mainW - Math.round(mainW * 0.64), h: 82 + nBeds * 4, label: S.kitchen, sub: preset.kitchen + " m²", fill: "#fbf9f5" });

      var topEnd = 54 + 82 + nBeds * 4;
      if (nBeds <= 2) {
        rooms.push({ x: startX, y: topEnd, w: leftW, h: wingH, label: S.master, sub: preset.master + " m²", fill: "#ffffff" });
        pushBedrooms(rooms, startX + leftW + avluW, topEnd, rightW, wingH, beds, S.bed, "col");
      } else {
        // 4+1 ve 5+1: Sol kanatta Ebeveyn + 1 yatak odası, sağ kanatta kalan yatak odaları
        var leftSplit = Math.round(wingH * 0.52);
        rooms.push({ x: startX, y: topEnd, w: leftW, h: leftSplit, label: S.master, sub: preset.master + " m²", fill: "#ffffff" });
        rooms.push({ x: startX, y: topEnd + leftSplit, w: leftW, h: wingH - leftSplit, label: S.bed + " 1", sub: beds[0] + " m²", fill: "#ffffff" });
        pushBedrooms(rooms, startX + leftW + avluW, topEnd, rightW, wingH, beds.slice(1), S.bed, "col");
        // Oda numaralarını 2,3,4 yap
        for (var bi = rooms.length - (nBeds - 1); bi < rooms.length; bi++) {
          rooms[bi].label = S.bed + " " + (bi - (rooms.length - nBeds) + 1);
        }
      }

      rooms.push({ x: startX + leftW, y: topEnd, w: avluW, h: wingH, label: S.avlu, sub: m.avlu ? "32 m²" : "18 m²", fill: "#eef2eb", dashed: true });
      if (m.veranda) rooms.push({ x: startX + leftW, y: topEnd + wingH, w: avluW, h: 30, label: S.veranda, sub: "", fill: "#f4efe6", dashed: true });
      if (m.kis_bahcesi) rooms.push({ x: startX + mainW, y: 62, w: 58, h: 74, label: S.kis_bahcesi, sub: "18 m²", fill: "#e6f2ef" });
      if (m.misafir) rooms.push({ x: startX + mainW, y: topEnd + 8, w: 60, h: Math.min(104, wingH - 8), label: S.misafir, sub: "32 m²", fill: "#faf6ef" });
      if (m.atolye) rooms.push({ x: startX, y: topEnd + wingH, w: leftW, h: 36, label: S.atolye, sub: "20 m²", fill: "#f9f7f2" });
      if (m.kiler) rooms.push({ x: startX + leftW + avluW, y: topEnd + wingH, w: rightW, h: 32, label: S.kiler, sub: "14 m²", fill: "#f2eee6" });
    } else if (st.typo === "yatay") {
      // Yatay uzunluk oda sayısına göre belirgin biçimde büyür (2+1: 280px → 5+1: 394px)
      var totalW = 246 + nBeds * 37;
      var sx = Math.round(244 - totalW / 2);
      var masterW = 84;
      var livingW = 104 + nBeds * 8;
      var sleepW = totalW - masterW - livingW;
      var bodyH = 96 + nBeds * 8;

      rooms.push({ x: sx, y: 86, w: masterW, h: bodyH, label: S.master, sub: preset.master + " m²", fill: "#ffffff" });
      rooms.push({ x: sx + masterW, y: 86, w: livingW, h: Math.round(bodyH * 0.62), label: S.living, sub: preset.living + " m²" + (m.somine ? " · " + S.somine : ""), fill: "#ffffff" });
      rooms.push({ x: sx + masterW, y: 86 + Math.round(bodyH * 0.62), w: livingW, h: bodyH - Math.round(bodyH * 0.62), label: S.kitchen, sub: preset.kitchen + " m²", fill: "#fbf9f5" });
      pushBedrooms(rooms, sx + masterW + livingW, 86, sleepW, bodyH, beds, S.bed, nBeds >= 3 ? "grid" : "col");

      rooms.push({ x: sx, y: 86 + bodyH, w: totalW, h: m.veranda ? 40 : 22, label: S.veranda, sub: m.veranda ? "26 m²" : "", fill: "#f4efe6", dashed: true });
      if (m.avlu) rooms.push({ x: sx + masterW, y: 38, w: livingW, h: 48, label: S.avlu, sub: "32 m²", fill: "#eef2eb", dashed: true });
      if (m.kis_bahcesi) rooms.push({ x: sx + totalW, y: 90, w: 50, h: Math.min(104, bodyH - 4), label: S.kis_bahcesi, sub: "18 m²", fill: "#e6f2ef" });
      if (m.atolye) rooms.push({ x: sx, y: 38, w: masterW, h: 48, label: S.atolye, sub: "20 m²", fill: "#f9f7f2" });
      if (m.kiler) rooms.push({ x: sx + masterW + livingW, y: 44, w: Math.min(82, sleepW), h: 42, label: S.kiler, sub: "14 m²", fill: "#f2eee6" });
      if (m.misafir) rooms.push({ x: sx + masterW, y: 86 + bodyH + (m.veranda ? 44 : 26), w: livingW + 24, h: 44, label: S.misafir, sub: "32 m²", fill: "#faf6ef" });
    } else if (st.typo === "terasli") {
      var upW = 228 + nBeds * 36;
      var upX = Math.round(238 - upW / 2);
      var mstW = 92;
      rooms.push({ x: upX, y: 52, w: mstW, h: 86, label: S.master, sub: preset.master + " m²", fill: "#ffffff" });
      pushBedrooms(rooms, upX + mstW, 52, upW - mstW, 86, beds, S.bed, nBeds >= 3 ? "grid" : "row");

      var lowW = 216 + nBeds * 24;
      var lowX = Math.round(252 - lowW / 2);
      rooms.push({ x: lowX, y: 138, w: Math.round(lowW * 0.65), h: 92, label: S.living, sub: preset.living + " m²" + (m.somine ? " · " + S.somine : ""), fill: "#ffffff" });
      rooms.push({ x: lowX + Math.round(lowW * 0.65), y: 138, w: lowW - Math.round(lowW * 0.65), h: 92, label: S.kitchen, sub: preset.kitchen + " m²", fill: "#fbf9f5" });
      rooms.push({ x: lowX, y: 230, w: lowW, h: m.veranda ? 44 : 28, label: S.teras, sub: "-1.50", fill: "#f4efe6", dashed: true });
      if (m.avlu) rooms.push({ x: upX + upW, y: 52, w: 62, h: 86, label: S.avlu, sub: "32 m²", fill: "#eef2eb", dashed: true });
      if (m.kis_bahcesi) rooms.push({ x: lowX + lowW, y: 138, w: 56, h: 92, label: S.kis_bahcesi, sub: "18 m²", fill: "#e6f2ef" });
      if (m.atolye) rooms.push({ x: Math.max(20, lowX - 64), y: 138, w: 64, h: 92, label: S.atolye, sub: "20 m²", fill: "#f9f7f2" });
      if (m.kiler) rooms.push({ x: Math.max(20, upX - 42), y: 52, w: 42, h: 86, label: S.kiler, sub: "", fill: "#f2eee6" });
      if (m.misafir) rooms.push({ x: lowX + 36, y: 278, w: 150, h: 38, label: S.misafir, sub: "32 m²", fill: "#faf6ef" });
    } else {
      // Çift Kanatlı Konak: Sol yaşam kanadı + orta sofa + sağ uyuma kanadı (oda sayısına göre büyür ve bölünür)
      var lW = 114 + nBeds * 6;
      var hW = 76;
      var rW = 104 + nBeds * 18;
      var tot = lW + hW + rW;
      var kx = Math.round(244 - tot / 2);
      var kH = 148 + nBeds * 12;

      rooms.push({ x: kx, y: 68, w: lW, h: Math.round(kH * 0.56), label: S.living, sub: preset.living + " m²" + (m.somine ? " · " + S.somine : ""), fill: "#ffffff" });
      rooms.push({ x: kx, y: 68 + Math.round(kH * 0.56), w: lW, h: kH - Math.round(kH * 0.56), label: S.kitchen, sub: preset.kitchen + " m²", fill: "#fbf9f5" });
      rooms.push({ x: kx + lW, y: 88, w: hW, h: kH - 40, label: S.hall, sub: T.floorsShort[st.floors], fill: "#f7f4ee" });

      var mstH = Math.round(kH * (nBeds >= 3 ? 0.36 : 0.44));
      rooms.push({ x: kx + lW + hW, y: 68, w: rW, h: mstH, label: S.master, sub: preset.master + " m²", fill: "#ffffff" });
      pushBedrooms(rooms, kx + lW + hW, 68 + mstH, rW, kH - mstH, beds, S.bed, nBeds >= 3 ? "grid" : "col");

      if (m.avlu) rooms.push({ x: kx + lW, y: 36, w: hW, h: 52, label: S.avlu, sub: "32 m²", fill: "#eef2eb", dashed: true });
      if (m.veranda) rooms.push({ x: kx + lW - 12, y: 88 + kH - 40, w: hW + 24, h: 36, label: S.veranda, sub: "26 m²", fill: "#f4efe6", dashed: true });
      if (m.misafir) rooms.push({ x: kx + lW + hW, y: 68 + kH, w: Math.min(130, rW), h: 46, label: S.misafir, sub: "32 m²", fill: "#faf6ef" });
      if (m.atolye) rooms.push({ x: kx, y: 68 + kH, w: Math.min(108, lW), h: 46, label: S.atolye, sub: "20 m²", fill: "#f9f7f2" });
      if (m.kis_bahcesi) rooms.push({ x: kx + tot, y: 84, w: 48, h: 98, label: S.kis_bahcesi, sub: "", fill: "#e6f2ef" });
      if (m.kiler) rooms.push({ x: kx, y: 32, w: 86, h: 36, label: S.kiler, sub: "14 m²", fill: "#f2eee6" });
    }

    var hatchColors = { rammed: "#7c5838", kerpic: "#a65d37", tas: "#5e6266", ahsap: "#754b27", karma: "#2a2621" };
    var hc = hatchColors[st.material] || "#2a2621";
    var cornerR = st.style === "organik" ? 10 : 0;

    var svg = [];
    svg.push('<svg viewBox="0 0 500 365" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2D Plan">');
    svg.push('<defs><pattern id="planHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="' + hc + '" stroke-width="1.4" opacity="0.55"/></pattern></defs>');

    if (st.terrain === "sehir") {
      svg.push('<rect x="16" y="16" width="468" height="302" fill="none" stroke="#8a8275" stroke-width="1.2" stroke-dasharray="8 4"/>');
      svg.push('<line x1="10" y1="324" x2="490" y2="324" stroke="#8d9096" stroke-width="2.2"/>');
      svg.push('<text x="250" y="335" text-anchor="middle" font-size="7.3" fill="#777" letter-spacing="1.2">' + escXml(T.streetLbl) + '</text>');
    } else if (st.typo === "avlulu") {
      svg.push('<rect x="38" y="32" width="424" height="292" fill="none" stroke="#9e8f7a" stroke-width="2" stroke-dasharray="12 4" opacity="0.65"/>');
    }

    if (st.typo === "terasli" || st.terrain === "dik_yamac" || st.terrain === "hafif_egim") {
      svg.push('<g fill="none" stroke="#cfc6b8" stroke-width="0.8" stroke-dasharray="6 3"><path d="M12,72 Q250,54 488,78"/><path d="M12,158 Q250,140 488,164"/><path d="M12,256 Q250,240 488,262"/></g>');
    }

    var treeCol = st.climate === "sicak_kurak" ? "#7e9668" : (st.climate === "karadeniz" ? "#3c6b45" : (st.climate === "karasal" ? "#999a9c" : "#6f8a62"));
    svg.push('<g opacity="0.45" fill="' + treeCol + '" stroke="#3c4a36" stroke-width="0.7"><circle cx="32" cy="48" r="10"/><circle cx="468" cy="274" r="11"/>' + (st.terrain === "orman_kir" ? '<circle cx="32" cy="285" r="12"/><circle cx="458" cy="58" r="10"/>' : '') + '</g>');
    svg.push('<g stroke="#d5cec2" stroke-width="0.6" stroke-dasharray="4 4"><line x1="20" y1="175" x2="480" y2="175"/><line x1="230" y1="16" x2="230" y2="315"/></g>');

    rooms.forEach(function (r) {
      if (!r.dashed) svg.push('<rect x="' + (r.x - 3.5) + '" y="' + (r.y - 3.5) + '" width="' + (r.w + 7) + '" height="' + (r.h + 7) + '" rx="' + cornerR + '" fill="url(#planHatch)" stroke="#1f1d1a" stroke-width="1.5"/>');
      svg.push('<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="' + (cornerR ? cornerR - 2 : 0) + '" fill="' + r.fill + '" stroke="' + (r.dashed ? "#7d7569" : "#1f1d1a") + '" stroke-width="1.1"' + (r.dashed ? ' stroke-dasharray="5 3"' : '') + '/>');
      if (!r.dashed && (st.style === "modern" || st.typo === "yatay") && r.label === S.living) {
        svg.push('<line x1="' + (r.x + 12) + '" y1="' + (r.y + r.h) + '" x2="' + (r.x + r.w - 12) + '" y2="' + (r.y + r.h) + '" stroke="#3d87a0" stroke-width="3.2"/>');
      }
      var cx = r.x + r.w / 2, cy = r.y + r.h / 2;
      svg.push('<text x="' + cx + '" y="' + (r.sub ? cy - 3 : cy + 3) + '" text-anchor="middle" font-size="9" font-weight="700" fill="#1f1d1a">' + escXml(r.label) + '</text>');
      if (r.sub) svg.push('<text x="' + cx + '" y="' + (cy + 10) + '" text-anchor="middle" font-size="7.6" fill="#6a6258">' + escXml(r.sub) + '</text>');
    });

    if (st.roof === "kubbe") {
      svg.push('<circle cx="170" cy="108" r="24" fill="none" stroke="#9e8264" stroke-width="0.9" stroke-dasharray="3 3"/><circle cx="315" cy="108" r="18" fill="none" stroke="#9e8264" stroke-width="0.9" stroke-dasharray="3 3"/>');
    } else if (st.roof === "kirma" || st.roof === "besik") {
      svg.push('<line x1="90" y1="106" x2="350" y2="106" stroke="#b09c84" stroke-width="0.8" stroke-dasharray="5 3" opacity="0.7"/>');
    }

    if (st.garden.yuzme_havuzu) svg.push('<rect x="352" y="284" width="108" height="26" rx="4" fill="#b4dce4" stroke="#4d828e" stroke-width="1"/><text x="406" y="300" text-anchor="middle" font-size="7.2" font-weight="700" fill="#2a5560">' + escXml(T.poolLbl) + '</text>');
    if (st.garden.yansima_havuzu) svg.push('<rect x="165" y="308" width="120" height="10" rx="2" fill="#b9dce6" stroke="#5c8a99" stroke-width="0.8"/>');
    if (st.garden.selsebil) svg.push('<circle cx="225" cy="210" r="10" fill="#a8d1dc" stroke="#4d7985" stroke-width="1"/><text x="225" y="229" text-anchor="middle" font-size="6.8" font-weight="700" fill="#3a5d66">' + escXml(T.selsebilLbl) + '</text>');
    if (st.garden.bostan) svg.push('<rect x="20" y="210" width="22" height="58" rx="2" fill="#d9e6cf" stroke="#5d7a4c" stroke-width="0.8"/><text x="31" y="242" text-anchor="middle" font-size="6" font-weight="700" fill="#3c542e" transform="rotate(-90 31 242)">' + escXml(T.bostanLbl) + '</text>');
    if (st.garden.tas_firin) svg.push('<circle cx="48" cy="298" r="9" fill="#dfbaa2" stroke="#854b2c" stroke-width="0.9"/><text x="48" y="301" text-anchor="middle" font-size="6.2" font-weight="700" fill="#4f2915">' + escXml(T.ovenLbl) + '</text>');
    if (st.systems.ges) svg.push('<rect x="205" y="64" width="46" height="14" rx="2" fill="#243a54" opacity="0.85"/><text x="228" y="73.5" text-anchor="middle" font-size="6.8" font-weight="700" fill="#ffffff">PV / GES</text>');
    if (st.systems.isi_pompasi) svg.push('<rect x="444" y="60" width="22" height="14" rx="2" fill="#cfd4d8" stroke="#4c555e" stroke-width="0.8"/><text x="455" y="69.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#222">HP</text>');
    if (st.systems.sarnic) svg.push('<circle cx="48" cy="70" r="9" fill="#c7d8de" stroke="#4a6e7a" stroke-width="0.9"/><text x="48" y="72.5" text-anchor="middle" font-size="5.8" font-weight="700" fill="#24434d">H2O</text>');

    if (st.rhythm === "misafirli") svg.push('<circle cx="322" cy="296" r="6" fill="#f0c8b0" stroke="#de5021" stroke-width="0.9"/>');
    else if (st.rhythm === "cok_kusakli") svg.push('<text x="250" y="52" text-anchor="middle" font-size="7" font-weight="700" fill="#6b5540">' + escXml(T.dualEntryLbl) + '</text>');

    svg.push('<g transform="translate(466,34)"><circle cx="0" cy="0" r="14" fill="#ffffff" stroke="#1f1d1a" stroke-width="1"/><polygon points="0,-10 3.5,3 0,0 -3.5,3" fill="#1f1d1a"/><text x="0" y="11" text-anchor="middle" font-size="7.5" font-weight="700" fill="#1f1d1a">' + escXml(T.northLbl) + '</text></g>');
    var ang = sunArrowAngles(st.orientation);
    svg.push('<g transform="translate(44,346)"><circle cx="0" cy="0" r="11" fill="#fffaf3" stroke="#de5021" stroke-width="1.1"/><g transform="rotate(' + (ang - 90) + ')"><line x1="0" y1="6" x2="0" y2="-6" stroke="#de5021" stroke-width="1.4"/><polygon points="0,-8 2.8,-3.5 -2.8,-3.5" fill="#de5021"/></g><text x="16" y="3" font-size="7.8" fill="#de5021" font-weight="700">' + escXml(T.orientations[st.orientation]) + ' · ' + escXml(T.roofs[st.roof]) + '</text></g>');
    svg.push('<text x="484" y="349" text-anchor="end" font-size="7.8" fill="#5c554c">' + prog.closedNet + ' m² ' + escXml(T.netWord) + ' / ' + prog.grossBuilt + ' m² ' + escXml(T.grossWord) + '</text>');

    svg.push('</svg>');
    return svg.join("");
  }

  function isoPt(x, y, z, ox, oy, sc) {
    return [Math.round((ox + (x - y) * 0.866 * sc) * 10) / 10, Math.round((oy + (x + y) * 0.5 * sc - z * sc) * 10) / 10];
  }
  function polyStr(pts) { return pts.map(function (p) { return p[0] + "," + p[1]; }).join(" "); }

  function drawWallWindows(out, face, x, y, z, w, d, h, ox, oy, sc, count, st) {
    var style = st.style;
    var winW = style === "modern" ? 1.7 : (style === "geleneksel" ? 0.72 : (style === "organik" ? 0.82 : 1.05));
    if (st.typo === "avlulu" && style !== "modern") winW *= 0.82;
    if (st.typo === "yatay" && style !== "geleneksel") winW *= 1.18;
    var winH = style === "modern" ? (h * 0.74) : (style === "geleneksel" ? 1.08 : (style === "organik" ? 0.92 : 1.12));
    var baseZ = style === "modern" ? (z + 0.22) : (z + h * 0.30);
    var glassFill = style === "modern" ? "#bfd6dd" : "#b8c9cd";

    if (face === "front") {
      var step = w / (count + 1);
      for (var i = 1; i <= count; i++) {
        var wx = x + step * i - winW / 2;
        if (wx < x + 0.28 || wx + winW > x + w - 0.28) continue;
        var p1 = isoPt(wx, y + d, baseZ, ox, oy, sc), p2 = isoPt(wx + winW, y + d, baseZ, ox, oy, sc);
        var p3 = isoPt(wx + winW, y + d, baseZ + winH, ox, oy, sc), p4 = isoPt(wx, y + d, baseZ + winH, ox, oy, sc);
        if (style === "geleneksel") {
          var archTop = isoPt(wx + winW / 2, y + d, baseZ + winH + 0.28, ox, oy, sc);
          out.push('<path d="M' + p1[0] + ',' + p1[1] + ' L' + p2[0] + ',' + p2[1] + ' L' + p3[0] + ',' + p3[1] + ' Q' + archTop[0] + ',' + archTop[1] + ' ' + p4[0] + ',' + p4[1] + ' Z" fill="' + glassFill + '" stroke="#3b2d20" stroke-width="0.9"/>');
          var k1 = isoPt(wx - 0.25, y + d, baseZ, ox, oy, sc), k4 = isoPt(wx - 0.25, y + d, baseZ + winH, ox, oy, sc);
          out.push('<polygon points="' + polyStr([k1, p1, p4, k4]) + '" fill="#6b4e35" stroke="#362619" stroke-width="0.65"/>');
        } else if (style === "organik") {
          var omTop = isoPt(wx + winW / 2, y + d, baseZ + winH + 0.32, ox, oy, sc);
          out.push('<path d="M' + p1[0] + ',' + p1[1] + ' Q' + (p1[0] + p2[0]) / 2 + ',' + (p1[1] + 2) + ' ' + p2[0] + ',' + p2[1] + ' L' + p3[0] + ',' + p3[1] + ' Q' + omTop[0] + ',' + omTop[1] + ' ' + p4[0] + ',' + p4[1] + ' Z" fill="#8f7d69" stroke="#473c30" stroke-width="0.8"/>');
          var ig1 = isoPt(wx + 0.14, y + d, baseZ + 0.08, ox, oy, sc), ig2 = isoPt(wx + winW - 0.14, y + d, baseZ + 0.08, ox, oy, sc);
          var ig3 = isoPt(wx + winW - 0.14, y + d, baseZ + winH - 0.06, ox, oy, sc), ig4 = isoPt(wx + 0.14, y + d, baseZ + winH - 0.06, ox, oy, sc);
          out.push('<polygon points="' + polyStr([ig1, ig2, ig3, ig4]) + '" fill="' + glassFill + '" stroke="none"/>');
        } else if (style === "modern") {
          out.push('<polygon points="' + polyStr([p1, p2, p3, p4]) + '" fill="' + glassFill + '" stroke="#1f1d1a" stroke-width="0.9"/>');
          for (var sl = 0.25; sl < winW - 0.15; sl += 0.35) {
            var sl1 = isoPt(wx + sl, y + d + 0.06, baseZ, ox, oy, sc), sl2 = isoPt(wx + sl, y + d + 0.06, baseZ + winH, ox, oy, sc);
            out.push('<line x1="' + sl1[0] + '" y1="' + sl1[1] + '" x2="' + sl2[0] + '" y2="' + sl2[1] + '" stroke="#7d5c3e" stroke-width="0.85" opacity="0.8"/>');
          }
        } else {
          out.push('<polygon points="' + polyStr([p1, p2, p3, p4]) + '" fill="' + glassFill + '" stroke="#2c2925" stroke-width="0.85"/>');
          var lt1 = isoPt(wx - 0.12, y + d, baseZ + winH + 0.08, ox, oy, sc), lt2 = isoPt(wx + winW + 0.12, y + d, baseZ + winH + 0.08, ox, oy, sc);
          out.push('<line x1="' + lt1[0] + '" y1="' + lt1[1] + '" x2="' + lt2[0] + '" y2="' + lt2[1] + '" stroke="#5a4330" stroke-width="1.6"/>');
        }
      }
    } else {
      var stepR = d / (count + 1);
      for (var j = 1; j <= count; j++) {
        var wy = y + stepR * j - winW / 2;
        if (wy < y + 0.28 || wy + winW > y + d - 0.28) continue;
        var q1 = isoPt(x + w, wy, baseZ, ox, oy, sc), q2 = isoPt(x + w, wy + winW, baseZ, ox, oy, sc);
        var q3 = isoPt(x + w, wy + winW, baseZ + winH, ox, oy, sc), q4 = isoPt(x + w, wy, baseZ + winH, ox, oy, sc);
        out.push('<polygon points="' + polyStr([q1, q2, q3, q4]) + '" fill="' + glassFill + '" stroke="#2c2925" stroke-width="0.8"/>');
      }
    }
  }

  function drawMaterialTexture(out, x, y, z, w, d, h, ox, oy, sc, st) {
    var mat = st.material;
    var p010 = isoPt(x, y + d, z, ox, oy, sc), p110 = isoPt(x + w, y + d, z, ox, oy, sc), p100 = isoPt(x + w, y, z, ox, oy, sc);
    if (mat === "tas") {
      for (var tz = z + 0.45; tz < z + h - 0.15; tz += 0.5) {
        var t1 = isoPt(x, y + d, tz, ox, oy, sc), t2 = isoPt(x + w, y + d, tz, ox, oy, sc), t3 = isoPt(x + w, y, tz, ox, oy, sc);
        out.push('<polyline points="' + polyStr([t1, t2, t3]) + '" fill="none" stroke="#6f6a61" stroke-width="0.65" opacity="0.55"/>');
        var offset = (Math.round(tz * 2) % 2) * 0.55;
        for (var tx = x + 0.5 + offset; tx < x + w - 0.2; tx += 1.1) {
          var v1 = isoPt(tx, y + d, tz, ox, oy, sc), v2 = isoPt(tx, y + d, Math.min(z + h, tz + 0.5), ox, oy, sc);
          out.push('<line x1="' + v1[0] + '" y1="' + v1[1] + '" x2="' + v2[0] + '" y2="' + v2[1] + '" stroke="#6f6a61" stroke-width="0.55" opacity="0.48"/>');
        }
      }
    } else if (mat === "ahsap") {
      for (var az = z + 0.32; az < z + h - 0.1; az += 0.34) {
        var a1 = isoPt(x, y + d, az, ox, oy, sc), a2 = isoPt(x + w, y + d, az, ox, oy, sc), a3 = isoPt(x + w, y, az, ox, oy, sc);
        out.push('<polyline points="' + polyStr([a1, a2, a3]) + '" fill="none" stroke="#6e4d2e" stroke-width="0.7" opacity="0.55"/>');
      }
      var k1 = isoPt(x + w, y + d, z, ox, oy, sc), k2 = isoPt(x + w, y + d, z + h, ox, oy, sc);
      out.push('<line x1="' + k1[0] + '" y1="' + k1[1] + '" x2="' + k2[0] + '" y2="' + k2[1] + '" stroke="#523821" stroke-width="2.2"/>');
    } else if (mat === "kerpic") {
      for (var kz = z + 0.55; kz < z + h - 0.25; kz += 0.72) {
        var kb1 = isoPt(x + 0.4, y + d, kz, ox, oy, sc), kb2 = isoPt(x + w - 0.4, y + d, kz, ox, oy, sc);
        out.push('<line x1="' + kb1[0] + '" y1="' + kb1[1] + '" x2="' + kb2[0] + '" y2="' + kb2[1] + '" stroke="#9e7a56" stroke-width="0.6" stroke-dasharray="6 4" opacity="0.48"/>');
      }
    } else {
      var sbH = mat === "karma" ? Math.min(0.65, h * 0.24) : Math.min(0.32, h * 0.13);
      var b0 = isoPt(x, y + d, z + sbH, ox, oy, sc), b1 = isoPt(x + w, y + d, z + sbH, ox, oy, sc), b2 = isoPt(x + w, y, z + sbH, ox, oy, sc);
      out.push('<polygon points="' + polyStr([p010, p110, b1, b0]) + '" fill="#8c8478" opacity="' + (mat === "karma" ? "0.48" : "0.28") + '"/>');
      out.push('<polygon points="' + polyStr([p100, p110, b1, b2]) + '" fill="#6e665c" opacity="' + (mat === "karma" ? "0.48" : "0.28") + '"/>');
      var stepZ = mat === "rammed" ? 0.36 : 0.56;
      for (var lz = z + sbH + stepZ; lz < z + h - 0.2; lz += stepZ) {
        var l1 = isoPt(x, y + d, lz, ox, oy, sc), l2 = isoPt(x + w, y + d, lz, ox, oy, sc), l3 = isoPt(x + w, y, lz, ox, oy, sc);
        out.push('<polyline points="' + polyStr([l1, l2, l3]) + '" fill="none" stroke="#8a6c4c" stroke-width="' + (mat === "rammed" ? "0.75" : "0.55") + '" opacity="' + (mat === "rammed" ? "0.55" : "0.42") + '"/>');
      }
      if (mat === "karma") {
        var h1 = isoPt(x, y + d, z + h - 0.22, ox, oy, sc), h2 = isoPt(x + w, y + d, z + h - 0.22, ox, oy, sc), h3 = isoPt(x + w, y, z + h - 0.22, ox, oy, sc);
        out.push('<polyline points="' + polyStr([h1, h2, h3]) + '" fill="none" stroke="#5c432b" stroke-width="1.5"/>');
      }
    }
  }

  function drawArchitecturalBox(out, x, y, z, w, d, h, ox, oy, sc, st, opts) {
    opts = opts || {};
    var roofType = opts.roofType || st.roof;
    var hasRoof = opts.roof !== false;
    var stroke = opts.stroke || "#23201c";
    var matPal = { rammed: ["#e0ceb5", "#cbb598"], kerpic: ["#e7d5bc", "#d2bc9e"], tas: ["#d9d6cf", "#c2beb5"], ahsap: ["#d6b892", "#be9d74"], karma: ["#e3d8c6", "#cec0aa"] };
    var pal = matPal[st.material] || matPal.karma;
    var leftFill = opts.leftFill || pal[0], rightFill = opts.rightFill || pal[1], topFill = opts.topFill || "#efeae0";

    var p000 = isoPt(x, y, z, ox, oy, sc), p100 = isoPt(x + w, y, z, ox, oy, sc);
    var p110 = isoPt(x + w, y + d, z, ox, oy, sc), p010 = isoPt(x, y + d, z, ox, oy, sc);
    var p001 = isoPt(x, y, z + h, ox, oy, sc), p101 = isoPt(x + w, y, z + h, ox, oy, sc);
    var p111 = isoPt(x + w, y + d, z + h, ox, oy, sc), p011 = isoPt(x, y + d, z + h, ox, oy, sc);

    if (opts.castShadow !== false) {
      var shMap = { S: [-0.9, -1.2], SE: [-1.4, -0.7], SW: [0.6, -1.3], E: [-1.6, 0.3], W: [1.4, -0.5] };
      var sh = shMap[st.orientation] || [-0.9, -1.2];
      var s0 = isoPt(x + sh[0], y + sh[1], z, ox, oy, sc), s1 = isoPt(x + w + sh[0], y + sh[1], z, ox, oy, sc);
      var s2 = isoPt(x + w + sh[0], y + d + sh[1], z, ox, oy, sc), s3 = isoPt(x + sh[0], y + d + sh[1], z, ox, oy, sc);
      out.push('<polygon points="' + polyStr([s0, s1, s2, s3]) + '" fill="#1f1b16" opacity="0.09"/>');
    }

    var joinStyle = st.style === "organik" ? ' stroke-linejoin="round" stroke-linecap="round"' : ' stroke-linejoin="round"';
    out.push('<polygon points="' + polyStr([p010, p110, p111, p011]) + '" fill="' + leftFill + '" stroke="' + stroke + '" stroke-width="' + (st.style === "organik" ? "1.35" : "1.15") + '"' + joinStyle + '/>');
    out.push('<polygon points="' + polyStr([p100, p110, p111, p101]) + '" fill="' + rightFill + '" stroke="' + stroke + '" stroke-width="' + (st.style === "organik" ? "1.35" : "1.15") + '"' + joinStyle + '/>');

    if (!opts.noTexture) {
      drawMaterialTexture(out, x, y, z, w, d, h, ox, oy, sc, st);
      if (st.style === "organik") out.push('<line x1="' + p110[0] + '" y1="' + p110[1] + '" x2="' + p111[0] + '" y2="' + p111[1] + '" stroke="#b89f82" stroke-width="3.2" opacity="0.45" stroke-linecap="round"/>');
    }

    if (!opts.noFloors && st.floors === 2 && h > 3.2) {
      var midZ = z + h * 0.5;
      var m1 = isoPt(x, y + d, midZ, ox, oy, sc), m2 = isoPt(x + w, y + d, midZ, ox, oy, sc), m3 = isoPt(x + w, y, midZ, ox, oy, sc);
      out.push('<polyline points="' + polyStr([m1, m2, m3]) + '" fill="none" stroke="' + (st.style === "modern" ? "#3b3834" : "#5b4634") + '" stroke-width="1.6"/>');
    }

    if (opts.windows) {
      var wCount = opts.winCount || 2;
      if (st.floors === 2 && h > 3.2 && !opts.noFloors) {
        drawWallWindows(out, "front", x, y, z, w, d, h * 0.48, ox, oy, sc, wCount, st);
        drawWallWindows(out, "front", x, y, z + h * 0.5, w, d, h * 0.48, ox, oy, sc, wCount, st);
        drawWallWindows(out, "right", x, y, z + h * 0.5, w, d, h * 0.48, ox, oy, sc, Math.max(1, wCount - 1), st);
      } else {
        drawWallWindows(out, "front", x, y, z, w, d, h, ox, oy, sc, wCount, st);
        drawWallWindows(out, "right", x, y, z, w, d, h, ox, oy, sc, Math.max(1, Math.min(2, wCount - 1)), st);
      }
    }

    if (!hasRoof) {
      out.push('<polygon points="' + polyStr([p001, p101, p111, p011]) + '" fill="' + topFill + '" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
      return;
    }

    var ov = (st.style === "modern") ? 0.08 : ((st.climate === "karadeniz" || st.typo === "yatay" || st.style === "geleneksel") ? 0.36 : 0.18);
    var r00 = isoPt(x - ov, y - ov, z + h, ox, oy, sc), r10 = isoPt(x + w + ov, y - ov, z + h, ox, oy, sc);
    var r11 = isoPt(x + w + ov, y + d + ov, z + h, ox, oy, sc), r01 = isoPt(x - ov, y + d + ov, z + h, ox, oy, sc);

    if (roofType === "duz_dam") {
      var parH = 0.48;
      var u00 = isoPt(x, y, z + h + parH, ox, oy, sc), u10 = isoPt(x + w, y, z + h + parH, ox, oy, sc);
      var u11 = isoPt(x + w, y + d, z + h + parH, ox, oy, sc), u01 = isoPt(x, y + d, z + h + parH, ox, oy, sc);
      out.push('<polygon points="' + polyStr([p011, p111, u11, u01]) + '" fill="' + leftFill + '" stroke="' + stroke + '" stroke-width="1.1"/>');
      out.push('<polygon points="' + polyStr([p101, p111, u11, u10]) + '" fill="' + rightFill + '" stroke="' + stroke + '" stroke-width="1.1"/>');
      out.push('<polygon points="' + polyStr([u00, u10, u11, u01]) + '" fill="' + (st.climate === "karasal" ? "#edf0f2" : "#d8d1c2") + '" stroke="' + stroke + '" stroke-width="1.1"/>');
      var in0 = isoPt(x + 0.35, y + 0.35, z + h + parH - 0.12, ox, oy, sc), in1 = isoPt(x + w - 0.35, y + 0.35, z + h + parH - 0.12, ox, oy, sc);
      var in2 = isoPt(x + w - 0.35, y + d - 0.35, z + h + parH - 0.12, ox, oy, sc), in3 = isoPt(x + 0.35, y + d - 0.35, z + h + parH - 0.12, ox, oy, sc);
      out.push('<polygon points="' + polyStr([in0, in1, in2, in3]) + '" fill="' + (st.climate === "karadeniz" ? "#c9d8be" : (st.climate === "karasal" ? "#e3e8ec" : "#c7beac")) + '" stroke="#7d7466" stroke-width="0.7"/>');
      var c1 = isoPt(x + w * 0.25, y + d, z + h + 0.15, ox, oy, sc), c2 = isoPt(x + w * 0.25, y + d + 0.55, z + h + 0.08, ox, oy, sc);
      out.push('<line x1="' + c1[0] + '" y1="' + c1[1] + '" x2="' + c2[0] + '" y2="' + c2[1] + '" stroke="#4a3d31" stroke-width="1.8" stroke-linecap="round"/>');
    } else if (roofType === "besik") {
      var bh = Math.min(w, d) * 0.34 + 0.65;
      if (w >= d) {
        var bL = isoPt(x - ov, y + d / 2, z + h + bh, ox, oy, sc), bR = isoPt(x + w + ov, y + d / 2, z + h + bh, ox, oy, sc), gR = isoPt(x + w, y + d / 2, z + h + bh - 0.05, ox, oy, sc);
        out.push('<polygon points="' + polyStr([r00, r10, bR, bL]) + '" fill="#c5b49f" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
        out.push('<polygon points="' + polyStr([r01, r11, bR, bL]) + '" fill="#d9cab6" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
        out.push('<polygon points="' + polyStr([p101, p111, gR]) + '" fill="' + rightFill + '" stroke="' + stroke + '" stroke-width="1.1"/>');
        out.push('<polyline points="' + polyStr([r10, bR, r11]) + '" fill="none" stroke="' + stroke + '" stroke-width="1.4"/>');
      } else {
        var bT = isoPt(x + w / 2, y - ov, z + h + bh, ox, oy, sc), bB = isoPt(x + w / 2, y + d + ov, z + h + bh, ox, oy, sc), gB = isoPt(x + w / 2, y + d, z + h + bh - 0.05, ox, oy, sc);
        out.push('<polygon points="' + polyStr([r00, r01, bB, bT]) + '" fill="#d9cab6" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
        out.push('<polygon points="' + polyStr([r10, r11, bB, bT]) + '" fill="#b9a790" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
        out.push('<polygon points="' + polyStr([p011, p111, gB]) + '" fill="' + leftFill + '" stroke="' + stroke + '" stroke-width="1.1"/>');
        out.push('<polyline points="' + polyStr([r01, bB, r11]) + '" fill="none" stroke="' + stroke + '" stroke-width="1.4"/>');
      }
    } else if (roofType === "tek_egim") {
      var th = 1.25;
      var t01 = isoPt(x - ov, y + d + ov, z + h + th, ox, oy, sc), t11 = isoPt(x + w + ov, y + d + ov, z + h + th, ox, oy, sc);
      var w01 = isoPt(x, y + d, z + h + th - 0.1, ox, oy, sc), w11 = isoPt(x + w, y + d, z + h + th - 0.1, ox, oy, sc);
      out.push('<polygon points="' + polyStr([p011, p111, w11, w01]) + '" fill="' + leftFill + '" stroke="' + stroke + '" stroke-width="1.1"/>');
      out.push('<polygon points="' + polyStr([p101, p111, w11]) + '" fill="' + rightFill + '" stroke="' + stroke + '" stroke-width="1.1"/>');
      out.push('<polygon points="' + polyStr([r00, r10, t11, t01]) + '" fill="#cfc1ae" stroke="' + stroke + '" stroke-width="1.2" stroke-linejoin="round"/>');
      var f01 = isoPt(x - ov, y + d + ov, z + h + th + 0.22, ox, oy, sc), f11 = isoPt(x + w + ov, y + d + ov, z + h + th + 0.22, ox, oy, sc);
      out.push('<polygon points="' + polyStr([t01, t11, f11, f01]) + '" fill="#5c4a39" stroke="' + stroke + '" stroke-width="0.9"/>');
    } else if (roofType === "kubbe") {
      var kpH = 0.35;
      var ku0 = isoPt(x, y, z + h + kpH, ox, oy, sc), ku1 = isoPt(x + w, y, z + h + kpH, ox, oy, sc);
      var ku2 = isoPt(x + w, y + d, z + h + kpH, ox, oy, sc), ku3 = isoPt(x, y + d, z + h + kpH, ox, oy, sc);
      out.push('<polygon points="' + polyStr([p011, p111, ku2, ku3]) + '" fill="' + leftFill + '" stroke="' + stroke + '" stroke-width="1.05"/>');
      out.push('<polygon points="' + polyStr([p101, p111, ku2, ku1]) + '" fill="' + rightFill + '" stroke="' + stroke + '" stroke-width="1.05"/>');
      out.push('<polygon points="' + polyStr([ku0, ku1, ku2, ku3]) + '" fill="#ddd3c2" stroke="' + stroke + '" stroke-width="1.05"/>');
      var domeCount = w > d * 1.7 ? 2 : 1;
      for (var dc = 0; dc < domeCount; dc++) {
        var cx = x + (w / domeCount) * (dc + 0.5), cy = y + d * 0.5;
        var baseC = isoPt(cx, cy, z + h + kpH, ox, oy, sc);
        var rad = Math.min(w / domeCount, d) * 0.42 * sc;
        var rx = rad * 1.15, ry = rad * 0.62, dh = rad * 1.08;
        out.push('<path d="M ' + (baseC[0] - rx) + ',' + baseC[1] + ' A ' + rx + ',' + dh + ' 0 0,1 ' + (baseC[0] + rx) + ',' + baseC[1] + ' A ' + rx + ',' + ry + ' 0 0,1 ' + (baseC[0] - rx) + ',' + baseC[1] + ' Z" fill="#d7c9b4" stroke="' + stroke + '" stroke-width="1.15"/>');
        out.push('<path d="M ' + (baseC[0] - rx * 0.35) + ',' + (baseC[1] - dh * 0.85) + ' Q ' + (baseC[0] + rx * 0.35) + ',' + (baseC[1] - dh * 0.4) + ' ' + (baseC[0] + rx * 0.45) + ',' + (baseC[1] + ry * 0.35) + '" fill="none" stroke="#9e8e78" stroke-width="0.8" opacity="0.65"/>');
      }
    } else {
      var kh = Math.min(w, d) * 0.30 + 0.58, inset = Math.min(w, d) * 0.36, k1, k2;
      var roofToneA = st.climate === "karasal" ? "#e5eaee" : "#d9cbb8";
      var roofToneB = st.climate === "karasal" ? "#d2dbe2" : "#c3b29c";
      var roofToneC = st.climate === "karasal" ? "#c2ccd6" : "#b3a088";
      if (w >= d) {
        k1 = isoPt(x + inset, y + d / 2, z + h + kh, ox, oy, sc); k2 = isoPt(x + w - inset, y + d / 2, z + h + kh, ox, oy, sc);
        out.push('<polygon points="' + polyStr([r00, r10, k2, k1]) + '" fill="' + roofToneB + '" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
        out.push('<polygon points="' + polyStr([r01, r11, k2, k1]) + '" fill="' + roofToneA + '" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
        out.push('<polygon points="' + polyStr([r10, r11, k2]) + '" fill="' + roofToneC + '" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
        out.push('<polygon points="' + polyStr([r00, r01, k1]) + '" fill="' + roofToneB + '" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
      } else {
        k1 = isoPt(x + w / 2, y + inset, z + h + kh, ox, oy, sc); k2 = isoPt(x + w / 2, y + d - inset, z + h + kh, ox, oy, sc);
        out.push('<polygon points="' + polyStr([r00, r01, k2, k1]) + '" fill="' + roofToneA + '" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
        out.push('<polygon points="' + polyStr([r10, r11, k2, k1]) + '" fill="' + roofToneC + '" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
        out.push('<polygon points="' + polyStr([r01, r11, k2]) + '" fill="' + roofToneB + '" stroke="' + stroke + '" stroke-width="1.1" stroke-linejoin="round"/>');
      }
    }

    if (opts.solarPanels && st.systems.ges && roofType !== "kubbe") {
      var pz = z + h + (roofType === "duz_dam" ? 0.65 : (roofType === "tek_egim" ? 0.72 : 0.78));
      var sp0 = isoPt(x + w * 0.42, y + d * 0.56, pz + 0.35, ox, oy, sc), sp1 = isoPt(x + w * 0.78, y + d * 0.56, pz + 0.35, ox, oy, sc);
      var sp2 = isoPt(x + w * 0.78, y + d * 0.90, pz - 0.12, ox, oy, sc), sp3 = isoPt(x + w * 0.42, y + d * 0.90, pz - 0.12, ox, oy, sc);
      out.push('<polygon points="' + polyStr([sp0, sp1, sp2, sp3]) + '" fill="#243a54" stroke="#111e2e" stroke-width="1"/>');
      var sm1 = isoPt(x + w * 0.60, y + d * 0.56, pz + 0.35, ox, oy, sc), sm2 = isoPt(x + w * 0.60, y + d * 0.90, pz - 0.12, ox, oy, sc);
      out.push('<line x1="' + sm1[0] + '" y1="' + sm1[1] + '" x2="' + sm2[0] + '" y2="' + sm2[1] + '" stroke="#7ea2c9" stroke-width="0.7" opacity="0.8"/>');
      var sh1 = isoPt(x + w * 0.42, y + d * 0.73, pz + 0.12, ox, oy, sc), sh2 = isoPt(x + w * 0.78, y + d * 0.73, pz + 0.12, ox, oy, sc);
      out.push('<line x1="' + sh1[0] + '" y1="' + sh1[1] + '" x2="' + sh2[0] + '" y2="' + sh2[1] + '" stroke="#7ea2c9" stroke-width="0.7" opacity="0.8"/>');
    }
  }

  function drawPerson(out, x, y, z, ox, oy, sc, tall) {
    var b = isoPt(x, y, z, ox, oy, sc), h = tall ? 11.5 : 8.5;
    out.push('<g transform="translate(' + b[0] + ',' + b[1] + ')"><ellipse cx="0" cy="0.5" rx="3" ry="1.2" fill="#1f1b16" opacity="0.18"/><path d="M-1.8,0 L-1.4,-' + (h * 0.62) + ' L1.4,-' + (h * 0.62) + ' L1.8,0 Z" fill="#2d2925"/><circle cx="0" cy="-' + (h * 0.82) + '" r="' + (tall ? 2.1 : 1.7) + '" fill="#2d2925"/></g>');
  }
  function drawUrbanContext(out, ox, oy, sc, st) {
    drawArchitecturalBox(out, -6.2, -5.2, 0, 3.6, 4.2, 5.2, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, noFloors: true, topFill: "#e9e9ea", leftFill: "#dfe0e2", rightFill: "#d2d4d7", stroke: "#b4b7bc" });
    drawArchitecturalBox(out, 9.5, -5.6, 0, 4.2, 3.8, 4.4, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, noFloors: true, topFill: "#ececed", leftFill: "#e2e3e5", rightFill: "#d5d7da", stroke: "#b8bbc0" });
    var rd0 = isoPt(-3.5, 13.0, -0.1, ox, oy, sc), rd1 = isoPt(14.0, 13.0, -0.1, ox, oy, sc), rd2 = isoPt(14.0, 15.2, -0.1, ox, oy, sc), rd3 = isoPt(-3.5, 15.2, -0.1, ox, oy, sc);
    out.push('<polygon points="' + polyStr([rd0, rd1, rd2, rd3]) + '" fill="#cfd1d4" stroke="#a4a7ac" stroke-width="0.9"/>');
    var ln1 = isoPt(-2.5, 14.1, -0.05, ox, oy, sc), ln2 = isoPt(13.0, 14.1, -0.05, ox, oy, sc);
    out.push('<line x1="' + ln1[0] + '" y1="' + ln1[1] + '" x2="' + ln2[0] + '" y2="' + ln2[1] + '" stroke="#ffffff" stroke-width="1.1" stroke-dasharray="8 6" opacity="0.8"/>');
    drawArchitecturalBox(out, -3.2, -2.6, 0, 16.8, 0.3, 1.0, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, noFloors: true, topFill: "#e2dfd8", leftFill: "#d4d0c7", rightFill: "#c2beb4", stroke: "#8a857b" });
  }
  function drawCactus(out, x, y, z, ox, oy, sc) {
    var b = isoPt(x, y, z, ox, oy, sc);
    out.push('<g transform="translate(' + b[0] + ',' + b[1] + ')"><ellipse cx="0" cy="1" rx="6" ry="2.5" fill="#1f1b16" opacity="0.14"/><path d="M-2.2,0 L-2.2,-17 A2.2,2.2 0 0,1 2.2,-17 L2.2,0 Z" fill="#5e7f52" stroke="#2c3d26" stroke-width="0.9"/><path d="M-2.2,-9 L-6.5,-9 L-6.5,-15 A1.6,1.6 0 0,1 -3.5,-15 L-3.5,-11.5 L-2.2,-11.5" fill="#5e7f52" stroke="#2c3d26" stroke-width="0.85"/><path d="M2.2,-6.5 L6.5,-6.5 L6.5,-12.5 A1.6,1.6 0 0,0 3.5,-12.5 L3.5,-9 L2.2,-9" fill="#5e7f52" stroke="#2c3d26" stroke-width="0.85"/></g>');
  }
  function drawAgave(out, x, y, z, ox, oy, sc) {
    var b = isoPt(x, y, z, ox, oy, sc);
    out.push('<g transform="translate(' + b[0] + ',' + b[1] + ')" fill="#6f8b60" stroke="#31412a" stroke-width="0.75"><path d="M0,0 L-8,-5 L-2,-2 Z"/><path d="M0,0 L-5,-10 L0,-3 Z"/><path d="M0,0 L0,-12 L2,-3 Z"/><path d="M0,0 L6,-9 L2,-2 Z"/><path d="M0,0 L9,-4 L2,-1 Z"/></g>');
  }
  function drawCypress(out, x, y, z, ox, oy, sc) {
    var b = isoPt(x, y, z, ox, oy, sc);
    out.push('<g transform="translate(' + b[0] + ',' + b[1] + ')"><ellipse cx="0" cy="1" rx="6" ry="2.5" fill="#1f1b16" opacity="0.14"/><line x1="0" y1="0" x2="0" y2="-5" stroke="#5b4634" stroke-width="1.8"/><path d="M0,-31 C4.5,-22 5.2,-10 0,-4 C-5.2,-10 -4.5,-22 0,-31 Z" fill="#466344" stroke="#233322" stroke-width="0.9"/></g>');
  }
  function drawOliveTree(out, x, y, z, ox, oy, sc) {
    var b = isoPt(x, y, z, ox, oy, sc);
    out.push('<g transform="translate(' + b[0] + ',' + b[1] + ')"><ellipse cx="0" cy="1" rx="11" ry="4" fill="#1f1b16" opacity="0.14"/><path d="M-1.5,0 Q-2,-7 0,-11 Q2,-7 1.5,0 Z" fill="#6b5642"/><circle cx="-6" cy="-14" r="6.5" fill="#7c906e" stroke="#3f4d36" stroke-width="0.8"/><circle cx="5" cy="-15" r="7" fill="#899c7a" stroke="#3f4d36" stroke-width="0.8"/><circle cx="0" cy="-19" r="7.5" fill="#95a786" stroke="#3f4d36" stroke-width="0.8"/></g>');
  }
  function drawPineTree(out, x, y, z, ox, oy, sc) {
    var b = isoPt(x, y, z, ox, oy, sc);
    out.push('<g transform="translate(' + b[0] + ',' + b[1] + ')"><ellipse cx="0" cy="1" rx="9" ry="3.5" fill="#1f1b16" opacity="0.15"/><rect x="-1.4" y="-6" width="2.8" height="6" fill="#5c4433"/><polygon points="0,-29 -9,-15 9,-15" fill="#3a6144" stroke="#1e3624" stroke-width="0.8"/><polygon points="0,-22 -11,-9 11,-9" fill="#31553b" stroke="#1e3624" stroke-width="0.8"/><polygon points="0,-16 -12,-4 12,-4" fill="#2a4a33" stroke="#1e3624" stroke-width="0.8"/></g>');
  }
  function drawWinterTree(out, x, y, z, ox, oy, sc) {
    var b = isoPt(x, y, z, ox, oy, sc);
    out.push('<g transform="translate(' + b[0] + ',' + b[1] + ')" stroke="#4c4741" fill="none" stroke-linecap="round"><line x1="0" y1="0" x2="0" y2="-22" stroke-width="1.8"/><line x1="0" y1="-10" x2="-7" y2="-17" stroke-width="1.1"/><line x1="0" y1="-12" x2="7" y2="-18" stroke-width="1.1"/><line x1="0" y1="-16" x2="-5" y2="-23" stroke-width="0.9"/><line x1="0" y1="-17" x2="5" y2="-24" stroke-width="0.9"/></g>');
  }

  function renderIsoSVG(st, prog, T) {
    var out = [];
    var ox = 250, oy = 116, sc = 12.2;
    var preset = ROOM_PRESETS[st.rooms] || ROOM_PRESETS["3+1"];
    var areaFactor = (st.areaManuallyPicked && st.targetArea) ? Math.max(0.74, Math.min(1.26, Math.sqrt(st.targetArea / 145))) : preset.scale;
    var k = st.areaManuallyPicked ? (preset.scale * 0.45 + areaFactor * 0.55) : preset.scale;
    var h1 = st.floors === 2 ? 4.35 : 2.55, m = st.modules;

    out.push('<svg viewBox="0 0 500 365" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Isometric">');
    var sunPosMap = { S: [250, 30], SE: [380, 34], SW: [120, 34], E: [445, 56], W: [55, 56] };
    var sp = sunPosMap[st.orientation] || [250, 30];
    if (st.climate === "karadeniz") {
      out.push('<g opacity="0.55" fill="#dce5e8" stroke="#8da0a8" stroke-width="0.9"><path d="M350,34 Q358,22 374,26 Q386,18 398,28 Q410,28 410,38 L346,38 Q342,34 350,34 Z"/><line x1="362" y1="43" x2="358" y2="54" stroke-dasharray="3 2"/><line x1="378" y1="43" x2="374" y2="54" stroke-dasharray="3 2"/><line x1="394" y1="43" x2="390" y2="54" stroke-dasharray="3 2"/></g>');
    }
    var sunR = st.climate === "sicak_kurak" ? 13 : 10;
    out.push('<g transform="translate(' + sp[0] + ',' + sp[1] + ')"><circle cx="0" cy="0" r="' + (sunR + 5) + '" fill="#de5021" opacity="0.12"/><circle cx="0" cy="0" r="' + sunR + '" fill="#f4a261" stroke="#de5021" stroke-width="1.2"/><text x="0" y="' + (sunR + 13) + '" text-anchor="middle" font-size="7.8" font-weight="700" fill="#b44922">' + escXml(T.orientations[st.orientation]) + '</text></g>');

    if (st.terrain === "sehir") drawUrbanContext(out, ox, oy, sc, st);

    var groundTop = st.terrain === "sehir" ? "#eceae4" : (st.climate === "sicak_kurak" ? "#eee3cc" : (st.climate === "karadeniz" ? "#dde9d4" : (st.climate === "karasal" ? "#eaedf0" : "#f1ece0")));
    var groundSideL = st.climate === "sicak_kurak" ? "#d9c8a9" : (st.climate === "karadeniz" ? "#bdd1b0" : "#d8d0c0");
    var groundSideR = st.climate === "sicak_kurak" ? "#c6b291" : (st.climate === "karadeniz" ? "#a6be97" : "#c7beb0");

    if (st.terrain === "dik_yamac") {
      drawArchitecturalBox(out, -3.5, -3.0, -1.6, 17.5, 16.0, 0.8, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, topFill: groundTop, leftFill: groundSideL, rightFill: groundSideR, stroke: "#9e9484" });
      drawArchitecturalBox(out, -3.5, -3.0, -0.8, 17.5, 8.8, 0.8, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, topFill: groundTop, leftFill: "#9e9689", rightFill: "#857d71", stroke: "#6c6458" });
      for (var stx = -2.5; stx <= 13; stx += 2.2) {
        var st1 = isoPt(stx, 5.8, -0.8, ox, oy, sc), st2 = isoPt(stx, 5.8, 0, ox, oy, sc);
        out.push('<line x1="' + st1[0] + '" y1="' + st1[1] + '" x2="' + st2[0] + '" y2="' + st2[1] + '" stroke="#665e53" stroke-width="0.7" opacity="0.6"/>');
      }
    } else if (st.terrain === "hafif_egim") {
      drawArchitecturalBox(out, -3.5, -3.0, -0.9, 17.5, 16.0, 0.45, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, topFill: groundTop, leftFill: groundSideL, rightFill: groundSideR, stroke: "#b8afa0" });
      drawArchitecturalBox(out, -3.5, -3.0, -0.45, 17.5, 10.5, 0.45, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, topFill: groundTop, leftFill: "#bdb4a4", rightFill: "#aba292", stroke: "#9a9080" });
    } else {
      var gFill = st.terrain === "orman_kir" ? "#dfebd5" : groundTop;
      drawArchitecturalBox(out, -3.5, -3.0, -0.5, 17.5, 16.0, 0.5, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, topFill: gFill, leftFill: groundSideL, rightFill: groundSideR, stroke: "#bdb5a6" });
    }

    if (st.typo === "avlulu" && st.terrain !== "sehir") {
      drawArchitecturalBox(out, -2.6, -2.2, 0, 15.6, 0.35, 0.85, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, leftFill: "#d8cdb9", rightFill: "#c7ba9f", stroke: "#7a6f5e" });
      drawArchitecturalBox(out, -2.6, -2.2, 0, 0.35, 13.8, 0.85, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, leftFill: "#d8cdb9", rightFill: "#c7ba9f", stroke: "#7a6f5e" });
    }

    if (st.garden.yansima_havuzu) {
      var yh0 = isoPt(0.3, 10.5, 0.04, ox, oy, sc), yh1 = isoPt(6.0, 10.5, 0.04, ox, oy, sc), yh2 = isoPt(6.0, 11.9, 0.04, ox, oy, sc), yh3 = isoPt(0.3, 11.9, 0.04, ox, oy, sc);
      out.push('<polygon points="' + polyStr([yh0, yh1, yh2, yh3]) + '" fill="#a8ccd6" stroke="#5b7e89" stroke-width="1"/>');
      var yl1 = isoPt(1.0, 11.2, 0.05, ox, oy, sc), yl2 = isoPt(5.0, 11.2, 0.05, ox, oy, sc);
      out.push('<line x1="' + yl1[0] + '" y1="' + yl1[1] + '" x2="' + yl2[0] + '" y2="' + yl2[1] + '" stroke="#ffffff" stroke-width="0.9" opacity="0.75"/>');
    }
    if (st.garden.yuzme_havuzu) {
      var dk0 = isoPt(5.8, 9.6, 0.04, ox, oy, sc), dk1 = isoPt(12.2, 9.6, 0.04, ox, oy, sc), dk2 = isoPt(12.2, 12.6, 0.04, ox, oy, sc), dk3 = isoPt(5.8, 12.6, 0.04, ox, oy, sc);
      out.push('<polygon points="' + polyStr([dk0, dk1, dk2, dk3]) + '" fill="#cdb392" stroke="#856b4c" stroke-width="0.8"/>');
      var pl0 = isoPt(6.3, 10.0, 0.06, ox, oy, sc), pl1 = isoPt(11.4, 10.0, 0.06, ox, oy, sc), pl2 = isoPt(11.4, 12.2, 0.06, ox, oy, sc), pl3 = isoPt(6.3, 12.2, 0.06, ox, oy, sc);
      out.push('<polygon points="' + polyStr([pl0, pl1, pl2, pl3]) + '" fill="#7ec2d4" stroke="#3c7382" stroke-width="1"/>');
      var bio = isoPt(11.1, 10.6, 0.08, ox, oy, sc);
      out.push('<g stroke="#3e6b42" stroke-width="1.1"><line x1="' + bio[0] + '" y1="' + bio[1] + '" x2="' + (bio[0] - 2) + '" y2="' + (bio[1] - 7) + '"/><line x1="' + (bio[0] + 3) + '" y1="' + bio[1] + '" x2="' + (bio[0] + 4) + '" y2="' + (bio[1] - 8) + '"/></g>');
    }
    if (st.garden.bostan) {
      for (var br = 0; br < 3; br++) {
        var bx = -2.6, by = 6.2 + br * 1.1;
        var b0 = isoPt(bx, by, 0.05, ox, oy, sc), b1 = isoPt(bx + 2.3, by, 0.05, ox, oy, sc), b2 = isoPt(bx + 2.3, by + 0.72, 0.05, ox, oy, sc), b3 = isoPt(bx, by + 0.72, 0.05, ox, oy, sc);
        out.push('<polygon points="' + polyStr([b0, b1, b2, b3]) + '" fill="#8f7256" stroke="#5b4634" stroke-width="0.7"/>');
        for (var bf = 0.4; bf <= 1.9; bf += 0.5) {
          var fp = isoPt(bx + bf, by + 0.36, 0.14, ox, oy, sc);
          out.push('<circle cx="' + fp[0] + '" cy="' + fp[1] + '" r="2.2" fill="#4f8245"/>');
        }
      }
    }

    var bw = 8.6 * k, cxOff = (9.5 - bw) / 2;
    var nBedsIso = preset.beds.length; // 1 (2+1) .. 4 (5+1)
    if (st.typo === "avlulu") {
      var sideD = 2.6 + nBedsIso * 0.85; // 2+1: 3.45 -> 5+1: 6.0
      var sideW = 2.2 + nBedsIso * 0.25;
      drawArchitecturalBox(out, 0.5 + cxOff, 0.6, 0, bw, 2.8 + nBedsIso * 0.18, h1, ox, oy, sc, st, { windows: true, winCount: preset.winCount, solarPanels: true });
      drawArchitecturalBox(out, 0.5 + cxOff, 3.4 + nBedsIso * 0.18, 0, sideW, sideD, 2.45, ox, oy, sc, st, { windows: true, winCount: Math.min(4, nBedsIso + 1), noFloors: true });
      drawArchitecturalBox(out, 0.5 + cxOff + bw - sideW, 3.4 + nBedsIso * 0.18, 0, sideW, sideD, 2.45, ox, oy, sc, st, { windows: true, winCount: Math.min(4, nBedsIso + 1), noFloors: true });
      var a0 = isoPt(0.5 + cxOff + sideW + 0.1, 3.5 + nBedsIso * 0.18, 0.05, ox, oy, sc), a1 = isoPt(0.5 + cxOff + bw - sideW - 0.1, 3.5 + nBedsIso * 0.18, 0.05, ox, oy, sc);
      var a2 = isoPt(0.5 + cxOff + bw - sideW - 0.1, 3.4 + nBedsIso * 0.18 + sideD, 0.05, ox, oy, sc), a3 = isoPt(0.5 + cxOff + sideW + 0.1, 3.4 + nBedsIso * 0.18 + sideD, 0.05, ox, oy, sc);
      out.push('<polygon points="' + polyStr([a0, a1, a2, a3]) + '" fill="#d6e2cd" stroke="#6f8068" stroke-width="0.9" stroke-dasharray="3 2"/>');
    } else if (st.typo === "yatay") {
      var yD = 3.2 + nBedsIso * 0.42; // 2+1: 3.6 -> 5+1: 4.9
      drawArchitecturalBox(out, cxOff, 2.0, 0, bw + 1.0, yD, h1, ox, oy, sc, st, { windows: true, winCount: preset.winCount + 1, solarPanels: true });
      if (nBedsIso >= 3) {
        // 4+1 ve 5+1'de uyuma kanadı L çıkması eklenir
        drawArchitecturalBox(out, cxOff + bw + 1.0 - 2.6, 2.0 + yD, 0, 2.6, nBedsIso === 4 ? 2.4 : 1.5, 2.4, ox, oy, sc, st, { windows: true, winCount: nBedsIso - 1, noFloors: true });
      }
      if (m.avlu) {
        var y0 = isoPt(2.6, -0.6, 0.05, ox, oy, sc), y1 = isoPt(7.8, -0.6, 0.05, ox, oy, sc), y2 = isoPt(7.8, 1.9, 0.05, ox, oy, sc), y3 = isoPt(2.6, 1.9, 0.05, ox, oy, sc);
        out.push('<polygon points="' + polyStr([y0, y1, y2, y3]) + '" fill="#d6e2cd" stroke="#6f8068" stroke-width="0.9" stroke-dasharray="3 2"/>');
      }
    } else if (st.typo === "terasli") {
      var tD1 = 2.8 + nBedsIso * 0.32;
      var tD2 = 2.6 + nBedsIso * 0.30;
      drawArchitecturalBox(out, cxOff - 0.3, 0.4, 0, bw + 0.6, tD1 + 0.6, 1.0, ox, oy, sc, st, { roof: false, noTexture: true, topFill: "#e4ddd0", leftFill: "#9e9689", rightFill: "#857d71" });
      drawArchitecturalBox(out, 0.4 + cxOff, 0.7, 1.0, bw - 0.6, tD1, h1 * 0.88, ox, oy, sc, st, { windows: true, winCount: preset.winCount, solarPanels: true });
      drawArchitecturalBox(out, 1.2 + cxOff, 1.0 + tD1, 0, bw - 1.4, tD2, 2.5, ox, oy, sc, st, { windows: true, winCount: Math.max(2, preset.winCount), noFloors: true });
      var tr1 = isoPt(1.2 + cxOff, 1.0 + tD1 + tD2, 0.25, ox, oy, sc), tr2 = isoPt(1.2 + cxOff + bw - 1.4, 1.0 + tD1 + tD2, 0.25, ox, oy, sc);
      out.push('<line x1="' + tr1[0] + '" y1="' + tr1[1] + '" x2="' + tr2[0] + '" y2="' + tr2[1] + '" stroke="#4a4239" stroke-width="1.2"/>');
    } else {
      var wingW = 2.7 + nBedsIso * 0.55; // 2+1: 3.25 -> 5+1: 4.9
      var wingD = 4.2 + nBedsIso * 0.65; // 2+1: 4.85 -> 5+1: 6.8
      var midW = 2.2;
      var konStartX = (10.0 - (wingW * 2 + midW)) / 2;
      drawArchitecturalBox(out, konStartX, 1.4, 0, wingW, wingD, h1, ox, oy, sc, st, { windows: true, winCount: Math.max(2, nBedsIso), solarPanels: true });
      drawArchitecturalBox(out, konStartX + wingW, 2.4, 0, midW, 3.2, st.floors === 2 ? 3.7 : 2.55, ox, oy, sc, st, { windows: true, winCount: 1 });
      drawArchitecturalBox(out, konStartX + wingW + midW, 1.4, 0, wingW, wingD, h1, ox, oy, sc, st, { windows: true, winCount: Math.max(2, nBedsIso + 1) });
    }

    if (st.garden.selsebil) {
      var sx = st.typo === "avlulu" ? 4.8 : 4.2, sy = st.typo === "avlulu" ? 5.6 : 9.4;
      drawArchitecturalBox(out, sx, sy, 0, 1.4, 0.45, 1.45, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, topFill: "#d5cec2", leftFill: "#bdb5a8", rightFill: "#a59d90" });
      var sw1 = isoPt(sx + 0.7, sy + 0.48, 1.2, ox, oy, sc), sw2 = isoPt(sx + 0.7, sy + 0.55, 0.12, ox, oy, sc);
      out.push('<line x1="' + sw1[0] + '" y1="' + sw1[1] + '" x2="' + sw2[0] + '" y2="' + sw2[1] + '" stroke="#65b3c9" stroke-width="2.2" stroke-dasharray="2 1.5"/>');
      out.push('<ellipse cx="' + sw2[0] + '" cy="' + (sw2[1] + 2) + '" rx="10" ry="4.8" fill="#8bc9da" stroke="#477a89" stroke-width="0.9"/>');
      out.push('<ellipse cx="' + sw2[0] + '" cy="' + (sw2[1] + 2) + '" rx="5" ry="2.2" fill="none" stroke="#ffffff" stroke-width="0.7" opacity="0.8"/>');
    }
    if (st.garden.tas_firin) {
      drawArchitecturalBox(out, -1.6, 10.2, 0, 1.6, 1.5, 0.85, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, topFill: "#d9d1c5", leftFill: "#b7afa2", rightFill: "#9e9689" });
      var fc = isoPt(-0.8, 10.9, 0.88, ox, oy, sc);
      out.push('<path d="M' + (fc[0] - 9) + ',' + fc[1] + ' A9,10 0 0,1 ' + (fc[0] + 9) + ',' + fc[1] + ' Z" fill="#c9855d" stroke="#5a3622" stroke-width="1"/>');
      out.push('<path d="M' + (fc[0] - 3.5) + ',' + fc[1] + ' A3.5,4.5 0 0,1 ' + (fc[0] + 3.5) + ',' + fc[1] + ' Z" fill="#3a2316"/>');
      out.push('<path d="M' + fc[0] + ',' + (fc[1] - 11) + ' Q' + (fc[0] + 4) + ',' + (fc[1] - 17) + ' ' + (fc[0] + 1) + ',' + (fc[1] - 23) + '" fill="none" stroke="#999288" stroke-width="1.2" opacity="0.6"/>');
    }
    if (st.systems.isi_pompasi) {
      drawArchitecturalBox(out, 10.4, 0.5, 0, 0.9, 1.2, 1.1, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, topFill: "#e4e6e8", leftFill: "#cfd4d8", rightFill: "#b5bcc2", stroke: "#5c646b" });
      var fanC = isoPt(10.85, 1.72, 0.55, ox, oy, sc);
      out.push('<circle cx="' + fanC[0] + '" cy="' + fanC[1] + '" r="3.5" fill="#7c8791" stroke="#3c434a" stroke-width="0.7"/>');
    }
    if (st.systems.sarnic) {
      var srC = isoPt(-1.4, -1.2, 0.35, ox, oy, sc);
      out.push('<ellipse cx="' + srC[0] + '" cy="' + (srC[1] + 5) + '" rx="9" ry="4.5" fill="#9e988e" stroke="#555049" stroke-width="0.9"/>');
      out.push('<ellipse cx="' + srC[0] + '" cy="' + srC[1] + '" rx="9" ry="4.5" fill="#bfb9ae" stroke="#555049" stroke-width="0.9"/>');
      out.push('<circle cx="' + srC[0] + '" cy="' + srC[1] + '" r="3.2" fill="#64a9bf"/>');
    }

    if (m.veranda) {
      var vy = st.typo === "avlulu" ? 8.1 : (st.typo === "yatay" ? 6.3 : (st.typo === "terasli" ? 7.8 : 6.3));
      var vx = st.typo === "yatay" ? cxOff : 2.2, vw = st.typo === "yatay" ? (bw + 1.2) : 5.4;
      drawArchitecturalBox(out, vx, vy, 0, vw, 1.9, 0.25, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, topFill: "#e6dccb", leftFill: "#c7bca9", rightFill: "#b5a996" });
      [vx + 0.3, vx + vw * 0.36, vx + vw * 0.68, vx + vw - 0.3].forEach(function (cx) {
        var cBot = isoPt(cx, vy + 1.75, 0.25, ox, oy, sc), cTop = isoPt(cx, vy + 1.75, 2.15, ox, oy, sc);
        out.push('<line x1="' + cBot[0] + '" y1="' + cBot[1] + '" x2="' + cTop[0] + '" y2="' + cTop[1] + '" stroke="#5a4532" stroke-width="1.6"/>');
      });
      var bm1 = isoPt(vx + 0.1, vy + 1.75, 2.15, ox, oy, sc), bm2 = isoPt(vx + vw - 0.1, vy + 1.75, 2.15, ox, oy, sc);
      out.push('<line x1="' + bm1[0] + '" y1="' + bm1[1] + '" x2="' + bm2[0] + '" y2="' + bm2[1] + '" stroke="#5a4532" stroke-width="2.1"/>');
    }
    if (m.kis_bahcesi) {
      var kx = st.typo === "konak" ? 10.6 : 10.1;
      drawArchitecturalBox(out, kx, 1.8, 0, 2.3, 3.0, 2.1, ox, oy, sc, st, { roof: false, noTexture: true, topFill: "#d4eae6", leftFill: "#bfe0dc", rightFill: "#a7d2cc", stroke: "#486b66" });
      var kg1 = isoPt(kx + 1.15, 4.8, 0, ox, oy, sc), kg2 = isoPt(kx + 1.15, 4.8, 2.1, ox, oy, sc);
      out.push('<line x1="' + kg1[0] + '" y1="' + kg1[1] + '" x2="' + kg2[0] + '" y2="' + kg2[1] + '" stroke="#486b66" stroke-width="0.9"/>');
    }
    if (m.atolye) drawArchitecturalBox(out, -2.2, 3.4, 0, 2.4, 3.5, 2.35, ox, oy, sc, st, { roofType: "tek_egim", windows: true, winCount: 1, noFloors: true });
    if (m.kiler) {
      drawArchitecturalBox(out, -2.0, 0.2, 0, 2.1, 2.4, 1.55, ox, oy, sc, st, { roofType: "duz_dam", noFloors: true, leftFill: "#c9bfb0", rightFill: "#b5ab9b" });
      var kd = isoPt(-0.95, 2.6, 0, ox, oy, sc);
      out.push('<path d="M' + (kd[0] - 5) + ',' + kd[1] + ' L' + (kd[0] - 5) + ',' + (kd[1] - 10) + ' A5,5 0 0,1 ' + (kd[0] + 5) + ',' + (kd[1] - 10) + ' L' + (kd[0] + 5) + ',' + kd[1] + ' Z" fill="#6b4e37" stroke="#2c2219" stroke-width="0.9"/>');
    }
    if (m.misafir) {
      for (var px = 8.4; px <= 9.8; px += 0.6) {
        var pt = isoPt(px, 7.6, 0.04, ox, oy, sc);
        out.push('<ellipse cx="' + pt[0] + '" cy="' + pt[1] + '" rx="3.2" ry="1.8" fill="#c4bba9" stroke="#8f8678" stroke-width="0.5"/>');
      }
      drawArchitecturalBox(out, 9.8, 5.8, 0, 3.0, 3.8, 2.25, ox, oy, sc, st, { windows: true, winCount: 1, noFloors: true });
    }
    if (m.somine) {
      var chZ = h1 + (st.roof === "duz_dam" ? 0.35 : 0.85);
      drawArchitecturalBox(out, 2.3, 1.8, chZ, 0.72, 0.72, 1.55, ox, oy, sc, st, { roof: false, castShadow: false, noTexture: true, topFill: "#de5021", leftFill: "#b94620", rightFill: "#943516" });
      if (st.climate === "karasal" || st.rhythm === "daimi") {
        var sm = isoPt(2.65, 2.15, chZ + 1.65, ox, oy, sc);
        out.push('<path d="M' + sm[0] + ',' + sm[1] + ' Q' + (sm[0] + 6) + ',' + (sm[1] - 10) + ' ' + (sm[0] + 2) + ',' + (sm[1] - 20) + ' Q' + (sm[0] - 4) + ',' + (sm[1] - 28) + ' ' + (sm[0] + 6) + ',' + (sm[1] - 35) + '" fill="none" stroke="#9b958c" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>');
      }
    }

    if (st.rhythm === "misafirli" && !st.garden.yuzme_havuzu) {
      var fp = isoPt(7.6, 10.6, 0.08, ox, oy, sc);
      out.push('<ellipse cx="' + fp[0] + '" cy="' + fp[1] + '" rx="9" ry="4.5" fill="#d9cfc0" stroke="#786e60" stroke-width="0.8"/><circle cx="' + fp[0] + '" cy="' + (fp[1] - 1) + '" r="3.5" fill="#de5021" opacity="0.85"/>');
    } else if (st.rhythm === "yari_zamanli" && !st.garden.yuzme_havuzu) {
      var tb = isoPt(7.8, 10.5, 0.35, ox, oy, sc);
      out.push('<rect x="' + (tb[0] - 8) + '" y="' + (tb[1] - 4) + '" width="16" height="6" rx="1" fill="#8b6b4c" stroke="#423121" stroke-width="0.8"/>');
    }

    var peopleCoords = [[3.0, 9.6, true], [3.6, 9.9, true], [2.2, 9.9, false], [4.4, 9.6, true], [1.6, 10.2, false], [5.1, 9.9, true]];
    var pCount = st.household === "1_2" ? 2 : (st.household === "3_4" ? 3 : (st.household === "5_6" ? 5 : 6));
    for (var pi = 0; pi < pCount; pi++) drawPerson(out, peopleCoords[pi][0], peopleCoords[pi][1], 0.06, ox, oy, sc, peopleCoords[pi][2]);

    if (st.climate === "sicak_kurak") { drawCactus(out, -2.0, 9.6, 0, ox, oy, sc); drawCactus(out, 12.2, 1.4, 0, ox, oy, sc); drawAgave(out, 12.2, 11.2, 0, ox, oy, sc); }
    else if (st.climate === "akdeniz_ege") { drawOliveTree(out, -1.8, 9.6, 0, ox, oy, sc); drawCypress(out, 12.2, 0.8, 0, ox, oy, sc); if (st.terrain !== "sehir") drawCypress(out, 11.4, 0.2, 0, ox, oy, sc); drawOliveTree(out, 12.0, 11.0, 0, ox, oy, sc); }
    else if (st.climate === "karadeniz") { drawPineTree(out, -2.0, 9.4, 0, ox, oy, sc); drawPineTree(out, 12.2, 0.8, 0, ox, oy, sc); drawPineTree(out, 12.0, 10.8, 0, ox, oy, sc); }
    else { drawWinterTree(out, -2.0, 9.8, 0, ox, oy, sc); drawWinterTree(out, 12.2, 1.0, 0, ox, oy, sc); drawWinterTree(out, 11.8, 10.8, 0, ox, oy, sc); }
    if (st.terrain === "orman_kir") { drawPineTree(out, -2.6, -1.6, 0, ox, oy, sc); drawOliveTree(out, 5.2, -2.2, 0, ox, oy, sc); }

    out.push('<text x="16" y="354" font-size="8.2" font-weight="700" fill="#1f1d1a" letter-spacing="0.2">' + escXml(T.materials[st.material].toUpperCase()) + ' · ' + escXml(T.roofs[st.roof].toUpperCase()) + '</text>');
    out.push('<text x="484" y="354" text-anchor="end" font-size="8.0" fill="#6b645a">' + escXml(T.households[st.household]) + ' · ' + prog.closedNet + ' m²</text>');

    out.push('</svg>');
    return out.join("");
  }

  function initStudio() {
    var root = document.getElementById("sdmimHomeStudio");
    if (!root) return;

    var lang = root.getAttribute("data-lang") || "tr";
    var T = I18N[lang] || I18N.tr;

    var state = {
      step: 1, typo: "avlulu", roof: "kirma", style: "sentez", material: "karma",
      climate: "akdeniz_ege", terrain: "duz", household: "3_4", rooms: "3+1",
      roomsManuallyPicked: false, targetArea: null, areaManuallyPicked: false,
      floors: 1, orientation: "S", rhythm: "daimi",
      level: "sdmim", viewMode: "iso", note: "", mobileStageMode: "compact",
      modules: { avlu: true, veranda: true, somine: true, kis_bahcesi: false, atolye: false, kiler: false, misafir: false },
      systems: { ges: false, isi_pompasi: false, sarnic: false },
      garden: { yuzme_havuzu: false, selsebil: false, yansima_havuzu: false, bostan: false, tas_firin: false }
    };

    (function loadFromUrl() {
      try {
        var sp = new URLSearchParams(window.location.search || "");
        if (sp.get("t") && T.typos[sp.get("t")]) state.typo = sp.get("t");
        if (sp.get("c") && T.roofs[sp.get("c")]) state.roof = sp.get("c");
        if (sp.get("u") && T.styles[sp.get("u")]) state.style = sp.get("u");
        if (sp.get("m") && T.materials[sp.get("m")]) state.material = sp.get("m");
        if (sp.get("i") && T.climates[sp.get("i")]) state.climate = sp.get("i");
        if (sp.get("a") && T.terrains[sp.get("a")]) state.terrain = sp.get("a");
        if (sp.get("f") && T.households[sp.get("f")]) state.household = sp.get("f");
        if (sp.get("o") && ROOM_PRESETS[sp.get("o")]) { state.rooms = sp.get("o"); state.roomsManuallyPicked = true; }
        var qAl = Number(sp.get("al"));
        if (qAl >= 40 && qAl <= 1000) { state.targetArea = Math.round(qAl); state.areaManuallyPicked = true; }
        if (sp.get("k") === "1" || sp.get("k") === "2") state.floors = Number(sp.get("k"));
        if (sp.get("y") && T.orientations[sp.get("y")]) state.orientation = sp.get("y");
        if (sp.get("r") && T.rhythms[sp.get("r")]) state.rhythm = sp.get("r");
        if (sp.get("l") && T.levels[sp.get("l")]) state.level = sp.get("l");
        if (sp.has("md")) { var mdL = sp.get("md").split(","); MODULE_DEFS.forEach(function (d) { state.modules[d.id] = mdL.indexOf(d.id) !== -1; }); }
        if (sp.has("sy")) { var syL = sp.get("sy").split(","); SYSTEM_IDS.forEach(function (id) { state.systems[id] = syL.indexOf(id) !== -1; }); }
        if (sp.has("gr")) { var grL = sp.get("gr").split(","); GARDEN_IDS.forEach(function (id) { state.garden[id] = grL.indexOf(id) !== -1; }); }
        if (sp.get("gonderildi") === "1") {
          state.step = 3;
          var okBanner = document.getElementById("studioFormSuccess");
          if (okBanner) okBanner.style.display = "block";
        }
      } catch (e) {}
    })();

    var draftCode = "SDM-" + String(new Date().getFullYear()).slice(-2) + "-" + String(Math.floor(1000 + Math.random() * 9000));
    var toastTimer = null;

    function showToast(msg) {
      var el = document.getElementById("stageToast");
      if (!el || !msg) return;
      el.textContent = msg;
      el.classList.add("show");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1800);
    }

    function setStep(n) {
      state.step = n;
      var liveLayout = document.getElementById("studioLiveLayout"), briefPanel = document.getElementById("stepPanel3");
      var pane1 = document.getElementById("stepPane1"), pane2 = document.getElementById("stepPane2");
      if (liveLayout) liveLayout.classList.toggle("hidden", n === 3);
      if (briefPanel) briefPanel.classList.toggle("active", n === 3);
      if (pane1) pane1.classList.toggle("active", n === 1);
      if (pane2) pane2.classList.toggle("active", n === 2);
      root.querySelectorAll(".studio-step-btn").forEach(function (b) {
        var bn = Number(b.getAttribute("data-step-btn"));
        b.classList.toggle("active", bn === n);
        b.classList.toggle("completed", bn < n);
      });
      renderAll();
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function renderAll() {
      if (!state.roomsManuallyPicked && HOUSEHOLD_TO_ROOMS[state.household]) state.rooms = HOUSEHOLD_TO_ROOMS[state.household];

      var prog = computeProgram(state, T);
      var costUrl = buildCostUrl(state, prog, T);
      var shareUrl = buildShareUrl(state, T);

      root.querySelectorAll("[data-diag-group]").forEach(function (btn) { btn.classList.toggle("active", state[btn.getAttribute("data-diag-group")] === btn.getAttribute("data-diag-val")); });
      root.querySelectorAll("[data-typo]").forEach(function (btn) { btn.classList.toggle("active", state.typo === btn.getAttribute("data-typo")); });
      root.querySelectorAll("[data-roof]").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-roof") === state.roof); });
      root.querySelectorAll("[data-rooms]").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-rooms") === state.rooms); });
      root.querySelectorAll("[data-floors]").forEach(function (b) { b.classList.toggle("active", Number(b.getAttribute("data-floors")) === state.floors); });
      root.querySelectorAll("[data-ori]").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-ori") === state.orientation); });
      root.querySelectorAll("[data-view]").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-view") === state.viewMode); });
      root.querySelectorAll("[data-module]").forEach(function (el) { el.classList.toggle("active", !!state.modules[el.getAttribute("data-module")]); });
      root.querySelectorAll("[data-system]").forEach(function (el) { el.classList.toggle("active", !!state.systems[el.getAttribute("data-system")]); });
      root.querySelectorAll("[data-garden]").forEach(function (el) { el.classList.toggle("active", !!state.garden[el.getAttribute("data-garden")]); });

      var paftaCode = document.getElementById("paftaCode"), paftaTitle = document.getElementById("paftaTitle");
      if (paftaCode) paftaCode.textContent = T.typos[state.typo].code + " · " + T.styles[state.style].toUpperCase();
      if (paftaTitle) paftaTitle.textContent = T.typos[state.typo].name + " (" + state.rooms + " · " + T.floorsShort[state.floors] + ")";

      var isoHtml = renderIsoSVG(state, prog, T), planHtml = renderPlanSVG(state, prog, T);
      var stageGrid = document.getElementById("paftaSvgGrid");
      if (stageGrid) {
        stageGrid.classList.toggle("dual", state.viewMode === "dual");
        var boxes = [];
        if (state.viewMode === "iso" || state.viewMode === "dual") boxes.push('<div class="pafta-svg-box"><div class="pafta-svg-caption"><span>' + escXml(T.isoCaption) + '</span></div>' + isoHtml + '</div>');
        if (state.viewMode === "plan" || state.viewMode === "dual") boxes.push('<div class="pafta-svg-box"><div class="pafta-svg-caption"><span>' + escXml(T.planCaption) + '</span></div>' + planHtml + '</div>');
        stageGrid.innerHTML = boxes.join("");
      }

      var chipsEl = document.getElementById("paftaActiveChips");
      if (chipsEl) {
        var chips = [
          { t: T.roofs[state.roof], accent: true }, { t: T.materials[state.material], accent: true },
          { t: T.styles[state.style] }, { t: T.climates[state.climate] },
          { t: T.terrains[state.terrain] }, { t: T.households[state.household] }
        ];
        chipsEl.innerHTML = chips.map(function (c) { return '<span class="pafta-chip' + (c.accent ? ' accent' : '') + '">' + escXml(c.t) + '</span>'; }).join("");
      }

      var setTxt = function (id, val) { var el = document.getElementById(id); if (el) el.textContent = val; };
      setTxt("stageNetSqm", prog.closedNet + " m²");
      setTxt("stageRoomsSub", state.rooms + " · " + T.floorsShort[state.floors]);
      setTxt("stageGrossSqm", prog.grossBuilt + " m²");
      setTxt("stageSemiSqm", prog.semiOpen + " m²");
      setTxt("mobileNetSummary", prog.closedNet + " m² " + T.netWord + " · " + prog.grossBuilt + " m² " + T.grossWord);

      var areaBadgeEl = document.getElementById("studioAreaBadge");
      if (areaBadgeEl) areaBadgeEl.textContent = prog.closedNet + " m² " + T.netWord;
      var areaRangeEl = document.getElementById("studioAreaRange");
      if (areaRangeEl) areaRangeEl.value = Math.min(500, Math.max(50, prog.closedNet));
      var areaInputEl = document.getElementById("studioAreaInput");
      if (areaInputEl && document.activeElement !== areaInputEl) areaInputEl.value = prog.closedNet;
      root.querySelectorAll("[data-area-preset]").forEach(function (b) {
        b.classList.toggle("active", Number(b.getAttribute("data-area-preset")) === prog.closedNet);
      });

      ["stageToCostLink", "mobileToCostLink", "briefToCostLink"].forEach(function (id) {
        var el = document.getElementById(id); if (el) el.setAttribute("href", costUrl);
      });

      var bMeta = document.getElementById("briefMetaRight");
      if (bMeta) {
        var today = new Date().toLocaleDateString(T.locale);
        bMeta.innerHTML = '<div><strong>' + escXml(T.draftLbl) + '</strong> ' + draftCode + '</div><div><strong>' + escXml(T.dateLbl) + '</strong> ' + today + '</div>';
      }

      var activeMods = MODULE_DEFS.filter(function (md) { return state.modules[md.id]; }).map(function (md) { return T.rooms[md.id]; });
      var activeSys = SYSTEM_IDS.filter(function (id) { return state.systems[id]; }).map(function (id) { return T.systems[id]; });
      var activeGar = GARDEN_IDS.filter(function (id) { return state.garden[id]; }).map(function (id) { return T.garden[id]; });

      var bDiag = document.getElementById("briefDiagnosis");
      if (bDiag) {
        var paras = T.diagFn(state, T);
        var tags = [T.typos[state.typo].name, T.materials[state.material], T.styles[state.style], T.roofs[state.roof], T.households[state.household], T.climates[state.climate], T.terrains[state.terrain]];
        activeSys.forEach(function (s) { tags.push(s); });
        activeGar.forEach(function (g) { tags.push(g); });
        bDiag.innerHTML = paras.map(function (p) { return "<p>" + escXml(p) + "</p>"; }).join("") +
          '<div class="brief-tags">' + tags.map(function (tg) { return '<span class="brief-tag">' + escXml(tg) + '</span>'; }).join("") + '</div>';
      }

      var bSvg = document.getElementById("briefSvgPair");
      if (bSvg) {
        bSvg.innerHTML =
          '<div class="pafta-svg-box"><div class="pafta-svg-caption"><span>' + escXml(T.isoCaption) + '</span></div>' + isoHtml + '</div>' +
          '<div class="pafta-svg-box"><div class="pafta-svg-caption"><span>' + escXml(T.planCaption) + '</span></div>' + planHtml + '</div>';
      }

      setTxt("briefAreaHeadline", prog.closedNet + " m² " + T.netWord + " · " + prog.grossBuilt + " m² " + T.grossWord + (prog.semiOpen ? (" + " + prog.semiOpen + " m² " + T.semiWord) : ""));

      var bTable = document.getElementById("briefProgramBody");
      if (bTable) {
        var trs = prog.rows.map(function (r) {
          return '<tr><td>' + escXml(r.name) + '</td><td>' + escXml(r.kind === "semi" ? T.kindSemi : T.kindClosed) + '</td><td class="num">' + r.sqm + ' m²</td></tr>';
        });
        trs.push('<tr class="total-row"><td colspan="2">' + escXml(T.totalNetRow) + '</td><td class="num">' + prog.closedNet + ' m²</td></tr>');
        trs.push('<tr><td colspan="2">' + escXml(T.totalGrossRow) + '</td><td class="num"><strong>' + prog.grossBuilt + ' m²</strong></td></tr>');
        if (prog.semiOpen > 0) trs.push('<tr><td colspan="2">' + escXml(T.totalSemiRow) + '</td><td class="num">' + prog.semiOpen + ' m²</td></tr>');
        bTable.innerHTML = trs.join("");
      }

      var refGrid = document.getElementById("briefRefProjects");
      if (refGrid) {
        refGrid.innerHTML = matchProjects(state).map(function (p) {
          var meta = p[lang] || p.tr;
          return '<a class="ref-project-card" href="' + p.url + '" target="_blank" rel="noopener">' +
            '<div class="ref-project-thumb"><img src="' + p.img + '" alt="' + escXml(meta.title) + '" loading="lazy" draggable="false"></div>' +
            '<div class="ref-project-body"><div class="ref-project-tag">' + escXml(meta.tag) + '</div><h4 class="ref-project-title">' + escXml(meta.title) + '</h4><p class="ref-project-note">' + escXml(meta.note) + '</p></div></a>';
        }).join("");
      }

      var summaryLines = [
        T.typos[state.typo].name + " / " + T.roofs[state.roof] + " (" + draftCode + ")",
        T.styles[state.style] + " / " + T.materials[state.material],
        T.climates[state.climate] + " / " + T.terrains[state.terrain],
        T.households[state.household] + " / " + T.rhythms[state.rhythm],
        state.rooms + ", " + T.floorsShort[state.floors] + ", " + T.orientations[state.orientation],
        (activeMods.length ? activeMods.join(", ") : "-"),
        (activeSys.length ? activeSys.join(", ") : "-"),
        (activeGar.length ? activeGar.join(", ") : "-"),
        prog.closedNet + " m² " + T.netWord + " / " + prog.grossBuilt + " m² " + T.grossWord + (prog.semiOpen ? (" + " + prog.semiOpen + " m² " + T.semiWord) : ""),
        T.levels[state.level]
      ];
      if (state.note && state.note.trim()) summaryLines.push(state.note.trim());

      var sumField = document.getElementById("studioSummaryField"), urlField = document.getElementById("studioShareUrlField"), autoResp = document.getElementById("studioAutoResp");
      if (sumField) sumField.value = summaryLines.join(" | ");
      if (urlField) urlField.value = shareUrl;
      if (autoResp) autoResp.value = T.mailIntro + "\n\n- " + summaryLines.join("\n- ") + "\n\n" + T.mailLinkLbl + "\n" + shareUrl + "\n\n" + T.mailFoot;

      var waBtn = document.getElementById("briefWhatsappBtn");
      if (waBtn) {
        var waText = T.waIntro + "\n• " + summaryLines.join("\n• ") + "\n• " + shareUrl + "\n\n" + T.waClose;
        waBtn.setAttribute("href", "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(waText));
      }
    }

    function copyShareLink(btnEl) {
      var url = buildShareUrl(state, T);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          showToast(T.copiedToast);
          if (btnEl) { var old = btnEl.textContent; btnEl.textContent = T.copiedBtn; setTimeout(function () { btnEl.textContent = old; }, 2200); }
        }).catch(function () { window.prompt(T.mailLinkLbl, url); });
      } else { window.prompt(T.mailLinkLbl, url); }
    }

    root.querySelectorAll(".studio-step-btn").forEach(function (b) { b.addEventListener("click", function () { setStep(Number(b.getAttribute("data-step-btn"))); }); });
    root.querySelectorAll("[data-goto-step]").forEach(function (b) { b.addEventListener("click", function () { setStep(Number(b.getAttribute("data-goto-step"))); }); });
    root.querySelectorAll("[data-diag-group]").forEach(function (b) {
      b.addEventListener("click", function () {
        var g = b.getAttribute("data-diag-group"), v = b.getAttribute("data-diag-val");
        state[g] = v;
        if (g === "household") state.roomsManuallyPicked = false;
        var labelMap = { climate: T.climates, terrain: T.terrains, style: T.styles, household: T.households, material: T.materials, rhythm: T.rhythms, level: T.levels };
        renderAll();
        showToast(labelMap[g] && labelMap[g][v] ? labelMap[g][v] : v);
      });
    });
    root.querySelectorAll("[data-typo]").forEach(function (b) { b.addEventListener("click", function () { state.typo = b.getAttribute("data-typo"); renderAll(); showToast(T.typos[state.typo].name); }); });
    root.querySelectorAll("[data-roof]").forEach(function (b) { b.addEventListener("click", function () { state.roof = b.getAttribute("data-roof"); renderAll(); showToast(T.roofs[state.roof]); }); });
    root.querySelectorAll("[data-rooms]").forEach(function (b) { b.addEventListener("click", function () { state.rooms = b.getAttribute("data-rooms"); state.roomsManuallyPicked = true; renderAll(); showToast(state.rooms); }); });
    root.querySelectorAll("[data-floors]").forEach(function (b) { b.addEventListener("click", function () { state.floors = Number(b.getAttribute("data-floors")); renderAll(); showToast(T.floorsShort[state.floors]); }); });
    root.querySelectorAll("[data-ori]").forEach(function (b) { b.addEventListener("click", function () { state.orientation = b.getAttribute("data-ori"); renderAll(); showToast(T.orientations[state.orientation]); }); });
    root.querySelectorAll("[data-view]").forEach(function (b) { b.addEventListener("click", function () { state.viewMode = b.getAttribute("data-view"); renderAll(); }); });
    root.querySelectorAll("[data-module]").forEach(function (el) { el.addEventListener("click", function () { var mk = el.getAttribute("data-module"); state.modules[mk] = !state.modules[mk]; renderAll(); showToast((state.modules[mk] ? "+ " : "− ") + T.rooms[mk].split(" (")[0]); }); });
    root.querySelectorAll("[data-system]").forEach(function (el) { el.addEventListener("click", function () { var sk = el.getAttribute("data-system"); state.systems[sk] = !state.systems[sk]; renderAll(); showToast((state.systems[sk] ? "+ " : "− ") + T.systems[sk]); }); });
    root.querySelectorAll("[data-garden]").forEach(function (el) { el.addEventListener("click", function () { var gk = el.getAttribute("data-garden"); state.garden[gk] = !state.garden[gk]; renderAll(); showToast((state.garden[gk] ? "+ " : "− ") + T.garden[gk].split(" (")[0]); }); });

    function setTargetArea(val, showToastFlag) {
      var n = Math.max(40, Math.min(1000, Math.round(Number(val) || 145)));
      state.targetArea = n;
      state.areaManuallyPicked = true;
      if (!state.roomsManuallyPicked) state.rooms = areaToRooms(n);
      renderAll();
      if (showToastFlag) showToast(n + " m² " + T.netWord);
    }
    root.querySelectorAll("[data-area-preset]").forEach(function (b) {
      b.addEventListener("click", function () { setTargetArea(b.getAttribute("data-area-preset"), true); });
    });
    var stAreaRange = document.getElementById("studioAreaRange");
    if (stAreaRange) stAreaRange.addEventListener("input", function () { setTargetArea(this.value, false); });
    var stAreaInput = document.getElementById("studioAreaInput");
    if (stAreaInput) {
      stAreaInput.addEventListener("change", function () { setTargetArea(this.value, true); });
    }

    var stageShareBtn = document.getElementById("stageShareBtn");
    if (stageShareBtn) stageShareBtn.addEventListener("click", function () { copyShareLink(stageShareBtn); });
    var briefShareBtn = document.getElementById("briefShareBtn");
    if (briefShareBtn) briefShareBtn.addEventListener("click", function () { copyShareLink(briefShareBtn); });

    var mobToggle = document.getElementById("mobileStageToggle"), stageCol = document.getElementById("studioStageCol");
    if (mobToggle && stageCol) {
      mobToggle.addEventListener("click", function () {
        if (state.mobileStageMode === "compact") { state.mobileStageMode = "expanded"; stageCol.classList.add("mobile-expanded"); stageCol.classList.remove("mobile-collapsed"); mobToggle.textContent = T.mobHide; }
        else if (state.mobileStageMode === "expanded") { state.mobileStageMode = "collapsed"; stageCol.classList.remove("mobile-expanded"); stageCol.classList.add("mobile-collapsed"); mobToggle.textContent = T.mobShow; }
        else { state.mobileStageMode = "compact"; stageCol.classList.remove("mobile-expanded", "mobile-collapsed"); mobToggle.textContent = T.mobExpand; }
      });
    }

    var noteEl = document.getElementById("briefPersonalNote");
    if (noteEl) noteEl.addEventListener("input", function () { state.note = noteEl.value; renderAll(); });
    var printBtn = document.getElementById("briefPrintBtn");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

    setStep(state.step);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initStudio);
  else initStudio();
})();
