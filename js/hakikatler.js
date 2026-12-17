/* SDMIM — Teknik Esaslar ve Hakikatler İnteraktif Motoru */
(function () {
  "use strict";

  /* 1. ALTI TEMEL İLKE VE HAKİKATLER VERİ HAVUZU */
  var MYTHS = [
    {
      id: "deprem",
      num: "01",
      shortTitle: "Deprem Emniyeti",
      zan: "Düşük katlı masif kütle, zemin etüdüne uygun temel ve hatıl bütünlüğüyle sarsıntı enerjisini sönümleyen mühendislik nizamı.",
      lead: "Mühendislik hesabı, yatay-düşey hatıl bağı ve zemin etüdüne uygun temel bütünlüğüyle inşa edilen toprak ve kerpiç yapılar, düşük kat nizamında yüksek deprem emniyeti sunar.",
      points: [
        "SDMIM yapıları düşük kat nizamında (1 veya 2 kat), zemin etüdüne uygun mühendislik temeli üzerinde, yatay ve düşey hatıllarla bağlanmış homojen kütle esaslarına göre projelendirilir.",
        "Kerpiç tuğla (doğru örgü, hatıl ve sıva sistemiyle), sıkıştırılmış toprak (rammed earth), alker ve ahşap destekli sistemler; betonarme gibi gevrek kırılma yerine enerjiyi sönümleyen tok bir davranış sergiler.",
        "Her yapı için arsanın zemin etüdüne göre Türkiye Bina Deprem Yönetmeliği çerçevesinde mühendislik statik hesabı hazırlanır."
      ],
      ref: "Hukukî ve Teknik Zemin: Türkiye Bina Deprem Yönetmeliği (TBDY) yığma ve geleneksel yapı esasları, mühendislik statik projesi ve fenni mesuliyet altında tatbik edilir.",
      img: "images/galeri/6bd410_1e70301370fa4f5fbc3db02bdbf95c84~mv2.jpg",
      imgAlt: "Sıkıştırılmış toprak monolitik duvar şantiye tatbikatı",
      proofLabel: "Saha Delili · Masif Duvar ve Hatıl Bütünlüğü",
      proofText: "Usulüne uygun örülmüş kalın kesitli kerpiç tuğla veya sıkıştırılmış toprak duvarlar, yatay hatıl ve çatı kuşaklamasıyla tek bir bütün halinde çalışır.",
      linkHref: "projeler.html",
      linkText: "Tamamlanmış Yapıları İncele →"
    },
    {
      id: "maliyet",
      num: "02",
      shortTitle: "Maliyet ve Kıymet",
      zan: "Nitelikli betonarme ile yakın ilk yatırım bandı, 30 yıllık pencerede düşük işletme gideri ve kalıcı emlak kıymeti.",
      lead: "Mühendislik hesabıyla inşa edilen bir toprak yapının ilk inşa bedeli, aynı konfor seviyesindeki nitelikli bir betonarme ev ile benzer banttadır; asıl kazanç 30 yıllık işletme ve kıymet ömründedir.",
      points: [
        "İlk inşa bütçesi; seçilen çalışma modeline (Anahtar Teslim, Şantiye Organizasyonu veya Danışmanlık) göre şeffaf biçimde mal sahibinin kontrolündedir.",
        "Yüksek termal kütle sayesinde yazın klima, kışın ağır ısınma faturası ciddi nisbette düşer; 10 yılda bir mantolama yenileme masrafı doğmaz.",
        "Nitelikli mimarî proje ve resmî iskân ile inşa edilen fıtrî yapılar, sıradan apartman/betonarme stokundan ayrışarak emlak kıymetini korur."
      ],
      ref: "Şeffaf Hesap: SDMIM Ön Maliyet Motoru ile metrekare, kat sayısı ve işçilik seviyesine göre ABD Doları cinsinden ±%10 bandında bütçe çerçevesini hemen görebilirsiniz.",
      img: "images/galeri/6bd410_aaf9ca6500f24a5badf4973e3781e62a~mv2.jpg",
      imgAlt: "Çağdaş toprak ve kerpiç mimarî yapı numunesi",
      proofLabel: "Şeffaf Bütçe · İlk Yatırım & İşletme",
      proofText: "Gizli kalemlere yer vermeyen ön maliyet hesaplayıcısı ile hayalinizdeki yapının takribi bütçe aralığını bir dakikada öğrenebilirsiniz.",
      linkHref: "maliyet.html",
      linkText: "Ön Maliyet Hesaplayıcısını Aç →"
    },
    {
      id: "iklim",
      num: "03",
      shortTitle: "Yağmur ve İklim Koruması",
      zan: "Yüksek taş su basman, geniş çatı saçağı ve nefes alan sıva katmanlarıyla asırlarca kuru ve sıhhatli kalan duvar kabuğu.",
      lead: "Toprak yapının iki kadim kalkanı vardır: Yüksek taş su basman ('iyi çizme') ve geniş çatı saçağı ('iyi şapka'). Bu mimarî kaideyle inşa edilen yapılar asırlarca kuru, temiz ve sağlam kalır.",
      points: [
        "Su basman kotu zemin neminden tamamen koparılır; kerpiç tuğla duvarlarda nefes alan doğru kireç veya toprak sıva katmanları, sıkıştırılmış toprak ve alkerde ise stabilize yüzey dokusu koruyucu kalkan vazifesi görür.",
        "Sıkıştırılmış toprak ve alker duvarların boşluksuz masif bünyesi ile kerpiç tuğla duvarlara tatbik edilen doğru kireç veya toprak sıva katmanları, haşere ve kemirgen yuvalanmasına imkân tanımaz.",
        "Kil minerali iç mekândaki fazla rutubeti tabiî olarak dengeler (%45–55 bandı); yoğuşma, terleme ve küf oluşumunu engeller."
      ],
      ref: "Yapı Biyolojisi (Baubiologie): Sıfır-VOC, kimyasalsız ve higrotermal nem dengeleyen duvar kabuğu, Hasta Bina Sendromu riskini ortadan kaldırır.",
      img: "images/galeri/6bd410_0e6369c9767e45e2b579a5ff97f20b0e~mv2.jpg",
      imgAlt: "Taş su basman ve geniş ahşap çatı strüktürü",
      proofLabel: "Saha Delili · Çizme ve Şapka Kaidesi",
      proofText: "Yerden yükseltilmiş taş temel ve koruyucu saçak detayı, yağmur suyunu duvar yüzeyinden uzaklaştırarak cepheyi nesiller boyu muhafaza eder.",
      linkHref: "dogal-yapilar.html#nefes-alan-yapilar",
      linkText: "Yapı Biyolojisi Esaslarını Oku →"
    },
    {
      id: "ruhsat",
      num: "04",
      shortTitle: "Ruhsat ve Mevzuat",
      zan: "3194 sayılı İmar Kanunu ve yürürlükteki yönetmelikler çerçevesinde tam ruhsatlı, iskânlı ve tapulu mesken inşası.",
      lead: "Türkiye'de 3194 sayılı İmar Kanunu ve ilgili yönetmelikler çerçevesinde toprak, kerpiç, taş ve ahşap yapılar için resmî yapı ruhsatı ve iskân alınması tamamen kanunîdir.",
      points: [
        "Ruhsat alınabilmesi için arsanın imar durumunun konut/yapılaşmaya müsait olması şarttır; malzemenin toprak veya ahşap olması kanunî bir engel teşkil etmez.",
        "SDMIM ana mimarî tasarımı ve teknik esasları belirler; ruhsat safhasındaki statik, mekanik, elektrik projeleri ile belediye veya İl Özel İdaresi takibi ise ekseriyetle inşaatın yapılacağı bölgedeki yerel proje ortakları ve mühendislik bürolarıyla koordinasyon içinde yürütülür.",
        "Ruhsatlı ve iskânlı her yapı gibi elektrik-su abonelikleri, tapu cins tashihi ve sigorta muameleleri eksiksiz yürütülür."
      ],
      ref: "Hukukî Not: Her belediyenin imar notları ve köy yerleşik alan şartları farklılık gösterebilir; bu sebeple işe daima arsa imar tetkiki ile başlanır.",
      img: "images/galeri/6bd410_130d611cdb3044f79b976f2d79a39fc1~mv2.jpg",
      imgAlt: "Topografya ve imar şartlarına uygun arazi etüdü",
      proofLabel: "Mevzuat · Resmî Proje Takibi",
      proofText: "İmar durumundan yapı kullanma izin belgesine (iskân) kadar bütün teknik projelendirme safhaları resmî mevzuat dairesinde yürütülür.",
      linkHref: "#yol-haritasi",
      linkText: "Arsadan İskâna 5 Merhaleyi Gör ↓"
    },
    {
      id: "bakim",
      num: "05",
      shortTitle: "Ustalık, Bakım ve Ömür",
      zan: "Korozyonsuz asırlık yapı ömrü, kendi malzemesiyle kolay yerel onarım ve sahada yetişen ustalık geleneği.",
      lead: "Dünyada 300–500 yılı aşan ve hâlâ içinde yaşanılan binlerce toprak yapı vardır. Toprak duvarın bakımı son derece sade, iktisadî ve yerel imkânlarla yürütülebilir.",
      points: [
        "Betonarme yapılarda donatı korozyonu (paslanma) yapının ömrünü 50–70 yıl ile sınırlar; doğru detaylandırılmış masif toprak ve taş duvarda korozyon riski yoktur.",
        "Dış cephede yıllar içinde oluşabilecek lokal bir aşınma, sentetik kimyasallar gerektirmeden aynı toprak veya kireç harcıyla iz bırakmadan onarılabilir.",
        "SDMIM, şantiye organizasyonu ve danışmanlık modelleriyle yerel ustaları sahada bizzat eğiterek ustalık bilgisini o mahalde kalıcı kılar."
      ],
      ref: "Malzeme ve Sıva Hikmeti: Usulüne uygun örülüp nefes alan kireç veya toprak sıvayla korunan kerpiç tuğla duvarlar ile stabilize toprak sistemler, suya ve yüzey aşınmasına karşı yüksek mukavemet gösterir.",
      img: "images/galeri/6bd410_07be81cbfab5459698f86e4a0e254e23~mv2.jpg",
      imgAlt: "Geleneksel ve çağdaş kerpiç toprak duvar işçiliği",
      proofLabel: "Ustalık · Kolay ve Yerel Bakım",
      proofText: "Kendi toprağından onarılabilen duvarlar, yapıyı dışa bağımlı bakım masraflarından kurtarır ve nesiller arası kalıcılık sağlar.",
      linkHref: "iletisim-contact.html",
      linkText: "Ofisimizle İstişare Et →"
    },
    {
      id: "sure",
      num: "06",
      shortTitle: "İnşa Müddeti",
      zan: "Önceden netleştirilmiş 2B/3B uygulama projeleri ve mevsim planlamasıyla akıcı, disiplinli ve öngörülebilir şantiye takvimi.",
      lead: "Proje ve ruhsat safhası tamamlandıktan sonra, uygun iklim ve şantiye şartlarında bir toprak yapının saha imalatı gayet süratli ve düzenli biçimde ilerler.",
      points: [
        "Planlı biçimde hazırlanan kerpiç tuğla duvar örgüsü ile sıkıştırılmış toprak ve alker uygulamaları, doğru şantiye organizasyonuyla akıcı ve düzenli bir tempoda yükselir.",
        "Kaba yapı hızı klasik sistemlerle rekabet edebilecek seviyededir; takvimi belirleyen asıl unsurlar proje hazırlığı, resmî ruhsat safhası ve mevsimlik hava şartlarıdır.",
        "İnşaata başlamadan önce tüm 2B/3B uygulama projeleri netleştirildiği için şantiyede plansız bekleme ve kırıp dökme yaşanmaz."
      ],
      ref: "Mevsim Planlaması: Toprak duvar imalatının ilkbahar–sonbahar kurak dönemine denk getirilmesi hem hız hem kalite bakımından en sıhhatli takvimdir.",
      img: "images/galeri/6bd410_103c2aa2799d45eeaa342dddeb641d3f~mv2.jpg",
      imgAlt: "SDMIM saha uygulaması ve şantiye disiplini",
      proofLabel: "Planlı Şantiye · Öngörülebilir Takvim",
      proofText: "Ruhsat, temel, duvar ve çatı safhaları baştan takvimlendirilir; mal sahibi her merhaleyi şeffaf biçimde takip eder.",
      linkHref: "#on-teshis",
      linkText: "Arsanız İçin Ön Teşhis Yapın ↓"
    }
  ];

  /* 2. BETONARME VE TOPRAK KIYAS VERİLERİ */
  var COMPARE_MODES = {
    deprem: {
      earthTag: "Sönümleyici · Düşük Katlı",
      concreteTag: "Çerçeve Sistem · Yüksek Rijitlik",
      earthVerdict: "Zemine uygun mühendislik temeli, yatay-düşey hatıl ve çatı kuşaklamasıyla 1–2 katlı kerpiç tuğla veya sıkıştırılmış toprak duvarlar deprem yükünü geniş kesite yayarak sönümler.",
      concreteVerdict: "Betonarme, yüksek katlı yapılar için elzem bir çerçeve sistemidir; uzun vadede işçilik hassasiyeti ve çelik donatı korozyonu sebebiyle periyodik kontrol ve yapı ömrü sınırı taşır.",
      earthMetrics: [
        { label: "Düşük Katlı Kütle Sönümleme", val: 88, text: "Yüksek" },
        { label: "Korozyonsuz Yapı Ömrü", val: 94, text: "Asırlık" }
      ],
      concreteMetrics: [
        { label: "Uygulama ve İşçilik Hassasiyeti", val: 48, text: "Yüksek" },
        { label: "Donatı Ömrü Çerçevesi", val: 55, text: "50–70 Yıl" }
      ],
      earthOverlay: "Yatay yük geniş masif kesitte sönümlenir",
      concreteOverlay: "Yüksek katlı sistemlere uygun çerçeve davranışı"
    },
    isi: {
      earthTag: "Yüksek Termal Kütle",
      concreteTag: "Dış Mantolama Destekli",
      earthVerdict: "40 cm kalınlığındaki kerpiç tuğla veya sıkıştırılmış toprak duvar 10–12 saatlik faz kayması sağlar: gündüz sıcağını dışarıda tutar, gece serinliğini muhafaza eder; kışın ısıyı içeride hapseder.",
      concreteVerdict: "Beton ve tuğla yüksek ısı iletkenliğine sahiptir; mevsimlik konfor dengesi dış cephe yalıtım levhaları (EPS/XPS) ve mekanik iklimlendirme desteğiyle sağlanır.",
      earthMetrics: [
        { label: "Yazın Tabiî Serinlik (Faz Kayması)", val: 92, text: "10–12 Saat" },
        { label: "Kışın Isı Muhafazası", val: 85, text: "Dengeli" }
      ],
      concreteMetrics: [
        { label: "Yazın Tabiî Serinlik", val: 38, text: "İklimlendirme Destekli" },
        { label: "Dış Yalıtım Ömrü", val: 45, text: "10–15 Yıl" }
      ],
      earthOverlay: "Gündüz sıcağı yavaşlar, iç mekân serin kalır",
      concreteOverlay: "Isı dengesi dış yalıtım ve iklimlendirme ile sağlanır"
    },
    nem: {
      earthTag: "Nefes Alan · Sıfır-VOC",
      concreteTag: "Düşük Buhar Geçirimi",
      earthVerdict: "Kil ve kireç esaslı duvarlar iç mekândaki fazla buharı emer, kuru havada geri salar. Sentetik boya ve petrokimya gazı (VOC) barındırmaz.",
      concreteVerdict: "Sentetik mantolama ve akrilik dış cephe kaplamaları buhar geçirgenliğini düşürür; iç mekân nem dengesi düzenli havalandırma veya mekanik sistemlerle korunur.",
      earthMetrics: [
        { label: "İç Hava Temizliği (Sıfır-VOC)", val: 98, text: "Tam Temiz" },
        { label: "Tabiî Nem Dengesi (%45–55)", val: 95, text: "Otomatik" }
      ],
      concreteMetrics: [
        { label: "Buhar Geçirgenliği", val: 28, text: "Düşük" },
        { label: "İç Nem Dengesi", val: 42, text: "Havalandırma Destekli" }
      ],
      earthOverlay: "Buhar dengelenir · Tabiî iç hava kalitesi",
      concreteOverlay: "Nem dengesi için düzenli havalandırma gerekir"
    },
    maliyet: {
      earthTag: "Düşük İşletme Gideri",
      concreteTag: "Periyodik Enerji & Cephe Bakımı",
      earthVerdict: "İlk inşa bedeli nitelikli betonarme ile yakın banttadır; 30 yıllık pencerede enerji tasarrufu ve mantolama yenileme giderinin olmamasıyla belirgin avantaj sunar.",
      concreteVerdict: "İlk kaba yapı alışıldık bir bütçe izlese de 30 yıllık işletme pencerelerinde ısınma-soğutma giderleri ile periyodik cephe mantolama ve boya yenilemeleri toplam maliyete eklenir.",
      earthMetrics: [
        { label: "30 Yıllık Toplam Tasarruf", val: 86, text: "Yüksek" },
        { label: "Cephe Yenileme İhtiyacı", val: 90, text: "Asgari" }
      ],
      concreteMetrics: [
        { label: "30 Yıllık Enerji Randımanı", val: 46, text: "Orta / Düşük" },
        { label: "Cephe & Mantolama Yenileme", val: 40, text: "Periyodik Masraf" }
      ],
      earthOverlay: "İlk yatırım + asgari 30 yıllık işletme yükü",
      concreteOverlay: "İlk yatırım + periyodik enerji ve cephe yenilemeleri"
    }
  };

  /* DOM REFERANSLARI — BÖLÜM 1 */
  var tabsWrap = document.getElementById("hkMythTabs");
  var panelQuote = document.getElementById("hkMythQuote");
  var panelLead = document.getElementById("hkFactLead");
  var panelPoints = document.getElementById("hkFactPoints");
  var panelRef = document.getElementById("hkFactRef");
  var panelImg = document.getElementById("hkProofImg");
  var panelProofLabel = document.getElementById("hkProofLabel");
  var panelProofText = document.getElementById("hkProofText");
  var panelProofLink = document.getElementById("hkProofLink");

  function renderMyth(index) {
    var m = MYTHS[index];
    if (!m) return;

    var btns = tabsWrap.querySelectorAll(".hk-myth-tab");
    btns.forEach(function (b, i) {
      b.classList.toggle("is-active", i === index);
      b.setAttribute("aria-selected", i === index ? "true" : "false");
    });

    panelQuote.textContent = m.zan;
    panelLead.textContent = m.lead;
    panelPoints.innerHTML = m.points
      .map(function (pt) {
        return "<li>" + pt + "</li>";
      })
      .join("");
    panelRef.textContent = m.ref;
    panelImg.src = m.img;
    panelImg.alt = m.imgAlt;
    panelProofLabel.textContent = m.proofLabel;
    panelProofText.textContent = m.proofText;
    panelProofLink.href = m.linkHref;
    panelProofLink.textContent = m.linkText;
  }

  if (tabsWrap) {
    MYTHS.forEach(function (m, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hk-myth-tab" + (idx === 0 ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      btn.innerHTML =
        '<span class="hk-tab-num">' + m.num + '</span>' +
        '<span class="hk-tab-title">' + m.shortTitle + "</span>";
      btn.addEventListener("click", function () {
        renderMyth(idx);
      });
      tabsWrap.appendChild(btn);
    });
    renderMyth(0);
  }

  /* DOM REFERANSLARI — BÖLÜM 2 (KIYAS MOTORU) */
  var cmpBtns = document.querySelectorAll(".hk-cmp-btn");
  var earthTagEl = document.getElementById("hkEarthTag");
  var concTagEl = document.getElementById("hkConcreteTag");
  var earthVerdictEl = document.getElementById("hkEarthVerdict");
  var concVerdictEl = document.getElementById("hkConcreteVerdict");
  var earthMetricsEl = document.getElementById("hkEarthMetrics");
  var concMetricsEl = document.getElementById("hkConcreteMetrics");
  var earthOverlayEl = document.getElementById("hkEarthOverlay");
  var concOverlayEl = document.getElementById("hkConcreteOverlay");

  function renderMetrics(container, list) {
    container.innerHTML = list
      .map(function (item) {
        return (
          '<div class="hk-metric-row">' +
          '<div class="hk-metric-top"><span>' + item.label + "</span><strong>" + item.text + "</strong></div>" +
          '<div class="hk-metric-bar"><div class="hk-metric-fill" style="width:' + item.val + '%"></div></div>' +
          "</div>"
        );
      })
      .join("");
  }

  function renderCompare(key) {
    var d = COMPARE_MODES[key];
    if (!d) return;
    cmpBtns.forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-mode") === key);
    });
    earthTagEl.textContent = d.earthTag;
    concTagEl.textContent = d.concreteTag;
    earthVerdictEl.textContent = d.earthVerdict;
    concVerdictEl.textContent = d.concreteVerdict;
    earthOverlayEl.textContent = d.earthOverlay;
    concOverlayEl.textContent = d.concreteOverlay;
    renderMetrics(earthMetricsEl, d.earthMetrics);
    renderMetrics(concMetricsEl, d.concreteMetrics);
  }

  cmpBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderCompare(btn.getAttribute("data-mode"));
    });
  });
  if (cmpBtns.length) {
    renderCompare("deprem");
  }

  /* DOM REFERANSLARI — BÖLÜM 4 (30 SANİYELİK ÖN TEŞHİS) */
  var selIklim = document.getElementById("diagIklim");
  var selKat = document.getElementById("diagKat");
  var selArsa = document.getElementById("diagArsa");
  var selEndise = document.getElementById("diagEndise");
  var diagTitle = document.getElementById("hkDiagTitle");
  var diagSummary = document.getElementById("hkDiagSummary");
  var diagList = document.getElementById("hkDiagList");
  var diagCostBtn = document.getElementById("hkDiagCostBtn");
  var diagWaBtn = document.getElementById("hkDiagWaBtn");

  function getSelectedText(sel) {
    return sel && sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex].text : "";
  }

  function updateDiagnosis() {
    if (!selIklim) return;
    var iklim = selIklim.value;
    var kat = selKat.value;
    var arsa = selArsa.value;
    var endise = selEndise.value;

    var sistem = "Kerpiç Tuğla (Kireç/Toprak Sıvalı) veya Sıkıştırılmış Toprak + Ahşap Çatı";
    var iklimNot = "Yüksek termal kütle yaz-kış ısı dengesini tabiî biçimde sağlar.";
    if (iklim === "karadeniz") {
      sistem = "Yüksek Taş Su Basman + Geniş Saçaklı Kerpiç Tuğla / Ahşap Hibrit Sistem";
      iklimNot = "Yoğun yağışlı iklimde taş su basman kotu yükseltilir, doğru kireç sıva ve geniş saçak koruması esastır.";
    } else if (iklim === "ege") {
      sistem = "Kalın Kesitli Kerpiç Tuğla veya Sıkıştırılmış Toprak (Rammed Earth) + Taş";
      iklimNot = "Sıcak yaz aylarında 40 cm toprak kütle klimalara lüzum bırakmadan serinlik sunar.";
    } else if (iklim === "dogu") {
      sistem = "Kalın Kesitli Kerpiç Tuğla / Alker + Güneye Yönlendirilmiş Güneş Kurgusu";
      iklimNot = "Sert kış şartlarında kalın masif duvar ve rüzgâr kıran planlama yüksek ısı muhafazası sağlar.";
    }

    var katNot =
      kat === "1"
        ? "Tek katlı nizam; deprem sönümlemesi, ekonomik statik ve bahçe irtibatı açısından en sıhhatli tercihtir."
        : "İki katlı nizamda yatay hatıllar, dengeli kütle dağılımı ve gerekirse ahşap üst kat/taşıyıcı bütünlüğü ile tam emniyet sağlanır.";

    var arsaNot =
      arsa === "imarli"
        ? "İmarlı arsanızda belediye veya İl Özel İdaresi üzerinden doğrudan resmî yapı ruhsatı safhasına geçilebilir."
        : arsa === "koy"
        ? "Köy yerleşik alanı içinde İl Özel İdaresi mevzuatına uygun ruhsatlı proje hazırlığı yapılabilir; ön imar teyidi gerekir."
        : "Arsa temininden önce iklim, yön, eğim ve imar durumu bakımından ofisimizden kısa bir ön tetkik almanız malî sürprizleri önler.";

    var endiseMap = {
      deprem: "Deprem önceliğiniz için zemin etüdüne uygun temel sistemi ve hatıllı yığma/hibrit statik hesap ilk adımdır.",
      maliyet: "Bütçe netliği için Ön Maliyet Hesaplayıcısında 3 çalışma modelimizi (Anahtar Teslim / Organizasyon / Danışmanlık) kıyaslamanız tavsiye edilir.",
      ruhsat: "Ruhsat emniyeti için tasarım esasları SDMIM tarafından belirlenir; belediye veya İl Özel İdaresi ruhsat ve mühendislik projeleri bölgedeki yerel proje ortaklarıyla koordineli biçimde yürütülür.",
      bakim: "Uzun ömür ve asgari bakım için kerpiç tuğla duvarlarda nefes alan doğru kireç/toprak sıva veya stabilize toprak detayları seçilir."
    };

    diagTitle.textContent = sistem;
    diagSummary.textContent = iklimNot;
    diagList.innerHTML =
      "<li>" + katNot + "</li>" +
      "<li>" + arsaNot + "</li>" +
      "<li>" + endiseMap[endise] + "</li>";

    if (diagCostBtn) {
      var siteParam = (iklim === "karadeniz" || iklim === "dogu") ? "&arsa=zorlu" : "";
      diagCostBtn.href = "maliyet.html?kat=" + encodeURIComponent(kat) + siteParam;
    }
    if (diagWaBtn) {
      var waMsg =
        "Merhaba SDMIM, hakikatler.html üzerinden ön değerlendirme yaptım:\n" +
        "• İklim: " + getSelectedText(selIklim) + "\n" +
        "• Kat: " + getSelectedText(selKat) + "\n" +
        "• Arsa: " + getSelectedText(selArsa) + "\n" +
        "• Öncelik: " + getSelectedText(selEndise);
      diagWaBtn.href = "https://wa.me/905530648444?text=" + encodeURIComponent(waMsg);
    }
  }

  [selIklim, selKat, selArsa, selEndise].forEach(function (el) {
    if (el) el.addEventListener("change", updateDiagnosis);
  });
  updateDiagnosis();
})();
