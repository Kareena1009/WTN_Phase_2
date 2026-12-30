package com.wtn.kafka.consumer.service;

import com.wtn.kafka.consumer.event.StudentRegisteredEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.support.KafkaHeaders;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.stereotype.Service;

@Service
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);

    @KafkaListener(topics = "${app.kafka.topic:student-events}", groupId = "${spring.kafka.consumer.group-id:marks-group}")
    public void consume(
            @Payload StudentRegisteredEvent event,
            @Header(KafkaHeaders.RECEIVED_PARTITION) int partition,
            @Header(KafkaHeaders.OFFSET) long offset
    ) {
        log.info("Consumed student event [partition={}, offset={}]: {}", partition, offset, event);
    }
}
