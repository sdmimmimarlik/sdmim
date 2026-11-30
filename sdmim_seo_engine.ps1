# SDMIM Semantik SEO, GEO ve Zengin Sonuçlar (FAQ & Video & Local) Optimizasyon Motoru
# Dr. Mimar Serkan Duman | SDMIM & ZISOFA

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$siteRoot = "C:\Users\CASPER\Desktop\sdmim-exact"
$baseUrl = "https://sdmim.com"
$globalKeywords = "Dr. Mimar Serkan Duman, SDMIM, kerpiç, kerpiç ev, toprak mimari, toprak ev, doğal yapılar, doğal ev, sıkıştırılmış toprak, rammed earth, alker, saman ev, masif ahşap, biyofilik mimari, ekolojik mimarlık, sürdürülebilir mimarlık, toprak villa, earthen architecture, contemporary adobe architecture, pisé, doğal yapı rehberi, ZISOFA, İMC imece mesken, Hassan Fathy, Hasan Fethi, Abdel-Wahed El-Wakil, Abdülvahid el-Vekil, Turgut Cansever"

$founderBlock = @'
    {
      "@type": "Person",
      "@id": "https://sdmim.com/#founder",
      "name": "Dr. Mimar Serkan Duman",
      "jobTitle": "Mimar & Akademisyen",
      "honorificPrefix": "Dr. Mimar",
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "Yıldız Teknik Üniversitesi",
        "department": "Mimarlık Tarihi ve Kuramı Anabilim Dalı"
      },
      "hasCredential": [
        "YTÜ Mimarlık Tarihi ve Kuramı Doktora",
        "Telif Kitap Müellifi (Doğu-Batı Ayrımında; Aslında Mimarlık Şehircilik ve Sanat)"
      ],
      "knowsAbout": [
        "Rammed Earth",
        "Sıkıştırılmış Toprak",
        "Kerpiç Yapı ve Kerpiç Ev",
        "Toprak Mimari",
        "Doğal Yapılar",
        "Doğal Ev Tasarımı",
        "Alker (Alçı-Kireç-Toprak)",
        "Biyofilik Mimari",
        "Earthen Architecture",
        "Adobe Construction",
        "Masif Ahşap Yapılar",
        "Saman Balyası Evler",
        "Geleneksel Malzeme Statiği",
        "Depreme Dayanıklı Toprak Yapılar",
        "Mimarlık Tarihi ve Kuramı",
        "Turgut Cansever Düşüncesi",
        "Hassan Fathy (Hasan Fethi) Toprak Mimarisi",
        "Abdel-Wahed El-Wakil Geleneksel Tektoniği"
      ],
      "sameAs": [
        "https://www.youtube.com/channel/UCq0sD9wfjEwj5tyVA1RdqRA",
        "https://www.instagram.com/sdmim_/",
        "https://www.linkedin.com/company/serkan-duman-mimarl-k-architecture",
        "https://twitter.com/sdmim",
        "https://www.facebook.com/sdmimarchitecture",
        "https://zisofa.com"
      ]
    }
'@

$studioBlock = @'
    {
      "@type": "ArchitecturalStudio",
      "@id": "https://sdmim.com/#organization",
      "name": "SDMIM",
      "alternateName": ["Serkan Duman Mimarlık", "SDMIM Architecture"],
      "url": "https://sdmim.com/",
      "logo": "https://sdmim.com/images/sdmim-share-logo.jpg",
      "image": "https://sdmim.com/images/sdmim-share-logo.jpg",
      "description": "Dr. Mimar Serkan Duman liderliğinde toprak mimari, sıkıştırılmış toprak (rammed earth), kerpiç, alker ve biyofilik doğal yapılar alanında cihanşümul ve yerel mimarlık merkezi.",
      "founder": {
        "@id": "https://sdmim.com/#founder"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Şeyhsinan Mah. Hülya Sk. Amaç İşhanı Kat:3 No:24",
        "addressLocality": "Çorlu",
        "addressRegion": "Tekirdağ",
        "addressCountry": "TR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 41.1593,
        "longitude": 27.7997
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "18:00"
        }
      ],
      "telephone": ["+90 282 654 14 13", "+90 553 064 84 44"],
      "email": "sdmimmimarlik@gmail.com",
      "sameAs": [
        "https://www.youtube.com/channel/UCq0sD9wfjEwj5tyVA1RdqRA",
        "https://www.instagram.com/sdmim_/",
        "https://www.linkedin.com/company/serkan-duman-mimarl-k-architecture",
        "https://twitter.com/sdmim",
        "https://www.facebook.com/sdmimarchitecture"
      ]
    }
'@

$allFiles = Get-ChildItem -Path $siteRoot -Filter "*.html" -Recurse
$htmlFiles = @()
foreach ($f in $allFiles) {
    if ($f.FullName -notmatch "backups" -and $f.FullName -notmatch "\\.git") {
        $htmlFiles += $f
    }
}

