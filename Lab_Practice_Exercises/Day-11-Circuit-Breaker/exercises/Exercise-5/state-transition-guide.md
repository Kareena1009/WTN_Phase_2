# Circuit Breaker State Transition Guide

```mermaid
stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> OPEN : Failure rate >= 50% (min 4 calls)
    OPEN --> HALF_OPEN : Wait duration elapsed (15s)
    HALF_OPEN --> CLOSED : 3 permitted probe calls succeed
    HALF_OPEN --> OPEN : Probe calls exceed 50% failure rate
```

## Full Walkthrough (CLOSED → OPEN → HALF_OPEN → CLOSED)
1. **CLOSED (Healthy):** Calls flow normally to `course-service` on port `8082`.
2. **Failure Injection:** Enable failure simulation (`POST /api/courses/simulate-failure?enabled=true`) and send 4 requests.
3. **OPEN (Fail Fast):** After at least 4 calls with ≥ 50% failure rate, the breaker opens. Incoming calls throw `CallNotPermittedException` immediately and return the fallback payload without hitting port `8082`.
4. **HALF_OPEN (Probing):** Wait `15s` (`waitDurationInOpenState`). Disable failure simulation (`enabled=false`). The breaker allows `3` trial calls (`permittedNumberOfCallsInHalfOpenState`).
5. **CLOSED (Recovered):** Once all 3 trial calls succeed, the breaker resets metrics and returns to `CLOSED`.

## Sample Actuator Event Sequence
```text
STATE_TRANSITION : CLOSED_TO_OPEN
NOT_PERMITTED    : CallNotPermittedException (circuit breaker is OPEN)
STATE_TRANSITION : OPEN_TO_HALF_OPEN
SUCCESS          : Trial call 1/3 succeeded
SUCCESS          : Trial call 2/3 succeeded
SUCCESS          : Trial call 3/3 succeeded
STATE_TRANSITION : HALF_OPEN_TO_CLOSED
```
