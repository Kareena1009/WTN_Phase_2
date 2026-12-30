package com.wtn.day06.ex1.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @GetMapping
    public List<Map<String, Object>> getSampleStudents() {
        return List.of(
                Map.of("studentId", 1, "studentName", "Aarav Sharma", "department", "Computer Science", "marks", 88.5),
                Map.of("studentId", 2, "studentName", "Priya Nair", "department", "Electronics", "marks", 92.0)
        );
    }
}
