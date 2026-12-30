# Exercise 2 — Configure Circuit Breaker, Threshold, Wait Duration & Fallback

## Objective
Configure `courseServiceCircuitBreaker` in `application.yml` with explicit fault-tolerance parameters, optional Retry/TimeLimiter notes, Actuator health exposure, and a properly signed fallback method.

## Configuration Breakdown (`application.yml`)
| Property | Value | Purpose |
|---|---|---|
| `registerHealthIndicator` | `true` | Publishes breaker state inside `/actuator/health` |
| `slidingWindowType` | `COUNT_BASED` | Evaluates the last `N` calls |
| `slidingWindowSize` | `6` | Window tracks the 6 most recent calls |
| `minimumNumberOfCalls` | `4` | Breaker won't calculate failure rate until at least 4 calls complete |
| `failureRateThreshold` | `50` | Opens circuit when ≥ 50% of calls fail (e.g., 2 of 4 or 3 of 6) |
| `waitDurationInOpenState` | `15s` | Stays `OPEN` for 15 seconds before probing `HALF_OPEN` |
| `permittedNumberOfCallsInHalfOpenState` | `3` | Allows 3 trial calls in `HALF_OPEN` to decide recovery |
| `automaticTransitionFromOpenToHalfOpenEnabled` | `true` | Transitions automatically after 15s without needing an incoming request |
| `ignoreExceptions` | `IllegalArgumentException` | Client errors (e.g., invalid student ID) do NOT trip the circuit breaker |

## Optional Patterns Included
- **Retry (`courseServiceRetry`)**: 2 attempts with 500ms delay for transient `ServiceUnavailable`/`IOException`.
- **TimeLimiter (`courseServiceTimeLimiter`)**: 3s timeout for reactive/async (`CompletableFuture`) calls.

## Fallback Method Rules
The fallback method in `StudentCourseService` MUST:
1. Have the **same return type** (`StudentCourseResponse`).
2. Have the **same parameter list** (`Long studentId`), followed by a `Throwable` parameter.
3. Live in the **same class** as the `@CircuitBreaker`-annotated method.

Notice we distinguish between:
- Regular downstream failure (`FeignException` / `IOException`)
- Short-circuited call (`CallNotPermittedException` when circuit is already `OPEN`)

## Sample Input & Output
```http
GET http://localhost:8081/actuator/health
```
```json
{
  "status": "UP",
  "components": {
    "circuitBreakers": {
      "status": "UP",
      "details": {
        "courseServiceCircuitBreaker": {
          "status": "UP",
          "details": {
            "failureRate": "-1.0%",
            "failureRateThreshold": "50.0%",
            "bufferedCalls": 0,
            "failedCalls": 0,
            "state": "CLOSED"
          }
        }
      }
    }
  }
}
```

## How to Run
```powershell
cd Day-11-Circuit-Breaker\exercises\Exercise-2\student-service-config
mvn spring-boot:run
```
