# Exercise 3: Send All Requests Through the Gateway

## Objective
Route all client traffic through `http://localhost:8080` instead of contacting individual microservice ports (`8081`, `8082`, `8083`).

## Instructions to Execute
1. Ensure Eureka Server (`8761`), Student/Course/Marks services (from Day-09), and Exercise-2 Gateway (`8080`) are running.
2. Run `.\test-gateway-routes.ps1` or import [Day-10-Gateway.postman_collection.json](./Day-10-Gateway.postman_collection.json) into Postman.
3. Inspect the `X-Gateway-Route` response header confirming which downstream service handled the call.