Write-Output "Toplam $($htmlFiles.Count) HTML dosyasi taranıyor..."
$updatedCount = 0

foreach ($file in $htmlFiles) {
    $relPath = $file.FullName.Substring($siteRoot.Length).TrimStart("\").TrimStart("/").Replace("\", "/")
    
    # en.html dosyasinin ozel yapisi varsa ezme
    if ($relPath -eq "en.html") { continue }

    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    $modified = $false

    $pageUrl = "$baseUrl/$relPath"
    if ($relPath -eq "index.html") { $pageUrl = "$baseUrl/" }

    $pageTitle = "SDMIM | Dr. Mimar Serkan Duman | Doğal Yapılar & Toprak Mimarlık"
    if ($content -match "<title>(.*?)</title>") {
        $pageTitle = $matches[1].Trim()
    }
    $cleanTitle = $pageTitle.Replace('"', '\"')

    $pageDesc = "Dr. Mimar Serkan Duman liderliğinde toprak mimarlık, sıkıştırılmış toprak (rammed earth), kerpiç, alker ve biyofilik doğal yapılar."
    if ($content -match '<meta\s+name=["'']description["'']\s+content=["''](.*?)["'']') {
        $pageDesc = $matches[1].Trim()
    }
    $cleanDesc = $pageDesc.Replace('"', '\"')

    # 1. Meta Keywords
    $kwRegex = [regex]'(?i)<meta\s+name=["'']keywords["''].*?>'
    if ($kwRegex.IsMatch($content)) {
        $content = $kwRegex.Replace($content, "<meta name=`"keywords`" content=`"$globalKeywords`">")
        $modified = $true
    } else {
        $headIdx = $content.IndexOf("</head>", [System.StringComparison]::OrdinalIgnoreCase)
        if ($headIdx -ge 0) {
            $kwTag = "  <meta name=`"keywords`" content=`"$globalKeywords`">`n"
            $content = $content.Insert($headIdx, $kwTag)
            $modified = $true
        }
    }

    # 2. JSON-LD Graph
    $webPageBlock = @"
    {
      "@type": "WebPage",
      "@id": "$pageUrl",
      "url": "$pageUrl",
      "name": "$cleanTitle",
      "description": "$cleanDesc",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://sdmim.com/#website",
        "name": "SDMIM",
        "url": "https://sdmim.com/"
      },
      "about": [
        {"@type": "Thing", "name": "Kerpiç ve Toprak Mimarlık"},
        {"@type": "Thing", "name": "Sıkıştırılmış Toprak (Rammed Earth)"},
        {"@type": "Thing", "name": "Doğal Yapılar & Biyofilik Mimari"},
        {"@type": "Thing", "name": "Alker Yapı Sistemi"},
        {"@type": "Thing", "name": "Hassan Fathy Toprak Mimarlığı"},
        {"@type": "Thing", "name": "Abdel-Wahed El-Wakil Geleneksel Tektoniği"}
      ],
      "inLanguage": "tr"
    }
"@

    $extraBlocks = ""
    if ($relPath -match "dogal-yapilar") {
        $extraBlocks = @'
,
    {
      "@type": "TechArticle",
      "headline": "Doğal Yapılar Rehberi: Kerpiç, Toprak, Alker, Ahşap ve Saman",
      "description": "Kerpiç, sıkıştırılmış toprak (rammed earth), alker, masif ahşap ve saman ile sıhhatli doğal yapı inşası, maliyet ve çalışma modelleri.",
      "author": { "@id": "https://sdmim.com/#founder" },
      "publisher": { "@id": "https://sdmim.com/#organization" },
      "url": "https://sdmim.com/dogal-yapilar.html"
    },
    {
      "@type": "FAQPage",
      "@id": "https://sdmim.com/dogal-yapilar.html#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Toprak ve kerpiç yapılar depreme karşı dayanıklı mıdır?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Evet. Doğru mühendislik ve fıtrî statik prensipleriyle (düşük kat nizamı, homojen kütle dağılımı, hatıllar, esnek masif ahşap karkas veya monolitik sıkıştırılmış toprak kalınlığı) inşa edilen yapılar; betonarme gibi gevrek değil, sönümleyici ve yüksek sünekliğe sahip bir davranış sergiler."
          }
        },
        {
          "@type": "Question",
          "name": "Türkiye'de toprak veya kerpiç yapı için resmî imar izni ve yapı ruhsatı alınabilir mi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Evet, tamamen yasaldır. 3194 sayılı İmar Kanunu ve Türkiye Bina Deprem Yönetmeliği'nde kerpiç ve yığma toprak yapılar için fenni mesuliyet ve tasarım esasları mevcuttur. SDMIM, mimarî, statik, mekanik ve elektrik projelerini belediye ve İl Özel İdaresi mevzuatına tam uyumlu olarak hazırlayarak ruhsat süreçlerini yürütmektedir."
          }
        },
        {
          "@type": "Question",
          "name": "Sıkıştırılmış toprak (rammed earth) ile geleneksel kerpiç arasındaki fark nedir?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Kerpiç; killi toprak, saman ve suyun kalıplara dökülerek güneşte kurutulmasıyla elde edilen blok tuğlalarla örülür. Sıkıştırılmış toprak (rammed earth / pisé) ise nemli özel toprak karışımının rijit kalıplar arasına serilerek mekanik tokmaklarla yerinde sıkıştırılmasıyla inşa edilen eksiz, derzsiz, monolitik masif duvar tekniğidir."
          }
        },
        {
          "@type": "Question",
          "name": "Alker tekniği nedir ve üstünlükleri nelerdir?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Alker (Alçı-Kireç-Toprak); İTÜ bünyesinde Prof. Ruhi Kafescioğlu tarafından geliştirilmiş çağdaş bir stabilize toprak sistemidir. Toprağa belirli nispetlerde alçı ve kireç eklenerek hızlı priz alması sağlanır, büzülme çatlakları önlenir ve suya/yağmura karşı mukavemeti katbekat artırılır."
          }
        },
        {
          "@type": "Question",
          "name": "Doğal ve toprak evlerin bakım ihtiyacı ve kullanım ömrü nasıldır?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Doğru projelendirilmiş, su basman kotu taş temelle yükseltilmiş ve geniş saçaklarla korunan toprak yapılar asırlarca ayakta kalır. Nefes alan yapısı sayesinde iç mekânda rutubet ve kimyasal gaz oluşmaz. Dış cephe sıvaları periyodik olarak yenilenebilir ve bina ömrünü tamamladığında toprağa geri döner."
          }
        }
      ]
    }
'@
    } elseif ($relPath -match "haberler") {
        $extraBlocks = @'
,
    {
      "@type": "VideoObject",
      "name": "Dr. Mimar Serkan Duman Malavi'de Doğal Yapılar İnşası",
      "description": "Dr. Mimar Serkan Duman'ın Afrika Malavi Cumhuriyeti'nde fıtrî toprak konut inşası, işçi ve usta eğitimi süreçleri.",
      "thumbnailUrl": "https://img.youtube.com/vi/17-NCpGE1iI/maxresdefault.jpg",
      "uploadDate": "2026-08-01",
      "contentUrl": "https://www.youtube.com/watch?v=17-NCpGE1iI",
      "embedUrl": "https://www.youtube.com/embed/17-NCpGE1iI"
    },
    {
      "@type": "VideoObject",
      "name": "Betona Mahkûm Değiliz - Dr. Mimar Serkan Duman & Prof. Dr. Gültekin Çetiner",
      "description": "Kanal 34 canlı yayınında doğal yapılar, kerpiç mimarlık ve betonarmeye karşı fıtrî alternatifler söyleşisi.",
      "thumbnailUrl": "https://img.youtube.com/vi/zb_z94otEq0/maxresdefault.jpg",
      "uploadDate": "2020-08-06",
      "contentUrl": "https://www.youtube.com/watch?v=zb_z94otEq0",
      "embedUrl": "https://www.youtube.com/embed/zb_z94otEq0"
    },
    {
      "@type": "VideoObject",
      "name": "TMMOB Mimarlar Odası: Mimaride Koruma Seminerleri - Çağdaş Mimaride Geleneksel Teknik ve Malzeme",
      "description": "Mimarlar Odası sempozyumunda geleneksel yapım teknikleri, toprak ve kerpiç malzemenin çağdaş mimaride kullanımı tebliği.",
      "thumbnailUrl": "https://img.youtube.com/vi/7VOKNbK4sU4/maxresdefault.jpg",
      "uploadDate": "2020-12-18",
      "contentUrl": "https://www.youtube.com/watch?v=7VOKNbK4sU4",
      "embedUrl": "https://www.youtube.com/embed/7VOKNbK4sU4"
    },
    {
      "@type": "VideoObject",
      "name": "Mimarlık Herkes İçin - İstanbul Arel Üniversitesi Söyleşisi",
      "description": "Dr. Mimar Serkan Duman'ın Arel Üniversitesi Mimarlık Fakültesi'nde gerçekleştirdiği fıtrî mimarlık ve sosyal yapı konferansı.",
      "thumbnailUrl": "https://img.youtube.com/vi/VsF523198_s/maxresdefault.jpg",
      "uploadDate": "2019-10-21",
      "contentUrl": "https://www.youtube.com/watch?v=VsF523198_s",
      "embedUrl": "https://www.youtube.com/embed/VsF523198_s"
    },
    {
      "@type": "VideoObject",
      "name": "Aslında Ev: Kahramanmaraş'ta Kerpiç Bir Ev - BİSAV Bilim Sanat Vakfı Söyleşisi",
      "description": "Bilim ve Sanat Vakfı (BİSAV) bünyesinde Celâleddin Çelik ve Halil İbrahim Düzenli moderatörlüğünde toprak ev mimarisi söyleşisi.",
      "thumbnailUrl": "https://img.youtube.com/vi/PCnDsTdsP64/maxresdefault.jpg",
      "uploadDate": "2018-10-13",
      "contentUrl": "https://www.youtube.com/watch?v=PCnDsTdsP64",
      "embedUrl": "https://www.youtube.com/embed/PCnDsTdsP64"
    },
    {
      "@type": "VideoObject",
      "name": "Doğal Mimari, Sanat ve Tasarım - Moral FM Teknik Gündem Radyo Programı",
      "description": "Moral FM Teknik Gündem programında doğal yapılar, toprak mimarlık, sanat ve tasarım üzerine mütalaalar.",
      "thumbnailUrl": "https://img.youtube.com/vi/kVKIVYESjGI/maxresdefault.jpg",
      "uploadDate": "2016-05-15",
      "contentUrl": "https://www.youtube.com/watch?v=kVKIVYESjGI",
      "embedUrl": "https://www.youtube.com/embed/kVKIVYESjGI"
    }
'@
    }

    $completeJsonLd = @"
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
$studioBlock,
$founderBlock,
$webPageBlock$extraBlocks
  ]
}
</script>
"@

    $ldRegex = [regex]'(?i)<script\s+type=["'']application/ld\+json["'']>[\s\S]*?</script>'
    if ($ldRegex.IsMatch($content)) {
        $content = $ldRegex.Replace($content, $completeJsonLd, 1)
        $modified = $true
    } else {
        $headIdx = $content.IndexOf("</head>", [System.StringComparison]::OrdinalIgnoreCase)
        if ($headIdx -ge 0) {
            $content = $content.Insert($headIdx, "  " + $completeJsonLd + "`n")
            $modified = $true
        }
    }

    # 3. Resim alt etiketleri
    if ($content.Contains('alt=""')) {
        $content = $content.Replace('alt=""', 'alt="SDMIM Doğal Yapılar ve Toprak Mimarlık - Dr. Mimar Serkan Duman"')
        $modified = $true
    }
    if ($content.Contains("alt=''")) {
        $content = $content.Replace("alt=''", 'alt="SDMIM Doğal Yapılar ve Toprak Mimarlık - Dr. Mimar Serkan Duman"')
        $modified = $true
    }

    if ($modified) {
        [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
        $updatedCount++
    }
}

Write-Output "Tamamlandi: $updatedCount dosya semantik Schema.org (FAQ, Video, Local NAP) ile zenginlestirildi."

# 4. Sitemap.xml Uretimi (en.html dahil)
$today = (Get-Date).ToString("yyyy-MM-dd")
$sitemapXml = @"
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
"@

foreach ($file in ($htmlFiles | Sort-Object FullName)) {
    $rel = $file.FullName.Substring($siteRoot.Length).TrimStart("\").TrimStart("/").Replace("\", "/")
    $loc = "$baseUrl/$rel"
    $priority = "0.7"
    $freq = "monthly"

    if ($rel -eq "index.html") {
        $loc = "$baseUrl/"
        $priority = "1.0"
        $freq = "daily"
    } elseif ($rel -match "dogal-yapilar") {
        $priority = "1.0"
        $freq = "weekly"
    } elseif ($rel -eq "en.html") {
        $priority = "0.9"
        $freq = "weekly"
    } elseif ($rel -match "projeler\.html" -or $rel -match "imc\.html") {
        $priority = "0.9"
        $freq = "weekly"
    } elseif ($rel -match "hakkimizda" -or $rel -match "haberler" -or $rel -match "makaleler") {
        $priority = "0.9"
        $freq = "weekly"
    } elseif ($rel.StartsWith("projeler/")) {
        $priority = "0.8"
        $freq = "monthly"
    } elseif ($rel.StartsWith("post/")) {
        $priority = "0.8"
        $freq = "monthly"
    }

    $sitemapXml += @"

  <url>
    <loc>$loc</loc>
    <lastmod>$today</lastmod>
    <changefreq>$freq</changefreq>
    <priority>$priority</priority>
  </url>
"@
}

$sitemapXml += @"

</urlset>
"@

$sitemapPath = Join-Path $siteRoot "sitemap.xml"
[System.IO.File]::WriteAllText($sitemapPath, $sitemapXml, [System.Text.Encoding]::UTF8)
Write-Output "sitemap.xml basariyla uretildi: $($htmlFiles.Count) sayfa."
