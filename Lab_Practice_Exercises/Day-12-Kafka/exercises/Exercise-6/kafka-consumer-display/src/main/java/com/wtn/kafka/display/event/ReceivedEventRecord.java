package com.wtn.kafka.display.event;

import java.time.Instant;

public record ReceivedEventRecord(
        int partition,
        long offset,
        Instant receivedAt,
        StudentRegisteredEvent event
) {
}
