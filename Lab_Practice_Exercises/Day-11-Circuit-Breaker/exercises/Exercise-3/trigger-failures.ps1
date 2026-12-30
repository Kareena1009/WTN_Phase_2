# Trigger sequential calls to Student Service to trip courseServiceCircuitBreaker
param(
    [int]$CallCount = 8,
    [string]$StudentBaseUrl = "http://localhost:8081",
    [string]$CourseBaseUrl = "http://localhost:8082",
    [switch]$EnableFailureFirst
)

if ($EnableFailureFirst) {
    Write-Host "Enabling failure simulation on Course Service..." -ForegroundColor Yellow
    Invoke-RestMethod -Method Post -Uri "$CourseBaseUrl/api/courses/simulate-failure?enabled=true" | ConvertTo-Json
}

Write-Host "`nSending $CallCount sequential calls to $StudentBaseUrl/api/students/1/with-course ..." -ForegroundColor Cyan
for ($i = 1; $i -le $CallCount; $i++) {
    try {
        $resp = Invoke-RestMethod -Method Get -Uri "$StudentBaseUrl/api/students/1/with-course"
        Write-Host ("Call {0}: fallback={1} | message={2}" -f $i, $resp.fallback, $resp.message)
    } catch {
        Write-Host ("Call {0}: ERROR -> {1}" -f $i, $_.Exception.Message) -ForegroundColor Red
    }

    try {
        $cb = Invoke-RestMethod -Method Get -Uri "$StudentBaseUrl/actuator/circuitbreakers"
        $state = $cb.circuitBreakers.courseServiceCircuitBreaker.state
        $failureRate = $cb.circuitBreakers.courseServiceCircuitBreaker.failureRate
        Write-Host ("   Breaker State: {0} | Failure Rate: {1}" -f $state, $failureRate) -ForegroundColor DarkGray
    } catch {
        Write-Host "   Could not query /actuator/circuitbreakers" -ForegroundColor DarkYellow
    }
    Start-Sleep -Milliseconds 400
}
