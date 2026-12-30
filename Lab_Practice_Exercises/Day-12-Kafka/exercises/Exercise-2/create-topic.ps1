# Create Kafka Topic: student-events
param(
    [string]$TopicName = "student-events",
    [int]$Partitions = 3,
    [int]$ReplicationFactor = 1,
    [string]$BootstrapServer = "localhost:9092",
    [string]$ContainerName = "wtn-kafka-broker"
)

Write-Host "Creating topic '$TopicName' (partitions=$Partitions, replicas=$ReplicationFactor)..." -ForegroundColor Cyan
docker exec $ContainerName /opt/kafka/bin/kafka-topics.sh `
    --create --if-not-exists `
    --topic $TopicName `
    --bootstrap-server $BootstrapServer `
    --partitions $Partitions `
    --replication-factor $ReplicationFactor

Write-Host "`nListing topics:" -ForegroundColor Green
docker exec $ContainerName /opt/kafka/bin/kafka-topics.sh --list --bootstrap-server $BootstrapServer

Write-Host "`nDescribing topic '$TopicName':" -ForegroundColor Green
docker exec $ContainerName /opt/kafka/bin/kafka-topics.sh --describe --topic $TopicName --bootstrap-server $BootstrapServer
