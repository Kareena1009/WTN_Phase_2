# Day 01 - PowerShell Endpoint Verification Script
# Prerequisite: Exercise-1 Spring Boot app running at http://localhost:8080

$baseUrl = "http://localhost:8080/students"

Write-Host "=== 1. GET /students (Expected: 200 OK) ===" -ForegroundColor Cyan
$all = Invoke-RestMethod -Uri $baseUrl -Method Get
$all | Format-Table studentId, studentName, department, email, marks

Write-Host "=== 2. GET /students/1 (Expected: 200 OK) ===" -ForegroundColor Cyan
Invoke-RestMethod -Uri "$baseUrl/1" -Method Get | ConvertTo-Json

Write-Host "=== 3. GET /students/999 (Expected: 404 Not Found) ===" -ForegroundColor Cyan
try {
    Invoke-RestMethod -Uri "$baseUrl/999" -Method Get
} catch {
    Write-Host "HTTP Status: $([int]$_.Exception.Response.StatusCode) - $($_.ErrorDetails.Message)" -ForegroundColor Yellow
}

Write-Host "=== 4. POST /students (Expected: 201 Created) ===" -ForegroundColor Cyan
$newBody = @{
    studentName = "Meera Krishnan"
    department  = "Cyber Security"
    email       = "meera.krishnan@college.edu"
    marks       = 89.5
} | ConvertTo-Json

$createResp = Invoke-WebRequest -Uri $baseUrl -Method Post -ContentType "application/json" -Body $newBody -UseBasicParsing
Write-Host "HTTP Status: $($createResp.StatusCode) | Location: $($createResp.Headers['Location'])" -ForegroundColor Green
$created = $createResp.Content | ConvertFrom-Json
$created | ConvertTo-Json

$newId = $created.studentId

Write-Host "=== 5. PUT /students/$newId (Expected: 200 OK) ===" -ForegroundColor Cyan
$updateBody = @{
    studentName = "Meera Krishnan"
    department  = "AI & Cyber Security"
    email       = "meera.krishnan@college.edu"
    marks       = 93.0
} | ConvertTo-Json
Invoke-RestMethod -Uri "$baseUrl/$newId" -Method Put -ContentType "application/json" -Body $updateBody | ConvertTo-Json

Write-Host "=== 6. DELETE /students/$newId (Expected: 204 No Content) ===" -ForegroundColor Cyan
$delResp = Invoke-WebRequest -Uri "$baseUrl/$newId" -Method Delete -UseBasicParsing
Write-Host "HTTP Status: $($delResp.StatusCode)" -ForegroundColor Green

Write-Host "=== 7. DELETE /students/999 (Expected: 404 Not Found) ===" -ForegroundColor Cyan
try {
    Invoke-WebRequest -Uri "$baseUrl/999" -Method Delete -UseBasicParsing
} catch {
    Write-Host "HTTP Status: $([int]$_.Exception.Response.StatusCode)" -ForegroundColor Yellow
}

Write-Host "All endpoint checks completed." -ForegroundColor Green
