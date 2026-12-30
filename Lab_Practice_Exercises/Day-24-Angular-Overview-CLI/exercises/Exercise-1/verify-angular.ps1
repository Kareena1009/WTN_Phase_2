# PowerShell script to verify Node.js, npm, and Angular CLI
Write-Host "=== Angular CLI Environment Verification (PowerShell) ===" -ForegroundColor Cyan

foreach ($tool in @("node", "npm")) {
    $cmd = Get-Command $tool -ErrorAction SilentlyContinue
    if ($cmd) {
        Write-Host "[OK] $tool -> $(& $tool -v)" -ForegroundColor Green
    } else {
        Write-Host "[MISSING] $tool is not installed." -ForegroundColor Red
    }
}

$ngCmd = Get-Command "ng" -ErrorAction SilentlyContinue
if ($ngCmd) {
    Write-Host "[OK] Angular CLI found at $($ngCmd.Source)" -ForegroundColor Green
    ng version
} else {
    Write-Host "[MISSING] Angular CLI (ng) is not installed globally." -ForegroundColor Yellow
    Write-Host "Install with: npm install -g @angular/cli@18.2.0" -ForegroundColor Gray
}
