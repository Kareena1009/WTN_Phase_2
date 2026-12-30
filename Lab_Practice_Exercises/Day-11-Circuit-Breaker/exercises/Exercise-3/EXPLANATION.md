# Exercise 3 — Simulate Course Service Failure

## Objective
Run a standalone **Course Service** (port `8082`) with a runtime failure simulator toggle so you can trigger HTTP 500 errors deterministically without restarting processes—or simply stop the service to simulate a network outage.

## Two Ways to Simulate Failure
1. **Toggleable Failure Flag (Recommended for workshops):**
   ```powershell
   Invoke-RestMethod -Method Post "http://localhost:8082/api/courses/simulate-failure?enabled=true"
   ```
   Disable to simulate recovery:
   ```powershell
   Invoke-RestMethod -Method Post "http://localhost:8082/api/courses/simulate-failure?enabled=false"
   ```
2. **Stop the Process:** Press `Ctrl+C` in the Course Service terminal so OpenFeign raises `Connection refused`.

## How to Run
1. Start Student Service (Exercise 2) on port `8081`.
2. Start Course Service on port `8082`:
   ```powershell
   cd Day-11-Circuit-Breaker\exercises\Exercise-3\course-service
   mvn spring-boot:run
   ```
3. Fire sequential calls with the helper script:
   ```powershell
   .\trigger-failures.ps1 -EnableFailureFirst -CallCount 8
   ```
   *(Linux/macOS/Git Bash: `./trigger-failures.sh 8`)*

## Expected Output
- Calls 1–3: `fallback=True`, breaker remains `CLOSED` because `minimumNumberOfCalls` is `4`.
- Call 4: failure rate reaches `100.0%` (≥ `50%` threshold) → breaker transitions to **`OPEN`**.
- Calls 5–8: `CallNotPermittedException` short-circuits immediately without hitting port `8082`.
