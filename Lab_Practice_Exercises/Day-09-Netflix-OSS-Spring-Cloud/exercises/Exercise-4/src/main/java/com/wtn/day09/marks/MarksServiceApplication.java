package com.wtn.day09.marks;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@SpringBootApplication
@RestController
@RequestMapping("/api/marks")
public class MarksServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(MarksServiceApplication.class, args);
    }

    @GetMapping("/student/{studentId}")
    public Map<String, Object> getMarksForStudent(@PathVariable int studentId) {
        double score = switch (studentId) {
            case 1 -> 88.5;
            case 2 -> 92.0;
            case 3 -> 76.0;
            case 4 -> 95.5;
            default -> 64.0;
        };
        String grade = score >= 90 ? "A+" : score >= 80 ? "A" : score >= 70 ? "B" : "C";
        return Map.of("studentId", studentId, "score", score, "grade", grade);
    }
}
