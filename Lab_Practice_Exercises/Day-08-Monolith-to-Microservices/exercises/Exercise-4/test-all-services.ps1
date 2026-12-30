Write-Host "Testing Student Service (8081)..."
Invoke-RestMethod -Uri "http://localhost:8081/api/students" -Method GET | ConvertTo-Json -Depth 3

Write-Host "Testing Course Service (8082)..."
Invoke-RestMethod -Uri "http://localhost:8082/api/courses" -Method GET | ConvertTo-Json -Depth 3

Write-Host "Testing Marks Service (8083)..."
Invoke-RestMethod -Uri "http://localhost:8083/api/marks" -Method GET | ConvertTo-Json -Depth 3
