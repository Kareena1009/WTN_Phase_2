# Exercise 1 — Set Up Kafka and Start the Broker

## Objective
Install, start, and verify a single-node **Apache Kafka** broker listening on `localhost:9092` using **KRaft mode** (no ZooKeeper required).

## Key Files
- `docker-compose.yml` — single-node Apache Kafka `3.8.1` KRaft container
- `kafka-setup-guide.md` — Docker, native Windows, native Linux/macOS, and legacy ZooKeeper instructions
- `verify-kafka.ps1` / `verify-kafka.sh` — health verification scripts

## Sample Verification Output
```text
NAMES              STATUS                    PORTS
wtn-kafka-broker   Up 24 seconds (healthy)   0.0.0.0:9092->9092/tcp

localhost:9092 (id: 1 rack: null) -> (
  Produce(0): 0 to 11 [usable: 11],
  Fetch(1): 0 to 16 [usable: 16],
  ...
)
```

## How to Run
```powershell
cd Day-12-Kafka\exercises\Exercise-1
docker compose up -d
.\verify-kafka.ps1
```
