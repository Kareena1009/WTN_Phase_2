package com.wtn.course.controller;

import com.wtn.course.dto.CourseDto;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private static final Logger log = LoggerFactory.getLogger(CourseController.class);
    private final AtomicBoolean simulateFailure = new AtomicBoolean(false);

    private final List<CourseDto> courses = List.of(
            new CourseDto(101L, "CS301", "Data Structures and Algorithms", "Computer Science", 4),
            new CourseDto(102L, "EC302", "Digital Signal Processing", "Electronics", 4),
            new CourseDto(103L, "IT303", "Cloud Computing Fundamentals", "Information Technology", 3),
            new CourseDto(104L, "DS304", "Machine Learning Systems", "Data Science", 4),
            new CourseDto(105L, "ME305", "Thermodynamics", "Mechanical", 3)
    );

    @PostMapping("/simulate-failure")
    public ResponseEntity<Map<String, Object>> toggleFailure(@RequestParam(defaultValue = "true") boolean enabled) {
        simulateFailure.set(enabled);
        log.warn("Course Service failure simulation set to: {}", enabled);
        return ResponseEntity.ok(Map.of(
                "simulateFailure", simulateFailure.get(),
                "message", enabled
                        ? "Failure simulation ENABLED. Course endpoints will return HTTP 500."
                        : "Failure simulation DISABLED. Course endpoints operating normally."
        ));
    }

    @GetMapping("/simulate-failure")
    public ResponseEntity<Map<String, Boolean>> getFailureStatus() {
        return ResponseEntity.ok(Map.of("simulateFailure", simulateFailure.get()));
    }

    @GetMapping
    public ResponseEntity<?> getAllCourses() {
        if (simulateFailure.get()) {
            log.error("Simulated failure triggered on GET /api/courses");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Simulated Course Service failure"));
        }
        return ResponseEntity.ok(courses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getCourseById(@PathVariable Long id) {
        if (simulateFailure.get()) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Simulated Course Service failure"));
        }
        return courses.stream()
                .filter(c -> c.id().equals(id))
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Course not found with id: " + id)));
    }

    @GetMapping("/department/{department}")
    public ResponseEntity<?> getCourseByDepartment(@PathVariable String department) {
        if (simulateFailure.get()) {
            log.error("Simulated failure triggered for department={}", department);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Simulated Course Service outage for department: " + department));
        }
        return courses.stream()
                .filter(c -> c.department().equalsIgnoreCase(department))
                .findFirst()
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "No course found for department: " + department)));
    }
}
