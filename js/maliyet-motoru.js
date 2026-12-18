/* SDMIM Ön Maliyet & Kalem Bazlı Keşif Motoru (TR / EN / AR)
 * Dr. Mimar Serkan Duman | sdmim.com
 * Tüm birim fiyatlar USD bazında tutulur; seçilen para birimine (TRY / USD / EUR) anlık çevrilir.
 * Kullanıcı veya ofis her bir imalat kaleminin metrajını, birim fiyatını ve dahil/hariç durumunu anında düzenleyebilir.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "sdmim_maliyet_overrides_v1";
  var RATE_CACHE_KEY = "sdmim_usd_try_rate_v1";
  var RATE_CACHE_TTL_MS = 60 * 60 * 1000; // 1 saat önbellek
  var DEFAULT_USD_TRY = 51.0; // Cari API ulaşılamazsa emniyet referans kuru
  var DEFAULT_EUR_USD = 1.08; // 1 EUR = 1.08 USD
  var BAND_RATIO = 0.10;      // ±%10 yaklaşık maliyet bandı

  var I18N = {
    tr: {
      currencySymbol: { TRY: "₺", USD: "$", EUR: "€" },
      bandLabel: "Yaklaşık Maliyet Bandı (±%10)",
      pointRef: "Kalem Toplamı Referansı",
      perSqm: "m² Birim Bandı",
      shellShare: "Kaba Yapı",
      finishShare: "İnce İş & Tesisat",
      indirectShare: "Şantiye & Proje",
      wallVolLabel: "Tahminî Duvar Hacmi",
      roofAreaLabel: "Tahminî Çatı Alanı",
      detailOpen: "Kalem Bazlı Metraj ve Birim Fiyat Cetvelini Gizle ▲",
      detailClosed: "Kalem Bazlı Metraj ve Birim Fiyat Cetvelini Aç / Düzenle ▼",
      colInclude: "Dahil",
      colItem: "İmalat Kalemi",
      colQty: "Metraj",
      colUnit: "Birim",
      colPrice: "Birim Fiyat",
      colTotal: "Tutar",
      rateLive: "Cari kur yüklendi",
      rateManual: "Elle girilen / sabit kur",
      resetConfirm: "Elle yaptığınız tüm metraj ve birim fiyat değişiklikleri varsayılana dönecek. Onaylıyor musunuz?",
      waPrefix: "Merhaba SDMIM, sdmim.com üzerinden ön maliyet hesaplaması yaptım:",
      waArea: "Kapalı Büyüklük",
      waPref: "Malzeme / Atmosfer Temayülü",
      waFloors: "Kat Düzeni",
      waLevel: "İnce İş Seviyesi",
      waSite: "Arsa / Mevki",
      waScope: "İmalat Tercihi",
      waBand: "Yaklaşık Maliyet Bandı",
      waNote: "Bu aralık çerçevesinde ön görüşme yapmak istiyorum.",
      levels: {
        sade: "Sade / Fıtrî Kademe",
        sdmim: "Orta–Üst Müstakil (SDMIM)",
        zisofa: "Yüksek Segment / Sessiz Lüks (ZISOFA)"
      },
      sites: {
        duz: "Düz Arsa & Uygun Toprak",
        egimli: "Eğimli veya Nakliye Gerektiren Arsa",
        zorlu: "Zorlu Zemin / İklim / Uzak Mevki"
      },
      scopes: {
        kaba: "Sadece Kaba Yapı (Temel + Duvar + Çatı)",
        anahtar: "Anahtar Teslim"
      },
      floorsLabel: { 1: "Tek Katlı", 2: "İki Katlı" },
      groups: {
        temel: "1. Zemin ve Temel İmalatları",
        duvar: "2. Taşıyıcı ve Fıtrî Duvar Sistemi (Mimarî Ahenge Göre)",
        cati: "3. Çatı ve Üst Örtü",
        dograma: "4. Doğrama ve Cephe Açıklıkları",
        tesisat: "5. Mekanik ve Elektrik Tesisatı",
        ince: "6. İnce İşler ve İç Mekân",
        dolayli: "7. Şantiye, Nakliye ve Proje Koordinasyonu"
      },
      units: { m3: "m³", m2: "m²", ton: "ton", adet: "adet", mtul: "mtül", pct: "%" },
      items: {
        hafriyat: "Temel hafriyatı ve zemin tesviyesi",
        grobeton: "Grobeton (temel altı koruma betonu)",
        temel_beton: "Radye / mütemadi temel betonu (C30)",
        temel_demir: "Temel inşaat demiri ve işçiliği",
        temel_kalip: "Temel kalıp ve döküm işçiliği",
        temel_yalitim: "Temel su ve ısı yalıtımı + drenaj",
        duvar_ana: "Taşıyıcı fıtrî dış duvar sistemi (klasik betonarme duvar × 2,5 bazında; malzeme, kalıp ve işçilik dahil)",
        ara_doseme: "İki katlı yapı ara kat döşemesi (ahşap/betonarme karkas)",
        hatil_icduvar: "Deprem kuşağı, hatıl, lento ve iç bölme duvarları",
        cati_karkas: "Ahşap / çelik taşıyıcı çatı karkası",
        cati_yalitim: "Çatı ısı, buhar ve su yalıtımı",
        cati_kaplama: "Çatı kaplaması, alın tahtası ve yağmur olukları",
        pencere: "Dış pencere ve sürgü doğramaları + ısıcam",
        giris_kapisi: "Masif dış giriş kapısı ve cephe detayları",
        sihhi: "Temiz ve pis su sıhhî tesisatı",
        elektrik: "Elektrik tesisatı, pano, topraklama ve armatür altyapısı",
        iklimlendirme: "Isıtma–soğutma sistemi (yerden ısıtma / ısı pompası / soba)",
        siva: "Kireç / toprak fıtrî sıva ve yüzey koruma",
        zemin: "Şap ve zemin kaplaması (ahşap / taş / pişmiş toprak)",
        mutfak: "Mutfak dolabı ve tezgâh imalatı",
        banyo: "Banyo kaplaması (tadelakt/seramik) ve vitrifiye",
        ic_kapi: "İç mekân ahşap kapıları ve kasa-pervaz",
        santiye: "Şantiye kurulumu, ekip konaklama/iaşe, nakliye ve makine (%)",
        proje: "Mimarî–statik–tesisat proje, şantiye şefliği ve koordinasyon (%)"
      }
    },
    en: {
      currencySymbol: { TRY: "₺", USD: "$", EUR: "€" },
      bandLabel: "Approximate Cost Range (±10%)",
      pointRef: "Line-Item Baseline Total",
      perSqm: "Cost Range per m²",
      shellShare: "Structural Shell",
      finishShare: "Finishes & MEP",
      indirectShare: "Site & Design",
      wallVolLabel: "Est. Earth Wall Volume",
      roofAreaLabel: "Est. Roof Area",
      detailOpen: "Hide Line-Item Quantity & Unit Price Schedule ▲",
      detailClosed: "Open / Edit Line-Item Quantity & Unit Price Schedule ▼",
      colInclude: "Incl.",
      colItem: "Construction Line Item",
      colQty: "Quantity",
      colUnit: "Unit",
      colPrice: "Unit Price",
      colTotal: "Subtotal",
      rateLive: "Live exchange rate loaded",
      rateManual: "Manual / fallback rate",
      resetConfirm: "All manual quantity and unit price edits will be reset to defaults. Continue?",
      waPrefix: "Hello SDMIM, I prepared a preliminary cost estimate on sdmim.com:",
      waArea: "Floor Area",
      waPref: "Material / Atmosphere Preference",
      waFloors: "Stories",
      waLevel: "Finishing Tier",
      waSite: "Site Conditions",
      waScope: "Build Scope",
      waBand: "Estimated Range",
      waNote: "I would like to schedule a preliminary consultation within this budget range.",
      levels: {
        sade: "Essential / Natural Tier",
        sdmim: "Upper-Mid Bespoke (SDMIM)",
        zisofa: "Quiet Luxury / High-End (ZISOFA)"
      },
      sites: {
        duz: "Flat Plot & Suitable Local Soil",
        egimli: "Sloped Plot or Soil Transport Needed",
        zorlu: "Challenging Soil / Climate / Remote Site"
      },
      scopes: {
        kaba: "Structural Shell Only (Foundation + Walls + Roof)",
        anahtar: "Turnkey Complete"
      },
      floorsLabel: { 1: "Single Story", 2: "Two Stories" },
      groups: {
        temel: "1. Excavation & Foundation",
        duvar: "2. Load-Bearing Natural Wall System (Designed in Harmony)",
        cati: "3. Roof Structure & Envelope",
        dograma: "4. Glazing, Windows & Exterior Doors",
        tesisat: "5. Mechanical & Electrical (MEP)",
        ince: "6. Interior Finishes & Joinery",
        dolayli: "7. Site Logistics, Supervision & Design"
      },
      units: { m3: "m³", m2: "m²", ton: "ton", adet: "pcs", mtul: "lm", pct: "%" },
      items: {
        hafriyat: "Foundation excavation & site grading",
        grobeton: "Lean blinding concrete",
        temel_beton: "Raft / strip foundation concrete (C30)",
        temel_demir: "Foundation reinforcement steel & labor",
        temel_kalip: "Foundation formwork & pouring labor",
        temel_yalitim: "Foundation waterproofing, thermal insulation & drainage",
        duvar_ana: "Load-bearing natural exterior wall system (material, formwork & labor)",
        ara_doseme: "Two-story intermediate floor slab (timber / structural frame)",
        toprak_temin: "Suitable soil / aggregate sourcing, screening & haulage",
        stabilizator: "Natural stabilizer / binder (lime, gypsum, mineral)",
        duvar_kalip: "Wall formwork system setup & amortization",
        duvar_iscilik: "Earth compaction / masonry craftsmanship labor",
        hatil_icduvar: "Seismic bond beams, lintels & interior partitions",
        cati_karkas: "Timber / steel structural roof framing",
        cati_yalitim: "Roof thermal, vapor & waterproofing layers",
        cati_kaplama: "Roofing finish, fascia & rainwater gutters",
        pencere: "Exterior windows, sliding doors & double glazing",
        giris_kapisi: "Solid timber entrance door & facade details",
        sihhi: "Plumbing (potable water & drainage)",
        elektrik: "Electrical wiring, panel, grounding & lighting rough-in",
        iklimlendirme: "HVAC / underfloor heating / heat pump / stove system",
        siva: "Natural lime / earthen plaster & surface protection",
        zemin: "Screed & flooring (timber / natural stone / ceramic)",
        mutfak: "Custom kitchen cabinetry & countertop",
        banyo: "Bathroom finishes (tadelakt/tile) & sanitary ware",
        ic_kapi: "Interior timber doors & frames",
        santiye: "Site setup, crew accommodation, logistics & equipment (%)",
        proje: "Architectural, structural, MEP design & coordination (%)"
      }
    },
    ar: {
      currencySymbol: { TRY: "₺", USD: "$", EUR: "€" },
      bandLabel: "نطاق التكلفة التقريبية (±10%)",
      pointRef: "المرجع الإجمالي للبنود",
      perSqm: "نطاق تكلفة المتر المربع",
      shellShare: "الهيكل الإنشائي (عظم)",
      finishShare: "التشطيبات والتمديدات",
      indirectShare: "الموقع والتصميم",
      wallVolLabel: "حجم الجدران التقديري",
      roofAreaLabel: "مساحة السقف التقديرية",
      detailOpen: "إخفاء جدول الكميات وأسعار البنود التفصيلية ▲",
      detailClosed: "فتح وتعديل جدول الكميات وأسعار البنود التفصيلية ▼",
      colInclude: "مشمول",
      colItem: "بند التنفيذ",
      colQty: "الكمية",
      colUnit: "الوحدة",
      colPrice: "سعر الوحدة",
      colTotal: "الإجمالي",
      rateLive: "تم تحميل سعر الصرف الحالي",
      rateManual: "سعر صرف يدوي / افتراضي",
      resetConfirm: "سيتم إعادة جميع التعديلات اليدوية للكميات والأسعار إلى القيم الافتراضية. هل توافق؟",
      waPrefix: "مرحباً مكتب SDMIM، قمت بإعداد تقدير أولي للتكلفة عبر موقع sdmim.com:",
      waArea: "المساحة المبنية",
      waPref: "التوجه المعماري والمواد المفضلة",
      waFloors: "عدد الطوابق",
      waLevel: "مستوى التشطيب",
      waSite: "طبيعة الأرض والموقع",
      waScope: "نطاق التنفيذ",
      waBand: "نطاق التكلفة التقريبي",
      waNote: "أرغب في تنسيق استشارة أولية ضمن هذا النطاق.",
      levels: {
        sade: "المستوى البسيط والفطري",
        sdmim: "المستوى المتوسط–المرتفع (SDMIM)",
        zisofa: "الفخامة الهادئة / النخبوي (ZISOFA)"
      },
      sites: {
        duz: "أرض مستوية وتربة محلية صالحة",
        egimli: "أرض منحدرة أو تتطلب نقل تربة",
        zorlu: "تربة صعبة / مناخ قاسٍ / موقع بعيد"
      },
      scopes: {
        kaba: "الهيكل الإنشائي فقط (أساسات + جدران + سقف)",
        anahtar: "تسليم مفتاح كامل"
      },
      floorsLabel: { 1: "طابق واحد", 2: "طابقان" },
      groups: {
        temel: "1. الحفريات والأساسات",
        duvar: "2. نظام الجدران الحاملة الفطرية (بتكوين معماري متناغم)",
        cati: "3. الهيكل العلوي والسقف",
        dograma: "4. النوافذ والزجاج والأبواب الخارجية",
        tesisat: "5. التمديدات الميكانيكية والكهربائية",
        ince: "6. التشطيبات الداخلية والأعمال الخشبية",
        dolayli: "7. إدارة الموقع واللوجستيات والتصميم"
      },
      units: { m3: "م³", m2: "م²", ton: "طن", adet: "عدد", mtul: "م.ط", pct: "%" },
      items: {
        hafriyat: "حفر الأساسات وتسوية الأرض",
        grobeton: "خرسانة النظافة تحت الأساسات",
        temel_beton: "خرسانة الأساسات المسلحة (C30)",
        temel_demir: "حديد التسليح للأساسات والمصنعية",
        temel_kalip: "قوالب الأساسات ومصنعية الصب",
        temel_yalitim: "العزل المائي والحراري للأساسات والتصريف",
        duvar_ana: "نظام الجدران الخارجية الحاملة الفطرية (المواد والقوالب والمصنعية)",
        ara_doseme: "سقف الطابق الأوسط للمباني ذات الطابقين",
        toprak_temin: "تأمين التربة الصالحة والغربلة والنقل",
        stabilizator: "المثبتات الطبيعية (جير، جبس، إضافات معدنية)",
        duvar_kalip: "نظام قوالب الجدران والتركيب والاستهلاك",
        duvar_iscilik: "مصنعية الدك أو البناء الطيني الحرفي",
        hatil_icduvar: "الأحزمة الزلزالية والأعتاب والقواطع الداخلية",
        cati_karkas: "هيكل السقف الخشبي أو المعدني",
        cati_yalitim: "العزل الحراري والمائي وعازل البخار للسقف",
        cati_kaplama: "تغطية السقف والمزاريب",
        pencere: "النوافذ والأبواب المنزلقة والزجاج المزدوج",
        giris_kapisi: "باب المدخل الخشبي المصمت وتفاصيل الواجهة",
        sihhi: "تمديدات المياه الصالحة والصرف الصحي",
        elektrik: "التمديدات الكهربائية واللوحات والتأريض",
        iklimlendirme: "نظام التدفئة والتبريد (تدفئة أرضية / مضخة حرارية)",
        siva: "اللياسة الطبيعية بالجير والطين وحماية الأسطح",
        zemin: "الأرضيات (خشب طبيعي / حجر / سيراميك)",
        mutfak: "خزائن المطبخ والسطح",
        banyo: "تشطيب الحمامات (تادلاكت/سيراميك) والأدوات الصحية",
        ic_kapi: "الأبواب الخشبية الداخلية وإطاراتها",
        santiye: "تجهيز الموقع وإقامة الفريق والنقل والمعدات (%)",
        proje: "التصميم المعماري والإنشائي والإشراف والتنسيق (%)"
      }
    }
  };

  // Baz kalem tanımları (tüm baz birim fiyatlar USD cinsindendir; Orta–Üst SDMIM + Rammed Earth + Düz Arsa referansı)
  var ITEM_DEFS = [
    // 1. Zemin ve Radye Temel (kaba) — temelAlani = (netAlan * 1.10) / floors
    { id: "hafriyat", group: "temel", category: "shell", unit: "m3", baseUsd: 8.5, qtyFn: function (g) { return Math.round(g.footprint * (1.1 + g.slopeExtra)); } },
    { id: "grobeton", group: "temel", category: "shell", unit: "m3", baseUsd: 88, qtyFn: function (g) { return round1(g.footprint * 0.10); } },
    { id: "temel_beton", group: "temel", category: "shell", unit: "m3", baseUsd: 108, qtyFn: function (g) { return round1(g.footprint * (g.floors === 2 ? 0.50 : 0.40)); } },
    { id: "temel_demir", group: "temel", category: "shell", unit: "ton", baseUsd: 780, qtyFn: function (g) { return round1(g.footprint * (g.floors === 2 ? 0.50 : 0.40) * 0.085); } },
    { id: "temel_kalip", group: "temel", category: "shell", unit: "m2", baseUsd: 28, qtyFn: function (g) { return Math.round(g.perimeter * 0.8 + g.footprint * 0.25); } },
    { id: "temel_yalitim", group: "temel", category: "shell", unit: "m2", baseUsd: 22, qtyFn: function (g) { return Math.round(g.footprint * 1.10 + g.perimeter * 0.6); } },

    // 2. Taşıyıcı Fıtrî Duvar Sistemi (kaba) — 3x3m klasik betonarme karkas (40x40 kolon + kiriş + tuğla dolgu = ~$64/m²) × 2,5 = $160/duvar m²
    { id: "duvar_ana", group: "duvar", category: "shell", unit: "m2", baseUsd: 160, qtyFn: function (g) { return Math.round(g.netExtWall); } },
    { id: "ara_doseme", group: "duvar", category: "shell", unit: "m2", baseUsd: 120, qtyFn: function (g) { return g.floors === 2 ? Math.round(g.footprint) : 0; } },
    { id: "hatil_icduvar", group: "duvar", category: "shell", unit: "m2", baseUsd: 60, qtyFn: function (g) { return Math.round(g.intWall + g.perimeter * 0.5 * g.floors); } },

    // 3. Klasik Kırma Ahşap Çatı (kaba) — toplam $115 / çatı m²
    { id: "cati_karkas", group: "cati", category: "shell", unit: "m2", baseUsd: 55, qtyFn: function (g) { return Math.round(g.roofArea); } },
    { id: "cati_yalitim", group: "cati", category: "shell", unit: "m2", baseUsd: 25, qtyFn: function (g) { return Math.round(g.roofArea); } },
    { id: "cati_kaplama", group: "cati", category: "shell", unit: "m2", baseUsd: 35, qtyFn: function (g) { return Math.round(g.roofArea); } },

    // 4. Doğrama (ince)
    { id: "pencere", group: "dograma", category: "finish", unit: "m2", baseUsd: 320, qtyFn: function (g) { return Math.round(g.area * 0.22); } },
    { id: "giris_kapisi", group: "dograma", category: "finish", unit: "adet", baseUsd: 1850, qtyFn: function (g) { return g.area > 200 ? 2 : 1; } },

    // 5. Mekanik & Elektrik (ince)
    { id: "sihhi", group: "tesisat", category: "finish", unit: "m2", baseUsd: 46, qtyFn: function (g) { return g.area; } },
    { id: "elektrik", group: "tesisat", category: "finish", unit: "m2", baseUsd: 55, qtyFn: function (g) { return g.area; } },
    { id: "iklimlendirme", group: "tesisat", category: "finish", unit: "m2", baseUsd: 95, qtyFn: function (g) { return g.area; } },

    // 6. İnce İşler (ince)
    { id: "siva", group: "ince", category: "finish", unit: "m2", baseUsd: 28, qtyFn: function (g) { return Math.round(g.intWall * 2 + g.netExtWall * 0.45); } },
    { id: "zemin", group: "ince", category: "finish", unit: "m2", baseUsd: 68, qtyFn: function (g) { return g.area; } },
    { id: "mutfak", group: "ince", category: "finish", unit: "mtul", baseUsd: 780, qtyFn: function (g) { return Math.max(4, Math.round(g.area / 22)); } },
    { id: "banyo", group: "ince", category: "finish", unit: "adet", baseUsd: 3300, qtyFn: function (g) { return g.area < 90 ? 1 : (g.area < 175 ? 2 : 3); } },
    { id: "ic_kapi", group: "ince", category: "finish", unit: "adet", baseUsd: 420, qtyFn: function (g) { return Math.max(4, Math.round(g.area / 18)); } },

    // 7. Dolaylı Giderler (Tasarım/Proje brüt m² bazlı sabit + Şantiye % + Çalışma Modeli %)
    { id: "proje", group: "dolayli", category: "indirect", unit: "m2", baseUsd: 85, isFixedIndirect: true, qtyFn: function (g) { return Math.round(g.grossArea); } },
    { id: "santiye", group: "dolayli", category: "indirect", unit: "pct", isPercent: true, basePct: 8 }
  ];

  var WORK_MODEL_PCT = {
    danismanlik: { pct: 5, label: "1. Danışmanlık & Müşavirlik", en: "1. Advisory & Consultancy", ar: "1. الاستشارات والإشراف الفني" },
    organizasyon: { pct: 20, label: "2. Şantiye Organizasyonu", en: "2. Site Management", ar: "2. إدارة وتنظيم الموقع" },
    anahtar: { pct: 40, label: "3. Anahtar Teslim", en: "3. Turnkey Delivery", ar: "3. تسليم المفتاح الكامل" }
  };

  var LEVEL_MULT = {
    sade: { shell: 0.90, finish: 0.70 },
    sdmim: { shell: 1.00, finish: 1.00 },
    zisofa: { shell: 1.18, finish: 1.65 }
  };

  var SITE_MULT = {
    duz: { shell: 1.00, finish: 1.00, slopeExtra: 0.0, santiyePct: 8 },
    egimli: { shell: 1.12, finish: 1.04, slopeExtra: 0.45, santiyePct: 10 },
    zorlu: { shell: 1.24, finish: 1.10, slopeExtra: 0.85, santiyePct: 13 }
  };

  function round1(v) {
    return Math.round(v * 10) / 10;
  }

  function loadOverrides() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveOverrides(ov) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ov));
    } catch (e) {}
  }

  function formatMoney(amount, currency, lang) {
    var locale = lang === "tr" ? "tr-TR" : (lang === "ar" ? "ar-SA" : "en-US");
    var rounded;
    if (currency === "TRY") {
      if (Math.abs(amount) >= 100000) rounded = Math.round(amount / 10000) * 10000;
      else if (Math.abs(amount) >= 5000) rounded = Math.round(amount / 1000) * 1000;
      else rounded = Math.round(amount);
    } else {
      rounded = Math.abs(amount) >= 5000 ? Math.round(amount / 100) * 100 : Math.round(amount);
    }
    var numStr = rounded.toLocaleString(locale);
    var sym = I18N[lang].currencySymbol[currency] || "";
    if (currency === "TRY") return numStr + " " + sym;
    return sym + numStr;
  }

  function formatExact(amount, currency, lang) {
    var locale = lang === "tr" ? "tr-TR" : (lang === "ar" ? "ar-SA" : "en-US");
    var numStr = Math.round(amount).toLocaleString(locale);
    var sym = I18N[lang].currencySymbol[currency] || "";
    if (currency === "TRY") return numStr + " " + sym;
    return sym + numStr;
  }

  function initCostEstimator() {
    var root = document.getElementById("sdmimCostApp");
    if (!root) return;

    var lang = root.getAttribute("data-lang") || "tr";
    var T = I18N[lang] || I18N.tr;

    var state = {
      area: 100,
      system: "rammed",
      floors: 1,
      wallCm: 50,
      level: "sdmim",
      site: "duz",
      scope: "anahtar",
      workModel: "danismanlik",
      prefNote: "",
      currency: (lang === "tr" ? "TRY" : "USD"),
      usdTry: DEFAULT_USD_TRY,
      eurUsd: DEFAULT_EUR_USD,
      rateIsLive: false,
      rateDateStr: "",
      detailOpen: false,
      referralSource: "",
      overrides: loadOverrides()
    };

    // Geliş kaynağını (?kaynak=... veya ?seviye=zisofa) otomatik yakala
    (function detectSource() {
      var qs = window.location.search || "";
      var m = qs.match(/[?&]kaynak=([^&]+)/i);
      var raw = m ? decodeURIComponent(m[1]).trim() : "";
      if (!raw && qs.indexOf("seviye=zisofa") !== -1) raw = "zisofa";
      var map = {
        "zisofa": "zisofa.com (İletişim / Ön Yatırım)",
        "zisofa-cost-ar": "zisofa.com/ar (حاسبة التكلفة)",
        "zisofa-blog": "zisofa.com (Perspektif Yazısı)",
        "zisofa-5adim": "zisofa.com (5 Adımda Doğal Yaşam)",
        "zisofa-sifa": "zisofa.com (Şifa Veren Yapılar)",
        "zisofa-zamansizlik": "zisofa.com (Zamansızlık Sanatı)",
        "serkanduman-deprem": "serkanduman.com (Deprem Raporu)",
        "serkanduman-makaleler": "serkanduman.com (Makaleler)",
        "serkanduman-atlas": "serkanduman.com (Düşünce Atlası)",
        "serkanduman-basin": "serkanduman.com (Basın Arşivi)",
        "serkanduman-arsiv": "serkanduman.com (SDMIM Müze Arşivi)",
        "sdmim-post": "sdmim.com (Makale / Blog)",
        "sdmim-studyo": "sdmim.com (Ev Kurgulama Stüdyosu)"
      };
      if (raw) {
        state.referralSource = map[raw] || raw;
        try { sessionStorage.setItem("sdmim_ref_source", state.referralSource); } catch (e) {}
      } else {
        try { state.referralSource = sessionStorage.getItem("sdmim_ref_source") || ""; } catch (e) {}
      }
    })();

    // Ofis kontrolü için ?detay=1 varsa kalem cetvelini görünür yap
    var officeDetailSection = document.getElementById("officeDetailSection");
    if (officeDetailSection && window.location.search.indexOf("detay=1") !== -1) {
      officeDetailSection.style.display = "block";
    }

    // DOM refs
    var areaRange = document.getElementById("areaRange");
    var areaInput = document.getElementById("areaInput");
    var areaPill = document.getElementById("areaPill");
    var grossHintEl = document.getElementById("grossHintText");
    var floorsSelect = document.getElementById("floorsSelect");
    var scopeSelect = document.getElementById("scopeSelect");
    var includeFinishCheck = document.getElementById("includeFinishCheck");
    var finishCard = document.getElementById("finishCard");
    var prefNoteInput = document.getElementById("prefNoteInput");
    var usdRateInput = document.getElementById("usdRateInput");
    var rateStatusEl = document.getElementById("rateStatusText");

    var bandMainEl = document.getElementById("resBandMain");
    var bandAltEl = document.getElementById("resBandAlt");
    var bandSubEl = document.getElementById("resBandSub");
    var grossSqmEl = document.getElementById("resGrossSqm");
    var rateBadgeEl = document.getElementById("resRateBadge");
    var headerEyebrowEl = document.getElementById("resHeaderEyebrow");
    var modelLabelEl = document.getElementById("resModelLabel");
    var shellBandEl = document.getElementById("resShellBand");
    var shellAltEl = document.getElementById("resShellAlt");
    var shellSqmEl = document.getElementById("resShellSqm");
    var finishBandEl = document.getElementById("resFinishBand");
    var finishAltEl = document.getElementById("resFinishAlt");
    var finishSqmEl = document.getElementById("resFinishSqm");
    var perSqmEl = document.getElementById("resPerSqm");
    var pointRefEl = document.getElementById("resPointRef");
    var wallVolEl = document.getElementById("resWallVol");
    var roofAreaEl = document.getElementById("resRoofArea");

    var barShellEl = document.getElementById("barShell");
    var barFinishEl = document.getElementById("barFinish");
    var barIndirectEl = document.getElementById("barIndirect");
    var legShellEl = document.getElementById("legShell");
    var legFinishEl = document.getElementById("legFinish");
    var legIndirectEl = document.getElementById("legIndirect");

    var detailToggleBtn = document.getElementById("detailToggleBtn");
    var detailPanel = document.getElementById("detailPanel");
    var detailContainer = document.getElementById("detailGroupsContainer");
    var resetBtn = document.getElementById("resetOverridesBtn");
    var printBtn = document.getElementById("printEstimateBtn");
    var waBtn = document.getElementById("sendWhatsappBtn");

    function convertFromUsd(usdVal, curr) {
      if (curr === "TRY") return usdVal * state.usdTry;
      if (curr === "EUR") return usdVal / state.eurUsd;
      return usdVal;
    }

    function usdToDisplay(usdVal) {
      return convertFromUsd(usdVal, state.currency);
    }

    function displayToUsd(dispVal) {
      if (state.currency === "TRY") return dispVal / state.usdTry;
      if (state.currency === "EUR") return dispVal * state.eurUsd;
      return dispVal;
    }

    function computeGeometry() {
      var netArea = Math.max(30, Math.min(2000, Number(state.area) || 100));
      var grossArea = netArea * 1.15; // +%15 duvar kalınlığı eklenir (ör. 100 m² net -> 115 m² brüt)
      var floors = Number(state.floors) || 1;
      var wallM = (Number(state.wallCm) || 50) / 100;
      var footprint = floors === 2 ? (grossArea / 2) : grossArea; // Tek katlı: 110 m², İki katlı: 55 m²
      var perimeter = 4.05 * Math.sqrt(footprint) * 1.12;
      var grossExtWall = perimeter * 3.0 * floors;
      var netExtWall = grossExtWall * 0.82;
      var intWall = netArea * 0.85;
      var wallVol = netExtWall * wallM;
      var roofArea = footprint * 1.32; // Klasik kırma ahşap çatı (saçak + eğim payı)
      var slopeExtra = SITE_MULT[state.site].slopeExtra;
      return {
        area: netArea,
        grossArea: grossArea,
        floors: floors,
        wallM: wallM,
        footprint: footprint,
        perimeter: perimeter,
        grossExtWall: grossExtWall,
        netExtWall: netExtWall,
        intWall: intWall,
        wallVol: wallVol,
        roofArea: roofArea,
        slopeExtra: slopeExtra
      };
    }

    function evaluateAll() {
      var g = computeGeometry();
      var lvl = LEVEL_MULT[state.level];
      var sit = SITE_MULT[state.site];
      var rows = [];

      var shellUsd = 0;
      var finishUsd = 0;

      // 1) Direct items
      ITEM_DEFS.forEach(function (def) {
        if (def.isPercent || def.isFixedIndirect) return;

        var ov = state.overrides[def.id] || {};
        var autoIncluded = state.scope === "anahtar" ? true : (def.category === "shell");
        var included = typeof ov.included === "boolean" ? ov.included : autoIncluded;

        var autoQty = def.qtyFn(g);
        var qty = typeof ov.qty === "number" ? ov.qty : autoQty;

        var sysM = def.sysMult ? (def.sysMult[state.system] || 1) : 1;
        var catM = def.category === "shell" ? (lvl.shell * sit.shell) : (lvl.finish * sit.finish);
        var autoUnitUsd = Math.round(def.baseUsd * sysM * catM * 10) / 10;
        var unitUsd = typeof ov.unitUsd === "number" ? ov.unitUsd : autoUnitUsd;

        var totalUsd = included ? qty * unitUsd : 0;
        if (def.category === "shell") shellUsd += totalUsd;
        else finishUsd += totalUsd;

        rows.push({
          def: def,
          included: included,
          qty: qty,
          autoQty: autoQty,
          unitUsd: unitUsd,
          autoUnitUsd: autoUnitUsd,
          totalUsd: totalUsd,
          qtyEdited: typeof ov.qty === "number",
          priceEdited: typeof ov.unitUsd === "number"
        });
      });

      var directUsd = shellUsd + finishUsd;
      var indirectUsd = 0;

      // 2) Fixed indirect (Tasarım & Proje — brüt m² bazlı, kaba/ince değişse de sabit) + % Şantiye
      ITEM_DEFS.forEach(function (def) {
        if (!def.isPercent && !def.isFixedIndirect) return;
        var ov = state.overrides[def.id] || {};
        var included = typeof ov.included === "boolean" ? ov.included : true;
        if (def.isFixedIndirect) {
          var autoQ = def.qtyFn(g);
          var q = typeof ov.qty === "number" ? ov.qty : autoQ;
          var u = typeof ov.unitUsd === "number" ? ov.unitUsd : def.baseUsd;
          var tot = included ? q * u : 0;
          indirectUsd += tot;
          rows.push({
            def: def, included: included, qty: q, autoQty: autoQ,
            unitUsd: u, autoUnitUsd: def.baseUsd, totalUsd: tot,
            qtyEdited: typeof ov.qty === "number", priceEdited: typeof ov.unitUsd === "number"
          });
        } else {
          var autoPct = def.id === "santiye" ? sit.santiyePct : def.basePct;
          var pct = typeof ov.qty === "number" ? ov.qty : autoPct;
          var totalUsd = included ? (directUsd * pct / 100) : 0;
          indirectUsd += totalUsd;
          rows.push({
            def: def, included: included, qty: pct, autoQty: autoPct,
            unitUsd: 0, autoUnitUsd: 0, totalUsd: totalUsd,
            qtyEdited: typeof ov.qty === "number", priceEdited: false
          });
        }
      });

      // 3) Çalışma Modeli Payı: (İnşaat + Tasarım/Proje + Şantiye) üzerine %40 / %20 / %5
      var subBeforeModel = directUsd + indirectUsd;
      var wm = WORK_MODEL_PCT[state.workModel] || WORK_MODEL_PCT.danismanlik;
      var modelFeeUsd = subBeforeModel * (wm.pct / 100);
      indirectUsd += modelFeeUsd;

      var grandUsd = directUsd + indirectUsd;
      return {
        geom: g,
        rows: rows,
        shellUsd: shellUsd,
        finishUsd: finishUsd,
        indirectUsd: indirectUsd,
        modelFeeUsd: modelFeeUsd,
        workModelInfo: wm,
        grandUsd: grandUsd
      };
    }

    function renderSummary(res) {
      var dualMode = (lang === "tr");
      var primaryCurr = dualMode ? state.currency : "USD";
      var secondaryCurr = primaryCurr === "TRY" ? "USD" : "TRY";

      var lowDisp = convertFromUsd(res.grandUsd * (1 - BAND_RATIO), primaryCurr);
      var highDisp = convertFromUsd(res.grandUsd * (1 + BAND_RATIO), primaryCurr);
      var pointDisp = convertFromUsd(res.grandUsd, primaryCurr);
      var lowAlt = convertFromUsd(res.grandUsd * (1 - BAND_RATIO), secondaryCurr);
      var highAlt = convertFromUsd(res.grandUsd * (1 + BAND_RATIO), secondaryCurr);
      var pointAlt = convertFromUsd(res.grandUsd, secondaryCurr);

      var sqmLowDisp = lowDisp / res.geom.area;
      var sqmHighDisp = highDisp / res.geom.area;
      var grossAreaRounded = Math.round(res.geom.grossArea);
      var grossSqmLowDisp = lowDisp / res.geom.grossArea;
      var grossSqmHighDisp = highDisp / res.geom.grossArea;
      var grossSqmPointDisp = pointDisp / res.geom.grossArea;
      var grossSqmLowAlt = lowAlt / res.geom.grossArea;
      var grossSqmHighAlt = highAlt / res.geom.grossArea;

      var wmLabel = res.workModelInfo ? (lang === "en" ? res.workModelInfo.en : (lang === "ar" ? res.workModelInfo.ar : res.workModelInfo.label)) : "";
      var L = lang === "en" ? {
        grossPlain: function (lo, hi, pt, ga) { return lo + " – " + hi + " / m² (Base: " + pt + " / gross m² · " + ga + " m²)"; },
        totalHeading: "TOTAL ESTIMATED BUDGET (" + wmLabel.toUpperCase() + ")",
        baseTotal: "Baseline total: ",
        grossHtml: function (lo, hi, pt, ga) { return "Cost per Gross m²: <strong>" + lo + " – " + hi + " / m²</strong> <span style=\"opacity:0.82;\">(Base: " + pt + " · " + ga + " m² gross)</span>"; },
        perGross: "per gross m²: ",
        excluded: "Excluded",
        shellOnlySub: "Structural shell only",
        grossHint: function (a, g) { return "Entered value is <strong>" + a + " m² net</strong> usable area; calculated on approx. <strong>" + g + " m² gross</strong> built area (+15% wall thickness)."; },
        waWorkModel: "Working Model",
        waShellBand: "Structural Shell Range",
        waFinish: "Finishes & MEP",
        waTotal: "Total Estimated Range",
        waGrossSqm: "Cost per Gross m²",
        prArea: function (a, g) { return a + " m² net (approx. " + g + " m² gross incl. walls, +15%)"; },
        prExcluded: "Excluded (Structural Shell Only)",
        dateLocale: "en-US",
        autoGreet: "Hello,\n\nYour preliminary cost summary prepared on SDMIM (Dr. Architect Serkan Duman) has been received by our studio. Summary below:\n\n",
        autoDisclaimer: "\n\nImportant Notice: This estimate is approximate and non-binding, intended for preliminary guidance only. Exact costs are established after site study and working drawings.\n\nSDMIM | https://sdmim.com/en.html"
      } : (lang === "ar" ? {
        grossPlain: function (lo, hi, pt, ga) { return lo + " – " + hi + " / م² (الأساس: " + pt + " / م² إجمالي · " + ga + " م²)"; },
        totalHeading: "الميزانية التقديرية الإجمالية (" + wmLabel + ")",
        baseTotal: "المجموع الأساسي: ",
        grossHtml: function (lo, hi, pt, ga) { return "تكلفة المتر الإجمالي: <strong>" + lo + " – " + hi + " / م²</strong> <span style=\"opacity:0.82;\">(الأساس: " + pt + " · " + ga + " م² إجمالي)</span>"; },
        perGross: "للمتر الإجمالي: ",
        excluded: "مستبعد",
        shellOnlySub: "يتم حساب الهيكل الإنشائي فقط",
        grossHint: function (a, g) { return "القيمة المدخلة هي <strong>" + a + " م² صافي</strong>؛ يتم الحساب على حوالي <strong>" + g + " م² إجمالي</strong> شاملاً سماكة الجدران (+15%)."; },
        waWorkModel: "نموذج العمل",
        waShellBand: "نطاق الهيكل الإنشائي",
        waFinish: "التشطيبات والتمديدات",
        waTotal: "النطاق الإجمالي التقريبي",
        waGrossSqm: "تكلفة المتر الإجمالي",
        prArea: function (a, g) { return a + " م² صافي (حوالي " + g + " م² إجمالي شاملاً الجدران، +15%)"; },
        prExcluded: "مستبعد (الهيكل الإنشائي فقط)",
        dateLocale: "ar-SA",
        autoGreet: "مرحباً،\n\nلقد وصلنا ملخص التكلفة التقديرية الذي أعددتموه عبر موقع مكتب SDMIM (د. معمار سركان دومان). إليكم الملخص:\n\n",
        autoDisclaimer: "\n\nتنبيه مهم: هذا التقدير تقريبي وغير ملزم والغرض منه إعطاء تصور أولي فقط؛ وتُحدَّد التكلفة النهائية بعد دراسة الأرض والمخططات التنفيذية.\n\nSDMIM | https://sdmim.com/ar.html"
      } : {
        grossPlain: function (lo, hi, pt, ga) { return lo + " – " + hi + " / m² (Baz: " + pt + " / brüt m² · " + ga + " m²)"; },
        totalHeading: "TOPLAM YAKLAŞIK BÜTÇE (" + wmLabel.toUpperCase() + ")",
        baseTotal: "Baz toplam: ",
        grossHtml: function (lo, hi, pt, ga, altRange) {
          var extra = altRange ? " · ≈ " + altRange : "";
          return "Brüt m² Maliyeti: <strong>" + lo + " – " + hi + " / m²</strong> <span style=\"opacity:0.84;\">(Baz: " + pt + extra + " · " + ga + " m² brüt)</span>";
        },
        perGross: "brüt m² başına: ",
        excluded: "Hariç Bırakıldı",
        shellOnlySub: "Yalnız kaba yapı hesaplanıyor",
        grossHint: function (a, g) { return "Girilen değer <strong>" + a + " m² net</strong> kullanım alanıdır; duvar kalınlıkları dahil yaklaşık <strong>" + g + " m² brüt</strong> yapı alanı (+%15) üzerinden hesaplanır."; },
        waWorkModel: "Çalışma Modeli",
        waShellBand: "Kaba Yapı Bandı",
        waFinish: "İnce İşçilik",
        waTotal: "Toplam Yaklaşık Bant",
        waGrossSqm: "Brüt m² Maliyeti",
        prArea: function (a, g) { return a + " m² net (duvar kalınlıkları dahil yaklaşık " + g + " m² brüt, +%15)"; },
        prExcluded: "Hariç Bırakıldı (Yalnız Kaba Yapı)",
        dateLocale: "tr-TR",
        autoGreet: "Merhaba,\n\nSDMIM (Dr. Mimar Serkan Duman) web sitesi üzerinden oluşturduğunuz ön maliyet icmaliniz ofisimize ulaşmıştır. Hesap özetiniz aşağıdadır:\n\n",
        autoDisclaimer: "\n\nÖnemli Hatırlatma: Bu hesap yaklaşıktır, hiçbir bağlayıcılığı yoktur; maksat yalnızca fikir vermektir. Tüm hesaplamalar ABD Doları ($) esaslı olup Türk Lirası tutarları icmal tarihindeki cari kurdan bilgilendirme maksadıyla çevrilmiştir; kur değişimleri sebebiyle TL karşılıkları bağlayıcı değildir. Kesin maliyet arsa etüdü ve uygulama projesi metrajıyla ortaya çıkar.\n\nSDMIM | https://sdmim.com"
      });

      var grossAltRangeStr = dualMode ? (formatExact(grossSqmLowAlt, secondaryCurr, lang) + " – " + formatExact(grossSqmHighAlt, secondaryCurr, lang)) : "";
      var grossSqmPlain = L.grossPlain(formatExact(grossSqmLowDisp, primaryCurr, lang), formatExact(grossSqmHighDisp, primaryCurr, lang), formatExact(grossSqmPointDisp, primaryCurr, lang), grossAreaRounded);
      if (dualMode) {
        grossSqmPlain += " [≈ " + grossAltRangeStr + " / m²]";
      }

      if (headerEyebrowEl && dualMode) {
        headerEyebrowEl.textContent = "YAKLAŞIK MALİYET ÖZETİ (" + (primaryCurr === "TRY" ? "TL" : "USD") + " • ±%10)";
      }
      if (modelLabelEl && res.workModelInfo) {
        modelLabelEl.textContent = L.totalHeading;
      }

      var totalMainStr = formatMoney(lowDisp, primaryCurr, lang) + " – " + formatMoney(highDisp, primaryCurr, lang);
      var totalAltStr = dualMode ? ("≈ " + formatMoney(lowAlt, secondaryCurr, lang) + " – " + formatMoney(highAlt, secondaryCurr, lang)) : "";
      bandMainEl.textContent = totalMainStr;
      if (bandAltEl) bandAltEl.textContent = totalAltStr;
      bandSubEl.textContent = L.baseTotal + formatExact(pointDisp, primaryCurr, lang) + (dualMode ? (" (≈ " + formatExact(pointAlt, secondaryCurr, lang) + ")") : "");
      if (grossSqmEl) {
        grossSqmEl.innerHTML = L.grossHtml(formatExact(grossSqmLowDisp, primaryCurr, lang), formatExact(grossSqmHighDisp, primaryCurr, lang), formatExact(grossSqmPointDisp, primaryCurr, lang), grossAreaRounded, grossAltRangeStr);
      }

      var rateNumStr = state.usdTry.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      var rateShortInfo = "1 $ = " + rateNumStr + " ₺" + (state.rateDateStr ? (" (" + state.rateDateStr + ")") : "");
      if (rateBadgeEl && dualMode) {
        rateBadgeEl.textContent = (state.rateIsLive ? "Cari kur: " : "Referans kur: ") + rateShortInfo + " • Hesaplama ABD Doları ($) esaslıdır";
      }

      // Kaba Yapı ayrı bant (Brüt m² üzerinden)
      var shellAltStr = "";
      if (shellBandEl) {
        var sLowP = convertFromUsd(res.shellUsd * (1 - BAND_RATIO), primaryCurr);
        var sHighP = convertFromUsd(res.shellUsd * (1 + BAND_RATIO), primaryCurr);
        var sLowA = convertFromUsd(res.shellUsd * (1 - BAND_RATIO), secondaryCurr);
        var sHighA = convertFromUsd(res.shellUsd * (1 + BAND_RATIO), secondaryCurr);
        shellBandEl.textContent = formatMoney(sLowP, primaryCurr, lang) + " – " + formatMoney(sHighP, primaryCurr, lang);
        if (dualMode) {
          shellAltStr = "≈ " + formatMoney(sLowA, secondaryCurr, lang) + " – " + formatMoney(sHighA, secondaryCurr, lang);
          if (shellAltEl) shellAltEl.textContent = shellAltStr;
        }
        if (shellSqmEl) {
          shellSqmEl.textContent = L.perGross + formatExact(sLowP / res.geom.grossArea, primaryCurr, lang) + " – " + formatExact(sHighP / res.geom.grossArea, primaryCurr, lang);
        }
      }

      // İnce İşçilik ayrı bant (Brüt m² üzerinden)
      var finishAltStr = "";
      if (finishBandEl) {
        if (res.finishUsd <= 0) {
          finishBandEl.textContent = L.excluded;
          if (finishAltEl) finishAltEl.textContent = "";
          if (finishSqmEl) finishSqmEl.textContent = L.shellOnlySub;
        } else {
          var fLowP = convertFromUsd(res.finishUsd * (1 - BAND_RATIO), primaryCurr);
          var fHighP = convertFromUsd(res.finishUsd * (1 + BAND_RATIO), primaryCurr);
          var fLowA = convertFromUsd(res.finishUsd * (1 - BAND_RATIO), secondaryCurr);
          var fHighA = convertFromUsd(res.finishUsd * (1 + BAND_RATIO), secondaryCurr);
          finishBandEl.textContent = formatMoney(fLowP, primaryCurr, lang) + " – " + formatMoney(fHighP, primaryCurr, lang);
          if (dualMode) {
            finishAltStr = "≈ " + formatMoney(fLowA, secondaryCurr, lang) + " – " + formatMoney(fHighA, secondaryCurr, lang);
            if (finishAltEl) finishAltEl.textContent = finishAltStr;
          }
          if (finishSqmEl) {
            finishSqmEl.textContent = L.perGross + formatExact(fLowP / res.geom.grossArea, primaryCurr, lang) + " – " + formatExact(fHighP / res.geom.grossArea, primaryCurr, lang);
          }
        }
      }

      if (perSqmEl) perSqmEl.textContent = formatExact(sqmLowDisp, primaryCurr, lang) + " – " + formatExact(sqmHighDisp, primaryCurr, lang);
      if (pointRefEl) pointRefEl.textContent = formatExact(pointDisp, primaryCurr, lang);
      if (wallVolEl) wallVolEl.textContent = Math.round(res.geom.wallVol) + " m³";
      if (roofAreaEl) roofAreaEl.textContent = Math.round(res.geom.roofArea) + " m²";
      if (grossHintEl) {
        var gArea = Math.round(res.geom.grossArea);
        grossHintEl.innerHTML = L.grossHint(res.geom.area, gArea);
      }

      var total = res.grandUsd || 1;
      var pShell = Math.round((res.shellUsd / total) * 100);
      var pFinish = Math.round((res.finishUsd / total) * 100);
      var pInd = Math.max(0, 100 - pShell - pFinish);

      if (barShellEl) barShellEl.style.width = pShell + "%";
      if (barFinishEl) barFinishEl.style.width = pFinish + "%";
      if (barIndirectEl) barIndirectEl.style.width = pInd + "%";

      if (legShellEl) legShellEl.textContent = formatExact(usdToDisplay(res.shellUsd), primaryCurr, lang) + " (%" + pShell + ")";
      if (legFinishEl) legFinishEl.textContent = formatExact(usdToDisplay(res.finishUsd), primaryCurr, lang) + " (%" + pFinish + ")";
      if (legIndirectEl) legIndirectEl.textContent = formatExact(usdToDisplay(res.indirectUsd), primaryCurr, lang) + " (%" + pInd + ")";

      var shellSummaryStr = (shellBandEl ? shellBandEl.textContent : "") + (shellAltStr ? (" (" + shellAltStr + ")") : "");
      var finishSummaryStr = (finishBandEl ? finishBandEl.textContent : "") + (finishAltStr ? (" (" + finishAltStr + ")") : "");
      var totalSummaryStr = totalMainStr + (totalAltStr ? (" (" + totalAltStr + ")") : "");

      // Update WhatsApp link
      var grossWord = lang === "ar" ? "إجمالي" : (lang === "en" ? "gross" : "brüt");
      var netWord = lang === "ar" ? "صافي" : "net";
      var msgLines = [
        T.waPrefix,
        "• " + T.waArea + ": " + res.geom.area + " m² " + netWord + " (~" + Math.round(res.geom.grossArea) + " m² " + grossWord + ", " + T.floorsLabel[state.floors] + ")",
        "• " + T.waSite + ": " + T.sites[state.site],
        "• " + L.waWorkModel + ": " + wmLabel,
        "• " + L.waShellBand + ": " + shellSummaryStr,
        "• " + L.waFinish + " (" + T.levels[state.level] + "): " + finishSummaryStr
      ];
      if (state.prefNote && state.prefNote.trim()) {
        msgLines.push("• " + T.waPref + ": " + state.prefNote.trim());
      }
      if (state.referralSource) {
        var refLbl = lang === "en" ? "Referral Source" : (lang === "ar" ? "مصدر الزيارة" : "Geliş Kaynağı");
        msgLines.push("• " + refLbl + ": " + state.referralSource);
      }
      msgLines.push("• " + L.waTotal + ": " + totalSummaryStr);
      msgLines.push("• " + L.waGrossSqm + ": " + grossSqmPlain);
      if (dualMode) {
        msgLines.push("• Esas Alınan Kur: " + rateShortInfo + " (USD esaslı)");
      }
      msgLines.push("");
      msgLines.push(T.waNote);
      waBtn.href = "https://api.whatsapp.com/send?phone=905530648444&text=" + encodeURIComponent(msgLines.join("\n"));

      // Alt formun gizli özet ve otomatik ziyaretçi yanıtı alanlarını güncel tut
      var summaryField = document.getElementById("formSummaryField");
      var autoRespField = document.getElementById("formAutoResponse");
      var summaryParts = [
        T.waArea + ": " + res.geom.area + " m² (~" + grossAreaRounded + " m² " + (lang === "tr" ? "brüt" : "gross") + ")",
        T.waFloors + ": " + T.floorsLabel[state.floors],
        T.waSite + ": " + T.sites[state.site],
        L.waWorkModel + ": " + wmLabel,
        "1. " + L.waShellBand + " (±10%): " + shellSummaryStr,
        "2. " + L.waFinish + " (" + T.levels[state.level] + "): " + finishSummaryStr,
        L.waTotal + ": " + totalSummaryStr,
        L.waGrossSqm + ": " + grossSqmPlain
      ];
      if (dualMode) {
        summaryParts.push("Esas Kur: " + rateShortInfo);
      }
      if (state.prefNote && state.prefNote.trim()) {
        summaryParts.push(T.waPref + ": " + state.prefNote.trim());
      }
      if (state.referralSource) {
        summaryParts.push((lang === "en" ? "Referral Source: " : (lang === "ar" ? "مصدر الزيارة: " : "Geliş Kaynağı: ")) + state.referralSource);
      }
      var summaryText = summaryParts.join(" | ");
      if (summaryField) summaryField.value = summaryText;
      if (autoRespField) {
        autoRespField.value = L.autoGreet + summaryText.replace(/ \| /g, "\n- ") + L.autoDisclaimer;
      }

      // Tek sayfalık A4 PDF yazdırma şablonunu canlı doldur
      var setTxt = function (id, val) { var el = document.getElementById(id); if (el) el.textContent = val; };
      var now = new Date();
      setTxt("prDate", now.toLocaleDateString(L.dateLocale));
      var prRateLine = document.getElementById("prRateLine");
      if (prRateLine && dualMode) {
        prRateLine.innerHTML = "<strong>Esas Kur:</strong> " + rateShortInfo;
      }
      setTxt("prArea", L.prArea(res.geom.area, grossAreaRounded));
      setTxt("prFloors", T.floorsLabel[state.floors]);
      setTxt("prSite", T.sites[state.site]);
      setTxt("prLevel", state.scope === "kaba" ? L.prExcluded : T.levels[state.level]);
      setTxt("prModel", wmLabel);
      setTxt("prShellBand", shellBandEl ? shellBandEl.textContent : "—");
      setTxt("prShellAlt", shellAltStr);
      setTxt("prShellSqm", shellSqmEl ? shellSqmEl.textContent : "");
      setTxt("prFinishBand", finishBandEl ? finishBandEl.textContent : "—");
      setTxt("prFinishAlt", finishAltStr);
      setTxt("prFinishSqm", finishSqmEl ? finishSqmEl.textContent : "");
      setTxt("prTotalLabel", L.totalHeading);
      setTxt("prTotalBand", totalMainStr);
      setTxt("prTotalAlt", totalAltStr);
      setTxt("prGrossSqm", grossSqmPlain);
      setTxt("prTotalSqm", perSqmEl ? perSqmEl.textContent : "—");
      setTxt("prIndirect", legIndirectEl ? legIndirectEl.textContent : "—");
    }

    function renderDetailTable(res) {
      if (!detailContainer) return;
      var groupOrder = ["temel", "duvar", "cati", "dograma", "tesisat", "ince", "dolayli"];
      var byGroup = {};
      groupOrder.forEach(function (gk) { byGroup[gk] = []; });
      res.rows.forEach(function (r) { byGroup[r.def.group].push(r); });

      var html = "";
      groupOrder.forEach(function (gk) {
        var list = byGroup[gk];
        var gTotalUsd = 0;
        list.forEach(function (r) { gTotalUsd += r.totalUsd; });

        html += '<div class="cost-group-block">';
        html += '<div class="cost-group-head"><span>' + T.groups[gk] + '</span><span class="cost-group-subtotal">' + formatExact(usdToDisplay(gTotalUsd), state.currency, lang) + '</span></div>';
        html += '<div class="cost-table-wrap"><table class="cost-table"><thead><tr>';
        html += '<th style="width:48px;">' + T.colInclude + '</th>';
        html += '<th>' + T.colItem + '</th>';
        html += '<th style="width:96px;">' + T.colQty + '</th>';
        html += '<th style="width:60px;">' + T.colUnit + '</th>';
        html += '<th style="width:120px;">' + T.colPrice + ' (' + state.currency + ')</th>';
        html += '<th style="width:130px;">' + T.colTotal + '</th>';
        html += '</tr></thead><tbody>';

        list.forEach(function (r) {
          var dispPrice = r.def.isPercent ? "—" : Math.round(usdToDisplay(r.unitUsd));
          var rowClass = r.included ? "" : "item-disabled";
          html += '<tr class="' + rowClass + '" data-item-id="' + r.def.id + '">';
          html += '<td><input type="checkbox" class="item-check" data-action="toggle" data-id="' + r.def.id + '"' + (r.included ? " checked" : "") + '></td>';
          html += '<td class="item-name">' + T.items[r.def.id] + '</td>';
          html += '<td><input type="number" step="' + (r.def.unit === "ton" ? "0.1" : "1") + '" min="0" class="item-input qty-input' + (r.qtyEdited ? " is-edited" : "") + '" data-action="qty" data-id="' + r.def.id + '" value="' + r.qty + '"></td>';
          html += '<td>' + T.units[r.def.unit] + '</td>';
          if (r.def.isPercent) {
            html += '<td style="color:#888;">%</td>';
          } else {
            html += '<td><input type="number" step="1" min="0" class="item-input' + (r.priceEdited ? " is-edited" : "") + '" data-action="price" data-id="' + r.def.id + '" value="' + dispPrice + '"></td>';
          }
          html += '<td class="item-total-cell">' + formatExact(usdToDisplay(r.totalUsd), state.currency, lang) + '</td>';
          html += '</tr>';
        });

        html += '</tbody></table></div></div>';
      });

      detailContainer.innerHTML = html;
    }

    function updateAll(skipTableRebuild) {
      var res = evaluateAll();
      renderSummary(res);
      if (!skipTableRebuild) {
        renderDetailTable(res);
      } else {
        // Update totals in place so active input doesn't lose focus
        var groupSums = {};
        res.rows.forEach(function (r) {
          groupSums[r.def.group] = (groupSums[r.def.group] || 0) + r.totalUsd;
          var tr = detailContainer.querySelector('tr[data-item-id="' + r.def.id + '"]');
          if (tr) {
            tr.className = r.included ? "" : "item-disabled";
            var totCell = tr.querySelector(".item-total-cell");
            if (totCell) totCell.textContent = formatExact(usdToDisplay(r.totalUsd), state.currency, lang);
          }
        });
        var blocks = detailContainer.querySelectorAll(".cost-group-block");
        var groupOrder = ["temel", "duvar", "cati", "dograma", "tesisat", "ince", "dolayli"];
        blocks.forEach(function (b, idx) {
          var sub = b.querySelector(".cost-group-subtotal");
          if (sub) sub.textContent = formatExact(usdToDisplay(groupSums[groupOrder[idx]] || 0), state.currency, lang);
        });
      }
    }

    // Bind main controls
    function syncArea(val) {
      var n = Math.max(40, Math.min(1000, Number(val) || 120));
      state.area = n;
      areaRange.value = Math.min(500, n);
      areaInput.value = n;
      areaPill.textContent = n + " m²";
      updateAll(false);
    }

    areaRange.addEventListener("input", function () { syncArea(this.value); });
    areaInput.addEventListener("change", function () { syncArea(this.value); });

    floorsSelect.addEventListener("change", function () { state.floors = Number(this.value); updateAll(false); });
    if (prefNoteInput) {
      prefNoteInput.addEventListener("input", function () { state.prefNote = this.value; updateAll(true); });
    }
    if (scopeSelect) {
      scopeSelect.addEventListener("change", function () {
        state.scope = this.value;
        Object.keys(state.overrides).forEach(function (k) {
          if (state.overrides[k]) delete state.overrides[k].included;
        });
        saveOverrides(state.overrides);
        updateAll(false);
      });
    }
    if (includeFinishCheck) {
      includeFinishCheck.addEventListener("change", function () {
        state.scope = this.checked ? "anahtar" : "kaba";
        if (finishCard) finishCard.classList.toggle("is-muted", !this.checked);
        Object.keys(state.overrides).forEach(function (k) {
          if (state.overrides[k]) delete state.overrides[k].included;
        });
        saveOverrides(state.overrides);
        updateAll(false);
      });
    }

    // Option button groups
    root.querySelectorAll("[data-opt-group]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var grp = this.getAttribute("data-opt-group");
        var val = this.getAttribute("data-opt-val");
        state[grp] = val;
        root.querySelectorAll('[data-opt-group="' + grp + '"]').forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        updateAll(false);
      });
    });

    // Currency tabs
    root.querySelectorAll("[data-currency]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        state.currency = this.getAttribute("data-currency");
        root.querySelectorAll("[data-currency]").forEach(function (t) {
          t.classList.toggle("active", t === tab);
        });
        updateAll(false);
      });
    });

    // USD rate manual override (only if element exists)
    if (usdRateInput) {
      usdRateInput.value = state.usdTry.toFixed(2);
      usdRateInput.addEventListener("change", function () {
        var v = Number(this.value);
        if (v > 1 && v < 1000) {
          state.usdTry = v;
          state.rateIsLive = false;
          if (rateStatusEl) rateStatusEl.textContent = T.rateManual;
          updateAll(false);
        }
      });
    }

    // Detail table toggle
    detailToggleBtn.addEventListener("click", function () {
      state.detailOpen = !state.detailOpen;
      detailPanel.classList.toggle("open", state.detailOpen);
      detailToggleBtn.textContent = state.detailOpen ? T.detailOpen : T.detailClosed;
    });

    // Live table edits via event delegation
    detailContainer.addEventListener("input", function (e) {
      var el = e.target;
      var action = el.getAttribute("data-action");
      var id = el.getAttribute("data-id");
      if (!action || !id) return;

      if (!state.overrides[id]) state.overrides[id] = {};
      if (action === "qty") {
        var q = Number(el.value);
        if (!isNaN(q) && q >= 0) {
          state.overrides[id].qty = q;
          el.classList.add("is-edited");
        }
      } else if (action === "price") {
        var p = Number(el.value);
        if (!isNaN(p) && p >= 0) {
          state.overrides[id].unitUsd = displayToUsd(p);
          el.classList.add("is-edited");
        }
      }
      saveOverrides(state.overrides);
      updateAll(true);
    });

    detailContainer.addEventListener("change", function (e) {
      var el = e.target;
      if (el.getAttribute("data-action") === "toggle") {
        var id = el.getAttribute("data-id");
        if (!state.overrides[id]) state.overrides[id] = {};
        state.overrides[id].included = el.checked;
        saveOverrides(state.overrides);
        updateAll(true);
      }
    });

    // Reset overrides
    resetBtn.addEventListener("click", function () {
      if (Object.keys(state.overrides).length > 0 && !window.confirm(T.resetConfirm)) return;
      state.overrides = {};
      saveOverrides(state.overrides);
      updateAll(false);
    });

    // Print / PDF
    printBtn.addEventListener("click", function () {
      if (!state.detailOpen) {
        state.detailOpen = true;
        detailPanel.classList.add("open");
        detailToggleBtn.textContent = T.detailOpen;
      }
      window.print();
    });

    // ZISOFA'dan ?seviye=zisofa ile gelindiyse Yüksek Segment (ZISOFA) + 1. Anahtar Teslim otomatik seçilsin
    if (window.location.search.indexOf("seviye=zisofa") !== -1) {
      state.level = "zisofa";
      state.workModel = "anahtar";
      root.querySelectorAll('[data-opt-group="level"]').forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-opt-val") === "zisofa");
      });
      root.querySelectorAll('[data-opt-group="workModel"]').forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-opt-val") === "anahtar");
      });
    }

    // Hakikatler / Ön Teşhis sayfasından ?kat=1|2 ve ?arsa=duz|egimli|zorlu ile gelindiyse otomatik seçilsin
    try {
      var urlParams = new URLSearchParams(window.location.search);
      var katParam = urlParams.get("kat");
      if (katParam === "1" || katParam === "2") {
        state.floors = Number(katParam);
        if (floorsSelect) floorsSelect.value = String(state.floors);
        root.querySelectorAll('[data-opt-group="floors"]').forEach(function (b) {
          b.classList.toggle("active", Number(b.getAttribute("data-opt-val")) === state.floors);
        });
      }
      var arsaParam = urlParams.get("arsa");
      if (arsaParam && SITE_MULT[arsaParam]) {
        state.site = arsaParam;
        root.querySelectorAll('[data-opt-group="site"]').forEach(function (b) {
          b.classList.toggle("active", b.getAttribute("data-opt-val") === state.site);
        });
      }
    } catch (e) {}

    // Form gönderildikten sonra dönen teyit bandını göster
    var successBanner = document.getElementById("formSuccessBanner");
    if (successBanner && window.location.search.indexOf("gonderildi=1") !== -1) {
      successBanner.style.display = "block";
    }

    // Sıkı form doğrulama kalkanı: geçerli e-posta ve telefon yazmayan formu gönderemez
    var inquiryForm = document.getElementById("maliyetInquiryForm");
    if (inquiryForm) {
      var inqName = document.getElementById("inqName");
      var inqPhone = document.getElementById("inqPhone");
      var inqEmail = document.getElementById("inqEmail");
      var errBanner = document.getElementById("formErrorBanner");

      var showFormErr = function (msg, focusEl) {
        if (errBanner) {
          errBanner.textContent = msg;
          errBanner.style.display = "block";
        }
        if (focusEl) focusEl.focus();
      };
      var clearFormErr = function () {
        if (errBanner) {
          errBanner.textContent = "";
          errBanner.style.display = "none";
        }
      };

      [inqName, inqPhone, inqEmail].forEach(function (el) {
        if (el) el.addEventListener("input", clearFormErr);
      });

      var normalizeDigits = function (str) {
        return String(str || "")
          .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
          .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
      };

      inquiryForm.addEventListener("submit", function (e) {
        clearFormErr();
        var nameVal = inqName ? inqName.value.trim() : "";
        var phoneRaw = inqPhone ? normalizeDigits(inqPhone.value.trim()) : "";
        if (inqPhone && phoneRaw) inqPhone.value = phoneRaw;
        var phoneDigits = phoneRaw.replace(/\D/g, "");
        var emailVal = inqEmail ? inqEmail.value.trim() : "";
        var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal);

        var errMsgs = lang === "en" ? {
          name: "Please enter your full name.",
          phone: "Please enter a valid phone number (at least 10 digits).",
          email: "Please enter a valid email address."
        } : (lang === "ar" ? {
          name: "يرجى إدخال الاسم الكامل.",
          phone: "يرجى إدخال رقم هاتف صحيح (10 أرقام على الأقل).",
          email: "يرجى إدخال بريد إلكتروني صحيح."
        } : {
          name: "Lütfen adınızı ve soyadınızı eksiksiz giriniz.",
          phone: "Lütfen en az 10 haneli geçerli bir telefon numarası giriniz (Örn: +90 5XX XXX XX XX).",
          email: "Lütfen geçerli bir e-posta adresi giriniz (Örn: adiniz@alanadi.com)."
        });

        if (nameVal.length < 2) {
          e.preventDefault();
          showFormErr(errMsgs.name, inqName);
          return;
        }
        if (!phoneRaw || /[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(phoneRaw) || phoneDigits.length < 10) {
          e.preventDefault();
          showFormErr(errMsgs.phone, inqPhone);
          return;
        }
        if (!emailVal || !emailOk) {
          e.preventDefault();
          showFormErr(errMsgs.email, inqEmail);
          return;
        }
      });
    }

    // Cari USD/TRY kurunu çek (yalnız Türkçe sayfada; 1 saat önbellek + çift kaynak yedekli)
    function fetchLiveUsdTry() {
      if (lang !== "tr") return;
      var applyLiveRate = function (rate, dateStr, saveCache) {
        if (!rate || isNaN(rate) || rate < 10 || rate > 500) return false;
        state.usdTry = rate;
        state.rateIsLive = true;
        state.rateDateStr = dateStr || new Date().toLocaleDateString("tr-TR");
        if (usdRateInput) usdRateInput.value = rate.toFixed(2);
        if (rateStatusEl) rateStatusEl.textContent = T.rateLive;
        if (saveCache) {
          try {
            localStorage.setItem(RATE_CACHE_KEY, JSON.stringify({
              rate: rate,
              dateStr: state.rateDateStr,
              ts: Date.now()
            }));
          } catch (e) {}
        }
        updateAll(false);
        return true;
      };

      try {
        var cachedRaw = localStorage.getItem(RATE_CACHE_KEY);
        if (cachedRaw) {
          var cached = JSON.parse(cachedRaw);
          if (cached && cached.rate && cached.ts && (Date.now() - cached.ts) < RATE_CACHE_TTL_MS) {
            if (applyLiveRate(Number(cached.rate), cached.dateStr, false)) return;
          }
        }
      } catch (e) {}

      if (typeof window.fetch !== "function") return;
      var todayStr = new Date().toLocaleDateString("tr-TR");

      fetch("https://open.er-api.com/v6/latest/USD")
        .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
        .then(function (data) {
          var rate = data && data.rates && Number(data.rates.TRY);
          if (!applyLiveRate(rate, todayStr, true)) return Promise.reject();
        })
        .catch(function () {
          fetch("https://api.frankfurter.app/latest?from=USD&to=TRY")
            .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
            .then(function (data) {
              var rate = data && data.rates && Number(data.rates.TRY);
              applyLiveRate(rate, todayStr, true);
            })
            .catch(function () { /* emniyet referans kuru yürürlükte kalır */ });
        });
    }

    // WebMCP (W3C Agentic Web) araç kaydı — yalnızca dışa açık USD (±%10) özet bandını döndürür; iç kalem cetveli gizlidir
    function registerWebMcpTools() {
      try {
        var mc = (typeof navigator !== "undefined" && navigator.modelContext) || (typeof document !== "undefined" && document.modelContext);
        if (!mc || typeof mc.registerTool !== "function") return;
        mc.registerTool({
          name: "estimate_earthen_home_cost",
          description: "Calculate an approximate USD (±10%) preliminary construction cost range for a monolithic rammed earth, adobe, stone, or natural home by SDMIM / ZISOFA (Dr. Architect Serkan Duman).",
          inputSchema: {
            type: "object",
            properties: {
              net_area_m2: { type: "number", minimum: 30, maximum: 2000, description: "Net usable interior area in square meters (default 100)." },
              floors: { type: "integer", enum: [1, 2], description: "Number of floors: 1 (single-story) or 2 (two-story)." },
              level: { type: "string", enum: ["sade", "sdmim", "zisofa"], description: "Finishing tier: 'sade' (essential natural), 'sdmim' (architectural standard), or 'zisofa' (quiet luxury)." },
              site: { type: "string", enum: ["duz", "egimli", "zorlu"], description: "Site terrain: 'duz' (flat/easy access), 'egimli' (sloped), or 'zorlu' (steep/remote)." },
              scope: { type: "string", enum: ["kaba", "anahtar"], description: "Scope: 'kaba' (structural shell only) or 'anahtar' (full turnkey)." },
              work_model: { type: "string", enum: ["anahtar", "organizasyon", "danismanlik"], description: "Execution model: 'anahtar' (turnkey contracting), 'organizasyon' (site management), or 'danismanlik' (design & consultancy)." }
            }
          },
          execute: function (args) {
            var a = args || {};
            if (typeof a.net_area_m2 === "number" && !isNaN(a.net_area_m2)) {
              state.area = Math.max(30, Math.min(2000, Math.round(a.net_area_m2)));
              if (areaRange) areaRange.value = Math.min(500, Math.max(40, state.area));
              if (areaInput) areaInput.value = state.area;
            }
            if (a.floors === 1 || a.floors === 2) {
              state.floors = a.floors;
              if (floorsSelect) floorsSelect.value = String(state.floors);
              root.querySelectorAll('[data-opt-group="floors"]').forEach(function (b) {
                b.classList.toggle("active", Number(b.getAttribute("data-opt-val")) === state.floors);
              });
            }
            if (LEVEL_MULT[a.level]) {
              state.level = a.level;
              root.querySelectorAll('[data-opt-group="level"]').forEach(function (b) {
                b.classList.toggle("active", b.getAttribute("data-opt-val") === state.level);
              });
            }
            if (SITE_MULT[a.site]) {
              state.site = a.site;
              root.querySelectorAll('[data-opt-group="site"]').forEach(function (b) {
                b.classList.toggle("active", b.getAttribute("data-opt-val") === state.site);
              });
            }
            if (a.scope === "kaba" || a.scope === "anahtar") {
              state.scope = a.scope;
              root.querySelectorAll('[data-opt-group="scope"]').forEach(function (b) {
                b.classList.toggle("active", b.getAttribute("data-opt-val") === state.scope);
              });
            }
            if (WORK_MODEL_PCT[a.work_model]) {
              state.workModel = a.work_model;
              root.querySelectorAll('[data-opt-group="workModel"]').forEach(function (b) {
                b.classList.toggle("active", b.getAttribute("data-opt-val") === state.workModel);
              });
            }
            updateAll(false);
            var res = evaluateAll();
            var lowUsd = Math.round((res.grandUsd * 0.90) / 100) * 100;
            var highUsd = Math.round((res.grandUsd * 1.10) / 100) * 100;
            var perMinUsd = Math.round((res.grandUsd * 0.90) / res.geom.grossArea);
            var perMaxUsd = Math.round((res.grandUsd * 1.10) / res.geom.grossArea);
            return {
              currency: "USD",
              net_area_m2: res.geom.area,
              gross_area_m2: Math.round(res.geom.grossArea),
              floors: res.geom.floors,
              level: state.level,
              site: state.site,
              scope: state.scope,
              work_model: state.workModel,
              total_min_usd: lowUsd,
              total_max_usd: highUsd,
              per_gross_m2_min_usd: perMinUsd,
              per_gross_m2_max_usd: perMaxUsd,
              disclaimer: "Preliminary ±10% USD estimate excluding land cost, permits, geotechnical survey, and site-specific infrastructure. Official pricing is issued by SDMIM / ZISOFA after project and site review.",
              contact_url: lang === "en" ? "https://sdmim.com/contact.html" : (lang === "ar" ? "https://sdmim.com/ar-contact.html" : "https://sdmim.com/iletisim-contact.html")
            };
          }
        });
      } catch (e) {}
    }

    // Ev Kurgulama Stüdyosu'ndan gelen URL parametrelerini (?alan=&kat=&arsa=&seviye=&not=) otomatik uygula
    (function applyStudioParams() {
      try {
        var sp = new URLSearchParams(window.location.search || "");
        var qAlan = Number(sp.get("alan"));
        if (qAlan >= 40 && qAlan <= 1000) {
          state.area = Math.round(qAlan);
          if (areaRange) areaRange.value = Math.min(500, Math.max(50, state.area));
          if (areaInput) areaInput.value = state.area;
          if (areaPill) areaPill.textContent = state.area + " m²";
        }
        var qKat = Number(sp.get("kat"));
        if (qKat === 1 || qKat === 2) {
          state.floors = qKat;
          if (floorsSelect) floorsSelect.value = String(qKat);
          root.querySelectorAll('[data-opt-group="floors"]').forEach(function (b) {
            b.classList.toggle("active", Number(b.getAttribute("data-opt-val")) === qKat);
          });
        }
        var qArsa = sp.get("arsa");
        if (qArsa && SITE_MULT[qArsa]) {
          state.site = qArsa;
          root.querySelectorAll('[data-opt-group="site"]').forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-opt-val") === qArsa);
          });
        }
        var qSeviye = sp.get("seviye");
        if (qSeviye && LEVEL_MULT[qSeviye]) {
          state.level = qSeviye;
          root.querySelectorAll('[data-opt-group="level"]').forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-opt-val") === qSeviye);
          });
        }
        var qNot = sp.get("not");
        if (qNot && prefNoteInput) {
          state.prefNote = qNot;
          prefNoteInput.value = qNot;
        }
      } catch (e) {}
    })();

    // Initial render
    detailToggleBtn.textContent = T.detailClosed;
    updateAll(false);
    fetchLiveUsdTry();
    registerWebMcpTools();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCostEstimator);
  } else {
    initCostEstimator();
  }
})();
