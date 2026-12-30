package com.wtn.day12.ex7.marks;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@SpringBootApplication
@RestController
@RequestMapping("/api/marks")
public class MarksKafkaApplication {

    private static final Logger log = LoggerFactory.getLogger(MarksKafkaApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(MarksKafkaApplication.class, args);
    }

    public record StudentRegisteredEvent(Long studentId, String studentName, String department, String email, String registeredAt) {}
    public record MarksRecord(Long studentId, String studentName, String department, double score, String status) {}

    private final Map<Long, MarksRecord> marksLedger = new ConcurrentHashMap<>();

    @KafkaListener(topics = "student-events", groupId = "marks-service-group")
    public void onStudentRegistered(StudentRegisteredEvent event) {
        log.info("[MARKS-SERVICE] Consumed student-events -> initializing marks record for {} (ID={})",
                event.studentName(), event.studentId());
        marksLedger.put(event.studentId(),
                new MarksRecord(event.studentId(), event.studentName(), event.department(), 0.0, "PENDING_EVALUATION"));
    }

    @GetMapping
    public Collection<MarksRecord> getAllMarks() {
        return marksLedger.values();
    }
}
