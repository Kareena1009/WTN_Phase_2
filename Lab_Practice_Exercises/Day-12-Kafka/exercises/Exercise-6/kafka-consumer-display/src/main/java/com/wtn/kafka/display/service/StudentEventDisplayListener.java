package com.wtn.kafka.display.service;

import com.wtn.kafka.display.event.ReceivedEventRecord;
import com.wtn.kafka.display.event.StudentRegisteredEvent;
import com.wtn.kafka.display.store.ReceivedEventStore;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.support.KafkaHeaders;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class StudentEventDisplayListener {

    private static final Logger log = LoggerFactory.getLogger(StudentEventDisplayListener.class);

    private final ReceivedEventStore store;

    public StudentEventDisplayListener(ReceivedEventStore store) {
        this.store = store;
    }

    @KafkaListener(topics = "${app.kafka.topic:student-events}", groupId = "${spring.kafka.consumer.group-id:marks-display-group}")
    public void onStudentEvent(
            @Payload StudentRegisteredEvent event,
            @Header(KafkaHeaders.RECEIVED_PARTITION) int partition,
            @Header(KafkaHeaders.OFFSET) long offset
    ) {
        ReceivedEventRecord record = new ReceivedEventRecord(partition, offset, Instant.now(), event);
        store.add(record);

        String banner = """
                
                =============================================================
                  KAFKA EVENT RECEIVED  |  Topic: student-events
                -------------------------------------------------------------
                  Student ID : %d
                  Name       : %s
                  Department : %s
                  Email      : %s
                  Event Type : %s
                  Partition  : %d   |   Offset: %d
                  Total Seen : %d
                =============================================================
                """.formatted(
                event.studentId(), event.name(), event.department(), event.email(),
                event.eventType(), partition, offset, store.count()
        );
        log.info(banner);
    }
}
