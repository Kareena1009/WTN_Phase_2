package com.wtn.miniproject.marks;

import jakarta.persistence.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@SpringBootApplication
public class MarksServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(MarksServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedMarks(MarksRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.saveAll(List.of(
                        new MarksRecord(1L, "Aarav Sharma", 88.5, "A"),
                        new MarksRecord(2L, "Priya Nair", 92.0, "A+"),
                        new MarksRecord(3L, "Rohan Verma", 76.0, "B"),
                        new MarksRecord(4L, "Ananya Iyer", 95.5, "A+"),
                        new MarksRecord(5L, "Karthik Reddy", 64.0, "C")
                ));
            }
        };
    }
}

@Entity
@Table(name = "marks")
class MarksRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long markId;
    private Long studentId;
    private String studentName;
    private Double score;
    private String grade;

    public MarksRecord() {}
    public MarksRecord(Long studentId, String studentName, Double score, String grade) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.score = score;
        this.grade = grade;
    }

    public Long getMarkId() { return markId; }
    public void setMarkId(Long markId) { this.markId = markId; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public Double getScore() { return score; }
    public void setScore(Double score) { this.score = score; }
    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }
}

interface MarksRepository extends JpaRepository<MarksRecord, Long> {
    List<MarksRecord> findByStudentId(Long studentId);
}

@RestController
@RequestMapping("/api/marks")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:4200"})
class MarksController {
    private static final Logger log = LoggerFactory.getLogger(MarksController.class);
    private final MarksRepository repo;

    MarksController(MarksRepository repo) { this.repo = repo; }

    @GetMapping
    public List<MarksRecord> getAll() {
        return repo.findAll();
    }

    @GetMapping("/student/{studentId}")
    public List<MarksRecord> getByStudent(@PathVariable Long studentId) {
        return repo.findByStudentId(studentId);
    }

    @KafkaListener(topics = "student-events", groupId = "marks-miniproject-group")
    public void handleStudentRegistered(Map<String, Object> event) {
        Long studentId = Long.valueOf(String.valueOf(event.get("studentId")));
        String studentName = String.valueOf(event.get("studentName"));
        double score = Double.parseDouble(String.valueOf(event.get("marks")));
        String grade = score >= 90 ? "A+" : score >= 80 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "F";
        log.info("Kafka event received in MarksService for student {} -> grade {}", studentName, grade);
        repo.save(new MarksRecord(studentId, studentName, score, grade));
    }
}
