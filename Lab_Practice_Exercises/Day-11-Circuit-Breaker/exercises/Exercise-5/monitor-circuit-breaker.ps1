param(
    [string]$BaseUrl = "http://localhost:8081",
    [int]$IntervalSeconds = 2,
    [int]$Iterations = 15
)

Write-Host "Monitoring Resilience4J Circuit Breaker at $BaseUrl" -ForegroundColor Cyan
for ($i = 1; $i -le $Iterations; $i++) {
    $ts = Get-Date -Format "HH:mm:ss"
    Write-Host "`n[$ts] Snapshot #$i" -ForegroundColor Yellow

    try {
        $cb = Invoke-RestMethod "$BaseUrl/actuator/circuitbreakers"
        $info = $cb.circuitBreakers.courseServiceCircuitBreaker
        Write-Host ("  State: {0} | FailureRate: {1} | Buffered: {2} | Failed: {3} | NotPermitted: {4}" -f `
            $info.state, $info.failureRate, $info.bufferedCalls, $info.failedCalls, $info.notPermittedCalls)
    } catch {
        Write-Host "  Failed to read /actuator/circuitbreakers: $($_.Exception.Message)" -ForegroundColor Red
    }

    try {
        $health = Invoke-RestMethod "$BaseUrl/actuator/health"
        $cbStatus = $health.components.circuitBreakers.details.courseServiceCircuitBreaker.status
        Write-Host "  Health Status: $($health.status) | courseServiceCircuitBreaker Health: $cbStatus" -ForegroundColor DarkGray
    } catch {
        Write-Host "  Failed to read /actuator/health" -ForegroundColor DarkYellow
    }

    if ($i -eq $Iterations) {
        Write-Host "`nRecent Circuit Breaker Events:" -ForegroundColor Green
        try {
            $events = Invoke-RestMethod "$BaseUrl/actuator/circuitbreakerevents"
            $events.circuitBreakerEvents | Select-Object -Last 8 | Format-Table creationTime, type, stateTransition, errorMessage -AutoSize
        } catch {
            Write-Host "  Failed to read /actuator/circuitbreakerevents" -ForegroundColor DarkYellow
        }
    }

    Start-Sleep -Seconds $IntervalSeconds
}
