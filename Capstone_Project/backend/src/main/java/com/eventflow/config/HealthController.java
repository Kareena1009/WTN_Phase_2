package com.eventflow.config;

import com.eventflow.common.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.Map;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    @GetMapping
    public ApiResponse<Map<String, Object>> health() {
        return ApiResponse.ok("EventFlow backend is running.", Map.of(
                "status", "UP",
                "service", "eventflow-backend",
                "architecture", "modular-monolith",
                "modules", new String[]{
                        "AuthService", "OrganizerService", "EventService",
                        "TicketService", "PaymentService", "CheckInService",
                        "NotificationService", "ReportService"
                },
                "timestamp", Instant.now().toString()
        ));
    }
}
