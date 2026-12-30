package com.wtn.kafka.producer.controller;

import com.wtn.kafka.producer.event.StudentRegisteredEvent;
import com.wtn.kafka.producer.service.StudentEventProducer;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/events/students")
public class StudentEventController {

    private final StudentEventProducer producer;

    public StudentEventController(StudentEventProducer producer) {
        this.producer = producer;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> publishStudentEvent(@Valid @RequestBody StudentRegisteredEvent event) {
        StudentRegisteredEvent enriched = event.withDefaults();
        producer.publish(enriched);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(Map.of(
                "status", "PUBLISHED",
                "topic", "student-events",
                "event", enriched
        ));
    }
}
