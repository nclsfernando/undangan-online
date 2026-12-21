param([string]$Message = "")

& "$PSScriptRoot\precheck.ps1"
if ($LASTEXITCODE -ne 0) {
  Write-Host ""
  Write-Host "Push dibatalkan. Perbaiki yang bertanda GAGAL dulu." -ForegroundColor Red
  exit 1
}

Write-Host ""
git diff --stat HEAD
$jawab = Read-Host "Sudah kamu periksa semua? Lanjut commit dan push? (y/n)"
if ($jawab -ne "y") { Write-Host "Dibatalkan."; exit 0 }

if ($Message -eq "") { $Message = Read-Host "Pesan commit" }
git add .
git commit -m $Message

$env:KIT_REVIEWED = "1"
git push -u origin HEAD
Remove-Item Env:KIT_REVIEWED -ErrorAction SilentlyContinue
