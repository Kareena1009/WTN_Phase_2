Write-Host "Sending all requests through API Gateway (http://localhost:8080)..."
Invoke-RestMethod -Uri "http://localhost:8080/api/students" -Method GET | ConvertTo-Json -Depth 3
Invoke-RestMethod -Uri "http://localhost:8080/api/courses" -Method GET | ConvertTo-Json -Depth 3
Invoke-RestMethod -Uri "http://localhost:8080/api/marks/student/1" -Method GET | ConvertTo-Json -Depth 3
