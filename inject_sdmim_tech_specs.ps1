<#
  inject_sdmim_tech_specs.ps1
  data/project_specs.json kütüğünden beslenerek sdmim.com fıtrî/toprak yapı projelerinin
  TR (projeler/), EN (projeler-en/) ve AR (projeler-ar/) sayfalarına eşzamanlı:
    1. Mimarî monokrom Teknik Künye (Technical Specifications / البطاقة التقنية) tablosu
    2. Zenginleştirilmiş CreativeWork + additionalProperty JSON-LD şeması
  enjekte eder. Mevcut proje metinlerine ve projeler.html varsayılan 'dogal' filtresine dokunmaz.
#>
$ErrorActionPreference = 'Stop'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$root = 'C:\Users\CASPER\Desktop\sdmim-exact'
$specData = [System.IO.File]::ReadAllText((Join-Path $root 'data\project_specs.json'), $utf8NoBom) | ConvertFrom-Json

$langConfigs = @(
    @{
        Code = 'tr'; Dir = 'projeler'; UrlBase = 'https://sdmim.com/projeler/'; CostUrl = '../maliyet.html'
        Title = 'Teknik Künye &amp; Tektonik Esaslar'
        Labels = @{ loc='Konum &amp; İklim'; year='Proje Yılı'; typ='Yapı Tipolojisi'; sys='Duvar &amp; Taşıyıcı Sistem'; mat='Malzeme Tektoniği'; std='Mühendislik Esasları'; area='Alan (m²)' }
        CtaText = 'Benzer bir fıtrî yapı için ön maliyet çerçevesini hesaplayın &rarr;'
        StdVal = $specData._meta.standards_tr
        DirAttr = 'ltr'
    },
    @{
        Code = 'en'; Dir = 'projeler-en'; UrlBase = 'https://sdmim.com/projeler-en/'; CostUrl = '../cost.html'
        Title = 'Technical Specifications &amp; Tectonics'
        Labels = @{ loc='Location &amp; Climate'; year='Project Year'; typ='Typology'; sys='Wall &amp; Structural System'; mat='Material Tectonics'; std='Engineering Principles'; area='Area (m²)' }
        CtaText = 'Estimate preliminary construction budget for a similar earthen structure &rarr;'
        StdVal = $specData._meta.standards_en
        DirAttr = 'ltr'
    },
    @{
        Code = 'ar'; Dir = 'projeler-ar'; UrlBase = 'https://sdmim.com/projeler-ar/'; CostUrl = '../ar-cost.html'
        Title = 'البطاقة التقنية والتكوين الإنشائي'
        Labels = @{ loc='الموقع والمناخ'; year='سنة المشروع'; typ='النمط المعماري'; sys='الجدران والنظام الإنشائي'; mat='المواد والتكوين'; std='المعايير الهندسية'; area='المساحة (م²)' }
        CtaText = 'احسب التكلفة التقديرية المبدئية لبناء طيني مماثل &larr;'
        StdVal = $specData._meta.standards_ar
        DirAttr = 'rtl'
    }
)

function HtmlEsc([string]$s) {
    return [System.Net.WebUtility]::HtmlEncode($s)
}

$updated = New-Object System.Collections.Generic.List[string]
$errors = 0

