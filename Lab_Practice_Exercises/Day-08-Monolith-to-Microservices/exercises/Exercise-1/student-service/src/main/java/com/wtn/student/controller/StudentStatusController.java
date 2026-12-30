package com.wtn.student.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentStatusController {

    @Value("${spring.application.name}")
    private String appName;

    @Value("${server.port}")
    private String port;

    @GetMapping("/status")
    public Map<String, String> status() {
        return Map.of(
                "service", appName,
                "port", port,
                "database", "student_service_db",
                "status", "UP"
        );
    }
}
