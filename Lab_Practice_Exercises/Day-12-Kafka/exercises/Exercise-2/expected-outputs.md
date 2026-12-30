# Expected Kafka Topic Commands & Outputs

## 1. Create Topic (CLI)
```powershell
kafka-topics.sh --create --topic student-events --bootstrap-server localhost:9092 --partitions 3 --replication-factor 1
```
**Expected Output:**
```text
Created topic student-events.
```

## 2. List Topics
```powershell
kafka-topics.sh --list --bootstrap-server localhost:9092
```
**Expected Output:**
```text
student-events
```

## 3. Describe Topic
```powershell
kafka-topics.sh --describe --topic student-events --bootstrap-server localhost:9092
```
**Expected Output:**
```text
Topic: student-events	TopicId: XXXXX	PartitionCount: 3	ReplicationFactor: 1	Configs:
	Topic: student-events	Partition: 0	Leader: 1	Replicas: 1	Isr: 1
	Topic: student-events	Partition: 1	Leader: 1	Replicas: 1	Isr: 1
	Topic: student-events	Partition: 2	Leader: 1	Replicas: 1	Isr: 1
```
