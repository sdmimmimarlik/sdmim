/* SDMIM — Technical Principles & Facts (English Interactive Engine) */
(function () {
  "use strict";

  var MYTHS = [
    {
      id: "seismic",
      num: "01",
      shortTitle: "Seismic Safety",
      zan: "Low-rise solid mass, soil-studied engineered foundations, and continuous ring beams designed to dissipate seismic energy.",
      lead: "Engineered earthen and adobe structures built in low-rise configurations with continuous ring beams and proper foundations deliver cohesive, high seismic safety.",
      points: [
        "SDMIM structures are designed in low-rise configurations (1 or 2 stories) on an engineered foundation suited to the soil study, tied with horizontal and vertical ring beams for homogeneous mass behavior.",
        "Adobe brick masonry (with proper bonding, ring beams, and plastering), rammed earth, alker, and timber-assisted systems exhibit cohesive energy-dissipating behavior rather than brittle fracture.",
        "Every project undergoes site-specific soil investigation and structural engineering calculations in compliance with current seismic building codes."
      ],
      ref: "Technical & Regulatory Basis: Seismic masonry and traditional structure provisions under national building codes, applied with engineering calculations and professional supervision.",
      img: "images/galeri/6bd410_1e70301370fa4f5fbc3db02bdbf95c84~mv2.jpg",
      imgAlt: "Massive earthen wall construction with structural continuity",
      proofLabel: "Field Evidence · Mass & Ring-Beam Unity",
      proofText: "Thick, properly built adobe brick or rammed earth walls work as a single unified structure together with horizontal ring beams and roof bracing.",
      linkHref: "projects.html",
      linkText: "Explore Built Projects →"
    },
    {
      id: "cost",
      num: "02",
      shortTitle: "Cost & Value",
      zan: "Initial investment comparable to quality reinforced concrete, paired with low 30-year operating costs and enduring real estate value.",
      lead: "The initial construction cost of an engineered earthen house sits in a comparable band to a well-built reinforced concrete home of equal comfort; the decisive advantage unfolds over 30 years of operation and value retention.",
      points: [
        "Initial budgets remain transparently under the owner's control across our three delivery models (Turnkey, Site Organization, or Consultancy).",
        "High thermal mass significantly lowers summer cooling and winter heating loads, with no synthetic facade foam requiring replacement every decade.",
        "Properly designed, fully permitted earthen homes distinguish themselves from generic concrete stock and preserve long-term real estate value."
      ],
      ref: "Transparent Estimation: Use the SDMIM Cost Estimator to view an immediate ±10% USD budget range based on floor area, stories, and finish tier.",
      img: "images/galeri/6bd410_aaf9ca6500f24a5badf4973e3781e62a~mv2.jpg",
      imgAlt: "Contemporary adobe and earthen architecture example",
      proofLabel: "Transparent Budget · Build & Lifecycle",
      proofText: "Estimate your approximate shell and finishing budget in one minute with our transparent USD-based calculator.",
      linkHref: "cost.html",
      linkText: "Open Cost Estimator →"
    },
    {
      id: "climate",
      num: "03",
      shortTitle: "Rain & Climate Protection",
      zan: "Elevated stone plinths, generous roof overhangs, and breathable plaster layers that keep wall envelopes dry and healthy for centuries.",
      lead: "Earthen architecture relies on two timeless shields: a raised stone plinth ('good boots') and generous roof overhangs ('a good hat'). Structures respecting this rule remain dry, clean, and sound for centuries.",
      points: [
        "The stone plinth lifts the earthen wall clear of ground moisture; breathable lime or earthen plaster layers on adobe brick walls and stabilized surfaces on rammed earth/alker form a durable protective skin.",
        "The dense, void-free mass of rammed earth and alker walls—alongside properly applied lime or earth plaster on adobe brick walls—leaves no cavities for pests or rodents.",
        "Clay minerals naturally regulate indoor humidity (around 45–55% RH), preventing condensation, dampness, and mold growth."
      ],
      ref: "Building Biology (Baubiologie): Zero-VOC, chemical-free, hygrothermal wall envelopes eliminate Sick Building Syndrome risks.",
      img: "images/galeri/6bd410_0e6369c9767e45e2b579a5ff97f20b0e~mv2.jpg",
      imgAlt: "Raised stone plinth and generous timber roof overhang",
      proofLabel: "Field Evidence · Boots & Hat Principle",
      proofText: "Elevated stone foundations and protective eaves shed rainwater away from the facade, preserving the wall across generations.",
      linkHref: "projects.html",
      linkText: "View Natural Architecture Projects →"
    },
    {
      id: "permits",
      num: "04",
      shortTitle: "Permits & Codes",
      zan: "Fully permitted, code-compliant, and title-registered residences executed in accordance with zoning and structural regulations.",
      lead: "Building fully permitted earthen, adobe, stone, and timber residences is completely lawful when designed in accordance with zoning and structural codes.",
      points: [
        "Permitting depends on the plot's legal zoning status for construction; building with adobe brick, earth, or timber is not a legal obstacle.",
        "SDMIM establishes the core architectural design and technical principles; local structural, mechanical, electrical, and municipal permit documentation is generally coordinated with local partner architects and engineering offices in the project region.",
        "Once permitted and granted occupancy, utility connections, title deed registration, and property insurance proceed just like any conventional building."
      ],
      ref: "Regulatory Note: Local municipal notes and rural settlement regulations vary by jurisdiction; every project therefore begins with a zoning review.",
      img: "images/galeri/6bd410_130d611cdb3044f79b976f2d79a39fc1~mv2.jpg",
      imgAlt: "Site topography and zoning assessment",
      proofLabel: "Compliance · Coordinated Permitting",
      proofText: "From zoning verification to occupancy approval, technical documentation is coordinated systematically with local partners.",
      linkHref: "#roadmap",
      linkText: "See the 5 Stages from Plot to Occupancy ↓"
    },
    {
      id: "longevity",
      num: "05",
      shortTitle: "Craft, Care & Lifespan",
      zan: "Corrosion-free multi-century structural lifespan, simple local maintenance with matching earth or lime, and on-site craftsmanship.",
      lead: "Thousands of inhabited earthen buildings around the world exceed 300 to 500 years in age. Maintaining an earthen wall is remarkably simple, economical, and local.",
      points: [
        "Reinforced concrete buildings face steel rebar corrosion that limits service life to 50–70 years; properly detailed earthen and stone walls suffer no rebar corrosion.",
        "Localized surface wear over the years can be seamlessly repaired with matching earth or lime mortar—without synthetic chemicals.",
        "Through site organization and consultancy models, SDMIM trains local craftsmen directly on site, rooting the craft locally."
      ],
      ref: "Material & Plaster Craft: Properly laid adobe brick walls protected with breathable lime or earth plaster, alongside stabilized earth systems, deliver high resistance against weather and surface wear.",
      img: "images/galeri/6bd410_07be81cbfab5459698f86e4a0e254e23~mv2.jpg",
      imgAlt: "Traditional and contemporary adobe masonry craftsmanship",
      proofLabel: "Craftsmanship · Simple Local Maintenance",
      proofText: "Walls repairable with their own local earth and lime eliminate costly external facade dependencies and endure across generations.",
      linkHref: "contact.html",
      linkText: "Consult Our Office →"
    },
    {
      id: "pace",
      num: "06",
      shortTitle: "Construction Pace",
      zan: "Pre-resolved 2D/3D execution drawings and seasonal scheduling for a fluid, disciplined, and predictable site timeline.",
      lead: "Once architectural design and permits are finalized, on-site construction of an earthen home progresses swiftly and smoothly under proper seasonal and site conditions.",
      points: [
        "Well-scheduled adobe brick masonry as well as rammed earth and alker construction rise at a steady, fluid pace under disciplined site organization.",
        "Shell construction speed compares competitively with conventional systems; the real schedule drivers are design readiness, municipal permitting, and seasonal weather.",
        "Because 2D/3D architectural details are resolved prior to breaking ground, unplanned site delays and rework are avoided."
      ],
      ref: "Seasonal Planning: Aligning earthen wall construction with the dry spring–autumn window yields the best pace and finish quality.",
      img: "images/galeri/6bd410_103c2aa2799d45eeaa342dddeb641d3f~mv2.jpg",
      imgAlt: "SDMIM on-site construction discipline",
      proofLabel: "Disciplined Site · Swift Execution",
      proofText: "Foundation, wall, and roof stages are sequenced upfront so the owner tracks every phase with complete clarity.",
      linkHref: "#precheck",
      linkText: "Run the 30-Second Plot Pre-Check ↓"
    }
  ];

  var COMPARE_MODES = {
    seismic: {
      earthTag: "Energy-Dissipating · Low-Rise",
      concreteTag: "Frame System · High Rigidity",
      earthVerdict: "With an engineered foundation suited to the soil study, ring beams, and roof bracing, 1–2 story adobe brick or rammed earth walls distribute and dampen seismic loads across a wide section.",
      concreteVerdict: "Reinforced concrete is essential for multi-story frame structures; over long lifespans, it carries high workmanship sensitivity and a service-life horizon governed by steel rebar corrosion.",
      earthMetrics: [
        { label: "Low-Rise Mass Damping", val: 88, text: "High" },
        { label: "Corrosion-Free Structural Lifespan", val: 94, text: "Centuries" }
      ],
      concreteMetrics: [
        { label: "Workmanship Sensitivity", val: 48, text: "High" },
        { label: "Rebar Service-Life Horizon", val: 55, text: "50–70 Years" }
      ],
      earthOverlay: "Lateral loads dissipate across a wide solid section",
      concreteOverlay: "Frame-system behavior suited to multi-story towers"
    },
    thermal: {
      earthTag: "High Thermal Mass",
      concreteTag: "External Insulation Assisted",
      earthVerdict: "A 40 cm adobe brick or rammed earth wall provides a 10–12 hour thermal phase shift: keeping daytime heat out, retaining night coolness, and storing winter warmth.",
      concreteVerdict: "Concrete and hollow brick conduct heat rapidly; seasonal indoor comfort is maintained through external EPS/XPS insulation boards and mechanical HVAC systems.",
      earthMetrics: [
        { label: "Natural Summer Coolness (Phase Shift)", val: 92, text: "10–12 Hours" },
        { label: "Winter Heat Retention", val: 85, text: "Balanced" }
      ],
      concreteMetrics: [
        { label: "Natural Summer Coolness", val: 38, text: "HVAC Assisted" },
        { label: "External Insulation Lifespan", val: 45, text: "10–15 Years" }
      ],
      earthOverlay: "Daytime heat slows down; interiors stay naturally cool",
      concreteOverlay: "Thermal balance maintained via external foam & HVAC"
    },
    indoor: {
      earthTag: "Breathable · Zero-VOC",
      concreteTag: "Low Vapor Permeability",
      earthVerdict: "Clay and lime-based walls absorb excess indoor vapor and release it when dry, with zero petrochemical paints or VOC off-gassing.",
      concreteVerdict: "Synthetic facade insulation and acrylic coatings reduce vapor diffusion; indoor humidity balance is maintained through regular ventilation or mechanical air handling.",
      earthMetrics: [
        { label: "Indoor Air Purity (Zero-VOC)", val: 98, text: "Pure" },
        { label: "Passive Humidity Balance (45–55%)", val: 95, text: "Self-Regulating" }
      ],
      concreteMetrics: [
        { label: "Vapor Permeability", val: 28, text: "Low" },
        { label: "Indoor Humidity Balance", val: 42, text: "Ventilation Assisted" }
      ],
      earthOverlay: "Vapor balances naturally · Healthy indoor air quality",
      concreteOverlay: "Regular ventilation needed to balance indoor humidity"
    },
    lifecycle: {
      earthTag: "Low Operating Cost",
      concreteTag: "Periodic Energy & Facade Care",
      earthVerdict: "Initial build cost is comparable to quality concrete construction, while 30-year energy savings and zero foam-replacement bills create a clear lifecycle advantage.",
      concreteVerdict: "A familiar upfront shell budget is accompanied over 30 years by ongoing HVAC energy costs and periodic facade insulation and paint renewals.",
      earthMetrics: [
        { label: "30-Year Operating Savings", val: 86, text: "High" },
        { label: "Facade Renewal Burden", val: 90, text: "Minimal" }
      ],
      concreteMetrics: [
        { label: "30-Year Energy Efficiency", val: 46, text: "Moderate / Low" },
        { label: "Facade & Foam Renewal", val: 40, text: "Periodic Expense" }
      ],
      earthOverlay: "Initial build + minimal 30-year operating burden",
      concreteOverlay: "Initial build + periodic energy & facade renewals"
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

    var sistem = "Adobe Brick (Lime/Earth Plastered) or Rammed Earth + Timber Roof";
    var iklimNot = "High thermal mass balances summer and winter temperatures passively.";
    if (iklim === "rainy") {
      sistem = "High Stone Plinth + Wide-Eave Adobe Brick / Timber Hybrid";
      iklimNot = "In high-rainfall climates, an elevated stone plinth, breathable lime plaster, and wide eaves are essential.";
    } else if (iklim === "hot") {
      sistem = "Thick Adobe Brick or Rammed Earth + Natural Stone";
      iklimNot = "In hot climates, a 40 cm earthen wall delivers passive daytime coolness without heavy air conditioning.";
    } else if (iklim === "cold") {
      sistem = "Thick Adobe Brick / Alker + South-Oriented Passive Solar Layout";
      iklimNot = "In cold winters, thick solid masonry and wind-sheltered orientation maximize heat retention.";
    }

    var katNot = kat === "1"
      ? "A single-story layout is ideal for seismic damping, economical structure, and direct garden connection."
      : "A two-story layout achieves full structural safety with ring beams, balanced mass, and timber/hybrid integration where appropriate.";

    var arsaNot = arsa === "zoned"
      ? "With a zoned plot, architectural design and coordinated local permitting can begin directly."
      : arsa === "rural"
      ? "Rural or village-settlement plots require an upfront local zoning verification before design."
      : "A brief pre-purchase review of orientation, slope, and zoning helps prevent costly surprises.";

    var endiseMap = {
      seismic: "For seismic priority, a soil-study-based engineered foundation and ring-beam masonry/hybrid calculation come first.",
      cost: "Use our Cost Estimator to compare all three delivery models (Turnkey, Site Organization, Consultancy).",
      permits: "SDMIM leads architectural design while local municipal and engineering permit drawings are coordinated with regional partner offices.",
      care: "Breathable lime/earth plasters on adobe brick walls or stabilized earth finishes ensure minimal long-term upkeep."
    };

    diagTitle.textContent = sistem;
    diagSummary.textContent = iklimNot;
    diagList.innerHTML = "<li>" + katNot + "</li><li>" + arsaNot + "</li><li>" + endiseMap[endise] + "</li>";

    if (diagCostBtn) {
      var siteParam = (iklim === "rainy" || iklim === "cold") ? "&arsa=zorlu" : "";
      diagCostBtn.href = "cost.html?kat=" + encodeURIComponent(kat) + siteParam;
    }
    if (diagWaBtn) {
      var waMsg =
        "Hello SDMIM, I completed the quick pre-assessment on facts.html:\n" +
        "• Climate: " + getSelectedText(selClimate) + "\n" +
        "• Stories: " + getSelectedText(selStories) + "\n" +
        "• Plot Status: " + getSelectedText(selPlot) + "\n" +
        "• Primary Priority: " + getSelectedText(selConcern);
      diagWaBtn.href = "https://wa.me/905530648444?text=" + encodeURIComponent(waMsg);
    }
  }

  [selClimate, selStories, selPlot, selConcern].forEach(function (el) {
    if (el) el.addEventListener("change", updateDiagnosis);
  });
  updateDiagnosis();
})();
