# PowerShell script to verify Node.js, npm, and TypeScript setup
Write-Host "=== TypeScript Environment Verification (Windows PowerShell) ===" -ForegroundColor Cyan

foreach ($tool in @("node", "npm", "tsc")) {
    $cmd = Get-Command $tool -ErrorAction SilentlyContinue
    if ($cmd) {
        $ver = & $tool -v
        Write-Host "[OK] $tool found at $($cmd.Source) -> $ver" -ForegroundColor Green
    } else {
        Write-Host "[MISSING] $tool is not installed or not in PATH." -ForegroundColor Red
    }
}

if (Test-Path ".\hello.ts") {
    Write-Host "`nCompiling hello.ts..." -ForegroundColor Yellow
    if (Get-Command npx -ErrorAction SilentlyContinue) {
        npx tsc
        if ($LASTEXITCODE -eq 0 -and (Test-Path ".\dist\hello.js")) {
            Write-Host "Running dist\hello.js:" -ForegroundColor Cyan
            node .\dist\hello.js
        } else {
            Write-Host "[ERROR] Compilation failed." -ForegroundColor Red
        }
    }
}
