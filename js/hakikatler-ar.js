/* SDMIM — الأسس الهندسية والحقائق (المحرك التفاعلي بالعربية) */
(function () {
  "use strict";

  var MYTHS = [
    {
      id: "seismic",
      num: "01",
      shortTitle: "مقاومة الزلازل",
      zan: "كتلة مصمتة منخفضة الارتفاع، وأساس هندسي وفق فحص التربة، وأحزمة ربط متصلة تمتص طاقة الزلازل وتخمدها.",
      lead: "تمنح البيوت الطينية وبيوت طوب اللبن المصممة هندسياً بارتفاع منخفض ومع أحزمة ربط وأساسات سليمة مستوى عالياً من الأمان الزلزالي.",
      points: [
        "تصمَّم مباني SDMIM بارتفاع منخفض (طابق أو طابقين) فوق أساس هندسي مناسب لدراسة التربة، مع أحزمة ربط أفقية ورأسية لضمان كتلة متجانسة.",
        "جدران طوب اللبن (بالتشابك الصحيح والأحزمة واللياسة المناسبة) والتربة المدكوكة والألكير والأنظمة المدعمة بالخشب تبدي سلوكاً ماصاً للطاقة بدلاً من الكسر الهش.",
        "يخضع كل مشروع لدراسة تربة خاصة بالموقع وحسابات إنشائية هندسية متوافقة مع كود الزلازل المعمول به."
      ],
      ref: "الأساس الفني والقانوني: تطبق اشتراطات المباني الحاملة والتقليدية ضمن كود البناء والزلازل بإشراف هندسي كامل.",
      img: "images/galeri/6bd410_1e70301370fa4f5fbc3db02bdbf95c84~mv2.jpg",
      imgAlt: "تطبيق ميداني لجدران ترابية سميكة متماسكة",
      proofLabel: "دليل ميداني · تماسك الكتلة والأحزمة",
      proofText: "تعمل جدران طوب اللبن أو التربة المدكوكة السميكة مع الأحزمة الأفقية وربط السقف ككتلة واحدة متماسكة.",
      linkHref: "ar-projects.html",
      linkText: "استعرض المشاريع المنفَّذة ←"
    },
    {
      id: "cost",
      num: "02",
      shortTitle: "التكلفة والقيمة",
      zan: "تكلفة إنشاء أولية مقاربة للخرسانة المتقنة، مقابل انخفاض ملموس في تكاليف التشغيل لـ ٣٠ عاماً وقيمة عقارية راسخة.",
      lead: "تقع تكلفة الإنشاء الأولية للبيت الطيني المصمم هندسياً في نطاق مقارب للبيت الخرساني الجيد بنفس مستوى الراحة؛ أما الفارق الحقيقي فيظهر على مدى ٣٠ عاماً من التشغيل.",
      points: [
        "تبقى الميزانية تحت سيطرة المالك بشفافية عبر ثلاثة نماذج عمل: تسليم المفتاح، أو تنظيم الموقع، أو الاستشارة والإشراف.",
        "توفر الكتلة الحرارية العالية انخفاضاً ملموساً في فواتير التبريد صيفاً والتدفئة شتاءً، دون الحاجة لتجديد عزل فوم صناعي كل عقد.",
        "تحافظ البيوت الترابية المرخصة والمصممة معمارياً على قيمة عقارية متميزة تتفوق على المباني التقليدية المتكررة."
      ],
      ref: "حساب شفاف: تتيح حاسبة التكلفة التقديرية من SDMIM معرفة النطاق التقريبي بالدولار الأمريكي (±١٠٪) خلال دقيقة واحدة.",
      img: "images/galeri/6bd410_aaf9ca6500f24a5badf4973e3781e62a~mv2.jpg",
      imgAlt: "نموذج معاصر للعمارة الطينية وطوب اللبن",
      proofLabel: "ميزانية شفافة · البناء والتشغيل",
      proofText: "تعرّف على النطاق التقريبي لتكلفة الهيكل والتشطيب بدقة ووضوح عبر حاسبتنا التقديرية.",
      linkHref: "ar-cost.html",
      linkText: "افتح حاسبة التكلفة ←"
    },
    {
      id: "climate",
      num: "03",
      shortTitle: "الحماية من المطر والمناخ",
      zan: "قاعدة حجرية مرتفعة ورفارف سقف واسعة ولياسة متنفسة تحفظ غلاف الجدار جافاً وصحياً لقرون.",
      lead: "للعمارة الترابية درعان عريقان: قاعدة حجرية مرتفعة (حذاء جيد) ورفرف سقف واسع (قبعة جيدة). المباني التي تراعي هذه القاعدة تبقى جافة ونظيفة ومتينة لقرون.",
      points: [
        "يرفع منسوب القاعدة الحجرية الجدار الترابي عن رطوبة الأرض، بينما توفر طبقات اللياسة الجيرية أو الترابية المتنفسة على جدران طوب اللبن والسطوح المثبتة حماية متينة.",
        "الكتلة المصمتة الخالية من الفراغات في التربة المدكوكة والألكير، إلى جانب اللياسة الجيرية أو الترابية السليمة لجدران طوب اللبن، لا تترك مجالاً لتعشيش الحشرات أو القوارض.",
        "يوازن معدن الطين الرطوبة الداخلية طبيعياً (نحو ٤٥–٥٥٪)، مما يمنع التكثف والعفن."
      ],
      ref: "بيولوجيا البناء (Baubiologie): جدران متنفسة خالية من المركبات العضوية المتطايرة (VOC) والمواد الكيميائية تقي من متلازمة المباني المريضة.",
      img: "images/galeri/6bd410_0e6369c9767e45e2b579a5ff97f20b0e~mv2.jpg",
      imgAlt: "قاعدة حجرية مرتفعة وسقف خشبي واسع الرفرف",
      proofLabel: "دليل ميداني · قاعدة الحذاء والقبعة",
      proofText: "تبعد القاعدة الحجرية والرفارف الواسعة مياه الأمطار عن الواجهة، فتحفظ الجدار لأجيال متعاقبة.",
      linkHref: "ar-projects.html",
      linkText: "شاهد مشاريع العمارة الطبيعية ←"
    },
    {
      id: "permits",
      num: "04",
      shortTitle: "التراخيص والأنظمة",
      zan: "بناء مساكن مرخصة رسمياً ومعتمدة بإذن السكن والتسجيل العقاري وفق الأنظمة العمرانية والإنشائية النافذة.",
      lead: "الحصول على رخصة بناء رسمية وإذن سكن لبيوت طوب اللبن والتربة والحجر والخشب أمر قانوني بالكامل متى كانت الأرض صالحة للبناء والمشروع مطابقاً للأنظمة.",
      points: [
        "الشرط الأساسي للترخيص هو الصفة التنظيمية للأرض؛ أما البناء بطوب اللبن أو التربة أو الخشب فلا يشكّل عائقاً قانونياً.",
        "يضع مكتب SDMIM التصميم المعماري الرئيسي والأسس الفنية، بينما تُستكمل مخططات الإنشاءات والكهرباء والميكانيك ومعاملات الترخيص البلدية غالباً بالتنسيق مع مكاتب هندسية شريكة محلية في منطقة المشروع.",
        "بعد الحصول على الرخصة وإذن السكن، تُستكمل اشتراكات الكهرباء والماء والتسجيل العقاري والتأمين كأي مبنى نظامي."
      ],
      ref: "ملاحظة تنظيمية: تختلف اشتراطات البلديات والمناطق الريفية من منطقة لأخرى، ولذلك يبدأ كل مشروع بمراجعة التنظيم العمراني للأرض.",
      img: "images/galeri/6bd410_130d611cdb3044f79b976f2d79a39fc1~mv2.jpg",
      imgAlt: "دراسة طبوغرافية وتنظيمية لموقع الأرض",
      proofLabel: "الامتثال · تنسيق التراخيص الرسمية",
      proofText: "من التحقق التنظيمي وحتى إذن السكن، تُدار جميع المراحل الفنية بالتنسيق المنهجي مع الشركاء المحليين.",
      linkHref: "#roadmap",
      linkText: "اطلع على المراحل الخمس حتى السكن ↓"
    },
    {
      id: "longevity",
      num: "05",
      shortTitle: "الحرفية والصيانة والعمر",
      zan: "عمر إنشائي ممتد لقرون بلا صدأ حديد، وترميم محلي يسير من المادة نفسها مع ترسيخ الخبرة الحرفية في الموقع.",
      lead: "توجد آلاف المباني الترابية المأهولة حول العالم يتجاوز عمرها ٣٠٠ إلى ٥٠٠ عام. وصيانة الجدار الترابي بسيطة واقتصادية ومحلية للغاية.",
      points: [
        "يواجه البناء الخرساني صدأ حديد التسليح الذي يحد عمره بـ ٥٠–٧٠ عاماً؛ بينما لا تتعرض الجدران الترابية والحجرية المصممة جيداً لخطر الصدأ.",
        "يمكن ترميم أي تآكل سطحي موضعي عبر السنين بسهولة بمونة التربة أو الجير نفسها دون مواد كيميائية صناعية.",
        "يقوم SDMIM عبر نماذج تنظيم الموقع والاستشارة بتدريب الحرفيين المحليين في الموقع نفسه لترسيخ الخبرة محلياً."
      ],
      ref: "حكمة المادة واللياسة: جدران طوب اللبن المبنية بالأصول والمحمية بلياسة جيرية أو ترابية متنفسة، إلى جانب الأنظمة المثبتة، توفر مقاومة عالية للعوامل الجوية.",
      img: "images/galeri/6bd410_07be81cbfab5459698f86e4a0e254e23~mv2.jpg",
      imgAlt: "حرفية بناء جدران طوب اللبن والعمارة الترابية",
      proofLabel: "الحرفية · صيانة محلية ميسّرة",
      proofText: "الجدران القابلة للترميم من تربتها وجيرها المحلي تغني عن تكاليف الصيانة الخارجية وتدوم عبر الأجيال.",
      linkHref: "ar-contact.html",
      linkText: "استشر مكتبنا ←"
    },
    {
      id: "pace",
      num: "06",
      shortTitle: "سرعة التنفيذ",
      zan: "مخططات تنفيذية محسومة مسبقاً وتخطيط موسمي منضبط يحققان جدولاً زمنياً سلساً وقابلاً للتوقع في الموقع.",
      lead: "بعد استكمال التصميم المعماري والتراخيص الرسمية، يسير تنفيذ البيت الترابي في الموقع بوتيرة سريعة ومنظمة متى توافرت الظروف المناخية والتنظيمية المناسبة.",
      points: [
        "ترتفع جدران طوب اللبن المخطط لها جيداً، وكذلك تطبيقات التربة المدكوكة والألكير، بإيقاع منظم وسلس عند حسن إدارة الموقع.",
        "تنافس سرعة الهيكل الأنظمة التقليدية؛ أما العوامل المحددة للجدول الزمني فهي جاهزية المخططات، وإجراءات الترخيص، وحالة الطقس الموسمية.",
        "حسم التفاصيل ثنائية وثلاثية الأبعاد قبل بدء العمل يمنع التوقفات غير المخطط لها وأعمال التكسير والتعديل."
      ],
      ref: "التخطيط الموسمي: مواءمة بناء الجدران الترابية مع المواسم الجافة (الربيع حتى الخريف) يحقق أفضل سرعة وجودة تنفيذ.",
      img: "images/galeri/6bd410_103c2aa2799d45eeaa342dddeb641d3f~mv2.jpg",
      imgAlt: "انضباط العمل الميداني في مشاريع SDMIM",
      proofLabel: "موقع منظم · تنفيذ سلس",
      proofText: "تُرتَّب مراحل الأساس والجدران والسقف مسبقاً ليتابع المالك كل خطوة بوضوح تام.",
      linkHref: "#precheck",
      linkText: "جرّب التقييم الأولي في ٣٠ ثانية ↓"
    }
  ];

  var COMPARE_MODES = {
    seismic: {
      earthTag: "ماص للطاقة · منخفض الارتفاع",
      concreteTag: "نظام هيكلي · صلابة عالية",
      earthVerdict: "مع أساس هندسي مناسب لدراسة التربة وأحزمة ربط أفقية ورأسية وربط للسقف، توزع جدران طوب اللبن أو التربة المدكوكة أحمال الزلازل وتمتصها بكتلة واسعة.",
      concreteVerdict: "الخرسانة المسلحة نظام هيكلي أساسي للمباني المتعددة الطوابق، وتقترن على المدى الطويل بحساسية عالية لجودة التنفيذ وبعمر افتراضي مرتبط بصدأ حديد التسليح.",
      earthMetrics: [
        { label: "تخميد الكتلة للمباني المنخفضة", val: 88, text: "مرتفع" },
        { label: "عمر إنشائي بلا صدأ حديد", val: 94, text: "ممتد لقرون" }
      ],
      concreteMetrics: [
        { label: "حساسية التنفيذ والمصنعية", val: 48, text: "مرتفعة" },
        { label: "أفق العمر الافتراضي للتسليح", val: 55, text: "٥٠–٧٠ عاماً" }
      ],
      earthOverlay: "تتوزع الأحمال الأفقية عبر مقطع مصمت عريض",
      concreteOverlay: "سلوك هيكلي ملائم للأبنية المرتفعة"
    },
    thermal: {
      earthTag: "كتلة حرارية عالية",
      concreteTag: "مدعوم بعزل خارجي",
      earthVerdict: "يوفر جدار طوب اللبن أو التربة المدكوكة بسمك ٤٠ سم إزاحة حرارية ١٠–١٢ ساعة: يحفظ برودة الداخل صيفاً ويحتفظ بالدفء شتاءً.",
      concreteVerdict: "ينقل الخرسان والطوب المفرغ الحرارة بسرعة، ويتحقق التوازن الحراري عبر ألواح العزل الخارجي (EPS/XPS) وأنظمة التكييف الميكانيكي.",
      earthMetrics: [
        { label: "البرودة الطبيعية صيفاً", val: 92, text: "١٠–١٢ ساعة" },
        { label: "الاحتفاظ بالحرارة شتاءً", val: 85, text: "متوازن" }
      ],
      concreteMetrics: [
        { label: "البرودة الطبيعية صيفاً", val: 38, text: "مدعوم بالتكييف" },
        { label: "عمر العزل الخارجي", val: 45, text: "١٠–١٥ عاماً" }
      ],
      earthOverlay: "تتباطأ حرارة النهار ويبقى الداخل لطيفاً",
      concreteOverlay: "يتحقق التوازن عبر العزل الخارجي والتكييف"
    },
    indoor: {
      earthTag: "متنفس · خالٍ من VOC",
      concreteTag: "نفاذية بخار منخفضة",
      earthVerdict: "تمتص الجدران الطينية والجيرية الرطوبة الزائدة وتعيد إطلاقها عند الجفاف، دون دهانات صناعية أو انبعاثات كيميائية.",
      concreteVerdict: "تقلل طبقات العزل الصناعي والدهانات الأكريليكية من نفاذية البخار، فيُحافظ على توازن الرطوبة الداخلية عبر التهوية المنتظمة أو الأنظمة الميكانيكية.",
      earthMetrics: [
        { label: "نقاء الهواء الداخلي (Zero-VOC)", val: 98, text: "نقي تماماً" },
        { label: "توازن الرطوبة التلقائي", val: 95, text: "ذاتي" }
      ],
      concreteMetrics: [
        { label: "نفاذية البخار", val: 28, text: "منخفضة" },
        { label: "توازن الرطوبة الداخلية", val: 42, text: "بدعم التهوية" }
      ],
      earthOverlay: "يتوازن البخار طبيعياً · جودة هواء داخلي صحية",
      concreteOverlay: "يتطلب تهوية منتظمة لموازنة الرطوبة"
    },
    lifecycle: {
      earthTag: "تكلفة تشغيل منخفضة",
      concreteTag: "طاقة وصيانة دورية",
      earthVerdict: "التكلفة الأولية مقاربة للبناء الخرساني المتقن، بينما يحقق وفر الطاقة على مدى ٣٠ عاماً وعدم الحاجة لتجديد العزل ميزة واضحة.",
      concreteVerdict: "تتبع التكلفة الأولية المألوفة مصاريف تكييف وتدفئة مستمرة وتجديد دوري للواجهات والعزل على مدى ٣٠ عاماً.",
      earthMetrics: [
        { label: "الوفر التشغيلي لـ ٣٠ عاماً", val: 86, text: "مرتفع" },
        { label: "عبء تجديد الواجهة", val: 90, text: "في حده الأدنى" }
      ],
      concreteMetrics: [
        { label: "كفاءة الطاقة لـ ٣٠ عاماً", val: 46, text: "متوسطة / منخفضة" },
        { label: "تجديد العزل والدهان", val: 40, text: "نفقة دورية" }
      ],
      earthOverlay: "استثمار أولي + عبء تشغيلي أدنى لـ ٣٠ عاماً",
      concreteOverlay: "استثمار أولي + طاقة وتجديد واجهات دوري"
    }
  };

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
    tabsWrap.querySelectorAll(".hk-myth-tab").forEach(function (b, i) {
      b.classList.toggle("is-active", i === index);
      b.setAttribute("aria-selected", i === index ? "true" : "false");
    });
    panelQuote.textContent = m.zan;
    panelLead.textContent = m.lead;
    panelPoints.innerHTML = m.points.map(function (pt) { return "<li>" + pt + "</li>"; }).join("");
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
      btn.innerHTML = '<span class="hk-tab-num">' + m.num + '</span><span class="hk-tab-title">' + m.shortTitle + "</span>";
      btn.addEventListener("click", function () { renderMyth(idx); });
      tabsWrap.appendChild(btn);
    });
    renderMyth(0);
  }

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
    container.innerHTML = list.map(function (item) {
      return '<div class="hk-metric-row"><div class="hk-metric-top"><span>' + item.label + "</span><strong>" + item.text + '</strong></div><div class="hk-metric-bar"><div class="hk-metric-fill" style="width:' + item.val + '%"></div></div></div>';
    }).join("");
  }

  function renderCompare(key) {
    var d = COMPARE_MODES[key];
    if (!d) return;
    cmpBtns.forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-mode") === key); });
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
    btn.addEventListener("click", function () { renderCompare(btn.getAttribute("data-mode")); });
  });
  if (cmpBtns.length) renderCompare("seismic");

  var selClimate = document.getElementById("diagIklim");
  var selStories = document.getElementById("diagKat");
  var selPlot = document.getElementById("diagArsa");
  var selConcern = document.getElementById("diagEndise");
  var diagTitle = document.getElementById("hkDiagTitle");
  var diagSummary = document.getElementById("hkDiagSummary");
  var diagList = document.getElementById("hkDiagList");
  var diagCostBtn = document.getElementById("hkDiagCostBtn");
  var diagWaBtn = document.getElementById("hkDiagWaBtn");

  function getSelectedText(sel) {
    return sel && sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex].text : "";
  }

  function updateDiagnosis() {
    if (!selClimate) return;
    var iklim = selClimate.value;
    var kat = selStories.value;
    var arsa = selPlot.value;
    var endise = selConcern.value;

    var sistem = "طوب اللبن (بلياسة جيرية/ترابية) أو التربة المدكوكة + سقف خشبي";
    var iklimNot = "توفر الكتلة الحرارية العالية توازناً طبيعياً بين حرارة الصيف وبرودة الشتاء.";
    if (iklim === "rainy") {
      sistem = "قاعدة حجرية مرتفعة + طوب لبن/خشب برفارف واسعة";
      iklimNot = "في المناخات الغزيرة الأمطار يُعتمد على قاعدة حجرية مرتفعة ولياسة جيرية متنفسة ورفارف واسعة.";
    } else if (iklim === "hot") {
      sistem = "طوب لبن سميك أو تربة مدكوكة + حجر طبيعي";
      iklimNot = "في المناخات الحارة يمنح الجدار الترابي بسمك ٤٠ سم برودة طبيعية نهاراً دون تكييف مكثف.";
    } else if (iklim === "cold") {
      sistem = "طوب لبن سميك / ألكير + توجيه شمسي جنوبي";
      iklimNot = "في الشتاء البارد يعظم الجدار السميك والتخطيط الواقي من الرياح حفظ الحرارة.";
    }

    var katNot = kat === "1"
      ? "الطابق الواحد هو الخيار الأمثل لتخميد الزلازل والاقتصاد الإنشائي والاتصال المباشر بالحديقة."
      : "في الطابقين تتحقق السلامة الكاملة عبر الأحزمة الأفقية وتوازن الكتلة والتكامل الخشبي عند اللزوم.";

    var arsaNot = arsa === "zoned"
      ? "مع وجود أرض منظَّمة يمكن البدء مباشرة بالتصميم المعماري وتنسيق التراخيص المحلية."
      : arsa === "rural"
      ? "الأراضي الريفية تتطلب تحققاً تنظيمياً مسبقاً لدى الجهات المحلية قبل التصميم."
      : "يقيك فحص مبدئي للتوجيه والميل والتنظيم قبل شراء الأرض من المفاجآت المكلفة.";

    var endiseMap = {
      seismic: "لأولوية الزلازل نبدأ بأساس هندسي مناسب لدراسة التربة وحساب إنشائي للأحزمة والكتلة.",
      cost: "قارن بين نماذج العمل الثلاثة (تسليم المفتاح / تنظيم الموقع / الاستشارة) في حاسبة التكلفة.",
      permits: "يتولى SDMIM التصميم المعماري بينما تُنسَّق مخططات الترخيص والإنشاءات مع مكاتب شريكة محلية.",
      care: "تضمن اللياسة الجيرية أو الترابية السليمة على طوب اللبن أو الأسطح المثبتة صيانة في حدها الأدنى."
    };

    diagTitle.textContent = sistem;
    diagSummary.textContent = iklimNot;
    diagList.innerHTML = "<li>" + katNot + "</li><li>" + arsaNot + "</li><li>" + endiseMap[endise] + "</li>";

    if (diagCostBtn) {
      var siteParam = (iklim === "rainy" || iklim === "cold") ? "&arsa=zorlu" : "";
      diagCostBtn.href = "ar-cost.html?kat=" + encodeURIComponent(kat) + siteParam;
    }
    if (diagWaBtn) {
      var waMsg =
        "السلام عليكم SDMIM، أجريت التقييم الأولي عبر صفحة ar-facts.html:\n" +
        "• المناخ: " + getSelectedText(selClimate) + "\n" +
        "• الطوابق: " + getSelectedText(selStories) + "\n" +
        "• حالة الأرض: " + getSelectedText(selPlot) + "\n" +
        "• الأولوية: " + getSelectedText(selConcern);
      diagWaBtn.href = "https://wa.me/905530648444?text=" + encodeURIComponent(waMsg);
    }
  }

  [selClimate, selStories, selPlot, selConcern].forEach(function (el) {
    if (el) el.addEventListener("change", updateDiagnosis);
  });
  updateDiagnosis();
})();
