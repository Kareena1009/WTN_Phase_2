package com.wtn.day09.course;

import org.springframework.beans.factory.annotation.Value;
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
@RequestMapping("/api/courses")
public class CourseServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(CourseServiceApplication.class, args);
    }

    @Value("${server.port}")
    private String port;

    @GetMapping
    public List<Map<String, Object>> getAll() {
        return List.of(
                Map.of("courseId", 1, "courseCode", "CS301", "courseName", "Spring Boot & Microservices", "servedByPort", port),
                Map.of("courseId", 2, "courseCode", "EC204", "courseName", "Digital Signal Processing", "servedByPort", port),
                Map.of("courseId", 3, "courseCode", "IT305", "courseName", "Cloud Native Architecture", "servedByPort", port)
        );
    }

    @GetMapping("/student/{studentId}")
    public Map<String, Object> getCourseForStudent(@PathVariable int studentId) {
        return Map.of(
                "studentId", studentId,
                "courseCode", "CS301",
                "courseName", "Spring Boot & Microservices",
                "servedByInstancePort", port
        );
    }
}
