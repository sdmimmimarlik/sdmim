# SDMIM Semantik SEO ve GEO Optimizasyon Motoru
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

    $extraArticle = ""
    if ($relPath -match "dogal-yapilar") {
        $extraArticle = @"
,
    {
      "@type": "TechArticle",
      "headline": "Doğal Yapılar Rehberi: Kerpiç, Toprak, Alker, Ahşap ve Saman",
      "description": "Kerpiç, sıkıştırılmış toprak (rammed earth), alker, masif ahşap ve saman ile sıhhatli doğal yapı inşası, maliyet ve çalışma modelleri.",
      "author": { "@id": "https://sdmim.com/#founder" },
      "publisher": { "@id": "https://sdmim.com/#organization" },
      "url": "$pageUrl"
    }
"@
    }

    $completeJsonLd = @"
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
$studioBlock,
$founderBlock,
$webPageBlock$extraArticle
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

Write-Output "Tamamlandi: $updatedCount dosya semantik Schema.org ve keywords ile zenginlestirildi."

# 4. Sitemap.xml Uretimi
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
