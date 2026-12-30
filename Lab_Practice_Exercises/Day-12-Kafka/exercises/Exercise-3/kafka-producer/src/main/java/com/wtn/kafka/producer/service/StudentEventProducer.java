package com.wtn.kafka.producer.service;

import com.wtn.kafka.producer.event.StudentRegisteredEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;

@Service
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);

    private final KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate;
    private final String topicName;

    public StudentEventProducer(
            KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate,
            @Value("${app.kafka.topic:student-events}") String topicName
    ) {
        this.kafkaTemplate = kafkaTemplate;
        this.topicName = topicName;
    }

    public CompletableFuture<SendResult<String, StudentRegisteredEvent>> publish(StudentRegisteredEvent rawEvent) {
        StudentRegisteredEvent event = rawEvent.withDefaults();
        String key = String.valueOf(event.studentId());
        log.info("Publishing event to topic='{}' key='{}' payload={}", topicName, key, event);
        return kafkaTemplate.send(topicName, key, event)
                .whenComplete((result, ex) -> {
                    if (ex != null) {
                        log.error("Failed to publish student event key='{}'", key, ex);
                    } else {
                        var meta = result.getRecordMetadata();
                        log.info("Published event key='{}' -> topic='{}' partition={} offset={}",
                                key, meta.topic(), meta.partition(), meta.offset());
                    }
                });
    }
}
