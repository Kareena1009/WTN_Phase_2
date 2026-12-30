package com.wtn.kafka.consumer.event;

import java.time.Instant;

public record StudentRegisteredEvent(
        Long studentId,
        String name,
        String department,
        String email,
        String eventType,
        Instant eventTimestamp
) {
}
