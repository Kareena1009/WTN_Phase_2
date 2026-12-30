# Console Consumer Verification Commands

Start a Kafka console consumer before (or with `--from-beginning` after) sending events:

```powershell
docker exec -it wtn-kafka-broker /opt/kafka/bin/kafka-console-consumer.sh `
  --bootstrap-server localhost:9092 `
  --topic student-events `
  --from-beginning `
  --property print.key=true `
  --property print.partition=true `
  --property print.offset=true `
  --property key.separator=" | "
```

## Sample Expected Output
```text
Partition:2 | Offset:0 | 1 | {"studentId":1,"name":"Aarav Sharma","department":"Computer Science","email":"aarav.sharma@college.edu","eventType":"STUDENT_REGISTERED","eventTimestamp":"2026-12-30T08:45:01Z"}
Partition:0 | Offset:0 | 2 | {"studentId":2,"name":"Priya Nair","department":"Electronics","email":"priya.nair@college.edu","eventType":"STUDENT_REGISTERED","eventTimestamp":"2026-12-30T08:45:02Z"}
Partition:1 | Offset:0 | 3 | {"studentId":3,"name":"Rohan Verma","department":"Information Technology","email":"rohan.verma@college.edu","eventType":"STUDENT_REGISTERED","eventTimestamp":"2026-12-30T08:45:03Z"}
```
