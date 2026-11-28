# SDMIM.COM - Otomatik Emniyet Yedekleme Betiği
# Müellif: Dr. Mimar Serkan Duman

$timestamp = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"
$sourceDir = "C:\Users\CASPER\Desktop\DUMAN_KULLIYAT\01_DIJITAL_VE_WEB_YAYINLARI\sdmim.com\sdmim-exact"
$backupRoot = "C:\Users\CASPER\Desktop\DUMAN_KULLIYAT\01_DIJITAL_VE_WEB_YAYINLARI\sdmim.com\sdmim-backups"
$destDir = "$backupRoot\$timestamp"

if (-not (Test-Path -LiteralPath $backupRoot)) {
    New-Item -ItemType Directory -Path $backupRoot -Force | Out-Null
}

New-Item -ItemType Directory -Path $destDir -Force | Out-Null
Copy-Item -Path "$sourceDir\*" -Destination $destDir -Recurse -Force

Write-Host "SDMIM.COM Emniyet Yedeği Oluşturuldu: $destDir" -ForegroundColor Green
