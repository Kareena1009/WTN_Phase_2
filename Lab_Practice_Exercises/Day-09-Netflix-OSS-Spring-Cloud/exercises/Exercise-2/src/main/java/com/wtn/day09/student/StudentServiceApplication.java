package com.wtn.day09.student;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@SpringBootApplication
@RestController
@RequestMapping("/api/students")
public class StudentServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(StudentServiceApplication.class, args);
    }

    private static final List<Map<String, Object>> STUDENTS = List.of(
            Map.of("studentId", 1, "studentName", "Aarav Sharma", "department", "Computer Science", "email", "aarav.sharma@college.edu"),
            Map.of("studentId", 2, "studentName", "Priya Nair", "department", "Electronics", "email", "priya.nair@college.edu"),
            Map.of("studentId", 3, "studentName", "Rohan Verma", "department", "Information Technology", "email", "rohan.verma@college.edu")
    );

    @GetMapping
    public List<Map<String, Object>> getAll() {
        return STUDENTS;
    }

    @GetMapping("/{id}")
    public Map<String, Object> getById(@PathVariable int id) {
        return STUDENTS.stream()
                .filter(s -> ((Integer) s.get("studentId")) == id)
                .findFirst()
                .orElse(Map.of("error", "Student not found", "studentId", id));
    }
}
