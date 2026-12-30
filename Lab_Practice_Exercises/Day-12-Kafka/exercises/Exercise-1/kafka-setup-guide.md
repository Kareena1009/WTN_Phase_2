# Apache Kafka Setup Guide (KRaft & ZooKeeper Options)

## Prerequisite Checklist
- [ ] Java 17+ installed (`java -version`)
- [ ] Port `9092` free (`netstat -ano | findstr 9092`)
- [ ] Either **Docker Desktop** (recommended) OR **Apache Kafka 3.8.x** binary downloaded from https://kafka.apache.org/downloads

## Option A — Docker Compose (KRaft Mode, No ZooKeeper — Recommended)
```powershell
cd Day-12-Kafka\exercises\Exercise-1
docker compose up -d
.\verify-kafka.ps1
```
Stop broker:
```powershell
docker compose down
```

## Option B — Native Windows (KRaft Mode)
1. Extract Kafka to `C:\kafka` (short path avoids Windows command-line length issues).
2. Generate a cluster UUID:
   ```powershell
   $UUID = C:\kafka\bin\windows\kafka-storage.bat random-uuid
   ```
3. Format storage:
   ```powershell
   C:\kafka\bin\windows\kafka-storage.bat format -t $UUID -c C:\kafka\config\kraft\server.properties
   ```
4. Start Kafka broker:
   ```powershell
   C:\kafka\bin\windows\kafka-server-start.bat C:\kafka\config\kraft\server.properties
   ```

## Option C — Native Linux / macOS (KRaft Mode)
```bash
KAFKA_CLUSTER_ID="$(bin/kafka-storage.sh random-uuid)"
bin/kafka-storage.sh format -t "$KAFKA_CLUSTER_ID" -c config/kraft/server.properties
bin/kafka-server-start.sh config/kraft/server.properties
```

## Option D — Legacy ZooKeeper Mode (Windows)
1. Terminal 1 — Start ZooKeeper:
   ```powershell
   C:\kafka\bin\windows\zookeeper-server-start.bat C:\kafka\config\zookeeper.properties
   ```
2. Terminal 2 — Start Kafka Broker:
   ```powershell
   C:\kafka\bin\windows\kafka-server-start.bat C:\kafka\config\server.properties
   ```
> Note: Apache Kafka 4.0 removes ZooKeeper completely. Prefer **KRaft mode**.
