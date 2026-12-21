$fail = 0
Write-Host "== Pemeriksaan sebelum push ==" -ForegroundColor Cyan

$files = @(git ls-files) + @(git ls-files --others --exclude-standard) | Sort-Object -Unique
$files = $files | Where-Object { Test-Path $_ -PathType Leaf }
$md = $files | Where-Object { $_ -like "*.md" }

# 1. Dokumen yang belum terisi
$kosong = $md | Where-Object { Select-String -Path $_ -Pattern "^STATUS: EMPTY" -Quiet }
if ($kosong) {
  $fail++
  Write-Host "[GAGAL] Dokumen belum terisi:" -ForegroundColor Red
  $kosong | ForEach-Object { Write-Host "   $_" }
} else {
  Write-Host "[OK] Semua dokumen sudah terisi" -ForegroundColor Green
}

# 2. Sisa penanda isian (peringatan saja)
$sisa = $md | Where-Object { Select-String -Path $_ -Pattern "\(isi\)","\[isi\]","TODO","ASUMSI" -Quiet }
if ($sisa) {
  Write-Host "[CEK] Masih ada penanda (isi) / TODO / ASUMSI di:" -ForegroundColor Yellow
  $sisa | ForEach-Object { Write-Host "   $_" }
  Write-Host "      Pastikan setiap ASUMSI sudah kamu setujui." -ForegroundColor Yellow
}

# 3. File .env yang akan ikut ter-push
$envs = $files | Where-Object {
  $n = Split-Path $_ -Leaf
  ($n -match '^\.env(\..+)?$') -and ($n -ne '.env.example')
}
if ($envs) {
  $fail++
  Write-Host "[GAGAL] File .env akan ikut ter-push (tambahkan ke .gitignore):" -ForegroundColor Red
  $envs | ForEach-Object { Write-Host "   $_" }
} else {
  Write-Host "[OK] Tidak ada file .env" -ForegroundColor Green
}

# 4. Kunci rahasia
$ext = "md","txt","js","mjs","cjs","ts","jsx","tsx","json","html","css","py","ps1","yml","yaml","toml","php","sql","sh","vue"
$pola = 'api[_-]?key\s*[:=]\s*[''"]?[A-Za-z0-9_\-]{16,}',
        'sk-[A-Za-z0-9]{20,}', 'ghp_[A-Za-z0-9]{30,}', 'AKIA[0-9A-Z]{16}',
        '-----BEGIN (RSA |EC )?PRIVATE KEY-----',
        'password\s*[:=]\s*[''"][^''"]{4,}'
$cek = $files | Where-Object {
  $n = Split-Path $_ -Leaf
  ($ext -contains (([System.IO.Path]::GetExtension($_)).TrimStart(".").ToLower())) -and
  ($n -ne "precheck.ps1") -and ($n -ne ".env.example")
}
$temu = $cek | ForEach-Object { Select-String -Path $_ -Pattern $pola -ErrorAction SilentlyContinue }
if ($temu) {
  $fail++
  Write-Host "[GAGAL] Ada yang mirip kunci rahasia:" -ForegroundColor Red
  $temu | ForEach-Object { Write-Host ("   {0}:{1}" -f $_.Path, $_.LineNumber) }
} else {
  Write-Host "[OK] Tidak ada kunci rahasia yang terdeteksi" -ForegroundColor Green
}

# 5. Ringkasan perubahan
Write-Host ""
Write-Host "Perubahan yang akan dikirim:" -ForegroundColor Cyan
git status --short

if ($fail -gt 0) { exit 1 } else { exit 0 }