foreach ($p in $specData.projects) {
    foreach ($lc in $langConfigs) {
        $relPath = "$($lc.Dir)/$($p.slug).html"
        $fullPath = Join-Path $root ($relPath -replace '/', '\')
        if (-not (Test-Path -LiteralPath $fullPath)) { continue }

        $html = [System.IO.File]::ReadAllText($fullPath, $utf8NoBom)
        if ($html -match 'http-equiv="refresh"') { continue }

        $code = $lc.Code
        $locVal = $p.loc.$code
        $typVal = $p.typology.$code
        $sysVal = $p.system.$code
        $matVal = $p.materials.$code
        $stdVal = $lc.StdVal
        $yearVal = $p.year

        $h1Match = [regex]::Match($html, '(?is)<h1 class="project-main-title">(.*?)</h1>')
        $projName = if ($h1Match.Success) { [System.Net.WebUtility]::HtmlDecode(($h1Match.Groups[1].Value -replace '<[^>]+>', '').Trim()) } else { $p.slug }

        # 1) HTML Teknik Künye Bloğu
        $areaRow = ''
        if ($p.PSObject.Properties['area_m2'] -and $p.area_m2) {
            $areaRow = "<div class=`"spec-row`"><dt>$($lc.Labels.area)</dt><dd>$(HtmlEsc $p.area_m2)</dd></div>`n"
        }

        $specHtml = @"
<!-- SDMIM-TECH-SPEC-START -->
    <section class="sdmim-tech-spec" dir="$($lc.DirAttr)" aria-label="$($lc.Title)">
      <div class="spec-header">
        <span class="spec-kicker">SDMIM · GEO / BIM</span>
        <h2 class="spec-title">$($lc.Title)</h2>
      </div>
      <dl class="spec-grid">
        <div class="spec-row"><dt>$($lc.Labels.loc)</dt><dd>$(HtmlEsc $locVal)</dd></div>
        <div class="spec-row"><dt>$($lc.Labels.year)</dt><dd>$(HtmlEsc $yearVal)</dd></div>
        <div class="spec-row"><dt>$($lc.Labels.typ)</dt><dd>$(HtmlEsc $typVal)</dd></div>
        $areaRow<div class="spec-row"><dt>$($lc.Labels.sys)</dt><dd>$(HtmlEsc $sysVal)</dd></div>
        <div class="spec-row"><dt>$($lc.Labels.mat)</dt><dd>$(HtmlEsc $matVal)</dd></div>
        <div class="spec-row spec-row-wide"><dt>$($lc.Labels.std)</dt><dd>$(HtmlEsc $stdVal)</dd></div>
      </dl>
      <div class="spec-footer">
        <a href="$($lc.CostUrl)" class="spec-cost-link">$($lc.CtaText)</a>
      </div>
    </section>
    <!-- SDMIM-TECH-SPEC-END -->
"@

        # 2) Zenginleştirilmiş CreativeWork + additionalProperty JSON-LD
        $url = "$($lc.UrlBase)$($p.slug).html"
        $props = @(
            [ordered]@{ '@type' = 'PropertyValue'; 'name' = 'Location & Climate'; 'value' = $locVal },
            [ordered]@{ '@type' = 'PropertyValue'; 'name' = 'Typology'; 'value' = $typVal },
            [ordered]@{ '@type' = 'PropertyValue'; 'name' = 'Wall & Structural System'; 'value' = $sysVal },
            [ordered]@{ '@type' = 'PropertyValue'; 'name' = 'Materials'; 'value' = $matVal },
            [ordered]@{ '@type' = 'PropertyValue'; 'name' = 'Engineering Standards'; 'value' = $stdVal }
        )
        if ($p.PSObject.Properties['area_m2'] -and $p.area_m2) {
            $props += [ordered]@{ '@type' = 'PropertyValue'; 'name' = 'Area'; 'value' = $p.area_m2 }
        }

        $schemaObj = [ordered]@{
            '@context'           = 'https://schema.org'
            '@type'              = 'CreativeWork'
            '@id'                = "$url#project-spec"
            'name'               = $projName
            'url'                = $url
            'inLanguage'         = $code
            'dateCreated'        = $yearVal
            'genre'              = $typVal
            'material'           = $matVal
            'locationCreated'    = [ordered]@{ '@type' = 'Place'; 'name' = $locVal }
            'creator'            = [ordered]@{
                '@type' = 'Person'
                '@id'   = 'https://serkanduman.com/#person'
                'name'  = 'Dr. Mimar Serkan Duman'
                'url'   = 'https://serkanduman.com/'
            }
            'publisher'          = [ordered]@{
                '@type' = 'ProfessionalService'
                '@id'   = 'https://sdmim.com/#organization'
                'name'  = 'SDMIM Mimarlık'
                'url'   = 'https://sdmim.com/'
            }
            'additionalProperty' = $props
        }

        try {
            $json = $schemaObj | ConvertTo-Json -Depth 10 -Compress
            $null = $json | ConvertFrom-Json

            $schemaBlock = "<!-- SDMIM-TECH-SCHEMA-START -->`n  <script type=`"application/ld+json`">$json</script>`n  <!-- SDMIM-TECH-SCHEMA-END -->"
            $newHtml = $html

            # Schema enjeksiyonu (idempotent)
            if ($newHtml -match '(?s)<!-- SDMIM-TECH-SCHEMA-START -->.*?<!-- SDMIM-TECH-SCHEMA-END -->') {
                $newHtml = [regex]::Replace($newHtml, '(?s)<!-- SDMIM-TECH-SCHEMA-START -->.*?<!-- SDMIM-TECH-SCHEMA-END -->', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $schemaBlock })
            } else {
                $newHtml = [regex]::Replace($newHtml, '(?i)</head>', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) "  $schemaBlock`n</head>" }, 1)
            }

            # HTML Teknik Künye enjeksiyonu (idempotent)
            if ($newHtml -match '(?s)<!-- SDMIM-TECH-SPEC-START -->.*?<!-- SDMIM-TECH-SPEC-END -->') {
                $newHtml = [regex]::Replace($newHtml, '(?s)<!-- SDMIM-TECH-SPEC-START -->.*?<!-- SDMIM-TECH-SPEC-END -->', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $specHtml })
            } elseif ($newHtml -match '(?is)(<div class="project-desc-content">.*?</div>)') {
                $newHtml = [regex]::Replace($newHtml, '(?is)(<div class="project-desc-content">.*?</div>)', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) "$($m.Groups[1].Value)`n`n    $specHtml" }, 1)
            } elseif ($newHtml -match '(?is)(<div class="project-detail-header">.*?</div>\s*</div>)') {
                $newHtml = [regex]::Replace($newHtml, '(?is)(<div class="project-detail-header">.*?</div>)', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) "$($m.Groups[1].Value)`n`n    $specHtml" }, 1)
            }

            if ($newHtml -ne $html) {
                [System.IO.File]::WriteAllText($fullPath, $newHtml, $utf8NoBom)
                $updated.Add($relPath)
            }
        } catch {
            $errors++
            Write-Warning "HATA ($relPath): $_"
        }
    }
}

Write-Output "SDMIM TEKNIK KUNYE TAMAMLANDI: Guncellenen = $($updated.Count), Hata = $errors"
