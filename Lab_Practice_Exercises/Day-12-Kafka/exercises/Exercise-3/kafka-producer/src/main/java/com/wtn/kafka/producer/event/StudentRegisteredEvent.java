package com.wtn.kafka.producer.event;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;

public record StudentRegisteredEvent(
        @NotNull(message = "studentId is required")
        Long studentId,
        @NotBlank(message = "name is required")
        String name,
        @NotBlank(message = "department is required")
        String department,
        @Email(message = "email must be valid")
        @NotBlank(message = "email is required")
        String email,
        String eventType,
        Instant eventTimestamp
) {
    public StudentRegisteredEvent withDefaults() {
        return new StudentRegisteredEvent(
                studentId,
                name,
                department,
                email,
                (eventType == null || eventType.isBlank()) ? "STUDENT_REGISTERED" : eventType,
                eventTimestamp == null ? Instant.now() : eventTimestamp
        );
    }
}
