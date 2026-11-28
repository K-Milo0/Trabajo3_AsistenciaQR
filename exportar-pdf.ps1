# Exporta informe.html o diapositivas.html a PDF con Edge/Chrome y verifica páginas.
# Uso:
#   powershell -ExecutionPolicy Bypass -File .\exportar-pdf.ps1
#   powershell -ExecutionPolicy Bypass -File .\exportar-pdf.ps1 -Html diapositivas.html -Pdf diapositivas.pdf -ExpectedPages 9

[CmdletBinding()]
param(
    [string]$Html = "informe.html",
    [string]$Pdf = "informe.pdf",
    [int]$ExpectedPages = 11,
    [int]$MinBytes = 20000,
    [switch]$SkipCheck
)

$ErrorActionPreference = "Stop"
$base = Split-Path -Parent $MyInvocation.MyCommand.Path
$htmlPath = Join-Path $base $Html
$pdfPath = Join-Path $base $Pdf

if (-not (Test-Path -LiteralPath $htmlPath)) { throw "No existe el HTML: $htmlPath" }

$candidatos = @(
    "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files\Google\Chrome\Application\chrome.exe",
    "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
)
$navegador = $candidatos | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
if (-not $navegador) {
    $cmd = Get-Command msedge -ErrorAction SilentlyContinue
    if (-not $cmd) { $cmd = Get-Command chrome -ErrorAction SilentlyContinue }
    if ($cmd) { $navegador = $cmd.Source }
}
if (-not $navegador) {
    throw "No encontré Edge ni Chrome. Abre el HTML > Imprimir > Guardar como PDF."
}

$url = "file:///" + ($htmlPath -replace '\\', '/') -replace ' ', '%20'
$perfil = Join-Path $env:TEMP ("t301-qr-" + [guid]::NewGuid().ToString("N"))
$inicio = Get-Date

Write-Host "[..] Exportando $Html con $([System.IO.Path]::GetFileName($navegador))"
try {
    $anterior = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    & $navegador --headless=new --disable-gpu --no-pdf-header-footer `
        "--user-data-dir=$perfil" "--print-to-pdf=$pdfPath" $url 2>$null | Out-Null
    $codigo = $LASTEXITCODE
    $ErrorActionPreference = $anterior
    if ($codigo -ne 0) { throw "El navegador terminó con código $codigo." }

    $limite = (Get-Date).AddSeconds(20)
    while ((Get-Date) -lt $limite) {
        if (Test-Path -LiteralPath $pdfPath) {
            $item = Get-Item -LiteralPath $pdfPath
            if ($item.LastWriteTime -ge $inicio.AddSeconds(-1)) { break }
        }
        Start-Sleep -Milliseconds 300
    }
}
finally {
    Remove-Item -LiteralPath $perfil -Recurse -Force -ErrorAction SilentlyContinue
}

if (-not (Test-Path -LiteralPath $pdfPath)) { throw "La exportación no generó el PDF: $pdfPath" }
$item = Get-Item -LiteralPath $pdfPath
if ($item.Length -lt $MinBytes) {
    throw "El PDF pesa muy poco ($($item.Length) bytes). Revisa que el HTML cargue correctamente."
}
Write-Host ("[ok] PDF generado: {0:N0} KB" -f ($item.Length / 1KB))

if ($SkipCheck) { Write-Host "[ok] Verificación omitida (-SkipCheck)."; exit 0 }

$python = Get-Command python -ErrorAction SilentlyContinue
if (-not $python) {
    Write-Host "[aviso] No encontré python; cuenta las páginas a mano."
    exit 0
}
$paginas = & python -c "import pymupdf, sys; print(pymupdf.open(sys.argv[1]).page_count)" $pdfPath 2>$null
if ($LASTEXITCODE -ne 0 -or -not $paginas) {
    Write-Host "[aviso] No pude verificar páginas (instala pymupdf con pip)."
    exit 0
}
$paginas = [int]($paginas | Select-Object -First 1)
Write-Host "[..] Páginas: $paginas"
if ($paginas -ne $ExpectedPages) {
    throw "El PDF quedó con $paginas páginas (deben ser $ExpectedPages). Revisa los saltos de página."
}
Write-Host "[ok] PDF OK: $paginas páginas."
