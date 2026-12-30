# Verify Apache Kafka Broker is Running on localhost:9092
param(
    [string]$BootstrapServer = "localhost:9092",
    [string]$ContainerName = "wtn-kafka-broker"
)

Write-Host "Checking Docker container status..." -ForegroundColor Cyan
docker ps --filter "name=$ContainerName" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

Write-Host "`nVerifying broker API versions on $BootstrapServer ..." -ForegroundColor Cyan
docker exec $ContainerName /opt/kafka/bin/kafka-broker-api-versions.sh --bootstrap-server $BootstrapServer | Select-Object -First 5

Write-Host "`nListing existing topics..." -ForegroundColor Cyan
docker exec $ContainerName /opt/kafka/bin/kafka-topics.sh --list --bootstrap-server $BootstrapServer
