# verify-env.ps1 — Verify Node.js, npm, and npx environment on Windows (PowerShell)

$ErrorActionPreference = "Continue"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  React / Vite Environment Check (Win)  " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$allOk = $true

function Check-Command {
    param(
        [string]$Name,
        [string]$Args,
        [int]$MinMajor = 0
    )

    $cmd = Get-Command $Name -ErrorAction SilentlyContinue
    if (-not $cmd) {
        Write-Host "[FAIL] $Name is not installed or not in PATH." -ForegroundColor Red
        $script:allOk = $false
        return
    }

    $versionOutput = (& $Name $Args 2>&1 | Out-String).Trim()
    Write-Host "[OK]   $Name -> $versionOutput  ($($cmd.Source))" -ForegroundColor Green

    if ($MinMajor -gt 0 -and $versionOutput -match '^v?(\d+)\.') {
        $major = [int]$Matches[1]
        if ($major -lt $MinMajor) {
            Write-Host "[WARN] $Name major version $major is below recommended minimum $MinMajor." -ForegroundColor Yellow
            $script:allOk = $false
        }
    }
}

Check-Command -Name "node" -Args "-v" -MinMajor 18
Check-Command -Name "npm"  -Args "-v" -MinMajor 9
Check-Command -Name "npx"  -Args "-v"

# Optional helpful checks
Write-Host ""
Write-Host "Optional Tools:" -ForegroundColor Gray
if (Get-Command "git" -ErrorAction SilentlyContinue) {
    $gitVer = (git --version).Trim()
    Write-Host "[OK]   git -> $gitVer" -ForegroundColor Green
} else {
    Write-Host "[INFO] git not found (optional, recommended for WTN repo)." -ForegroundColor Yellow
}

if (Get-Command "nvm" -ErrorAction SilentlyContinue) {
    Write-Host "[OK]   nvm is available." -ForegroundColor Green
} else {
    Write-Host "[INFO] nvm not detected (optional)." -ForegroundColor Gray
}

Write-Host ""
if ($allOk) {
    Write-Host "SUCCESS: Your system is ready to create React apps with Vite!" -ForegroundColor Green
    exit 0
} else {
    Write-Host "ACTION REQUIRED: Review the [FAIL]/[WARN] messages above and see INSTALL-GUIDE.md." -ForegroundColor Red
    exit 1
}
