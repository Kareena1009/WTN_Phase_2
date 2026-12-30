package com.wtn.day12.ex7.student;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.kafka.config.TopicBuilder;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@SpringBootApplication
@RestController
@RequestMapping("/api/students")
public class StudentKafkaApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentKafkaApplication.class, args);
    }

    public record StudentRegisteredEvent(Long studentId, String studentName, String department, String email, String registeredAt) {}

    private final KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate;
    private final Map<Long, StudentRegisteredEvent> students = new ConcurrentHashMap<>();
    private final AtomicLong idSeq = new AtomicLong(1);

    public StudentKafkaApplication(KafkaTemplate<String, StudentRegisteredEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    @Bean
    public NewTopic studentEventsTopic() {
        return TopicBuilder.name("student-events").partitions(3).replicas(1).build();
    }

    @PostMapping
    public ResponseEntity<StudentRegisteredEvent> registerStudent(@RequestBody Map<String, String> req) {
        long id = idSeq.getAndIncrement();
        StudentRegisteredEvent event = new StudentRegisteredEvent(
                id,
                req.getOrDefault("studentName", "Aarav Sharma"),
                req.getOrDefault("department", "Computer Science"),
                req.getOrDefault("email", "aarav.sharma@college.edu"),
                Instant.now().toString()
        );
        students.put(id, event);
        kafkaTemplate.send("student-events", String.valueOf(id), event);
        return ResponseEntity.status(HttpStatus.CREATED).body(event);
    }

    @GetMapping
    public Collection<StudentRegisteredEvent> listStudents() {
        return students.values();
    }
}
