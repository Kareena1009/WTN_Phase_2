param(
    [string]$BaseUrl = "http://localhost:8081"
)

$students = @(
    @{ studentId = 1; name = "Aarav Sharma";  department = "Computer Science";       email = "aarav.sharma@college.edu" },
    @{ studentId = 2; name = "Priya Nair";    department = "Electronics";            email = "priya.nair@college.edu" },
    @{ studentId = 3; name = "Rohan Verma";   department = "Information Technology"; email = "rohan.verma@college.edu" },
    @{ studentId = 4; name = "Ananya Iyer";   department = "Data Science";           email = "ananya.iyer@college.edu" },
    @{ studentId = 5; name = "Karthik Reddy"; department = "Mechanical";             email = "karthik.reddy@college.edu" }
)

foreach ($s in $students) {
    $body = $s | ConvertTo-Json
    $resp = Invoke-RestMethod -Method Post -Uri "$BaseUrl/api/events/students" -ContentType "application/json" -Body $body
    Write-Host ("Sent studentId={0} ({1}) -> status={2}" -f $s.studentId, $s.name, $resp.status) -ForegroundColor Green
}
