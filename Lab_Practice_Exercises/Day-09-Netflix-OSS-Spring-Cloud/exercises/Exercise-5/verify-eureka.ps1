Write-Host "Checking Eureka Registered Applications at http://localhost:8761/eureka/apps ..."
$response = Invoke-RestMethod -Uri "http://localhost:8761/eureka/apps" -Headers @{ Accept = "application/json" }
$response.applications.application | ForEach-Object {
    Write-Host ("Service: {0,-18} | Instances: {1} | Status: {2}" -f $_.name, $_.instance.Count, $_.instance[0].status)
}
