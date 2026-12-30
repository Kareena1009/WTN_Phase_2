# Exercise 5 — Observe Circuit Breaker States (CLOSED, OPEN, HALF_OPEN)

## Objective
Monitor and verify every Resilience4J state transition in real time using Spring Boot Actuator endpoints:
- `/actuator/health`
- `/actuator/circuitbreakers`
- `/actuator/circuitbreakerevents`

## Included Files
- `monitor-circuit-breaker.ps1` — PowerShell live polling script
- `monitor-circuit-breaker.sh` — Bash live polling script
- `state-snapshots/01-closed.json` — healthy `CLOSED` state snapshot
- `state-snapshots/02-open.json` — tripped `OPEN` state snapshot
- `state-snapshots/03-half-open.json` — probing `HALF_OPEN` state snapshot
- `state-snapshots/04-closed-recovered.json` — recovered `CLOSED` state snapshot
- `state-transition-guide.md` — full walkthrough with Mermaid state diagram

## How to Run
In terminal 1, run the monitor script:
```powershell
cd Day-11-Circuit-Breaker\exercises\Exercise-5
.\monitor-circuit-breaker.ps1 -BaseUrl http://localhost:8081 -IntervalSeconds 2 -Iterations 15
```
In terminal 2, toggle Course Service failure (`Exercise-3`) and observe the transitions live.
