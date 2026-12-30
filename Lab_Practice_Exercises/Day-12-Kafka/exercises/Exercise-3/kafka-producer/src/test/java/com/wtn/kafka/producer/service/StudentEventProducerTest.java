package com.wtn.kafka.producer.service;

import com.wtn.kafka.producer.event.StudentRegisteredEvent;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;

import java.util.concurrent.CompletableFuture;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

class StudentEventProducerTest {

    @Test
    @SuppressWarnings("unchecked")
    void publishesStudentRegisteredEventWithStudentIdAsKey() {
        KafkaTemplate<String, StudentRegisteredEvent> template = mock(KafkaTemplate.class);
        when(template.send(anyString(), anyString(), any(StudentRegisteredEvent.class)))
                .thenReturn(CompletableFuture.completedFuture(mock(SendResult.class)));

        StudentEventProducer producer = new StudentEventProducer(template, "student-events");
        StudentRegisteredEvent event = new StudentRegisteredEvent(
                1L, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", null, null
        );

        producer.publish(event);

        ArgumentCaptor<StudentRegisteredEvent> captor = ArgumentCaptor.forClass(StudentRegisteredEvent.class);
        verify(template).send(eq("student-events"), eq("1"), captor.capture());
        assertThat(captor.getValue().eventType()).isEqualTo("STUDENT_REGISTERED");
        assertThat(captor.getValue().eventTimestamp()).isNotNull();
    }
}
